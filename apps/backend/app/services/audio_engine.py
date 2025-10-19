# apps/backend/app/services/audio_engine.py
from pydub import AudioSegment
import numpy as np
from pydub.generators import Sine  # only used for quick beep fallback

SR = 44100

# ----------- utility: numpy <-> pydub -----------
def to_audio_segment(samples: np.ndarray, sr: int = SR) -> AudioSegment:
    samples = np.clip(samples, -1.0, 1.0)
    pcm16 = (samples * 32767).astype(np.int16).tobytes()
    seg = AudioSegment(
        pcm16, frame_rate=sr, sample_width=2, channels=2  # stereo
    )
    return seg

def db_to_amp(db):
    return 10 ** (db / 20.0)

# ----------- oscillators & envelopes -----------
def osc_saw(freq, length_s, sr=SR, detune_cents=0.0):
    t = np.linspace(0, length_s, int(sr * length_s), endpoint=False)
    detune = 2 ** (detune_cents / 1200.0)
    phase = (freq * detune) * t
    # Much softer saw: blend saw, triangle, and sine to reduce harshness
    saw = 2.0 * (phase % 1.0) - 1.0
    tri = 2.0 * np.abs(2.0 * (phase % 1.0) - 1.0) - 1.0
    sine = np.sin(2 * np.pi * phase)
    return 0.4 * saw + 0.4 * tri + 0.2 * sine

def osc_triangle(freq, length_s, sr=SR, detune_cents=0.0):
    t = np.linspace(0, length_s, int(sr * length_s), endpoint=False)
    detune = 2 ** (detune_cents / 1200.0)
    phase = (freq * detune) * t
    return 2.0 * np.abs(2.0 * (phase % 1.0) - 1.0) - 1.0

def adsr_envelope(length_s, sr=SR, a=0.2, d=1.5, s=0.7, r=2.0):
    n = int(length_s * sr)
    env = np.zeros(n, dtype=np.float32)
    a_n = int(a * sr); d_n = int(d * sr); r_n = int(r * sr)
    s_n = max(0, n - (a_n + d_n + r_n))

    idx = 0
    # attack
    if a_n > 0 and idx < n:
        end_idx = min(idx + a_n, n)
        env[idx:end_idx] = np.linspace(0, 1, end_idx - idx, endpoint=False)
        idx = end_idx
    # decay
    if d_n > 0 and idx < n:
        end_idx = min(idx + d_n, n)
        env[idx:end_idx] = np.linspace(1, s, end_idx - idx, endpoint=False)
        idx = end_idx
    # sustain
    if s_n > 0 and idx < n:
        end_idx = min(idx + s_n, n)
        env[idx:end_idx] = s
        idx = end_idx
    # release
    if r_n > 0 and idx < n:
        end_idx = min(idx + r_n, n)
        env[idx:end_idx] = np.linspace(s, 0, end_idx - idx, endpoint=True)
    return env

def one_pole_lowpass(x, cutoff_hz, sr=SR):
    # simple musical LPF (no scipy)
    x = x.astype(np.float32)
    rc = 1.0 / (2 * np.pi * max(20.0, cutoff_hz))
    alpha = 1.0 / (1.0 + rc * sr ** -1)
    y = np.zeros_like(x)
    y[0] = x[0]
    for i in range(1, len(x)):
        y[i] = y[i-1] + alpha * (x[i] - y[i-1])
    return y

