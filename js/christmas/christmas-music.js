/* ==========================================================================
   MODULE: ChristmasMusic
   Nhạc nền Giáng Sinh du dương, tự động lặp lại liên tục trong Seasonal Theme System
   Hỗ trợ: file MP3 tùy chọn (audioUrl) hoặc bộ tổng hợp Web Audio Music-Box & Pad tích hợp
   ========================================================================== */

(function () {
  const DOCK_ID = "seasonal-music-control";
  const STORAGE_MUTE_KEY = "brightchess_christmas_music_muted";

  const NOTES = {
    C3: 130.81,
    D3: 146.83,
    E3: 164.81,
    F3: 174.61,
    "F#3": 185.0,
    G3: 196.0,
    A3: 220.0,
    B3: 246.94,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    "F#4": 369.99,
    G4: 392.0,
    A4: 440.0,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99
  };

  const CHORDS = {
    G: ["G3", "B3", "D4"],
    C: ["C3", "E3", "G3", "C4"],
    Am: ["A3", "C4", "E4"],
    D: ["D3", "F#3", "A3", "D4"],
    D7: ["D3", "F#3", "A3", "C4"],
    Em: ["E3", "G3", "B3"],
    F: ["F3", "A3", "C4"],
    G7: ["G3", "B3", "D4", "F4"]
  };

  // Bộ 3 giai điệu Giáng Sinh du dương (chạy nối tiếp và lặp vô hạn)
  const PLAYLIST = [
    {
      title: "We Wish You a Merry Christmas",
      beatSec: 0.56,
      events: [
        { note: "D4", dur: 1 },
        { note: "G4", dur: 1, chord: "G", chordDur: 3 },
        { note: "G4", dur: 0.5 },
        { note: "A4", dur: 0.5 },
        { note: "G4", dur: 0.5 },
        { note: "F#4", dur: 0.5 },
        { note: "E4", dur: 1, chord: "C", chordDur: 3 },
        { note: "E4", dur: 1 },
        { note: "E4", dur: 1 },
        { note: "A4", dur: 1, chord: "Am", chordDur: 3 },
        { note: "A4", dur: 0.5 },
        { note: "B4", dur: 0.5 },
        { note: "A4", dur: 0.5 },
        { note: "G4", dur: 0.5 },
        { note: "F#4", dur: 1, chord: "D", chordDur: 3 },
        { note: "D4", dur: 1 },
        { note: "D4", dur: 1 },
        { note: "B4", dur: 1, chord: "G", chordDur: 3 },
        { note: "B4", dur: 0.5 },
        { note: "C5", dur: 0.5 },
        { note: "B4", dur: 0.5 },
        { note: "A4", dur: 0.5 },
        { note: "G4", dur: 1, chord: "Em", chordDur: 3 },
        { note: "E4", dur: 1 },
        { note: "D4", dur: 0.5 },
        { note: "D4", dur: 0.5 },
        { note: "E4", dur: 1, chord: "C", chordDur: 1 },
        { note: "A4", dur: 1, chord: "D7", chordDur: 2 },
        { note: "F#4", dur: 1 },
        { note: "G4", dur: 2, chord: "G", chordDur: 3 },
        { note: "D4", dur: 1 },
        { note: "G4", dur: 1, chord: "G", chordDur: 3 },
        { note: "G4", dur: 1 },
        { note: "G4", dur: 1 },
        { note: "F#4", dur: 2, chord: "D", chordDur: 3 },
        { note: "F#4", dur: 1 },
        { note: "G4", dur: 1, chord: "Em", chordDur: 3 },
        { note: "F#4", dur: 1 },
        { note: "E4", dur: 1 },
        { note: "D4", dur: 2, chord: "D", chordDur: 3 },
        { note: "A4", dur: 1 },
        { note: "B4", dur: 1, chord: "G", chordDur: 3 },
        { note: "A4", dur: 1 },
        { note: "G4", dur: 1 },
        { note: "D5", dur: 1, chord: "D", chordDur: 3 },
        { note: "D4", dur: 1 },
        { note: "D4", dur: 0.5 },
        { note: "D4", dur: 0.5 },
        { note: "E4", dur: 1, chord: "C", chordDur: 1 },
        { note: "A4", dur: 1, chord: "D7", chordDur: 2 },
        { note: "F#4", dur: 1 },
        { note: "G4", dur: 3, chord: "G", chordDur: 3 },
        { note: null, dur: 1.5 }
      ]
    },
    {
      title: "Silent Night",
      beatSec: 0.44,
      events: [
        { note: "G4", dur: 3, chord: "C", chordDur: 6 },
        { note: "A4", dur: 1 },
        { note: "G4", dur: 2 },
        { note: "E4", dur: 6, chord: "C", chordDur: 6 },
        { note: "G4", dur: 3, chord: "C", chordDur: 6 },
        { note: "A4", dur: 1 },
        { note: "G4", dur: 2 },
        { note: "E4", dur: 6, chord: "C", chordDur: 6 },
        { note: "D5", dur: 4, chord: "G7", chordDur: 6 },
        { note: "D5", dur: 2 },
        { note: "B4", dur: 6, chord: "G7", chordDur: 6 },
        { note: "C5", dur: 4, chord: "C", chordDur: 6 },
        { note: "C5", dur: 2 },
        { note: "G4", dur: 6, chord: "C", chordDur: 6 },
        { note: "A4", dur: 4, chord: "F", chordDur: 6 },
        { note: "A4", dur: 2 },
        { note: "C5", dur: 3, chord: "F", chordDur: 6 },
        { note: "B4", dur: 1 },
        { note: "A4", dur: 2 },
        { note: "G4", dur: 3, chord: "C", chordDur: 6 },
        { note: "A4", dur: 1 },
        { note: "G4", dur: 2 },
        { note: "E4", dur: 6, chord: "C", chordDur: 6 },
        { note: "A4", dur: 4, chord: "F", chordDur: 6 },
        { note: "A4", dur: 2 },
        { note: "C5", dur: 3, chord: "F", chordDur: 6 },
        { note: "B4", dur: 1 },
        { note: "A4", dur: 2 },
        { note: "G4", dur: 3, chord: "C", chordDur: 6 },
        { note: "A4", dur: 1 },
        { note: "G4", dur: 2 },
        { note: "E4", dur: 6, chord: "C", chordDur: 6 },
        { note: "D5", dur: 4, chord: "G7", chordDur: 6 },
        { note: "D5", dur: 2 },
        { note: "F5", dur: 3, chord: "G7", chordDur: 6 },
        { note: "D5", dur: 1 },
        { note: "B4", dur: 2 },
        { note: "C5", dur: 6, chord: "C", chordDur: 6 },
        { note: "E5", dur: 6, chord: "C", chordDur: 6 },
        { note: "C5", dur: 3, chord: "C", chordDur: 6 },
        { note: "G4", dur: 1 },
        { note: "E4", dur: 2 },
        { note: "G4", dur: 3, chord: "G7", chordDur: 6 },
        { note: "F4", dur: 1 },
        { note: "D4", dur: 2 },
        { note: "C4", dur: 6, chord: "C", chordDur: 6 },
        { note: null, dur: 2 }
      ]
    },
    {
      title: "Jingle Bells (Music Box)",
      beatSec: 0.52,
      events: [
        { note: "B4", dur: 1, chord: "G", chordDur: 4 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 2 },
        { note: "B4", dur: 1, chord: "G", chordDur: 4 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 2 },
        { note: "B4", dur: 1, chord: "G", chordDur: 4 },
        { note: "D5", dur: 1 },
        { note: "G4", dur: 1.5 },
        { note: "A4", dur: 0.5 },
        { note: "B4", dur: 4, chord: "G", chordDur: 4 },
        { note: "C5", dur: 1, chord: "C", chordDur: 4 },
        { note: "C5", dur: 1 },
        { note: "C5", dur: 1.5 },
        { note: "C5", dur: 0.5 },
        { note: "C5", dur: 1, chord: "G", chordDur: 4 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 0.5 },
        { note: "B4", dur: 0.5 },
        { note: "B4", dur: 1, chord: "D7", chordDur: 4 },
        { note: "A4", dur: 1 },
        { note: "A4", dur: 1 },
        { note: "B4", dur: 1 },
        { note: "A4", dur: 2, chord: "D7", chordDur: 4 },
        { note: "D5", dur: 2 },
        { note: "B4", dur: 1, chord: "G", chordDur: 4 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 2 },
        { note: "B4", dur: 1, chord: "G", chordDur: 4 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 2 },
        { note: "B4", dur: 1, chord: "G", chordDur: 4 },
        { note: "D5", dur: 1 },
        { note: "G4", dur: 1.5 },
        { note: "A4", dur: 0.5 },
        { note: "B4", dur: 4, chord: "G", chordDur: 4 },
        { note: "C5", dur: 1, chord: "C", chordDur: 4 },
        { note: "C5", dur: 1 },
        { note: "C5", dur: 1.5 },
        { note: "C5", dur: 0.5 },
        { note: "C5", dur: 1, chord: "G", chordDur: 4 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 1 },
        { note: "B4", dur: 0.5 },
        { note: "B4", dur: 0.5 },
        { note: "D5", dur: 1, chord: "D7", chordDur: 4 },
        { note: "D5", dur: 1 },
        { note: "C5", dur: 1 },
        { note: "A4", dur: 1 },
        { note: "G4", dur: 4, chord: "G", chordDur: 4 },
        { note: null, dur: 2 }
      ]
    }
  ];

  let activeConfig = { enabled: true, audioUrl: "", volume: 0.24 };
  let isMounted = false;
  let audioCtx = null;
  let masterGain = null;
  let reverbInput = null;
  let audioElement = null;
  let usingCustomAudio = false;

  let schedulerTimer = null;
  let trackIndex = 0;
  let eventIndex = 0;
  let nextNoteTime = 0;
  let playbackState = "paused"; // "playing" | "waiting" | "paused"
  let unlockListenersAttached = false;

  function readMutedPreference() {
    try {
      return localStorage.getItem(STORAGE_MUTE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function writeMutedPreference(muted) {
    try {
      if (muted) {
        localStorage.setItem(STORAGE_MUTE_KEY, "1");
      } else {
        localStorage.removeItem(STORAGE_MUTE_KEY);
      }
    } catch (e) {
      // Bỏ qua nếu localStorage không khả dụng
    }
  }

  function getTargetVolume() {
    const v = Number(activeConfig?.volume);
    const base = Number.isFinite(v) && v >= 0 && v <= 1 ? v : 0.24;
    // Loa điện thoại thường nhỏ hơn loa máy tính nên nâng nhẹ âm lượng trên màn hình di động
    return window.innerWidth < 768 ? Math.min(base * 1.75, 0.52) : base;
  }

  // Hỗ trợ mở khóa kênh Media trên iOS Safari (kể cả khi iPhone đang bật nút gạt im lặng)
  let iosSilentUnlocked = false;
  function unlockIosMediaChannel() {
    if (iosSilentUnlocked) return;
    iosSilentUnlocked = true;
    try {
      if (navigator.audioSession && "type" in navigator.audioSession) {
        navigator.audioSession.type = "playback";
      }
    } catch (_) {
      // Bỏ qua trên trình duyệt không hỗ trợ AudioSession API
    }
    try {
      // Phát 1 khung WAV im lặng cực ngắn để iOS chuyển sang kênh media playback
      const silentWav =
        "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
      const dummy = new Audio(silentWav);
      dummy.setAttribute("playsinline", "");
      dummy.volume = 0.01;
      const p = dummy.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {
      // Bỏ qua lỗi phụ
    }
  }

  function unlockWebAudioBuffer(ctx) {
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch (_) {
      // Bỏ qua nếu đã mở khóa
    }
  }

  function ensureWebAudio() {
    if (audioCtx) return audioCtx;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    audioCtx = new AudioContextClass();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // Tạo hiệu ứng vang nhẹ ấm áp kiểu hộp nhạc (celesta reverb bus)
    const delay = audioCtx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.28, audioCtx.currentTime);

    const delayFilter = audioCtx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.setValueAtTime(1400, audioCtx.currentTime);

    const feedback = audioCtx.createGain();
    feedback.gain.setValueAtTime(0.24, audioCtx.currentTime);

    const wetGain = audioCtx.createGain();
    wetGain.gain.setValueAtTime(0.26, audioCtx.currentTime);

    reverbInput = audioCtx.createGain();
    reverbInput.gain.setValueAtTime(1.0, audioCtx.currentTime);

    reverbInput.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(delay);
    delayFilter.connect(wetGain);
    wetGain.connect(masterGain);

    return audioCtx;
  }

  function playMelodyNote(freq, startTime, durationSec) {
    if (!audioCtx || !masterGain || !freq) return;

    const noteDecay = Math.max(durationSec * 1.35, 0.7);
    const voiceFilter = audioCtx.createBiquadFilter();
    voiceFilter.type = "lowpass";
    voiceFilter.frequency.setValueAtTime(2800, startTime);

    const noteGain = audioCtx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(0.26, startTime + 0.015);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, startTime + noteDecay);

    // Âm cơ bản + 2 họa âm nhẹ mô phỏng hộp nhạc / celesta ấm áp
    const osc1 = audioCtx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, startTime);

    const osc2 = audioCtx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    const gain2 = audioCtx.createGain();
    gain2.gain.setValueAtTime(0.18, startTime);

    const osc3 = audioCtx.createOscillator();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 3, startTime);
    const gain3 = audioCtx.createGain();
    gain3.gain.setValueAtTime(0.05, startTime);
    gain3.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);

    osc1.connect(voiceFilter);
    osc2.connect(gain2);
    gain2.connect(voiceFilter);
    osc3.connect(gain3);
    gain3.connect(voiceFilter);

    voiceFilter.connect(noteGain);
    noteGain.connect(masterGain);
    if (reverbInput) {
      noteGain.connect(reverbInput);
    }

    const stopAt = startTime + noteDecay + 0.05;
    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  function playChordPad(noteNames, startTime, durationSec) {
    if (!audioCtx || !masterGain || !Array.isArray(noteNames) || !noteNames.length) return;

    const padFilter = audioCtx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(850, startTime);

    const padGain = audioCtx.createGain();
    const totalDur = Math.max(durationSec, 0.8);
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.045, startTime + 0.18);
    padGain.gain.setValueAtTime(0.045, Math.max(startTime + 0.2, startTime + totalDur - 0.35));
    padGain.gain.exponentialRampToValueAtTime(0.0005, startTime + totalDur + 0.25);

    padFilter.connect(padGain);
    padGain.connect(masterGain);
    if (reverbInput) {
      padGain.connect(reverbInput);
    }

    const stopAt = startTime + totalDur + 0.3;
    noteNames.forEach((name, idx) => {
      const freq = NOTES[name];
      if (!freq) return;
      const osc = audioCtx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      osc.connect(padFilter);
      osc.start(startTime);
      osc.stop(stopAt);
    });
  }

  function stopScheduler() {
    if (schedulerTimer) {
      clearInterval(schedulerTimer);
      schedulerTimer = null;
    }
  }

  function startScheduler() {
    stopScheduler();
    if (!audioCtx) return;

    if (nextNoteTime < audioCtx.currentTime - 0.1) {
      nextNoteTime = audioCtx.currentTime + 0.06;
    }

    const runLookahead = () => {
      if (!audioCtx || playbackState !== "playing" || usingCustomAudio) return;

      // Tránh dồn nốt khi tab vừa chuyển lại từ chế độ nền
      if (nextNoteTime < audioCtx.currentTime - 0.1) {
        nextNoteTime = audioCtx.currentTime + 0.05;
      }

      const scheduleAheadSec = 0.25;
      while (nextNoteTime < audioCtx.currentTime + scheduleAheadSec) {
        const track = PLAYLIST[trackIndex];
        const ev = track.events[eventIndex];

        if (ev) {
          const noteDur = ev.dur * track.beatSec;
          if (ev.note && NOTES[ev.note]) {
            playMelodyNote(NOTES[ev.note], nextNoteTime, noteDur);
          }
          if (ev.chord && CHORDS[ev.chord]) {
            const chordDur = (ev.chordDur || ev.dur) * track.beatSec;
            playChordPad(CHORDS[ev.chord], nextNoteTime, chordDur);
          }
          nextNoteTime += noteDur;
        }

        eventIndex += 1;
        if (eventIndex >= track.events.length) {
          eventIndex = 0;
          trackIndex = (trackIndex + 1) % PLAYLIST.length;
          renderDock();
        }
      }
    };

    runLookahead();
    schedulerTimer = setInterval(runLookahead, 100);
  }

  function fadeMasterVolume(target) {
    if (!audioCtx || !masterGain) return;
    masterGain.gain.setTargetAtTime(Math.max(target, 0.0001), audioCtx.currentTime, 0.15);
  }

  function detachUnlockListeners() {
    if (!unlockListenersAttached) return;
    unlockListenersAttached = false;
    document.removeEventListener("click", handleFirstInteraction, true);
    document.removeEventListener("touchend", handleFirstInteraction, true);
    document.removeEventListener("keydown", handleFirstInteraction, true);
  }

  function handleFirstInteraction(e) {
    // Không tự động toggle 2 lần nếu thao tác đầu tiên là bấm thẳng vào nút điều khiển nhạc
    if (e.target && typeof e.target.closest === "function" && e.target.closest(`#${DOCK_ID}`)) {
      return;
    }
    if (!isMounted || readMutedPreference()) {
      detachUnlockListeners();
      return;
    }
    startPlayback(true);
  }

  function attachUnlockListeners() {
    if (unlockListenersAttached) return;
    unlockListenersAttached = true;
    document.addEventListener("click", handleFirstInteraction, true);
    document.addEventListener("touchend", handleFirstInteraction, true);
    document.addEventListener("keydown", handleFirstInteraction, true);
  }

  function fallbackToSynthAndStart(fromUserGesture) {
    usingCustomAudio = false;
    if (audioElement) {
      audioElement.pause();
      audioElement = null;
    }
    startSynthPlayback(fromUserGesture);
  }

  function startSynthPlayback(fromUserGesture) {
    if (fromUserGesture) {
      unlockIosMediaChannel();
    }

    const ctx = ensureWebAudio();
    if (!ctx) {
      playbackState = "paused";
      renderDock();
      return;
    }

    if (fromUserGesture) {
      unlockWebAudioBuffer(ctx);
    }

    const onResumed = () => {
      if (!isMounted || readMutedPreference()) return;
      playbackState = "playing";
      fadeMasterVolume(getTargetVolume());
      nextNoteTime = ctx.currentTime + 0.06;
      startScheduler();
      detachUnlockListeners();
      renderDock();
    };

    if (ctx.state === "running") {
      onResumed();
      return;
    }

    // Gắn sẵn listener mở khóa NGAY LẬP TỨC (vì trên iOS/Android, ctx.resume() ngoài user gesture có thể treo mãi không resolve/reject)
    playbackState = "waiting";
    attachUnlockListeners();
    renderDock();

    const resumePromise = ctx.resume();
    if (resumePromise && typeof resumePromise.then === "function") {
      resumePromise
        .then(() => {
          if (ctx.state === "running") {
            onResumed();
          }
        })
        .catch(() => {
          playbackState = "waiting";
          attachUnlockListeners();
          renderDock();
        });
    }
  }

  function startCustomAudioPlayback(fromUserGesture) {
    if (fromUserGesture) {
      unlockIosMediaChannel();
    }
    if (!audioElement) {
      audioElement = new Audio(activeConfig.audioUrl);
      audioElement.setAttribute("playsinline", "");
      audioElement.loop = true;
      audioElement.volume = getTargetVolume();
      audioElement.addEventListener("error", () => {
        if (isMounted && usingCustomAudio) {
          fallbackToSynthAndStart(fromUserGesture);
        }
      });
    } else {
      audioElement.volume = getTargetVolume();
    }

    const playPromise = audioElement.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          playbackState = "playing";
          detachUnlockListeners();
          renderDock();
        })
        .catch(() => {
          playbackState = "waiting";
          attachUnlockListeners();
          renderDock();
        });
    } else {
      playbackState = "playing";
      detachUnlockListeners();
      renderDock();
    }
  }

  function startPlayback(fromUserGesture = false) {
    writeMutedPreference(false);
    if (activeConfig.audioUrl && String(activeConfig.audioUrl).trim().length > 0) {
      usingCustomAudio = true;
      startCustomAudioPlayback(fromUserGesture);
    } else {
      usingCustomAudio = false;
      startSynthPlayback(fromUserGesture);
    }
  }

  function pausePlayback(savePreference = true) {
    if (savePreference) {
      writeMutedPreference(true);
    }
    detachUnlockListeners();
    stopScheduler();

    if (usingCustomAudio && audioElement) {
      audioElement.pause();
    }
    if (audioCtx && masterGain) {
      fadeMasterVolume(0.0001);
      if (audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
    }

    playbackState = "paused";
    renderDock();
  }

  function toggle() {
    if (!isMounted) return;
    if (playbackState === "playing") {
      pausePlayback(true);
    } else {
      startPlayback(true);
    }
  }

  function nextTrack() {
    if (!isMounted || usingCustomAudio) return;
    trackIndex = (trackIndex + 1) % PLAYLIST.length;
    eventIndex = 0;
    if (audioCtx) {
      nextNoteTime = audioCtx.currentTime + 0.08;
    }
    if (playbackState !== "playing") {
      startPlayback(true);
    } else {
      renderDock();
    }
  }

  function renderDock() {
    if (!isMounted) return;
    let dock = document.getElementById(DOCK_ID);
    if (!dock) {
      dock = document.createElement("div");
      dock.id = DOCK_ID;
      document.body.appendChild(dock);
    }

    dock.className = `seasonal-music-dock${
      playbackState === "waiting" ? " is-waiting" : playbackState === "paused" ? " is-muted" : ""
    }`;

    const trackTitle = usingCustomAudio ? "Merry Christmas" : PLAYLIST[trackIndex].title;
    let statusLabel = trackTitle;
    if (playbackState === "waiting") {
      statusLabel = "Bật nhạc Noel";
    } else if (playbackState === "paused") {
      statusLabel = "Nhạc Noel: Tắt";
    }

    const iconHtml =
      playbackState === "playing"
        ? `<span class="music-eq-bars" aria-hidden="true">
             <span class="music-eq-bar"></span>
             <span class="music-eq-bar"></span>
             <span class="music-eq-bar"></span>
           </span>`
        : `<span class="music-note-icon" aria-hidden="true">${playbackState === "waiting" ? "♫" : "♪"}</span>`;

    const showNextBtn = playbackState === "playing" && !usingCustomAudio;

    dock.innerHTML = `
      <button
        type="button"
        data-music-toggle
        class="seasonal-music-btn"
        aria-label="${playbackState === "playing" ? "Tắt nhạc nền Giáng Sinh" : "Bật nhạc nền Giáng Sinh"}"
        title="${playbackState === "playing" ? `Đang phát: ${trackTitle} (Nhấn để tắt)` : "Nhấn để phát nhạc Giáng Sinh"}"
      >
        ${iconHtml}
        <span class="music-dock-label">${statusLabel}</span>
      </button>
      ${showNextBtn
        ? `<button
             type="button"
             data-music-next
             class="seasonal-music-next"
             aria-label="Chuyển bài nhạc Giáng Sinh tiếp theo"
             title="Chuyển giai điệu tiếp theo"
           >
             <svg viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5" aria-hidden="true">
               <path d="M4.5 4.75a.75.75 0 0 1 1.22-.58l6.25 5.25a.75.75 0 0 1 0 1.16l-6.25 5.25A.75.75 0 0 1 4.5 15.25V4.75ZM14.25 4.5a.75.75 0 0 1 .75.75v9.5a.75.75 0 0 1-1.5 0v-9.5a.75.75 0 0 1 .75-.75Z"/>
             </svg>
           </button>`
        : ""}
    `;

    const toggleBtn = dock.querySelector("[data-music-toggle]");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", toggle);
    }

    const nextBtn = dock.querySelector("[data-music-next]");
    if (nextBtn) {
      nextBtn.addEventListener("click", nextTrack);
    }
  }

  function mount(config) {
    unmount();
    if (config && config.enabled === false) return;

    activeConfig = {
      enabled: true,
      audioUrl: config?.audioUrl || "",
      volume: config?.volume ?? 0.24
    };
    isMounted = true;
    trackIndex = 0;
    eventIndex = 0;

    renderDock();

    if (readMutedPreference()) {
      playbackState = "paused";
      renderDock();
    } else {
      startPlayback();
    }
  }

  function unmount() {
    isMounted = false;
    detachUnlockListeners();
    stopScheduler();

    if (audioElement) {
      audioElement.pause();
      audioElement.src = "";
      audioElement = null;
    }

    if (audioCtx) {
      const ctxToClose = audioCtx;
      audioCtx = null;
      masterGain = null;
      reverbInput = null;
      ctxToClose.close().catch(() => {});
    }

    const dock = document.getElementById(DOCK_ID);
    if (dock) dock.remove();

    playbackState = "paused";
    usingCustomAudio = false;
  }

  window.BrightChessChristmasMusic = {
    mount,
    unmount,
    toggle,
    nextTrack,
    isPlaying: function () {
      return playbackState === "playing";
    }
  };
})();
