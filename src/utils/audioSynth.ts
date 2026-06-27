// Web Audio API Synthesizer for Screenplay Mood Atmosphere
class AmbientSynthesizer {
  private ctx: AudioContext | null = null;
  private rainNode: GainNode | null = null;
  private pianoInterval: any = null;
  private stadiumNode: GainNode | null = null;
  private heartbeatInterval: any = null;
  private mainGain: GainNode | null = null;

  private activeTracks: Set<string> = new Set();
  private volumes: { [key: string]: number } = {
    rain: 0.15,
    piano: 0.25,
    stadium: 0.1,
    training: 0.3
  };

  constructor() {
    // AudioContext will be initialized on user interaction
  }

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.mainGain = this.ctx.createGain();
      this.mainGain.gain.setValueAtTime(0.8, this.ctx.currentTime);
      this.mainGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public setVolume(trackId: string, value: number) {
    this.volumes[trackId] = value;
    this.updateTrackVolume(trackId);
  }

  private updateTrackVolume(trackId: string) {
    if (!this.ctx) return;
    const vol = this.volumes[trackId];
    if (trackId === "rain" && this.rainNode) {
      this.rainNode.gain.setTargetAtTime(vol * 0.15, this.ctx.currentTime, 0.2);
    } else if (trackId === "stadium" && this.stadiumNode) {
      this.stadiumNode.gain.setTargetAtTime(vol * 0.08, this.ctx.currentTime, 0.2);
    }
  }

  public toggleTrack(trackId: string): boolean {
    this.initContext();
    if (!this.ctx) return false;

    if (this.activeTracks.has(trackId)) {
      this.stopTrack(trackId);
      this.activeTracks.delete(trackId);
      return false;
    } else {
      this.startTrack(trackId);
      this.activeTracks.add(trackId);
      return true;
    }
  }

  public isTrackActive(trackId: string): boolean {
    return this.activeTracks.has(trackId);
  }

  private startTrack(trackId: string) {
    if (!this.ctx || !this.mainGain) return;

    if (trackId === "rain") {
      // Create rain noise using white noise and high/lowpass filters
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1000;
      filter.Q.value = 0.5;

      this.rainNode = this.ctx.createGain();
      this.rainNode.gain.setValueAtTime(this.volumes.rain * 0.15, this.ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(this.rainNode);
      this.rainNode.connect(this.mainGain);
      whiteNoise.start();
      (whiteNoise as any)._id = "rain_source";
    } 
    
    else if (trackId === "piano") {
      // Soft ambient minor chord progression
      // Am9 -> Fmaj7 -> Cmaj7 -> Gsus4
      const chords = [
        [57, 60, 64, 67, 71], // Am9
        [53, 57, 60, 64, 69], // Fmaj7
        [48, 52, 55, 59, 64], // Cmaj7
        [55, 59, 62, 67, 70]  // G9
      ];
      let chordIndex = 0;

      const playPianoChord = () => {
        if (!this.ctx || !this.mainGain) return;
        const now = this.ctx.currentTime;
        const currentChord = chords[chordIndex];
        
        currentChord.forEach((midiNote, idx) => {
          const freq = Math.pow(2, (midiNote - 69) / 12) * 440;
          
          const osc = this.ctx!.createOscillator();
          const oscFilter = this.ctx!.createBiquadFilter();
          const oscGain = this.ctx!.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.08); // slight arpeggio

          oscFilter.type = "lowpass";
          oscFilter.frequency.setValueAtTime(800, now);
          oscFilter.frequency.exponentialRampToValueAtTime(150, now + 3.0);

          oscGain.gain.setValueAtTime(0, now);
          oscGain.gain.linearRampToValueAtTime(this.volumes.piano * 0.12, now + 0.1 + idx * 0.05);
          oscGain.gain.exponentialRampToValueAtTime(0.001, now + 4.5);

          osc.connect(oscFilter);
          oscFilter.connect(oscGain);
          oscGain.connect(this.mainGain!);

          osc.start(now);
          osc.stop(now + 5.0);
        });

        chordIndex = (chordIndex + 1) % chords.length;
      };

      playPianoChord();
      this.pianoInterval = setInterval(playPianoChord, 5000);
    } 
    
    else if (trackId === "stadium") {
      // Stadium crowd noise - filtered brown noise with slow gain LFO
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      // Brown noise formula
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // compensation
      }

      const brownNoise = this.ctx.createBufferSource();
      brownNoise.buffer = noiseBuffer;
      brownNoise.loop = true;

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(250, this.ctx.currentTime);

      this.stadiumNode = this.ctx.createGain();
      this.stadiumNode.gain.setValueAtTime(this.volumes.stadium * 0.08, this.ctx.currentTime);

      brownNoise.connect(lowpass);
      lowpass.connect(this.stadiumNode);
      this.stadiumNode.connect(this.mainGain);
      brownNoise.start();
    } 
    
    else if (trackId === "training") {
      // Training sync - synthetic heartbeat beat at 60BPM
      const playBeat = () => {
        if (!this.ctx || !this.mainGain) return;
        const now = this.ctx.currentTime;
        
        // Double heartbeat: lub-dub
        const beats = [0, 0.3];
        beats.forEach((delay) => {
          const osc = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();

          osc.type = "sine";
          // Sub-bass frequency for somatic punch
          osc.frequency.setValueAtTime(55, now + delay);
          osc.frequency.exponentialRampToValueAtTime(20, now + delay + 0.18);

          gain.gain.setValueAtTime(0, now + delay);
          gain.gain.linearRampToValueAtTime(this.volumes.training * 0.25, now + delay + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.2);

          osc.connect(gain);
          gain.connect(this.mainGain!);

          osc.start(now + delay);
          osc.stop(now + delay + 0.25);
        });
      };

      playBeat();
      this.heartbeatInterval = setInterval(playBeat, 1200); // ~50 BPM steady pacing
    }
  }

  private stopTrack(trackId: string) {
    if (!this.ctx) return;

    if (trackId === "rain") {
      if (this.rainNode) {
        try {
          this.rainNode.disconnect();
        } catch (e) {}
        this.rainNode = null;
      }
    } else if (trackId === "piano") {
      if (this.pianoInterval) {
        clearInterval(this.pianoInterval);
        this.pianoInterval = null;
      }
    } else if (trackId === "stadium") {
      if (this.stadiumNode) {
        try {
          this.stadiumNode.disconnect();
        } catch (e) {}
        this.stadiumNode = null;
      }
    } else if (trackId === "training") {
      if (this.heartbeatInterval) {
        clearInterval(this.heartbeatInterval);
        this.heartbeatInterval = null;
      }
    }
  }

  public stopAll() {
    this.activeTracks.forEach((trackId) => {
      this.stopTrack(trackId);
    });
    this.activeTracks.clear();
  }
}

export const synthManager = new AmbientSynthesizer();
