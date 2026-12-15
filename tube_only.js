(function () {
  const K_CONSTANT = 10;

  // Preserve original ZorMeLo Tube core handlers
  const _ch = {
    WORLD: ['GLOBAL CULTURAL BROADCAST', '5 Continental Cultural & Exhibition Network', 'Zero-disk WebP media stream • ISO 639 closed captions & 3-Pillar Exhibitions.'],
    AFRICA: ['AFRICA CONTINENTAL MESH', 'Pan-African Innovation, Heritage & Volta Telemetry', 'Live cultural exhibitions, indigenous science & regional broadcasts across Africa.'],
    ASIA: ['ASIA CONTINENTAL MESH', 'East & South Asian Robotics, Optics & Classical Archives', 'High-density edge telemetry, engineering lectures & cultural showcases.'],
    AMERICA: ['AMERICAS CONTINENTAL MESH', 'Orbital Spaceflight, Open-Source & Ecological Broadcasts', 'Live STEM broadcasts, aerospace archives & environmental telemetry.'],
    EUROPE: ['EUROPE CONTINENTAL MESH', 'Classical Symphonies, Physics Labs & Digital Standards', 'ISO standards dispatches, scientific archives & cultural exhibitions.']
  };
  const _pl = [
    ['PILLAR 1 • LIVE TELEMETRY & EDGE BROADCAST', 'Real-time 0.5c/lane WebP video & audio stream synchronized across CoRe7 nodes.'],
    ['PILLAR 2 • INTERACTIVE CULTURAL EXHIBITION', 'High-contrast archival showcase with ISO 639 multilingual closed captions.'],
    ['PILLAR 3 • DECENTRALIZED CREATOR VAULT', 'Zero-commission educational & documentary distribution with SHA-256 verification.']
  ];
  const _sp = [1.0, 1.25, 1.5, 2.0];
  let _p = 0;
  let _s = 0;
  let audioOnlyMode = false;
  let tubeTipsTotal = 0;
  let activeHall = 'STORYTELLING';
  let hallIndex = 0;
  let riddleRevealed = false;
  let beatTimer = null;
  let beatPlaying = false;
  let applauseCount = 0;
  let openMicRecorder = null;
  let openMicChunks = [];

  let tubeChapters = [
    { timeSec: 0, label: '00:00 — Opening Telemetry & Continental Intro' }
  ];

  const CULTURAL_HALLS = {
    STORYTELLING: {
      label: '📖 Storytelling',
      title: 'STORYTELLING HALL · ORAL TRADITIONS & WORLD FOLKLORE',
      items: [
        { head: 'Kwaku Ananse & The Pot of Wisdom', body: 'Ananse gathered all the wisdom in the world into a clay pot to hide atop a tall tree. When his young son pointed out a simpler way to tie the pot on his back, Ananse realized true wisdom cannot be hoarded by one person—it grows when shared across the community.' },
        { head: 'The Legend of the Volta River Ferryman', body: 'Along the banks of the Volta near South Dayi, an old ferryman taught travelers that patience and reading the river’s ripples always beat rushing against the tide.' },
        { head: 'The Blind Architect of Cordoba', body: 'Though unable to see the arches he designed, the master builder listened to the echo of every stone to craft a hall where a whisper at one end could be heard clearly at the other.' }
      ]
    },
    POETRY: {
      label: '✍️ Poetry Hall',
      title: 'POEM & POETRY HALL · SPOKEN WORD & RHYTHMIC VERSE',
      items: [
        { head: 'Dawn Over the Volta Hills', body: 'Mist rises silver from the valley floor,\nDrums wake the morning at the eastern door,\nOne pulse of light across the mountain crest,\nWhere wandering rivers find their quiet rest.' },
        { head: 'Code & Clay', body: 'From earthen hearth to silicon and glass,\nWe weave the future from the truths that pass;\nNo border bars a thought set free to fly,\nBeneath the canopy of one shared sky.' },
        { head: 'Stillness (Sonnet Fragment)', body: 'Let not the noise of hurried engines drown\nThe quiet voice that steadies hand and mind;\nFor every lasting tower in the town\nWas first in patient silence well-designed.' }
      ]
    },
    COMEDY: {
      label: '😂 Comedy Hall',
      title: 'COMEDY HALL · STAND-UP WIT & CLEAN HUMOR',
      items: [
        { head: 'The Wi-Fi Signal Workout', body: 'In some rooms, finding a 4G bar isn’t networking—it’s gymnastics! Left hand on the window frame, right foot on a chair, holding your breath until the message sends.' },
        { head: 'Auto-Correct Diplomacy', body: 'I typed "I am on my way to the summit" and my phone sent "I am on my way to the sandwich." Honestly, both meetings had the exact same agenda.' },
        { head: 'Programmer’s Sleep Schedule', body: 'A developer told his doctor he couldn’t sleep. The doctor asked, "Did you count sheep?" The developer replied, "I did, up to 255—then I overflowed back to zero!"' }
      ]
    },
    MUSIC: {
      label: '🎵 Music Hall',
      title: 'MUSIC HALL · LIVE RHYTHM SYNTH & ACOUSTIC STAGE',
      items: [
        { head: 'Highlife & Afrobeats Groove (112 BPM)', body: 'Tap "▶ Play Stage Beat" below to trigger a real-time Web Audio percussive & harmonic groove directly from your browser—zero audio files required!' },
        { head: 'Volta Choral & Drum Ensemble', body: 'Polyrhythmic bell patterns (gankogui) interlocking with deep bass drums and call-and-response vocal harmonies.' }
      ]
    },
    DANCING: {
      label: '💃 Dancing Hall',
      title: 'GLOBAL DANCING HALL · CHOREOGRAPHY & TEMPO STAGE',
      items: [
        { head: 'Adowa & Kpanlogo Heritage Showcase (Ghana)', body: 'Expressive hand gestures and footwork synchronized with master drummer calls—celebrating grace, storytelling through movement, and community joy.' },
        { head: 'Global Street & Contemporary Fusion', body: 'From Azonto footwork in Accra to Breakdance in New York and Salsa in Havana—use the 112 BPM Stage Beat to practice timing in real time.' }
      ]
    },
    FILM: {
      label: '🎬 Film Hall',
      title: 'GLOBAL FILM HALL · INDEPENDENT CINEMA & DOCUMENTARIES',
      items: [
        { head: 'Feature Screening: "Horizons of the Volta" (16:9 Cinema)', body: 'Load any local MP4/WebM film via "Load Broadcast" above or paste a direct stream URL below, then tap "🎬 Cinema 21:9" for widescreen theater framing.' },
        { head: 'Zero-Commission Film Distribution', body: 'Independent filmmakers premiere documentaries and short films with SHA-256 provenance and direct 0%-fee viewer support.' }
      ]
    },
    RIDDLES: {
      label: '🧩 Riddles Hall',
      title: 'RIDDLES HALL · AFRICAN & WORLD BRAIN TEASERS',
      items: [
        { head: 'Riddle #1 (Traditional Wisdom)', body: 'I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?', answer: 'A Map!' },
        { head: 'Riddle #2 (Nature & Light)', body: 'The more of me there is, the less you can see. What am I?', answer: 'Darkness!' },
        { head: 'Riddle #3 (Echoes)', body: 'I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?', answer: 'An Echo!' },
        { head: 'Riddle #4 (Time)', body: 'What can run but never walks, has a mouth but never talks, has a head but never weeps, and has a bed but never sleeps?', answer: 'A River!' }
      ]
    }
  };

  window.tubeSetChannel = k => {
    const d = _ch[k] || _ch.WORLD;
    const badge = document.getElementById('tubeChanBadge');
    const title = document.getElementById('tubeStageTitle');
    const desc = document.getElementById('tubeStageDesc');
    if (badge) badge.textContent = d[0];
    if (title) title.textContent = d[1];
    if (desc) desc.textContent = d[2];
  };

  window.tubeCyclePillar = () => {
    _p = (_p + 1) % 3;
    const num = document.getElementById('tubePillarNum');
    const title = document.getElementById('tubeStageTitle');
    const desc = document.getElementById('tubeStageDesc');
    if (num) num.textContent = _p + 1;
    if (title) title.textContent = _pl[_p][0];
    if (desc) desc.textContent = _pl[_p][1];
  };

  window.tubeCycleSpeed = () => {
    _s = (_s + 1) % 4;
    const v = document.getElementById('tubeVideoPlayer');
    if (v) v.playbackRate = _sp[_s];
    const lbl = document.getElementById('tubeSpeedLbl');
    if (lbl) lbl.textContent = _sp[_s].toFixed(2).replace('.00', '.0') + 'x';
  };

  window.tubeLoadMedia = f => {
    if (!f) return;
    const v = document.getElementById('tubeVideoPlayer');
    if (v) {
      v.src = URL.createObjectURL(f);
      v.style.display = audioOnlyMode ? 'none' : 'block';
      v.play();
    }
    const title = document.getElementById('tubeStageTitle');
    if (title) title.textContent = 'LIVE RAM BROADCAST: ' + f.name;
  };

  window.tubeToggleTheater = () => {
    const b = document.getElementById('tubeStageBody');
    if (b) b.style.padding = b.style.padding === '24px' ? '12px' : '24px';
  };

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  }

  function toggleStageBeat(btn) {
    if (beatPlaying) {
      beatPlaying = false;
      clearInterval(beatTimer);
      if (btn) btn.textContent = '▶ Play Stage Beat';
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      alert('Web Audio API unavailable in this browser.');
      return;
    }
    const ctx = new AudioCtx();
    const notes = [261.63, 329.63, 392.00, 523.25, 392.00, 329.63];
    let step = 0;
    beatPlaying = true;
    if (btn) btn.textContent = '⏹ Stop Beat (112 BPM)';

    beatTimer = setInterval(() => {
      if (!beatPlaying) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = step % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.23);
      step++;
    }, 268);
  }

  async function toggleOpenMic(btn) {
    const audioBox = document.getElementById('hallOpenMicPlayback');
    if (openMicRecorder && openMicRecorder.state === 'recording') {
      openMicRecorder.stop();
      btn.textContent = '🎙️ Open-Mic';
      btn.style.background = '#1e293b';
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      openMicChunks = [];
      openMicRecorder = new MediaRecorder(stream);
      openMicRecorder.ondataavailable = e => { if (e.data.size > 0) openMicChunks.push(e.data); };
      openMicRecorder.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        const blob = new Blob(openMicChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        if (audioBox) {
          audioBox.style.display = 'block';
          audioBox.innerHTML = `
            <div style="font-size:10px;color:#10b981;font-weight:700;margin-bottom:4px;">✔ LIVE OPEN-MIC RECORDING (${activeHall})</div>
            <audio controls src="${url}" style="width:100%;height:32px;"></audio>
            <a href="${url}" download="zormelo-tube-${activeHall.toLowerCase()}-${Date.now()}.webm" style="display:inline-block;margin-top:4px;font-size:10px;color:#38bdf8;font-weight:700;text-decoration:none;">⬇️ Download Audio Performance</a>
          `;
        }
      };
      openMicRecorder.start();
      btn.textContent = '⏹️ Stop Mic';
      btn.style.background = '#dc2626';
    } catch (e) {
      alert('Microphone permission required for Open-Mic stage: ' + e.message);
    }
  }

  function renderCulturalHall() {
    const stage = document.getElementById('tubeCulturalHallStage');
    if (!stage) return;
    const hall = CULTURAL_HALLS[activeHall] || CULTURAL_HALLS.STORYTELLING;
    const item = hall.items[hallIndex % hall.items.length];

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <span style="font-size:10px;font-weight:700;color:#fbbf24;">${hall.title}</span>
        <span style="font-size:9.5px;color:#10b981;">👏 ${applauseCount}/${K_CONSTANT} · ${(hallIndex % hall.items.length) + 1}/${hall.items.length}</span>
      </div>
      <div style="font-size:12.5px;font-weight:700;color:#f8fafc;margin-bottom:4px;">${item.head}</div>
      <div style="font-size:11px;color:#cbd5e1;white-space:pre-line;line-height:1.45;margin-bottom:8px;">${item.body}</div>
      ${item.answer ? `
        <div style="margin-bottom:8px;">
          <button type="button" id="hallRevealAnswerBtn" style="background:#065f46;color:#a7f3d0;border:1px solid #10b981;border-radius:6px;padding:4px 9px;font-size:10.5px;font-weight:700;">
            ${riddleRevealed ? '✅ Answer: ' + item.answer : '👁️ Reveal Riddle Answer'}
          </button>
        </div>
      ` : ''}
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        <button type="button" id="hallPrevBtn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:10px;font-weight:700;">◀</button>
        <button type="button" id="hallNextBtn" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:10px;font-weight:700;">▶</button>
        <button type="button" id="hallSpeakBtn" style="background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:10px;font-weight:700;">🔊 Narrate</button>
        <button type="button" id="hallOpenMicBtn" style="background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:10px;font-weight:700;">🎙️ Open-Mic</button>
        <button type="button" id="hallApplauseBtn" style="background:#1e293b;color:#10b981;border:1px solid #334155;border-radius:6px;padding:5px 7px;font-size:10px;font-weight:700;">👏 +1</button>
        ${(activeHall === 'MUSIC' || activeHall === 'DANCING') ? `<button type="button" id="hallBeatBtn" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:10px;font-weight:700;">${beatPlaying ? '⏹ Stop Beat' : '▶ Beat'}</button>` : ''}
        ${activeHall === 'FILM' ? `<button type="button" id="hallCinemaBtn" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:10px;font-weight:700;">🎬 21:9</button>` : ''}
        <button type="button" id="hallBroadcastBtn" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:5px 7px;font-size:10px;font-weight:700;">📡 Pulse</button>
        <button type="button" id="hallAddEntryBtn" style="margin-left:auto;background:#10b981;color:#042f2e;border:none;border-radius:6px;padding:5px 8px;font-size:10px;font-weight:700;">+ Perform</button>
      </div>
      <div id="hallOpenMicPlayback" style="display:none;margin-top:8px;padding-top:6px;border-top:1px solid #1e293b;"></div>
    `;

    const revBtn = document.getElementById('hallRevealAnswerBtn');
    if (revBtn) revBtn.onclick = () => { riddleRevealed = !riddleRevealed; renderCulturalHall(); };

    document.getElementById('hallPrevBtn').onclick = () => {
      riddleRevealed = false;
      hallIndex = (hallIndex - 1 + hall.items.length) % hall.items.length;
      renderCulturalHall();
    };
    document.getElementById('hallNextBtn').onclick = () => {
      riddleRevealed = false;
      hallIndex = (hallIndex + 1) % hall.items.length;
      renderCulturalHall();
    };
    document.getElementById('hallSpeakBtn').onclick = () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(`${item.head}. ${item.body}`));
      }
    };
    document.getElementById('hallOpenMicBtn').onclick = (e) => toggleOpenMic(e.currentTarget);
    document.getElementById('hallApplauseBtn').onclick = () => {
      applauseCount = (applauseCount % K_CONSTANT) + 1;
      if (navigator.vibrate) { try { navigator.vibrate([50, 30, 50]); } catch (e) {} }
      renderCulturalHall();
    };
    document.getElementById('hallBroadcastBtn').onclick = () => {
      sessionStorage.setItem('zormelo_pulse_pending_dispatch', `[TUBE ${hall.label.toUpperCase()}] ${item.head}: ${item.body.replace(/\n/g, ' ')}`);
      if (typeof window.openScreen === 'function') window.openScreen('pulse');
      else alert('Performance dispatched to ZorMeLo Pulse!');
    };

    const beatBtn = document.getElementById('hallBeatBtn');
    if (beatBtn) beatBtn.onclick = (e) => toggleStageBeat(e.currentTarget);

    const cinemaBtn = document.getElementById('hallCinemaBtn');
    if (cinemaBtn) {
      cinemaBtn.onclick = () => {
        const v = document.getElementById('tubeVideoPlayer');
        if (v) {
          v.style.aspectRatio = v.style.aspectRatio === '21 / 9' ? '16 / 9' : '21 / 9';
          v.style.objectFit = 'cover';
        }
        window.tubeToggleTheater();
      };
    }

    document.getElementById('hallAddEntryBtn').onclick = () => {
      const head = prompt(`Enter Title for ${hall.label}:`);
      if (!head) return;
      const body = prompt('Enter your Story, Poem, Joke, Riddle, or Performance Notes:');
      if (!body) return;
      const answer = activeHall === 'RIDDLES' ? prompt('Enter the Riddle Answer:') : null;
      hall.items.push({ head: head.trim(), body: body.trim(), answer: answer ? answer.trim() : undefined });
      hallIndex = hall.items.length - 1;
      riddleRevealed = false;
      renderCulturalHall();
    };
  }

  function renderTubeChapters() {
    const box = document.getElementById('tubeChaptersList');
    if (!box) return;
    box.innerHTML = tubeChapters.slice(0, K_CONSTANT).map((ch, idx) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;background:#020617;border-radius:7px;margin-bottom:4px;font-size:11px;">
        <span style="color:#e2e8f0;">${ch.label}</span>
        <button type="button" class="tube-seek-btn" data-sec="${ch.timeSec}" style="background:#0284c7;color:#fff;border:none;border-radius:5px;padding:3px 7px;font-size:10px;font-weight:700;">Jump #${idx + 1}</button>
      </div>
    `).join('');

    box.querySelectorAll('.tube-seek-btn').forEach(btn => {
      btn.onclick = () => {
        const v = document.getElementById('tubeVideoPlayer');
        const targetSec = parseFloat(btn.getAttribute('data-sec')) || 0;
        if (v && v.duration) {
          v.currentTime = Math.min(v.duration, targetSec);
          v.play();
        } else {
          alert(`Chapter marker ready at ${formatSec(targetSec)}. Load a video or stream URL to seek.`);
        }
      };
    });
  }

  function enhanceTubeUI() {
    const switchPillarBtn = Array.from(document.querySelectorAll('button')).find(
      b => b.textContent.includes('Switch Exhibition Pillar')
    );
    if (!switchPillarBtn || document.getElementById('tubeProSuite')) return;

    const cardHost = switchPillarBtn.closest('div[style*="border"]') || switchPillarBtn.parentElement;
    const suite = document.createElement('div');
    suite.id = 'tubeProSuite';
    suite.style.cssText = 'margin-top:10px;padding:12px;background:#0f172a;border:1px solid #1e293b;border-radius:12px;';
    suite.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:4px;">
        <span style="font-size:11px;font-weight:700;color:#38bdf8;">🎭 7 CULTURAL HALLS &amp; TUBE PRO STUDIO</span>
        <span id="tubeTipBadge" style="font-size:10.5px;font-weight:700;color:#10b981;">Creator Support: ₵0.00 (0% Fee)</span>
      </div>

      <div id="tubeHallSelector" style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px;">
        ${Object.entries(CULTURAL_HALLS).map(([key, val]) => `
          <button type="button" class="tube-hall-btn" data-hall="${key}" style="background:${key === activeHall ? '#0284c7' : '#1e293b'};color:${key === activeHall ? '#fff' : '#cbd5e1'};border:1px solid #334155;border-radius:7px;padding:6px 4px;font-size:10.5px;font-weight:700;">${val.label}</button>
        `).join('')}
      </div>

      <div id="tubeCulturalHallStage" style="background:#0b1324;border:1px solid #1e293b;border-radius:10px;padding:10px;margin-bottom:10px;"></div>

      <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
        <button type="button" id="tubeAudioOnlyBtn" style="flex:1;background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">🎧 Audio-Only: OFF</button>
        <button type="button" id="tubePipBtn" style="flex:1;background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">🖼️ Float PiP</button>
        <button type="button" id="tubeSaveOfflineBtn" style="flex:1;background:#1e293b;color:#10b981;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">⬇️ Save</button>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <input id="tubeStreamUrlInput" placeholder="Paste direct MP4 / WebM broadcast URL..." style="flex:1;background:#0b1324;color:#f8fafc;border:1px solid #334155;border-radius:8px;padding:7px 9px;font-size:11px;" />
        <button type="button" id="tubeLoadUrlBtn" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:7px 11px;font-size:11px;font-weight:700;">Stream</button>
      </div>

      <div style="display:flex;gap:6px;margin-bottom:8px;">
        <button type="button" id="tubeTip10Btn" style="flex:1;background:#065f46;color:#a7f3d0;border:1px solid #10b981;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">💸 Support Artist ₵10</button>
        <button type="button" id="tubeAddChapterBtn" style="flex:1;background:#1e293b;color:#fbbf24;border:1px solid #334155;border-radius:8px;padding:7px;font-size:11px;font-weight:700;">📑 +Chapter (Max ${K_CONSTANT})</button>
      </div>

      <div style="font-size:10px;color:#94a3b8;font-weight:700;margin-bottom:4px;">K=${K_CONSTANT} TIMESTAMPED CHAPTER INDEX:</div>
      <div id="tubeChaptersList" style="max-height:120px;overflow-y:auto;"></div>
    `;

    cardHost.parentElement.insertBefore(suite, cardHost.nextSibling);

    suite.querySelectorAll('.tube-hall-btn').forEach(btn => {
      btn.onclick = () => {
        activeHall = btn.getAttribute('data-hall');
        hallIndex = 0;
        riddleRevealed = false;
        suite.querySelectorAll('.tube-hall-btn').forEach(b => {
          const sel = b.getAttribute('data-hall') === activeHall;
          b.style.background = sel ? '#0284c7' : '#1e293b';
          b.style.color = sel ? '#fff' : '#cbd5e1';
        });
        renderCulturalHall();
      };
    });

    document.getElementById('tubeAudioOnlyBtn').onclick = (e) => {
      audioOnlyMode = !audioOnlyMode;
      const v = document.getElementById('tubeVideoPlayer');
      if (v && v.src) v.style.display = audioOnlyMode ? 'none' : 'block';
      e.currentTarget.textContent = audioOnlyMode ? '🎧 Audio-Only: ON (Data Saver)' : '🎧 Audio-Only: OFF';
      e.currentTarget.style.background = audioOnlyMode ? '#0284c7' : '#1e293b';
      e.currentTarget.style.color = audioOnlyMode ? '#fff' : '#38bdf8';
    };

    document.getElementById('tubePipBtn').onclick = async () => {
      const v = document.getElementById('tubeVideoPlayer');
      if (v && v.requestPictureInPicture && v.readyState >= 1) {
        try {
          if (document.pictureInPictureElement) await document.exitPictureInPicture();
          else await v.requestPictureInPicture();
        } catch (err) {
          alert('PiP requires an active playing video stream.');
        }
      } else {
        alert('Load a video broadcast first to float Picture-in-Picture.');
      }
    };

    document.getElementById('tubeSaveOfflineBtn').onclick = () => {
      const v = document.getElementById('tubeVideoPlayer');
      if (v && v.src) {
        const a = document.createElement('a');
        a.href = v.src;
        a.download = `zormelo-tube-broadcast-${Date.now()}.webm`;
        a.click();
      } else {
        alert('Load a local or direct stream video first to save offline.');
      }
    };

    document.getElementById('tubeLoadUrlBtn').onclick = () => {
      const url = document.getElementById('tubeStreamUrlInput').value.trim();
      if (!url) return;
      const v = document.getElementById('tubeVideoPlayer');
      if (v) {
        v.src = url;
        v.style.display = audioOnlyMode ? 'none' : 'block';
        v.play().catch(() => {});
      }
      const title = document.getElementById('tubeStageTitle');
      if (title) title.textContent = 'LIVE NETWORK STREAM: ' + url.slice(0, 42);
    };

    document.getElementById('tubeTip10Btn').onclick = () => {
      tubeTipsTotal += 10;
      if (navigator.vibrate) { try { navigator.vibrate([80, 40, 120]); } catch (e) {} }
      document.getElementById('tubeTipBadge').textContent = `Creator Support: ₵${tubeTipsTotal.toFixed(2)} (0% Fee)`;
    };

    document.getElementById('tubeAddChapterBtn').onclick = () => {
      if (tubeChapters.length >= K_CONSTANT) {
        alert(`Maximum K=${K_CONSTANT} chapters reached for this broadcast.`);
        return;
      }
      const v = document.getElementById('tubeVideoPlayer');
      const curSec = v ? v.currentTime : tubeChapters.length * 45;
      const note = prompt('Enter Chapter Title:', `Key Segment #${tubeChapters.length + 1}`);
      if (!note) return;
      tubeChapters.push({ timeSec: curSec, label: `${formatSec(curSec)} — ${note.trim()}` });
      renderTubeChapters();
    };

    renderCulturalHall();
    renderTubeChapters();
  }

  const obs = new MutationObserver(enhanceTubeUI);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  else document.addEventListener('DOMContentLoaded', () => obs.observe(document.body, { childList: true, subtree: true }));
})();
