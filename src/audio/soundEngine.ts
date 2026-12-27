export type BgmTrack = 'title' | 'explore' | 'puzzle' | 'none';
export type VoiceProfile = 'male_low' | 'male_high' | 'female' | 'narrator';

const BGM_URLS: Record<Exclude<BgmTrack, 'none'>, string> = {
  explore: './audio/bgm-explore.mp3',
  puzzle: './audio/bgm-puzzle.mp3',
  title: './audio/bgm-title.mp3',
};

const AUDIO_PREF_KEY = 'science_puzzle_village_audio_v1';

interface AudioPrefs {
  bgmMuted: boolean;
  sfxMuted: boolean;
  bgmVolume: number;
  sfxVolume: number;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private bgmAudioMap: Partial<Record<Exclude<BgmTrack, 'none'>, HTMLAudioElement>> = {};
  private currentTrack: BgmTrack = 'none';
  private fadeTimers = new Map<HTMLAudioElement, number>();
  private unlockBound = false;

  private prefs: AudioPrefs = {
    bgmMuted: false,
    sfxMuted: false,
    bgmVolume: 0.45,
    sfxVolume: 0.72,
  };

  constructor() {
    try {
      const raw = localStorage.getItem(AUDIO_PREF_KEY);
      if (raw) {
        this.prefs = { ...this.prefs, ...(JSON.parse(raw) as Partial<AudioPrefs>) };
      }
    } catch {
      // ignore storage errors
    }
  }

