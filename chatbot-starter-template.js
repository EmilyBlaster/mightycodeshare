// ============================================
// MIGHTY RISE CHATBOT - STARTER TEMPLATE v2
// A customizable helper bot for your Rise course
// No AI/API required - runs entirely in the browser
// ============================================
// 
// HOW TO USE THIS TEMPLATE:
// 1. Search for "EDIT HERE" to find all customizable sections
// 2. Replace placeholder content with your own
// 3. Paste the final code into Mighty's custom code block
// 4. Test and adjust!
//
// Estimated setup time: 15-30 minutes for basic version
// ============================================

(function () {
  'use strict';

  // ================================
  // EDIT HERE: EMOJI SHORTCUTS
  // ================================
  // These create easy shortcuts for emojis used throughout.
  // Add or remove based on what fits your content!
  // Find emoji codes at: https://unicode.org/emoji/charts/full-emoji-list.html

  var E = {
    // Bot personality
    robot: String.fromCodePoint(0x1F916),     // 🤖 robot face
    sparkle: String.fromCodePoint(0x2728),    // ✨ sparkles
    wave: String.fromCodePoint(0x1F44B),      // 👋 wave

    // Positive/encouragement
    fire: String.fromCodePoint(0x1F525),      // 🔥 fire
    star: String.fromCodePoint(0x2B50),       // ⭐ star
    check: String.fromCodePoint(0x2705),      // ✅ check mark
    hundred: String.fromCodePoint(0x1F4AF),   // 💯 100
    party: String.fromCodePoint(0x1F389),     // 🎉 party
    rocket: String.fromCodePoint(0x1F680),    // 🚀 rocket
    clap: String.fromCodePoint(0x1F44F),      // 👏 clapping

    // Informational
    bulb: String.fromCodePoint(0x1F4A1),      // 💡 light bulb
    point: String.fromCodePoint(0x1F449),     // 👉 pointing right
    brain: String.fromCodePoint(0x1F9E0),     // 🧠 brain
    book: String.fromCodePoint(0x1F4DA),      // 📚 books
    eyes: String.fromCodePoint(0x1F440),      // 👀 eyes
    target: String.fromCodePoint(0x1F3AF),    // 🎯 target
    clock: String.fromCodePoint(0x23F1),      // ⏱ stopwatch

    // Add your own!
    // example: String.fromCodePoint(0x1F600), // 😀 grinning face
  };

  // ================================
  // EDIT HERE: BOT CONFIGURATION
  // ================================
  // Change these to match your bot's personality and your course

  var CONFIG = {
    botName: 'Helper Bot',              // What your bot is called
    accentColor: '#ff6b9d',             // Main color (buttons, user messages)
    headerColor: '#FFE566',             // Header background color
    storageKey: 'my_chatbot_v1',        // Unique key (change if using multiple bots)
    
    // AVATAR OPTIONS - Pick ONE:
    // Option A: Use an emoji
    avatarEmoji: E.robot,
    
    // Option B: Use a custom image (uncomment and add your URL)
    // avatarImage: 'https://your-image-url.com/avatar.png',
  };

  // ================================
  // EDIT HERE: YOUR CONTENT
  // ================================
  // This is where all your bot's knowledge lives!

  var CONTENT = {

    // --------------------------------
    // TOPICS: Main subjects your bot knows about
    // --------------------------------
    // Structure:
    //   topicId: {
    //     keywords: ['words', 'that', 'trigger', 'this', 'response'],
    //     response: function() { return "What the bot says"; }
    //   }
    //
    // Tips:
    // - Use lowercase for all keywords
    // - Include common misspellings or variations
    // - Use E.emoji for emoji
    // - Use <b>text</b> for bold

    topics: {

      // EXAMPLE TOPIC 1: Replace with your own!
      exampleTopic1: {
        keywords: ['topic one', 'first topic', 'example 1'],
        response: function () {
          return E.bulb + " <b>Topic One</b> is all about... [your explanation here]. The key thing to remember is this important point.";
        }
      },

      // EXAMPLE TOPIC 2: Replace with your own!
      exampleTopic2: {
        keywords: ['topic two', 'second topic', 'example 2'],
        response: function () {
          return E.brain + " Great question! <b>Topic Two</b> works like this... [your explanation].";
        }
      },

      // EXAMPLE TOPIC 3: Replace with your own!
      exampleTopic3: {
        keywords: ['topic three', 'third topic', 'example 3'],
        response: function () {
          return E.star + " <b>Topic Three</b> is where things get interesting! [your content here].";
        }
      },

      // ADD MORE TOPICS: Copy the structure above!
      // yourNewTopic: {
      //   keywords: ['keyword1', 'keyword2'],
      //   response: function() { return "Your response here"; }
      // },

    },

    // --------------------------------
    // LESSON GREETINGS: Context-aware welcome messages
    // --------------------------------
    // The bot detects which lesson the learner is on based on page title/headings

    lessons: {
      // When page contains "introduction" or "welcome"
      intro: {
        keywords: ['introduction', 'welcome', 'getting started'],
        greeting: function () { return E.wave + " Welcome! I'm <b>" + CONFIG.botName + "</b> — I'll be here to help throughout this course. Ask me anything! " + E.sparkle; }
      },

      // Example: Lesson 1
      lesson1: {
        keywords: ['lesson 1', 'module 1', 'chapter 1'],
        greeting: function () { return E.fire + " Lesson 1! This is where we cover the foundations. Let me know if you have questions!"; }
      },

      // Example: Lesson 2
      lesson2: {
        keywords: ['lesson 2', 'module 2', 'chapter 2'],
        greeting: function () { return E.rocket + " You made it to Lesson 2! Things are about to get interesting."; }
      },

      // Default greeting (when no specific lesson is detected)
      default: {
        keywords: [],
        greeting: function () { return E.wave + " Hey! I'm <b>" + CONFIG.botName + "</b>. How can I help? " + E.sparkle; }
      }

      // Add more lessons as needed!
    },

    // --------------------------------
    // SUGGESTIONS: Quick-reply buttons
    // --------------------------------
    // You can have different suggestions per lesson context!
    // Use 'general' as the fallback

    suggestions: {
      general: [
        "What is this about?",
        "Give me a tip",
        "I'm stuck!"
      ],
      intro: [
        "What will I learn?",
        "How is this organized?",
        "Give me a tip"
      ],
      lesson1: [
        "Explain Topic One",
        "Give me a tip",
        "I'm stuck!"
      ]
      // Add more per-lesson suggestions as needed
    },

    // --------------------------------
    // ENCOURAGEMENT: Motivational responses
    // --------------------------------
    // Shown when someone says they're stuck, confused, struggling, etc.

    encouragement: [
      function () { return E.sparkle + " You've got this! Learning takes time, and you're doing great."; },
      function () { return E.rocket + " Struggling means you're pushing yourself — that's where growth happens!"; },
      function () { return E.fire + " The fact that you're here and trying puts you ahead. Keep going!"; },
      // Add more encouragement here!
    ],

    // --------------------------------
    // FUN RESPONSES: Personality & Easter eggs
    // --------------------------------
    // These make your bot feel more human and fun!
    // Add or remove based on your course's tone

    funResponses: {
      // Greetings
      hello: {
        keywords: ['hello', 'hi ', 'hey'],
        response: function () { return E.wave + " Hey! What can I help with?"; }
      },
      thanks: {
        keywords: ['thank'],
        response: function () { return E.sparkle + " You're welcome! Now go make something great."; }
      },

      // Affection (optional - remove if too casual for your course)
      love: {
        keywords: ['love you', 'ily'],
        response: function () { return E.sparkle + " Aww, stop it! But also... don't stop. I'm here for you! " + E.hundred; }
      },
      best: {
        keywords: ['the best', 'you rock', 'amazing'],
        response: function () { return E.party + " You're making me blush! Now let's channel that energy into learning " + E.fire; }
      },

      // Identity questions
      whoAreYou: {
        keywords: ['you real', 'you ai', 'you a bot', 'are you human'],
        response: function () { return E.robot + " I'm " + CONFIG.botName + " — part bot, part learning helper, 100% here to help you succeed."; }
      },

      // Fun stuff (optional)
      joke: {
        keywords: ['joke', 'funny'],
        response: function () { return E.eyes + " Why did the learner cross the road? To get to the next module! ...I'll see myself out."; }
      },

      // Add your own easter eggs!
    },

    // --------------------------------
    // FALLBACK RESPONSES
    // --------------------------------
    // Shown when no keywords match

    fallbacks: [
      function () { return E.eyes + " Hmm, not sure about that one. Try asking about one of the main topics!"; },
      function () { return E.bulb + " I didn't quite catch that. Try rephrasing, or click a suggestion below!"; },
    ],

    // --------------------------------
    // ABOUT/HELP RESPONSE
    // --------------------------------

    about: function () {
      return E.robot + " I'm <b>" + CONFIG.botName + "</b>! I can help you with:" +
        "<br>• Topic One" +
        "<br>• Topic Two" +
        "<br>• Topic Three" +
        "<br>Just ask a question or click a suggestion! " + E.fire;
    }

  };

  // ============================================================
  // ============================================================
  //
  //   EVERYTHING BELOW THIS LINE IS THE "ENGINE"
  //   You probably don't need to edit it unless you want to
  //   change how the bot looks or behaves!
  //
  // ============================================================
  // ============================================================

  // ================================
  // STYLES
  // ================================

  var css = [
    "@import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Permanent+Marker&display=swap');",

    // Container
    ".chatbot-widget { position: fixed; bottom: 24px; right: 24px; z-index: 99997; font-family: 'Courier Prime', monospace; }",

    // Floating button
    ".chatbot-btn { width: 60px; height: 60px; border-radius: 50%; background: " + CONFIG.headerColor + "; border: 3px solid #1a1a1a; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; box-shadow: 3px 3px 0 " + CONFIG.accentColor + "; }",
    ".chatbot-btn:hover { transform: scale(1.08) translateY(-2px); box-shadow: 4px 5px 0 " + CONFIG.accentColor + "; }",
    ".chatbot-btn img { width: 42px; height: 42px; }",
    ".chatbot-btn-emoji { font-size: 2rem; }",
    ".chatbot-btn-dot { position: absolute; top: -3px; right: -3px; width: 14px; height: 14px; background: " + CONFIG.accentColor + "; border-radius: 50%; border: 2px solid " + CONFIG.headerColor + "; animation: chatbotPulse 2s ease-in-out infinite; }",
    ".chatbot-widget.has-interacted .chatbot-btn-dot { display: none; }",
    "@keyframes chatbotPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.15); } }",

    // Panel
    ".chatbot-panel { position: absolute; bottom: 0; right: 0; width: 370px; max-height: 500px; background: #f5f0e6; border: 2px solid #1a1a1a; box-shadow: 4px 4px 0 rgba(0,0,0,0.1); display: none; flex-direction: column; overflow: hidden; }",
    ".chatbot-widget.open .chatbot-btn { display: none; }",
    ".chatbot-widget.open .chatbot-panel { display: flex; }",

    // Header
    ".chatbot-header { padding: 14px 16px; background: " + CONFIG.headerColor + "; border-bottom: 2px dashed #1a1a1a; display: flex; align-items: center; justify-content: space-between; }",
    ".chatbot-header-left { display: flex; align-items: center; gap: 12px; }",
    ".chatbot-header-avatar { width: 36px; height: 36px; }",
    ".chatbot-header-emoji { font-size: 1.8rem; }",
    ".chatbot-header-title { font-family: 'Permanent Marker', cursive; font-size: 1.25rem; color: #1a1a1a; }",
    ".chatbot-header-actions { display: flex; align-items: center; gap: 8px; }",
    ".chatbot-header-btn { background: none; border: none; font-size: 0.8rem; color: #666; cursor: pointer; padding: 4px 10px; border-radius: 4px; font-family: 'Courier Prime', monospace; }",
    ".chatbot-header-btn:hover { background: rgba(0,0,0,0.08); color: #1a1a1a; }",
    ".chatbot-close { font-size: 1.4rem; font-family: Arial, sans-serif; }",

    // Messages
    ".chatbot-messages { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; background: #f5f0e6; min-height: 180px; max-height: 280px; }",
    ".chatbot-messages::-webkit-scrollbar { width: 0; }",

    // Message bubbles
    ".chatbot-msg { max-width: 88%; padding: 12px 16px; font-size: 1.1rem; line-height: 1.55; }",
    ".chatbot-msg.bot { background: white; border: 2px solid #1a1a1a; align-self: flex-start; }",
    ".chatbot-msg.user { background: " + CONFIG.accentColor + "; color: white; align-self: flex-end; border: none; }",
    ".chatbot-msg b { font-weight: 700; }",

    // Suggestions
    ".chatbot-chips { display: flex; flex-wrap: wrap; gap: 8px; padding: 12px 14px; background: #f5f0e6; border-top: 2px dashed #ccc; }",
    ".chatbot-chip { font-family: 'Courier Prime', monospace; font-size: 0.95rem; padding: 8px 14px; background: white; border: 2px dashed #999; cursor: pointer; transition: all 0.15s; }",
    ".chatbot-chip:hover { border-color: " + CONFIG.accentColor + "; border-style: solid; background: #fff5f8; color: " + CONFIG.accentColor + "; }",

    // Input
    ".chatbot-input-row { display: flex; gap: 10px; padding: 14px; background: #f5f0e6; border-top: 2px dashed #ccc; }",
    ".chatbot-input { flex: 1; font-family: 'Courier Prime', monospace; font-size: 1.05rem; padding: 10px 14px; border: 2px solid #1a1a1a; background: white; outline: none; }",
    ".chatbot-input:focus { border-color: " + CONFIG.accentColor + "; }",
    ".chatbot-input::placeholder { color: #999; }",
    ".chatbot-send { font-family: 'Courier Prime', monospace; font-size: 1rem; font-weight: 700; padding: 10px 18px; background: " + CONFIG.accentColor + "; color: white; border: none; cursor: pointer; transition: background 0.15s; }",
    ".chatbot-send:hover { opacity: 0.9; }",

    // Typing indicator
    ".chatbot-typing { display: flex; gap: 5px; padding: 12px 16px; background: white; border: 2px solid #1a1a1a; align-self: flex-start; }",
    ".chatbot-typing span { width: 6px; height: 6px; background: #999; border-radius: 50%; animation: chatbotTyping 1.4s ease-in-out infinite; }",
    ".chatbot-typing span:nth-child(2) { animation-delay: 0.2s; }",
    ".chatbot-typing span:nth-child(3) { animation-delay: 0.4s; }",
    "@keyframes chatbotTyping { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-4px); } }",

    // Mobile
    "@media (max-width: 420px) { .chatbot-widget { bottom: 16px; right: 16px; } .chatbot-panel { width: calc(100vw - 32px); } }"
  ].join('\n');

  // ================================
  // HELPERS
  // ================================

  function getCurrentLesson() {
    var h1 = document.querySelector('h1');
    var text = (document.title + ' ' + (h1 ? h1.innerText : '')).toLowerCase();

    for (var lessonKey in CONTENT.lessons) {
      if (lessonKey === 'default') continue;
      var lesson = CONTENT.lessons[lessonKey];
      if (lesson.keywords) {
        for (var i = 0; i < lesson.keywords.length; i++) {
          if (text.includes(lesson.keywords[i])) {
            return lessonKey;
          }
        }
      }
    }
    return 'default';
  }

  function evalContent(item) {
    return typeof item === 'function' ? item() : item;
  }

  function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // ================================
  // RESPONSE LOGIC
  // ================================

  function generateResponse(input) {
    var q = input.toLowerCase().trim();

    // Check for "what can you do" / about
    if (q.includes('what can you') || q.includes('help with') || q.includes('who are you')) {
      return evalContent(CONTENT.about);
    }

    // Check topics
    for (var key in CONTENT.topics) {
      var topic = CONTENT.topics[key];
      for (var i = 0; i < topic.keywords.length; i++) {
        if (q.includes(topic.keywords[i])) {
          return evalContent(topic.response);
        }
      }
    }

    // Check fun responses
    for (var key in CONTENT.funResponses) {
      var fun = CONTENT.funResponses[key];
      for (var i = 0; i < fun.keywords.length; i++) {
        if (q.includes(fun.keywords[i])) {
          return evalContent(fun.response);
        }
      }
    }

    // Check for stuck/confused/help
    if (q.includes('stuck') || q.includes('confused') || q.includes("don't understand") || q.includes('struggling') || q.includes('help')) {
      return evalContent(randomFrom(CONTENT.encouragement));
    }

    // Check for tip requests
    if (q.includes('tip') || q.includes('advice')) {
      return evalContent(randomFrom(CONTENT.encouragement));
    }

    // Fallback
    return evalContent(randomFrom(CONTENT.fallbacks));
  }

  // ================================
  // UI FUNCTIONS
  // ================================

  function toggle() {
    var w = document.getElementById('chatbotWidget');
    w.classList.toggle('open');
    if (w.classList.contains('open')) {
      w.classList.add('has-interacted');
      var msgs = document.getElementById('chatbotMsgs');
      if (!msgs.children.length) {
        setTimeout(function () {
          var lesson = getCurrentLesson();
          var lessonContent = CONTENT.lessons[lesson] || CONTENT.lessons.default;
          addBot(evalContent(lessonContent.greeting));
          updateChips();
        }, 200);
      }
    }
  }

  function addBot(html) {
    var msgs = document.getElementById('chatbotMsgs');
    var div = document.createElement('div');
    div.className = 'chatbot-msg bot';
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addUser(text) {
    var msgs = document.getElementById('chatbotMsgs');
    var div = document.createElement('div');
    div.className = 'chatbot-msg user';
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    var msgs = document.getElementById('chatbotMsgs');
    var div = document.createElement('div');
    div.className = 'chatbot-typing';
    div.id = 'chatbotTyping';
    div.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function hideTyping() {
    var t = document.getElementById('chatbotTyping');
    if (t) t.remove();
  }

  function send() {
    var input = document.getElementById('chatbotInput');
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
    var msgs = document.getElementById('chatbotMsgs');
    msgs.innerHTML = '';
    setTimeout(function () {
      var lesson = getCurrentLesson();
      var lessonContent = CONTENT.lessons[lesson] || CONTENT.lessons.default;
      addBot(evalContent(lessonContent.greeting));
    }, 150);
  }

  function updateChips() {
    var container = document.getElementById('chatbotChips');
    var lesson = getCurrentLesson();
    var chips = CONTENT.suggestions[lesson] || CONTENT.suggestions.general;
    container.innerHTML = '';
    chips.forEach(function (text) {
      var btn = document.createElement('button');
      btn.className = 'chatbot-chip';
      btn.textContent = text;
      btn.onclick = function () { suggest(text); };
      container.appendChild(btn);
    });
  }

  // ================================
  // INITIALIZATION
  // ================================

  function init() {
    if (document.getElementById('chatbotWidget')) return;

    // Add styles
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    // Build widget
    var widget = document.createElement('div');
    widget.id = 'chatbotWidget';
    widget.className = 'chatbot-widget';

    // Floating button
    var btn = document.createElement('div');
    btn.className = 'chatbot-btn';
    btn.onclick = toggle;

    var dot = document.createElement('div');
    dot.className = 'chatbot-btn-dot';
    btn.appendChild(dot);

    // Avatar (image or emoji)
    if (CONFIG.avatarImage) {
      var img = document.createElement('img');
      img.src = CONFIG.avatarImage;
      img.alt = 'Chat';
      btn.appendChild(img);
    } else {
      var emoji = document.createElement('span');
      emoji.className = 'chatbot-btn-emoji';
      emoji.textContent = CONFIG.avatarEmoji;
      btn.appendChild(emoji);
    }

    widget.appendChild(btn);

    // Panel
    var panel = document.createElement('div');
    panel.className = 'chatbot-panel';

    // Header
    var header = document.createElement('div');
    header.className = 'chatbot-header';

    var headerLeft = document.createElement('div');
    headerLeft.className = 'chatbot-header-left';

    // Header avatar
    if (CONFIG.avatarImage) {
      var headerImg = document.createElement('img');
      headerImg.className = 'chatbot-header-avatar';
      headerImg.src = CONFIG.avatarImage;
      headerLeft.appendChild(headerImg);
    } else {
      var headerEmoji = document.createElement('span');
      headerEmoji.className = 'chatbot-header-emoji';
      headerEmoji.textContent = CONFIG.avatarEmoji;
      headerLeft.appendChild(headerEmoji);
    }

    var title = document.createElement('span');
    title.className = 'chatbot-header-title';
    title.textContent = CONFIG.botName;
    headerLeft.appendChild(title);
    header.appendChild(headerLeft);

    // Header actions
    var actions = document.createElement('div');
    actions.className = 'chatbot-header-actions';

    var clearBtn = document.createElement('button');
    clearBtn.className = 'chatbot-header-btn';
    clearBtn.textContent = 'Clear';
    clearBtn.onclick = clear;
    actions.appendChild(clearBtn);

    var closeBtn = document.createElement('button');
    closeBtn.className = 'chatbot-header-btn chatbot-close';
    closeBtn.textContent = '×';
    closeBtn.onclick = toggle;
    actions.appendChild(closeBtn);

    header.appendChild(actions);
    panel.appendChild(header);

    // Messages
    var msgs = document.createElement('div');
    msgs.className = 'chatbot-messages';
    msgs.id = 'chatbotMsgs';
    panel.appendChild(msgs);

    // Suggestions
    var chips = document.createElement('div');
    chips.className = 'chatbot-chips';
    chips.id = 'chatbotChips';
    panel.appendChild(chips);

    // Input
    var inputRow = document.createElement('div');
    inputRow.className = 'chatbot-input-row';

    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'chatbot-input';
    input.id = 'chatbotInput';
    input.placeholder = 'Ask me anything...';
    input.onkeypress = function (e) { if (e.key === 'Enter') send(); };
    inputRow.appendChild(input);

    var sendBtn = document.createElement('button');
    sendBtn.className = 'chatbot-send';
    sendBtn.textContent = 'Send';
    sendBtn.onclick = send;
    inputRow.appendChild(sendBtn);

    panel.appendChild(inputRow);
    widget.appendChild(panel);

    // Add to page
    document.body.appendChild(widget);

    console.log(CONFIG.botName + ' chatbot loaded!');
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-check for Rise (single-page app)
  var checks = 0;
  var interval = setInterval(function () {
    checks++;
    if (!document.getElementById('chatbotWidget')) init();
    if (checks > 15) clearInterval(interval);
  }, 1000);

})();
