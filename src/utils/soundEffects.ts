// Web Audio API Synthesizer for Authentic Desi & Nostalgic Sound Effects
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesizes a warm Dholak / Tabla low-high rhythm tap
 */
export function playDholakBeat() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Bass Dholak 'Dha'
    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(140, now);
    bassOsc.frequency.exponentialRampToValueAtTime(40, now + 0.35);

    bassGain.gain.setValueAtTime(0.8, now);
    bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    bassOsc.connect(bassGain);
    bassGain.connect(ctx.destination);

    bassOsc.start(now);
    bassOsc.stop(now + 0.35);

    // Treble 'Ta' / High Dholak ring
    const trebleOsc = ctx.createOscillator();
    const trebleGain = ctx.createGain();
    trebleOsc.type = 'triangle';
    trebleOsc.frequency.setValueAtTime(520, now + 0.12);
    trebleOsc.frequency.exponentialRampToValueAtTime(220, now + 0.3);

    trebleGain.gain.setValueAtTime(0.5, now + 0.12);
    trebleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    trebleOsc.connect(trebleGain);
    trebleGain.connect(ctx.destination);

    trebleOsc.start(now + 0.12);
    trebleOsc.stop(now + 0.3);
  } catch (e) {
    console.warn('Audio context error', e);
  }
}

/**
 * Synthesizes a nostalgic Harmonium chord drone (Sa-Pa-Sa)
 */
export function playHarmoniumChord() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const freqs = [220, 277.18, 329.63, 440]; // A3, C#4, E4, A4 (Harmonium major chord)

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(freq, now);

      // Soft reed filter
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.2);
    });
  } catch (e) {
    console.warn('Harmonium synth error', e);
  }
}

/**
 * Synthesizes a Kulhad Chai sip sound effect (slurp / warm steam shimmer)
 */
export function playChaiSipSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Noise buffer for tea slurp
    const bufferSize = ctx.sampleRate * 0.4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.Q.setValueAtTime(4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    whiteNoise.start(now);
    whiteNoise.stop(now + 0.4);
  } catch (e) {
    console.warn('Chai sound error', e);
  }
}

/**
 * Synthesizes vintage Radio Static & Frequency Tuning Dial Beep
 */
export function playRadioStaticTuning() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Crackling static
    const bufferSize = ctx.sampleRate * 0.3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.15;
    }

    const staticSource = ctx.createBufferSource();
    staticSource.buffer = buffer;

    const staticGain = ctx.createGain();
    staticGain.gain.setValueAtTime(0.3, now);
    staticGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    staticSource.connect(staticGain);
    staticGain.connect(ctx.destination);

    staticSource.start(now);

    // Beep dial tone shift
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(1400, now + 0.25);

    oscGain.gain.setValueAtTime(0.08, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.25);
  } catch (e) {
    console.warn('Radio static synth error', e);
  }
}

/**
 * Synthesizes Railway Train Whistle (Patna Junction nostalgia)
 */
export function playTrainWhistleSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const freqs = [587.33, 739.99]; // D5 and F#5 train whistle interval

    freqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.2);
      gain.gain.setValueAtTime(0.2, now + 0.6);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 1.2);
    });
  } catch (e) {
    console.warn('Train whistle synth error', e);
  }
}

/**
 * Play "Garda Uda Diye" festive celebratory sound burst
 */
export function playGardaConfettiSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Multi-tone festive fan-fare chime
    const notes = [392, 523.25, 659.25, 783.99, 1046.5]; // G4, C5, E5, G5, C6
    notes.forEach((note, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note, now + i * 0.06);

      gain.gain.setValueAtTime(0.2, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.4);
    });
  } catch (e) {
    console.warn('Garda audio synth error', e);
  }
}