  private savePrefs() {
    try {
      localStorage.setItem(AUDIO_PREF_KEY, JSON.stringify(this.prefs));
    } catch {
      // ignore
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getPrefs(): AudioPrefs {
    return { ...this.prefs };
  }

  public setBgmMuted(muted: boolean) {
    this.prefs.bgmMuted = muted;
    this.savePrefs();
    Object.entries(this.bgmAudioMap).forEach(([key, audio]) => {
      if (!audio) return;
      if (muted) {
        audio.volume = 0;
      } else if (key === this.currentTrack) {
        this.fadeAudio(audio, this.prefs.bgmVolume, 320);
        audio.play().catch(() => {});
      }
    });
  }

  public setSfxMuted(muted: boolean) {
    this.prefs.sfxMuted = muted;
    this.savePrefs();
  }

  public bindAutoplayUnlock() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;

    const unlock = () => {
      this.getContext();
      if (this.currentTrack !== 'none' && !this.prefs.bgmMuted) {
        const audio = this.bgmAudioMap[this.currentTrack];
        if (audio && audio.paused) {
          audio.volume = 0;
          audio
            .play()
            .then(() => this.fadeAudio(audio, this.prefs.bgmVolume, 550))
            .catch(() => {});
        }
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  private getOrCreateAudio(track: Exclude<BgmTrack, 'none'>): HTMLAudioElement {
    let audio = this.bgmAudioMap[track];
    if (!audio) {
      audio = new Audio(BGM_URLS[track]);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      this.bgmAudioMap[track] = audio;
    }
    return audio;
  }

  private fadeAudio(audio: HTMLAudioElement, targetVolume: number, durationMs: number, pauseOnZero = false) {
    const existing = this.fadeTimers.get(audio);
    if (existing !== undefined) {
      window.clearInterval(existing);
      this.fadeTimers.delete(audio);
    }

    const startVolume = audio.volume;
    const steps = Math.max(1, Math.round(durationMs / 30));
    let step = 0;

    const timer = window.setInterval(() => {
      step += 1;
      const ratio = Math.min(1, step / steps);
      const nextVol = startVolume + (targetVolume - startVolume) * ratio;
      audio.volume = Math.max(0, Math.min(1, nextVol));

      if (ratio >= 1) {
        window.clearInterval(timer);
        this.fadeTimers.delete(audio);
        if (pauseOnZero && targetVolume <= 0.001) {
          audio.pause();
        }
      }
    }, 30);

    this.fadeTimers.set(audio, timer);
  }

  public playBgm(track: BgmTrack) {
    this.bindAutoplayUnlock();
    if (this.currentTrack === track) return;

    const prevTrack = this.currentTrack;
    this.currentTrack = track;

    // 이전 트랙 부드럽게 페이드아웃
    if (prevTrack !== 'none') {
      const prevAudio = this.bgmAudioMap[prevTrack];
      if (prevAudio) {
        this.fadeAudio(prevAudio, 0, 550, true);
      }
    }

    if (track === 'none') return;

    const nextAudio = this.getOrCreateAudio(track);
    if (this.prefs.bgmMuted) {
      nextAudio.volume = 0;
      return;
    }

    nextAudio.volume = 0;
    nextAudio
      .play()
      .then(() => {
        if (this.currentTrack === track && !this.prefs.bgmMuted) {
          this.fadeAudio(nextAudio, this.prefs.bgmVolume, 650);
        }
      })
      .catch(() => {
        // 브라우저 자동재생 대기: 첫 클릭 시 unlock 핸들러가 자동 재생
      });
  }

  // =========================================================
  // 1. 언더테일 스타일 반복성 대사 사운드 (낮은 남성 / 높은 남성 / 여성 / 내레이션)
  // =========================================================
  public playVoiceBlip(profile: VoiceProfile = 'narrator') {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    const jitter = (Math.random() - 0.5) * 0.09; // 미세한 음높이 변동

    if (profile === 'male_low') {
      // 낮은 남성: 따뜻하고 중후한 저음
      const baseFreq = 152 * (1 + jitter);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.88, now + 0.055);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(780, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.18 * vol, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.062);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.068);
    } else if (profile === 'male_high') {
      // 높은 남성: 명랑하고 또렷한 중·고음
      const baseFreq = 278 * (1 + jitter);
      osc.type = 'square';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.94, now + 0.048);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1150, now);
      filter.Q.setValueAtTime(1.4, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11 * vol, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.052);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.058);
    } else if (profile === 'female') {
      // 여성: 맑고 귀여운 고음
      const baseFreq = 465 * (1 + jitter);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.07, now + 0.044);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14 * vol, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.054);
    } else {
      // 내레이션: 가벼운 앤티크 타자기 틱
      const baseFreq = 220 * (1 + jitter * 0.6);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.025);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08 * vol, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.032);
    }
  }

  // =========================================================
  // 2. 발견 효과음 (오브젝트 조사 / 힌트 코인 발견 / 수수께끼 발견!)
  // =========================================================
  public playDiscover() {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;
    this.playTone(ctx, 523.25, now, 0.11, 'triangle', 0.16 * vol); // C5
    this.playTone(ctx, 783.99, now + 0.075, 0.18, 'triangle', 0.18 * vol); // G5
  }

  public playCoinFound() {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;
    // 반짝이는 황금 코인 3음 벨
    this.playTone(ctx, 987.77, now, 0.11, 'sine', 0.17 * vol); // B5
    this.playTone(ctx, 1318.51, now + 0.07, 0.14, 'sine', 0.19 * vol); // E6
    this.playTone(ctx, 1975.53, now + 0.14, 0.28, 'sine', 0.16 * vol); // B6
  }

  public playPuzzleAppear() {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;
    // 극적인 수수께끼 발견 상승 코드 (D minor -> A -> D)
    const notes = [293.66, 349.23, 440.0, 554.37, 587.33];
    notes.forEach((freq, i) => {
      this.playTone(ctx, freq, now + i * 0.065, i === notes.length - 1 ? 0.5 : 0.16, 'triangle', 0.17 * vol);
      this.playTone(ctx, freq * 2, now + i * 0.065, i === notes.length - 1 ? 0.42 : 0.12, 'sine', 0.07 * vol);
    });
  }

  // =========================================================
  // 3. 정답 및 오답 효과음
  // =========================================================
  public playCorrect() {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;
    // 밝고 화려한 해명 팡파레 (C5 - E5 - G5 - C6 + 화음)
    const melody = [
      { f: 523.25, t: 0, d: 0.13 },
      { f: 659.25, t: 0.09, d: 0.13 },
      { f: 783.99, t: 0.18, d: 0.15 },
      { f: 1046.5, t: 0.28, d: 0.55 },
    ];
    melody.forEach((n) => {
      this.playTone(ctx, n.f, now + n.t, n.d, 'triangle', 0.2 * vol);
      this.playTone(ctx, n.f * 0.5, now + n.t, n.d, 'sine', 0.1 * vol);
    });
    // 마지막 화음 보강 (E6, G5)
    this.playTone(ctx, 659.25, now + 0.28, 0.52, 'sine', 0.11 * vol);
    this.playTone(ctx, 783.99, now + 0.28, 0.52, 'sine', 0.11 * vol);
  }

  public playWrong() {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;
    // 앤티크한 하강 오답 버저 (Eb3 -> B2)
    this.playFilteredTone(ctx, 185.0, 165.0, now, 0.17, 'sawtooth', 520, 0.16 * vol);
    this.playFilteredTone(ctx, 146.83, 123.47, now + 0.17, 0.32, 'sawtooth', 460, 0.18 * vol);
  }

  // =========================================================
  // 4. 퍼즐 풀이 화면 정답/보기/키패드/도면 터치 효과음 & 힌트 해금
  // =========================================================
  public playPuzzleTap(pitchStep = 0) {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;
    // 경쾌한 황동/목관 클릭음 (연속 터치 시 미세한 음계 변화 가능)
    const freq = 620 * Math.pow(1.06, pitchStep % 6);
    this.playTone(ctx, freq, now, 0.055, 'triangle', 0.15 * vol);
    this.playTone(ctx, freq * 1.5, now + 0.008, 0.04, 'sine', 0.08 * vol);
  }

  public playHintUnlock() {
    if (this.prefs.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const vol = this.prefs.sfxVolume;
    this.playTone(ctx, 659.25, now, 0.1, 'sine', 0.14 * vol);
    this.playTone(ctx, 880.0, now + 0.08, 0.22, 'sine', 0.16 * vol);
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    peakGain: number
  ) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0008, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private playFilteredTone(
    ctx: AudioContext,
    startFreq: number,
    endFreq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    cutoff: number,
    peakGain: number
  ) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.linearRampToValueAtTime(endFreq, startTime + duration);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }
}

export const soundEngine = new SoundEngine();