def pink_noise(duration_s, sr=SR, amp=0.1):
    """Generate pink noise for cosmic background"""
    n = int(duration_s * sr)
    uneven = n % 2
    X = np.random.randn(n//2 + 1 + uneven) + 1j*np.random.randn(n//2 + 1 + uneven)
    S = np.arange(len(X)) + 1.0
    X /= np.sqrt(S)
    y = np.fft.irfft(X).real
    y = y / (np.max(np.abs(y)) + 1e-9)
    return amp * y[:n]

def granular_texture(duration_s, center_hz, sr=SR, amp=0.05):
    """Create nebula shimmer with granular synthesis"""
    n = int(duration_s * sr)
    out = np.zeros(n, dtype=np.float32)
    
    # Vary grain density based on content
    grain_density = np.random.uniform(4, 12)  # 4-12 grains per second
    num_grains = int(duration_s * grain_density)
    
    for _ in range(num_grains):
        # Random position
        pos = np.random.randint(0, n - int(0.05 * sr))  # 50ms max grain
        grain_len = np.random.randint(int(0.005 * sr), int(0.05 * sr))  # 5-50ms
        
        # Random frequency around center with more variation
        freq = center_hz * np.random.uniform(0.3, 3.0)  # Wider range
        
        # Generate grain with different waveforms
        t = np.linspace(0, grain_len / sr, grain_len, endpoint=False)
        if np.random.random() > 0.5:
            grain = np.sin(2 * np.pi * freq * t)  # Sine
        else:
            grain = 2.0 * np.abs(2.0 * (freq * t) % 1.0 - 1.0) - 1.0  # Triangle
        
        # Vary envelope
        env_type = np.random.choice(['exp', 'linear', 'gaussian'])
        if env_type == 'exp':
            env = np.exp(-t * np.random.uniform(10, 30))
        elif env_type == 'linear':
            env = np.linspace(1, 0, len(t))
        else:  # gaussian
            env = np.exp(-((t - t[len(t)//2]) / (t[len(t)//4]))**2)
        
        grain *= env * amp * np.random.uniform(0.5, 1.5)  # Vary amplitude
        
        # Add to output
        end_pos = min(pos + grain_len, n)
        out[pos:end_pos] += grain[:end_pos-pos]
    
    return out

def low_drone(center_hz, duration_s, sr=SR, amp=0.3):
    """Deep bass drone an octave below"""
    freq = center_hz * 0.5  # One octave down
    t = np.linspace(0, duration_s, int(duration_s * sr), endpoint=False)
    
    # Triangle wave for warmth
    drone = 2.0 * np.abs(2.0 * (freq * t) % 1.0 - 1.0) - 1.0
    
    # Heavy low-pass filter
    drone = one_pole_lowpass(drone, 200.0, sr)
    drone = one_pole_lowpass(drone, 200.0, sr)  # Double filter
    
    return drone * amp

def transient_sparkle(center_hz, duration_s, brightness, sr=SR, amp=0.1):
    """Star twinkling transients"""
    n = int(duration_s * sr)
    out = np.zeros(n, dtype=np.float32)
    
    # Number of sparkles based on brightness with more variation
    base_sparkles = int(brightness * 20 + 5)  # 5-25 sparkles
    num_sparkles = int(base_sparkles * np.random.uniform(0.5, 1.5))  # ±50% variation
    
    for _ in range(num_sparkles):
        # Random position
        pos = np.random.randint(0, n - int(0.1 * sr))
        
        # Random frequency (high harmonics) with more variation
        freq = center_hz * np.random.uniform(1.5, 12.0)  # Wider range
        
        # Vary transient length
        transient_len = int(np.random.uniform(0.005, 0.02) * sr)  # 5-20ms
        t = np.linspace(0, transient_len / sr, transient_len, endpoint=False)
        
        # Different waveforms for variety
        waveform = np.random.choice(['triangle', 'sine', 'saw'])
        if waveform == 'triangle':
            transient = 2.0 * np.abs(2.0 * (freq * t) % 1.0 - 1.0) - 1.0
        elif waveform == 'sine':
            transient = np.sin(2 * np.pi * freq * t)
        else:  # saw
            transient = 2.0 * (freq * t) % 1.0 - 1.0
        
        # Vary envelope decay
        decay_rate = np.random.uniform(50, 200)
        env = np.exp(-t * decay_rate)
        transient *= env * amp * np.random.uniform(0.3, 1.0)  # Vary amplitude
        
        # Add to output (keep mono for now, panning will be handled by stereoize)
        end_pos = min(pos + transient_len, n)
        out[pos:end_pos] += transient[:end_pos-pos]
    
    return out

def lfo_modulation(signal, rate_hz, depth, sr=SR):
    """Apply LFO modulation to signal"""
    n = len(signal)
    t = np.linspace(0, n / sr, n, endpoint=False)
    lfo = 0.5 + 0.5 * np.sin(2 * np.pi * rate_hz * t)
    return signal * (1.0 - depth + depth * lfo)

def binaural_pan(mono_signal, angle_rad, sr=SR):
    """Create binaural stereo panning with frequency-dependent delays"""
    n = len(mono_signal)
    t = np.linspace(0, n / sr, n, endpoint=False)
    
    # Create orbiting effect - slowly rotate the angle
    orbit_rate = 0.05  # Very slow orbit
    dynamic_angle = angle_rad + orbit_rate * t
    
    # Binaural panning with slight frequency-dependent delays
    left_gain = np.sin(dynamic_angle)
    right_gain = np.cos(dynamic_angle)
    
    # Add subtle frequency-dependent delays for realism
    delay_samples = int(0.001 * sr)  # 1ms delay
    left_delayed = np.pad(mono_signal, (delay_samples, 0))[:n] * left_gain
    right_delayed = np.pad(mono_signal, (0, delay_samples))[:n] * right_gain
    
    return np.column_stack([left_delayed, right_delayed])

def dynamic_reverb_tail(signal, duration_s, sr=SR):
    """Create expanding reverb tail that grows over time like the universe"""
    n = len(signal)
    t = np.linspace(0, n / sr, n, endpoint=False)
    
    # Reverb mix increases over time (universe expanding)
    reverb_mix = 0.1 + 0.4 * (t / duration_s) ** 2  # Quadratic growth
    
    # Apply reverb with increasing wetness
    reverb_signal = schroeder_reverb(signal, mix=0.3)  # Base reverb
    
    # Mix dry and wet with increasing reverb
    result = np.zeros_like(signal)
    for i in range(n):
        mix = reverb_mix[i]
        result[i] = (1 - mix) * signal[i] + mix * reverb_signal[i]
    
    return result

def generative_melody(center_hz, scale, duration_s, tempo_bpm, sr=SR):
    """Generate a simple melodic line based on scale and mood"""
    n = int(duration_s * sr)
    out = np.zeros(n, dtype=np.float32)
    
    # Get scale intervals
    scale_intervals = SCALES.get(scale, SCALES["major"])
    
    # Melody timing (quarter notes)
    beat_duration = 60.0 / tempo_bpm
    note_duration = beat_duration * 0.5  # Half notes for slow, ambient feel
    
    t = 0
    note_idx = 0
    while t < duration_s:
        # Choose random note from scale
        interval = np.random.choice(scale_intervals)
        freq = center_hz * (2.0 ** (interval / 12.0))
        
        # Humanized timing
        actual_duration = note_duration * np.random.uniform(0.8, 1.2)
        
        # Generate note
        note_samples = int(actual_duration * sr)
        note_t = np.linspace(0, actual_duration, note_samples, endpoint=False)
        
        # Soft sine wave with gentle envelope
        note = np.sin(2 * np.pi * freq * note_t) * 0.3
        env = np.exp(-note_t * 2)  # Gentle decay
        note *= env
        
        # Add to output
        start_idx = int(t * sr)
        end_idx = min(start_idx + note_samples, n)
        if start_idx < n:
            out[start_idx:end_idx] += note[:end_idx-start_idx]
        
        t += actual_duration
        note_idx += 1
    
    return out

def rhythmic_layer(duration_s, tempo_bpm, sr=SR):
    """Create subtle rhythmic elements with filtered noise"""
    n = int(duration_s * sr)
    out = np.zeros(n, dtype=np.float32)
    
    # Beat timing
    beat_duration = 60.0 / tempo_bpm
    beats = int(duration_s / beat_duration)
    
    for beat in range(beats):
        # Random beat position (humanized)
        beat_time = beat * beat_duration + np.random.uniform(-0.1, 0.1)
        beat_idx = int(beat_time * sr)
        
        if 0 <= beat_idx < n - int(0.1 * sr):
            # Generate filtered noise burst
            burst_len = int(0.1 * sr)  # 100ms burst
            noise = np.random.randn(burst_len) * 0.1
            
            # Filter the noise
            noise = one_pole_lowpass(noise, 200.0, sr)
            
            # Envelope
            env = np.exp(-np.linspace(0, 5, burst_len))
            noise *= env
            
            # Add to output
            end_idx = min(beat_idx + burst_len, n)
            out[beat_idx:end_idx] += noise[:end_idx-beat_idx]
    
    return out

# ----------- harmony helpers -----------
SCALES = {
    "major":        [0, 2, 4, 5, 7, 9, 11],
    "major7":       [0, 2, 4, 7, 11],
    "natural_minor":[0, 2, 3, 5, 7, 8, 10],
    "mixolydian":   [0, 2, 4, 5, 7, 9, 10],
    "dorian":       [0, 2, 3, 5, 7, 9, 10],
    "pentatonic":   [0, 2, 4, 7, 9],  # fallback for consonance
}

PROGRESSIONS = {
    "major":        [(0, "I"), (7, "V"), (9, "vi"), (5, "IV")],
    "major7":       [(0, "IΔ"), (7, "V"), (9, "vi"), (5, "IV")],
    "natural_minor":[(0, "i"), (10, "VII"), (8, "VI"), (10, "VII")],
    "mixolydian":   [(0, "I"), (7, "V"), (5, "IV"), (0, "I")],
    "dorian":       [(0, "i"), (5, "IV"), (7, "V"), (0, "i")],
    "pentatonic":   [(0, "I"), (7, "V"), (4, "iii"), (0, "I")],
}

# More diverse progressions for different moods
MOOD_PROGRESSIONS = {
    "mysterious":   [(0, "i"), (3, "III"), (7, "V"), (10, "VII")],
    "majestic":     [(0, "I"), (4, "iii"), (7, "V"), (11, "vii°")],
    "serene":       [(0, "I"), (5, "IV"), (9, "vi"), (2, "ii")],
    "dark":         [(0, "i"), (8, "VI"), (10, "VII"), (3, "III")],
    "energetic":    [(0, "I"), (7, "V"), (0, "I"), (5, "IV")],
    "peaceful":     [(0, "I"), (9, "vi"), (5, "IV"), (0, "I")],
}

def semitone_freq(center_hz, semitones):
    return center_hz * (2.0 ** (semitones / 12.0))

def chord_from_scale(scale, root_semi_from_center):
    steps = SCALES.get(scale, SCALES["dorian"])
    # triad: 1–3–5 degrees
    deg = [0, 2, 4]
    return [steps[d % len(steps)] + root_semi_from_center for d in deg]

# ----------- stereo helpers -----------
def stereoize(mono, width=0.4, jitter_ms=10, sr=SR):
    # width: 0..1; jitter: small L/R timing difference for space
    n = len(mono)
    delay = int(jitter_ms * 1e-3 * sr)
    left = mono.copy()
    right = np.zeros_like(mono)
    right[delay:] = mono[:-delay] if delay < n else 0
    # mid/side-ish width: mix mono with slightly delayed channel
    left = (1.0 - width) * mono + width * left
    right = (1.0 - width) * mono + width * right
    return np.stack([left, right], axis=1)

# ----------- FX -----------
def schroeder_reverb(stereo, sr=SR, mix=0.25):
    # Very small Schroeder-ish reverb: a few comb & all-pass approximations
    # For hackathon quality: fast & musical enough
    out = stereo.copy()
    delays = [0.0297, 0.0371, 0.0411, 0.0437]  # seconds
    gains  = [0.773,  0.802,  0.753,  0.733]
    wet = np.zeros_like(out)
    for d, g in zip(delays, gains):
        k = int(d * sr)
        buf = np.zeros_like(out)
        if k < len(out):
            buf[k:] = out[:-k] * g
            wet += buf
    allpass_d = int(0.005 * sr)
    if allpass_d < len(wet):
        ap = wet.copy()
        ap[allpass_d:] += -0.7 * wet[:-allpass_d]
        wet = ap
    return (1 - mix) * out + mix * wet

def highpass(stereo, cutoff_hz=80.0, sr=SR):
    # crude HP: subtract a lowpassed copy
    out = np.zeros_like(stereo)
    for ch in range(2):
        lp = one_pole_lowpass(stereo[:, ch], cutoff_hz, sr)
        out[:, ch] = stereo[:, ch] - lp
    return out

def tilt_eq(stereo, air_db=2.0):
    # simple high tilt to add shimmer (inverse low tilt)
    hi = db_to_amp(air_db)
    lo = db_to_amp(-air_db / 2)
    n = stereo.shape[0]
    tilt = np.linspace(lo, hi, n).reshape(-1, 1)  # gradual tilt
    return stereo * tilt

def chorus(stereo, sr=SR, depth_ms=7.0, rate_hz=0.25, mix=0.3):
    # Simple chorus: modulated delay
    out = stereo.copy()
    wet = np.zeros_like(stereo)
    
    for ch in range(2):
        for i in range(len(stereo)):
            # LFO for delay modulation
            lfo = np.sin(2 * np.pi * rate_hz * i / sr)
            delay_samples = int((depth_ms * 1e-3 * sr) * (1 + lfo))
            
            if i >= delay_samples:
                wet[i, ch] = stereo[i - delay_samples, ch]
        
        # Mix dry and wet
        out[:, ch] = (1 - mix) * stereo[:, ch] + mix * wet[:, ch]
    
    return out

# ----------- bell layer -----------
def render_bell_layer(center_hz, total_s, scale, gain_db=-18):
    """Add subtle bell hits for sparkle"""
    steps = SCALES.get(scale, SCALES["pentatonic"])
    bell_times = np.linspace(0.5, total_s - 0.5, 8)  # 8 bells over duration
    
    out = np.zeros(int(total_s * SR), dtype=np.float32)
    
    for t in bell_times:
        # Random note from scale
        note_idx = np.random.randint(0, len(steps))
        freq = semitone_freq(center_hz, steps[note_idx] + 12)  # Octave up
        
        # Triangle wave for bell-like sound
        bell = osc_triangle(freq, 0.8, detune_cents=np.random.uniform(-5, 5))
        
        # Fast attack, low sustain envelope
        env = adsr_envelope(0.8, a=0.01, d=0.1, s=0.0, r=0.7)
        bell = bell * env * db_to_amp(gain_db)
        
        # Random panning
        pan = np.random.uniform(-0.3, 0.3)
        
        start = int(t * SR)
        end = min(start + len(bell), len(out))
        bell_len = end - start
        if bell_len > 0:
            out[start:end] += bell[:bell_len] * (1 + pan)
    
    return out

# ----------- main render -----------
def render_chord(center_hz, semitone_root, length_s, scale, cutoff_hz, gain_db=-6):
    chord_semitones = chord_from_scale(scale, semitone_root)
    layers = []
    for s in chord_semitones:
        f = semitone_freq(center_hz, s)
        # detuned dual saws
        o1 = osc_saw(f, length_s, detune_cents=-4.0)
        o2 = osc_saw(f, length_s, detune_cents=+4.0)
        sig = 0.5 * (o1 + o2)
        # envelope (slow pad)
        env = adsr_envelope(length_s, a=0.8, d=1.8, s=0.7, r=2.0)
        sig *= env
        # filter (brightness → cutoff)
        sig = one_pole_lowpass(sig, cutoff_hz)
        layers.append(sig)
    mix = np.mean(np.stack(layers, axis=1), axis=1)
    mix *= db_to_amp(gain_db)
    return mix

def render_arpeggio(center_hz, semitone_root, total_s, scale, tempo_bpm, gain_db=-10):
    steps = SCALES.get(scale, SCALES["dorian"])
    step_s = max(0.25, 60.0 / max(40.0, tempo_bpm))  # cap for ambient
    t = 0.0
    out = np.zeros(int(total_s * SR), dtype=np.float32)
    idx = 0
    while t < total_s:
        dur = min(step_s, total_s - t)
        s = steps[idx % len(steps)]
        f = semitone_freq(center_hz, s + semitone_root)
        tone = osc_saw(f, dur)
        env = adsr_envelope(dur, a=0.02, d=0.15, s=0.0, r=0.05)  # plucky
        tone = tone * env * db_to_amp(gain_db)
        start = int(t * SR)
        end = min(start + len(tone), len(out))
        tone_len = end - start
        if tone_len > 0:
            out[start:end] += tone[:tone_len]
        idx += 1
        # micro-humanization
        t += step_s * np.random.uniform(0.95, 1.05)
    return out

def synthesize_audio(params: dict, duration_ms=15000):
    total_s = duration_ms / 1000.0
    center = float(params["pitch_center_hz"])  # ~around A4
    scale  = params["scale"]
    tempo  = int(params["tempo_bpm"])
    brightness = float(params.get("brightness_avg", 0.5))
    objects = params.get("objects", [])
    moods = [m.lower() for m in params.get("mood", [])]

    print(f"Audio synthesis: center={center}Hz, scale={scale}, tempo={tempo}, brightness={brightness}, moods={moods}")

    # Choose progression based on mood first, then scale
    prog = None
    for mood in moods:
        if mood in MOOD_PROGRESSIONS:
            prog = MOOD_PROGRESSIONS[mood]
            break
    
    if prog is None:
        prog = PROGRESSIONS.get(scale, PROGRESSIONS["dorian"])
    
    bar_s = total_s / len(prog)

    # Much more dramatic cutoff variation
    base_cutoff = 500.0  # Lower base
    cutoff = base_cutoff + brightness * 3000.0  # 500Hz to 3.5kHz

    # render bars then concatenate
    pad_layers = []
    for root_semi, _name in prog:
        pad_layers.append(render_chord(center, root_semi, bar_s, scale, cutoff, gain_db=-7))
    pad = np.concatenate(pad_layers)

    # More dramatic arpeggio variation
    arp_gain = -20 if any(m in moods for m in ["dark", "mysterious"]) else -12
    arp = render_arpeggio(center, 0, total_s, scale, tempo, gain_db=arp_gain)

    # Add bell layer for sparkle (only if objects contain star-like things)
    bells = np.zeros(int(total_s * SR), dtype=np.float32)
    if any(obj.lower() in ["stars", "star", "cluster", "galaxy"] for obj in objects):
        bells = render_bell_layer(center, total_s, scale, gain_db=-18)

    # NEW: Add realistic layers for depth and motion
    print("Adding cosmic layers...")
    
    # 1. Pink noise bed (cosmic background radiation)
    noise_bed = pink_noise(total_s, amp=0.03)
    noise_bed = one_pole_lowpass(noise_bed, 800.0)  # Filter the noise
    
    # 2. Granular texture (nebula shimmer)
    granular = granular_texture(total_s, center, amp=0.02)
    
    # 3. Low drone (anchors harmony)
    drone = low_drone(center, total_s, amp=0.2)
    
    # 4. Transient sparkle (star twinkling)
    sparkles = transient_sparkle(center, total_s, brightness, amp=0.05)
    
    # 5. NEW: Generative melody layer (emotion)
    melody = generative_melody(center, scale, total_s, tempo) * 0.15
    
    # 6. NEW: Rhythmic layer (motion)
    rhythm = rhythmic_layer(total_s, tempo) * 0.08

    # Ensure all arrays have the same length
    target_length = int(total_s * SR)
    pad = pad[:target_length] if len(pad) > target_length else np.pad(pad, (0, target_length - len(pad)))
    arp = arp[:target_length] if len(arp) > target_length else np.pad(arp, (0, target_length - len(arp)))
    bells = bells[:target_length] if len(bells) > target_length else np.pad(bells, (0, target_length - len(bells)))
    noise_bed = noise_bed[:target_length] if len(noise_bed) > target_length else np.pad(noise_bed, (0, target_length - len(noise_bed)))
    granular = granular[:target_length] if len(granular) > target_length else np.pad(granular, (0, target_length - len(granular)))
    drone = drone[:target_length] if len(drone) > target_length else np.pad(drone, (0, target_length - len(drone)))
    sparkles = sparkles[:target_length] if len(sparkles) > target_length else np.pad(sparkles, (0, target_length - len(sparkles)))
    melody = melody[:target_length] if len(melody) > target_length else np.pad(melody, (0, target_length - len(melody)))
    rhythm = rhythm[:target_length] if len(rhythm) > target_length else np.pad(rhythm, (0, target_length - len(rhythm)))

    # Mix core layers with better balance
    print(f"Layer shapes - pad: {pad.shape}, arp: {arp.shape}, bells: {bells.shape}")
    print(f"Layer shapes - noise: {noise_bed.shape}, granular: {granular.shape}, drone: {drone.shape}, sparkles: {sparkles.shape}")
    print(f"Layer shapes - melody: {melody.shape}, rhythm: {rhythm.shape}")
    
    # Core mix with better gain staging
    mix_mono = (pad * 0.8 +                    # Main pad
                arp * 0.4 +                     # Arpeggio (reduced)
                bells * 0.3 +                   # Bells (reduced)
                noise_bed * 0.15 +              # Noise bed (reduced)
                granular * 0.1 +                # Granular (reduced)
                drone * 0.2 +                   # Drone (reduced)
                sparkles * 0.05 +               # Sparkles (reduced)
                melody * 0.1 +                  # Melody (reduced)
                rhythm * 0.03)                  # Rhythm (reduced)
    
    print(f"Mixed mono shape: {mix_mono.shape}")

    # Subtle LFO modulation for breathing motion
    print("Adding subtle LFO modulation...")
    
    # Much more subtle LFO
    lfo_rate = 0.08  # Very slow breathing
    lfo_depth = 0.1  # Much less aggressive
    mix_mono = lfo_modulation(mix_mono, lfo_rate, lfo_depth)

    # NEW: Cinematic binaural spatial audio with orbiting stars
    print("Adding binaural spatial audio...")
    
    # Choose initial angle based on mood
    if any(m in moods for m in ["majestic", "grand"]):
        initial_angle = 0.0  # Center for majestic
    elif any(m in moods for m in ["dark", "mysterious"]):
        initial_angle = np.pi / 4  # Slightly off-center for mysterious
    else:
        initial_angle = np.random.uniform(0, 2 * np.pi)  # Random for variety
    
    stereo = binaural_pan(mix_mono, initial_angle)

    # FX chain with much more dramatic variations
    stereo = highpass(stereo, cutoff_hz=70.0)
    
    # Subtle chorus by mood
    if any(m in moods for m in ["mysterious", "dark"]):
        stereo = chorus(stereo, depth_ms=8.0, rate_hz=0.1, mix=0.15)  # Subtle, slow chorus
    elif any(m in moods for m in ["energetic", "alive"]):
        stereo = chorus(stereo, depth_ms=2.0, rate_hz=0.3, mix=0.05)  # Very light chorus
    else:
        stereo = chorus(stereo, depth_ms=4.0, rate_hz=0.2, mix=0.1)   # Light chorus
    
    # Subtle reverb tail
    print("Adding subtle reverb tail...")
    stereo = dynamic_reverb_tail(stereo, total_s)
    
    # Subtle Air EQ by mood
    if any(m in moods for m in ["bright", "majestic"]):
        air_db = 1.5  # Subtle bright
    elif any(m in moods for m in ["dark", "mysterious"]):
        air_db = -0.5  # Subtle dark
    else:
        air_db = 0.2 + brightness * 1.0  # 0.2 to 1.2 dB
    
    stereo = tilt_eq(stereo, air_db=air_db)

    # NEW: Dynamic fade-out (not linear)
    n = len(stereo)
    fade_samples = int(2.0 * SR)  # 2 second fade
    if fade_samples < n:
        fade_curve = np.linspace(1.0, 0.0, fade_samples) ** 2  # Quadratic fade
        # Apply fade to both channels
        stereo[-fade_samples:, 0] *= fade_curve
        stereo[-fade_samples:, 1] *= fade_curve

    # normalize to -1..1 (light)
    peak = np.max(np.abs(stereo)) + 1e-9
    stereo = (stereo / peak) * 0.95

    print("Audio synthesis complete with cosmic layers and LFO modulation!")
    print(f"Final stereo shape: {stereo.shape}, peak: {np.max(np.abs(stereo))}")
    return to_audio_segment(stereo)