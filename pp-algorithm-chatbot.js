// ============================================
// THE ALGORITHM - Chatbot v5.2
// The People's Professors
// Balanced: Zine-inspired, readable, fun
// ============================================

(function () {
  'use strict';

  // Emoji helper
  var E = {
    robot: String.fromCodePoint(0x1F916),
    hook: String.fromCodePoint(0x1F3A3),
    chunk: String.fromCodePoint(0x1F9E9),
    visual: String.fromCodePoint(0x1F441),
    engage: String.fromCodePoint(0x1F4AC),
    sequence: String.fromCodePoint(0x1F5FA),
    fire: String.fromCodePoint(0x1F525),
    sparkle: String.fromCodePoint(0x2728),
    brain: String.fromCodePoint(0x1F9E0),
    eyes: String.fromCodePoint(0x1F440),
    hundred: String.fromCodePoint(0x1F4AF),
    wave: String.fromCodePoint(0x1F44B),
    target: String.fromCodePoint(0x1F3AF),
    book: String.fromCodePoint(0x1F4DA),
    check: String.fromCodePoint(0x2705),
    star: String.fromCodePoint(0x2B50),
    cap: String.fromCodePoint(0x1F3AC),
    clock: String.fromCodePoint(0x23F1),
    point: String.fromCodePoint(0x1F449),
    party: String.fromCodePoint(0x1F389)
  };

  var CONFIG = {
    botName: 'The Algorithm',
    storageKey: 'pp_algorithm_v5',
    stickerStorageKey: 'pp_stickers_v19',
    robotImage: 'https://i.ibb.co/zWyx3d7b/Colorful-Bold-Retro-Yellow-Cute-Retro-You-Did-It-Motivational-Circle-Sticker-1.png'
  };

  // ================================
  // CONTENT DATABASE
  // ================================

  var CONTENT = {

    concepts: {
      algorithm: {
        keywords: ['algorithm', 'the algorithm', 'what is the algorithm'],
        response: function () {
          return E.robot + " <b>The Algorithm</b> is TikTok's recommendation system — it decides what shows up on your For You Page. For creators, it's basically the syllabus. These strategies evolved because the algorithm rewarded them.";
        }
      },

      nanoLearning: {
        keywords: ['nano-learning', 'nano learning', 'nanolearning', 'what is nano', 'microlearning'],
        response: function () {
          return E.clock + " <b>Nano-learning</b> is bite-sized learning — 60 seconds or less. The constraint forces clarity: one concept, one takeaway, maximum retention.";
        }
      },

      deliverable: {
        keywords: ['deliverable', 'final project', 'assignment', 'what am i making', 'script', '60 second'],
        response: function () {
          return E.target + " Your final deliverable is a <b>60-second nano-learning script</b> that addresses a real workplace gap and uses at least 3 of the strategies you're learning.";
        }
      },

      courseStructure: {
        keywords: ['course structure', 'how is this organized', 'see it', 'compare it', 'prove it', 'lesson structure'],
        response: function () {
          return E.sequence + " Each strategy follows the same pattern: <b>SEE IT</b> (watch creators), <b>COMPARE IT</b> (connect to research), <b>PROVE IT</b> (earn your sticker).";
        }
      },

      spotTheStrategy: {
        keywords: ['spot the strategy', 'game', 'how does the game work'],
        response: function () {
          return E.target + " <b>Spot the Strategy</b> is pattern recognition practice. You'll identify which strategies creators are using. Tip: most clips use <b>multiple strategies</b> — look for all of them!";
        }
      },

      rubric: {
        keywords: ['rubric', 'graded', 'score', 'what makes a good script', 'evaluated'],
        response: function () {
          return E.check + " Your script is scored on all five strategies. You need at least <b>3 applied well</b>: hook, chunking, visual attention, engagement, and sequencing.";
        }
      },

      toolkit: {
        keywords: ['toolkit', 'pdf', 'download', 'job aid', 'reference'],
        response: function () {
          return E.book + " The <b>Strategy Toolkit PDF</b> summarizes all five strategies with workplace examples. Download it to use after the course!";
        }
      },

      creators: {
        keywords: ['creator examples', 'who are the creators', 'barista', 'knitter', 'mechanic'],
        response: function () {
          return E.star + " You'll meet creators from all walks of life: baristas, knitters, mechanics, gamers, makeup artists. None have ID training — but they all teach effectively!";
        }
      },

      research: {
        keywords: ['research', 'evidence', 'theory', 'science'],
        response: function () {
          return E.book + " This course is built on <b>Mayer's Multimedia Principles</b>, <b>Merrill's First Principles</b>, and <b>Vygotsky's scaffolding</b>. The strategies aren't just trends — they're backed by learning science.";
        }
      }
    },

    strategies: {
      hook: {
        name: 'Hook',
        keywords: ['hook'],
        response: function () {
          return E.hook + " A <b>hook</b> is the first 1-3 seconds that grabs attention. It creates an open loop — viewers need to know what happens next. If you haven't hooked them by second 3, they're scrolling.";
        }
      },
      chunking: {
        name: 'Chunking',
        keywords: ['chunk', 'chunking'],
        response: function () {
          return E.chunk + " <b>Chunking</b> means breaking content into digestible pieces. Your brain holds 3-5 items at once — chunking respects that limit so learning actually sticks.";
        }
      },
      visual: {
        name: 'Visual Attention',
        keywords: ['visual', 'attention', 'visuals'],
        response: function () {
          return E.visual + " <b>Visual attention</b> is about what viewers see. Key principle: visuals should <b>reinforce, not repeat</b> what you're saying. That's Mayer's redundancy principle.";
        }
      },
      engagement: {
        name: 'Engagement',
        keywords: ['engagement', 'engage', 'cta', 'call to action'],
        response: function () {
          return E.engage + " <b>Engagement strategies</b> turn passive watching into active learning. The best CTAs are specific and doable — not just \"like and subscribe.\"";
        }
      },
      sequencing: {
        name: 'Sequencing',
        keywords: ['sequencing', 'sequence', 'series'],
        response: function () {
          return E.sequence + " <b>Sequencing</b> is the art of content that stands alone AND connects to something bigger. Think Vygotsky's scaffolding — training wheels for concepts.";
        }
      }
    },

    lessons: {
      'intro': {
        greeting: function () { return E.wave + " Welcome! I'm <b>The Algorithm</b> — your guide to how creators teach. You'll learn 5 strategies and build a 60-second script. Let's go " + E.fire; }
      },
      'hook': {
        greeting: function () { return E.hook + " The Hook lesson! This is where the magic starts — the first 3 seconds make or break everything."; }
      },
      'chunking': {
        greeting: function () { return E.chunk + " Chunking! This is why creators teach complex skills in 60 seconds. One concept at a time."; }
      },
      'visual': {
        greeting: function () { return E.visual + " Visual Attention! Remember: visuals <b>reinforce</b>, they don't repeat."; }
      },
      'engagement': {
        greeting: function () { return E.engage + " Engagement! Time to turn passive viewers into active learners."; }
      },
      'sequencing': {
        greeting: function () { return E.sequence + " Sequencing! Content that works alone but builds to something bigger."; }
      },
      'spot': {
        greeting: function () { return E.target + " Spot the Strategy! Look for <b>multiple strategies</b> in each scenario — don't stop at the obvious one."; }
      },
      'script': {
        greeting: function () { return E.cap + " Script time! Address a real workplace gap and use at least 3 strategies."; }
      },
      'default': {
        greeting: function () { return E.wave + " Hey! I'm <b>The Algorithm</b>. Ask me about the 5 strategies, your final script, or the research behind this course " + E.sparkle; }
      }
    },

    suggestions: {
      general: ["What's the final project?", "How does the game work?", "Tell me about the research"],
      intro: ["What's the final project?", "How is this organized?", "What is nano-learning?"],
      spot: ["Tips for the game?", "Multiple strategies?", "What's a hook?"],
      script: ["What makes a good script?", "How am I evaluated?", "What's the toolkit?"]
    },

    encouragement: [
      function () { return E.sparkle + " You're learning to see teaching everywhere — that's a superpower!"; },
      function () { return E.star + " You're already ahead of most IDs. Keep going!"; }
    ]
  };

  // ================================
  // STYLES - Zine-inspired but clean
  // ================================

  var css = [
    "@import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Permanent+Marker&display=swap');",

    // Container
    ".pp-algo { position: fixed; bottom: 24px; right: 24px; z-index: 99997; font-family: 'Courier Prime', monospace; }",

    // Floating button - keeps the sticker personality
    ".pp-algo-btn { width: 60px; height: 60px; border-radius: 50%; background: #FFE566; border: 3px solid #1a1a1a; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; box-shadow: 3px 3px 0 #ff6b9d; }",
    ".pp-algo-btn:hover { transform: scale(1.08) translateY(-2px); box-shadow: 4px 5px 0 #ff6b9d; }",
    ".pp-algo-btn img { width: 42px; height: 42px; }",
    ".pp-algo-btn-dot { position: absolute; top: -3px; right: -3px; width: 14px; height: 14px; background: #ff6b9d; border-radius: 50%; border: 2px solid #FFE566; animation: ppPulse 2s ease-in-out infinite; }",
    ".pp-algo.has-interacted .pp-algo-btn-dot { display: none; }",
    "@keyframes ppPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.15); } }",

    // Panel - clean with just a hint of zine
    ".pp-algo-panel { position: absolute; bottom: 0; right: 0; width: 370px; max-height: 500px; background: #f5f0e6; border: 2px solid #1a1a1a; box-shadow: 4px 4px 0 rgba(0,0,0,0.1); display: none; flex-direction: column; overflow: hidden; }",
    ".pp-algo.open .pp-algo-btn { display: none; }",
    ".pp-algo.open .pp-algo-panel { display: flex; }",

    // Header - yellow with marker title
    ".pp-algo-header { padding: 14px 16px; background: #FFE566; border-bottom: 2px dashed #1a1a1a; display: flex; align-items: center; justify-content: space-between; }",
    ".pp-algo-header-left { display: flex; align-items: center; gap: 12px; }",
    ".pp-algo-header-avatar { width: 36px; height: 36px; }",
    ".pp-algo-header-title { font-family: 'Permanent Marker', cursive; font-size: 1.25rem; color: #1a1a1a; }",
    ".pp-algo-header-actions { display: flex; align-items: center; gap: 8px; }",
    ".pp-algo-header-btn { background: none; border: none; font-size: 0.8rem; color: #666; cursor: pointer; padding: 4px 10px; border-radius: 4px; font-family: 'Courier Prime', monospace; }",
    ".pp-algo-header-btn:hover { background: rgba(0,0,0,0.08); color: #1a1a1a; }",
    ".pp-algo-close { font-size: 1.4rem; font-family: Arial, sans-serif; }",

    // Messages area
    ".pp-algo-messages { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; background: #f5f0e6; min-height: 180px; max-height: 280px; }",
    ".pp-algo-messages::-webkit-scrollbar { width: 0; }",

    // Message bubbles
    ".pp-algo-msg { max-width: 88%; padding: 12px 16px; font-size: 1.1rem; line-height: 1.55; }",
    ".pp-algo-msg.bot { background: white; border: 2px solid #1a1a1a; align-self: flex-start; }",
    ".pp-algo-msg.user { background: #ff6b9d; color: white; align-self: flex-end; border: none; }",
    ".pp-algo-msg b { font-weight: 700; }",

    // Suggestions - dashed border nod to zine
    ".pp-algo-chips { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 14px; background: #f5f0e6; border-top: 2px dashed #ccc; }",
    ".pp-algo-chip { font-family: 'Courier Prime', monospace; font-size: 0.95rem; padding: 8px 14px; background: white; border: 2px dashed #999; cursor: pointer; transition: all 0.15s; }",
    ".pp-algo-chip:hover { border-color: #ff6b9d; border-style: solid; background: #fff5f8; color: #ff6b9d; }",

    // Input area
    ".pp-algo-input-row { display: flex; gap: 10px; padding: 14px; background: #f5f0e6; border-top: 2px dashed #ccc; }",
    ".pp-algo-input { flex: 1; font-family: 'Courier Prime', monospace; font-size: 1.05rem; padding: 10px 14px; border: 2px solid #1a1a1a; background: white; outline: none; }",
    ".pp-algo-input:focus { border-color: #ff6b9d; }",
    ".pp-algo-input::placeholder { color: #999; }",
    ".pp-algo-send { font-family: 'Courier Prime', monospace; font-size: 1rem; font-weight: 700; padding: 10px 18px; background: #ff6b9d; color: white; border: none; cursor: pointer; transition: background 0.15s; }",
    ".pp-algo-send:hover { background: #ff5288; }",

    // Typing indicator
    ".pp-algo-typing { display: flex; gap: 5px; padding: 12px 16px; background: white; border: 2px solid #1a1a1a; align-self: flex-start; }",
    ".pp-algo-typing span { width: 6px; height: 6px; background: #999; border-radius: 50%; animation: ppTyping 1.4s ease-in-out infinite; }",
    ".pp-algo-typing span:nth-child(2) { animation-delay: 0.2s; }",
    ".pp-algo-typing span:nth-child(3) { animation-delay: 0.4s; }",
    "@keyframes ppTyping { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-4px); } }",

    // Mobile
    "@media (max-width: 420px) { .pp-algo { bottom: 16px; right: 16px; } .pp-algo-panel { width: calc(100vw - 32px); } }"
  ].join('\n');

  // ================================
  // HELPERS
  // ================================

  function getCurrentLesson() {
    var h1 = document.querySelector('h1');
    var text = (document.title + ' ' + (h1 ? h1.innerText : '')).toLowerCase();
    if (text.includes('hook')) return 'hook';
    if (text.includes('chunk')) return 'chunking';
    if (text.includes('visual')) return 'visual';
    if (text.includes('engag')) return 'engagement';
    if (text.includes('sequenc')) return 'sequencing';
    if (text.includes('spot') && text.includes('strateg')) return 'spot';
    if (text.includes('script') || text.includes('template')) return 'script';
    if (text.includes('intro') || text.includes('welcome')) return 'intro';
    return 'default';
  }

  function evalContent(item) { return typeof item === 'function' ? item() : item; }
  function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  // ================================
  // RESPONSE LOGIC
  // ================================

  function generateResponse(input) {
    var q = input.toLowerCase().trim();

    // Check concepts
    for (var key in CONTENT.concepts) {
      var c = CONTENT.concepts[key];
      for (var i = 0; i < c.keywords.length; i++) {
        if (q.includes(c.keywords[i])) return evalContent(c.response);
      }
    }

    // Check strategies
    for (var key in CONTENT.strategies) {
      var s = CONTENT.strategies[key];
      for (var i = 0; i < s.keywords.length; i++) {
        if (q.includes(s.keywords[i])) return evalContent(s.response);
      }
    }

    // Fun responses
    if (q.includes('ice') && q.includes('melt')) return E.fire + " Most definitely.";
    if (q.includes('thank')) return E.sparkle + " You're welcome! Now go make something great.";
    if (q.includes('hello') || q.includes('hi ') || q.includes('hey')) return E.wave + " Hey! What can I help with?";
    if (q.includes('stuck') || q.includes('confused') || q.includes('help')) return evalContent(randomFrom(CONTENT.encouragement));

    // Random fun questions (check BEFORE general affection responses)
    if (q.includes('best snack') || q.includes('favorite snack') || q.includes('favourite snack')) {
      return E.fire + " Hot take: anything you can eat while learning counts as a study snack. But cheese crackers hit different.";
    }
    if (q.includes('favorite color') || q.includes('favourite colour') || q.includes('favorite colour')) {
      return E.sparkle + " Pink. Obviously. " + E.point;
    }
    if (q.includes('you real') || q.includes('you ai') || q.includes('you a bot') || q.includes('a robot') || q.includes('are you human')) {
      return E.robot + " I'm The Algorithm — part bot, part learning hype machine, 100% here to help you make nano-learning magic.";
    }
    if (q.includes('joke') || q.includes('funny')) {
      return E.eyes + " Why did the instructional designer cross the road? To chunk the journey into manageable steps.";
    }
    if (q.includes('motivate') || q.includes('encourage') || q.includes('can\'t do') || q.includes('cant do') || q.includes('give up') || q.includes('believe in me')) {
      return E.fire + " Yes you CAN. Creators with zero training teach millions every day. You've got actual skills AND you're learning the science. You're unstoppable.";
    }

    // Affection responses (after specific phrases)
    if (q.includes('love you') || q.includes('ily')) {
      return E.sparkle + " Aww, stop it! But also... don't stop. I'm here for you! " + E.hundred;
    }
    if (q.includes('the best') || q.includes('you rock') || q.includes('amazing')) {
      return E.party + " You're making me blush! Now let's channel that energy into your script " + E.fire;
    }

    // Should/would/could catch-all for random questions
    if (q.includes('should i') || q.includes('would you') || q.includes('could i')) {
      var funAnswers = [
        E.fire + " Most definitely.",
        E.hundred + " Absolutely, no notes.",
        E.sparkle + " The algorithm says yes.",
        E.check + " 100%. Main character energy."
      ];
      return randomFrom(funAnswers);
    }
    if (q.includes('tip') && (q.includes('game') || q.includes('spot'))) {
      return E.target + " Game tip: Most scenarios use multiple strategies. Don't stop at the obvious one!";
    }
    if (q.includes('multiple') && q.includes('strateg')) {
      return E.brain + " Yes! Most clips use multiple strategies at once. A video might hook, chunk, AND engage all in 60 seconds.";
    }

    // Fallback
    return E.eyes + " Hmm, not sure about that one. Try asking about the 5 strategies, your final script, or how the game works!";
  }

  // ================================
  // UI FUNCTIONS
  // ================================

  function toggle() {
    var w = document.getElementById('ppAlgo');
    w.classList.toggle('open');
    if (w.classList.contains('open')) {
      w.classList.add('has-interacted');
      var msgs = document.getElementById('ppAlgoMsgs');
      if (!msgs.children.length) {
        setTimeout(function () {
          var lesson = getCurrentLesson();
          addBot(evalContent(CONTENT.lessons[lesson]?.greeting || CONTENT.lessons.default.greeting));
        }, 200);
      }
    }
  }

  function addBot(html) {
    var msgs = document.getElementById('ppAlgoMsgs');
    var div = document.createElement('div');
    div.className = 'pp-algo-msg bot';
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addUser(text) {
    var msgs = document.getElementById('ppAlgoMsgs');
    var div = document.createElement('div');
    div.className = 'pp-algo-msg user';
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    var msgs = document.getElementById('ppAlgoMsgs');
    var div = document.createElement('div');
    div.className = 'pp-algo-typing';
    div.id = 'ppTyping';
    div.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function hideTyping() {
    var t = document.getElementById('ppTyping');
    if (t) t.remove();
  }

  function send() {
    var input = document.getElementById('ppAlgoInput');
    var text = input.value.trim();
    if (!text) return;
    addUser(text);
    input.value = '';
    setTimeout(showTyping, 150);
    setTimeout(function () {
      hideTyping();
      addBot(generateResponse(text));
    }, 500 + Math.random() * 300);
  }

  function suggest(text) {
    addUser(text);
    setTimeout(showTyping, 150);
    setTimeout(function () {
      hideTyping();
      addBot(generateResponse(text));
    }, 400);
  }

  function clear() {
    var msgs = document.getElementById('ppAlgoMsgs');
    msgs.innerHTML = '';
    setTimeout(function () {
      var lesson = getCurrentLesson();
      addBot(evalContent(CONTENT.lessons[lesson]?.greeting || CONTENT.lessons.default.greeting));
    }, 150);
  }

  function updateChips() {
    var container = document.getElementById('ppAlgoChips');
    var lesson = getCurrentLesson();
    var chips = CONTENT.suggestions[lesson] || CONTENT.suggestions.general;
    container.innerHTML = '';
    chips.forEach(function (text) {
      var btn = document.createElement('button');
      btn.className = 'pp-algo-chip';
      btn.textContent = text;
      btn.onclick = function () { suggest(text); };
      container.appendChild(btn);
    });
  }

  // ================================
  // INIT
  // ================================

  function init() {
    if (document.getElementById('ppAlgo')) return;

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var widget = document.createElement('div');
    widget.id = 'ppAlgo';
    widget.className = 'pp-algo';

    // Button
    var btn = document.createElement('div');
    btn.className = 'pp-algo-btn';
    btn.onclick = toggle;
    var dot = document.createElement('div');
    dot.className = 'pp-algo-btn-dot';
    btn.appendChild(dot);
    var img = document.createElement('img');
    img.src = CONFIG.robotImage;
    img.alt = 'Chat';
    btn.appendChild(img);
    widget.appendChild(btn);

    // Panel
    var panel = document.createElement('div');
    panel.className = 'pp-algo-panel';

    // Header
    var header = document.createElement('div');
    header.className = 'pp-algo-header';
    var headerLeft = document.createElement('div');
    headerLeft.className = 'pp-algo-header-left';
    var avatar = document.createElement('img');
    avatar.className = 'pp-algo-header-avatar';
    avatar.src = CONFIG.robotImage;
    headerLeft.appendChild(avatar);
    var title = document.createElement('span');
    title.className = 'pp-algo-header-title';
    title.textContent = 'The Algorithm';
    headerLeft.appendChild(title);
    header.appendChild(headerLeft);

    var actions = document.createElement('div');
    actions.className = 'pp-algo-header-actions';
    var clearBtn = document.createElement('button');
    clearBtn.className = 'pp-algo-header-btn';
    clearBtn.textContent = 'Clear';
    clearBtn.onclick = clear;
    actions.appendChild(clearBtn);
    var closeBtn = document.createElement('button');
    closeBtn.className = 'pp-algo-header-btn pp-algo-close';
    closeBtn.textContent = '×';
    closeBtn.onclick = toggle;
    actions.appendChild(closeBtn);
    header.appendChild(actions);
    panel.appendChild(header);

    // Messages
    var msgs = document.createElement('div');
    msgs.className = 'pp-algo-messages';
    msgs.id = 'ppAlgoMsgs';
    panel.appendChild(msgs);

    // Suggestions
    var chips = document.createElement('div');
    chips.className = 'pp-algo-chips';
    chips.id = 'ppAlgoChips';
    panel.appendChild(chips);

    // Input
    var inputRow = document.createElement('div');
    inputRow.className = 'pp-algo-input-row';
    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'pp-algo-input';
    input.id = 'ppAlgoInput';
    input.placeholder = 'Ask me anything...';
    input.onkeypress = function (e) { if (e.key === 'Enter') send(); };
    inputRow.appendChild(input);
    var sendBtn = document.createElement('button');
    sendBtn.className = 'pp-algo-send';
    sendBtn.textContent = 'Send';
    sendBtn.onclick = send;
    inputRow.appendChild(sendBtn);
    panel.appendChild(inputRow);

    widget.appendChild(panel);
    document.body.appendChild(widget);

    updateChips();
    console.log('The Algorithm v5.2 loaded (balanced + readable)');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-check for Rise
  var checks = 0;
  var interval = setInterval(function () {
    checks++;
    if (!document.getElementById('ppAlgo')) init();
    if (checks > 15) clearInterval(interval);
  }, 1000);

})();
