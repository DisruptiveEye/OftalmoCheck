// Synthesized precision audio feedback for ophthalmology OR console via Web Audio API

class SurgicalAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    delaySec = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  /** Crisp ascending optical chirp when adding a new task */
  public playCreate() {
    this.playTone(620, 930, 0.09, 0.08, 'triangle', 0);
    this.playTone(1240, 1240, 0.08, 0.04, 'sine', 0.045);
  }

  /** Harmonic surgical confirmation chime when marking a task complete */
  public playComplete(isProtocolComplete = false) {
    this.playTone(523.25, 523.25, 0.14, 0.09, 'sine', 0); // C5
    this.playTone(783.99, 783.99, 0.18, 0.085, 'sine', 0.055); // G5
    if (isProtocolComplete) {
      this.playTone(1046.5, 1046.5, 0.32, 0.09, 'sine', 0.12); // C6
    }
  }

  /** Soft descending pulse when unchecking a task */
  public playUncheck() {
    this.playTone(540, 340, 0.09, 0.065, 'sine', 0);
  }

  /** Subtle muted sweep when deleting a single task or clearing all */
  public playDelete() {
    this.playTone(340, 140, 0.11, 0.07, 'triangle', 0);
  }

  /** Clean downward cascade when resetting completed tasks */
  public playReset() {
    this.playTone(660, 440, 0.1, 0.06, 'sine', 0);
    this.playTone(440, 293.66, 0.14, 0.06, 'sine', 0.07);
  }

  /** Micro tactile tick when picking up or dropping a reordered task */
  public playReorder(phase: 'pickup' | 'drop') {
    if (phase === 'pickup') {
      this.playTone(760, 880, 0.045, 0.045, 'sine', 0);
    } else {
      this.playTone(920, 680, 0.055, 0.055, 'triangle', 0);
    }
  }
}

export const surgicalAudio = new SurgicalAudioEngine();
