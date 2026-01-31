# Mighty Rise Chatbot - Quick Start Guide v2

**Add a helpful chatbot to your Rise course in 15 minutes - no AI or coding experience required!**

---

## What Is This?

A customizable chatbot widget that floats in the corner of your Rise course. Learners can click it to ask questions, get tips, or find help - and it responds instantly based on keywords you define.

**No AI, no API keys, no monthly fees.** It runs entirely in the browser using simple keyword matching.

### Perfect for:
- Answering common questions
- Providing contextual tips per lesson
- Offering encouragement when learners are stuck
- Adding personality to your course

### New in v2:
- **Custom image avatar** option (use your own image instead of emoji!)
- **Clear button** to reset the conversation
- **Fun responses section** for easter eggs and personality
- **Per-lesson suggestion buttons** (different quick replies per lesson)
- Cleaner, more readable design

---

## Quick Start (15 minutes)

### Step 1: Get the Code
Copy the entire contents of `chatbot-starter-template.js`

### Step 2: Add to Mighty
1. Open your Rise course in edit mode
2. Go to **Mighty settings** (the Mighty icon)
3. Find the **Custom Code** or **JavaScript** section
4. Paste the code
5. Save

### Step 3: Preview
Preview your course - you should see a chat button in the bottom-right corner!

---

## Customizing Your Bot

Open the code and search for **"EDIT HERE"** to find all the sections you can customize.

### 🤖 Change the Bot's Identity

Find this section near the top:

```javascript
var CONFIG = {
  botName: 'Helper Bot',           // What your bot is called
  accentColor: '#ff6b9d',          // Main color (buttons, highlights)
  headerColor: '#FFE566',          // Header background color
  storageKey: 'my_chatbot_v1',     // Unique ID (change if using multiple bots)
  
  // AVATAR OPTIONS - Pick ONE:
  avatarEmoji: E.robot,            // Option A: Use an emoji
  // avatarImage: 'https://...',   // Option B: Use a custom image URL
};
```

**To use a custom image avatar:**
1. Upload your image somewhere (like [imgbb.com](https://imgbb.com) - it's free)
2. Comment out the `avatarEmoji` line by adding `//` at the start
3. Uncomment the `avatarImage` line and paste your image URL

**Examples:**
- Compliance training: `botName: 'Policy Pal'`
- Sales training: `botName: 'Coach'`
- Onboarding: `botName: 'Buddy'`

---

### 📚 Add Your Own Topics

This is where your bot's knowledge lives! Find the `topics` section:

```javascript
topics: {
  
  exampleTopic1: {
    keywords: ['topic one', 'first topic', 'example 1'],
    response: function() { 
      return E.bulb + " Your explanation here. " + E.fire; 
    }
  },
  
}
```

**How it works:**
1. `keywords` - Words/phrases that trigger this response (lowercase!)
2. `response` - What the bot says back

**Real example for a sales course:**

```javascript
objections: {
  keywords: ['objection', 'pushback', 'they said no', 'handle objections'],
  response: function() { 
    return E.target + " <span class='marker'>Objection handling</span> is all about listening first! The LAER method: <span class='highlight'>Listen, Acknowledge, Explore, Respond</span>. Never interrupt - let them finish, then dig deeper. " + E.fire; 
  }
},

closing: {
  keywords: ['close', 'closing', 'ask for the sale', 'seal the deal'],
  response: function() { 
    return E.star + " Ready to close? Try the <span class='highlight'>assumptive close</span>: 'Should we start with the standard or premium package?' It moves past yes/no into which option. " + E.rocket; 
  }
},
```

---

### 💡 Add Tips

Tips are shown randomly when someone asks for advice. Add as many as you want:

```javascript
tips: [
  function() { return E.bulb + " <span class='highlight'>Tip:</span> Your tip here! " + E.fire; },
  function() { return E.star + " <span class='highlight'>Pro tip:</span> Another tip! " + E.sparkle; },
  // Add more...
],
```

---

### 🎯 Set Up Lesson-Specific Greetings

The bot can detect which lesson the learner is on and greet them accordingly!

```javascript
lessons: {
  
  // Matches pages with "module 1" or "introduction" in the title/headings
  intro: {
    keywords: ['module 1', 'introduction', 'getting started'],
    greeting: function() { return E.wave + " Welcome to Module 1! I'm here to help. " + E.sparkle; }
  },
  
  // Matches pages with "quiz" or "assessment"
  quiz: {
    keywords: ['quiz', 'assessment', 'test'],
    greeting: function() { return E.target + " Quiz time! Don't worry - you've got this. Ask if you need a hint! " + E.fire; }
  },
  
  // Fallback for pages that don't match anything
  default: {
    keywords: [],
    greeting: function() { return E.wave + " Hey! How can I help? " + E.sparkle; }
  }
  
}
```

---

### 🔘 Change the Suggestion Buttons

You can have **different suggestions for different lessons**! The bot detects which lesson the learner is on:

```javascript
suggestions: {
  general: [              // Fallback for any page
    "What is this about?",
    "Give me a tip",
    "I'm stuck!"
  ],
  intro: [                // When page has "introduction" or "welcome"
    "What will I learn?",
    "How is this organized?",
    "Give me a tip"
  ],
  lesson1: [              // When page has "lesson 1" or "module 1"
    "Explain Topic One",
    "Give me a tip",
    "I'm stuck!"
  ]
},
```

Add more by matching the keys to your lesson keywords!

---

### 🎭 Add Fun Responses (Easter Eggs!)

The `funResponses` section lets you add personality:

```javascript
funResponses: {
  joke: {
    keywords: ['joke', 'funny'],
    response: function () { return E.eyes + " Why did the learner cross the road? To get to the next module!"; }
  },
  // Add your own easter eggs!
},
```

Great for: greetings, thank-yous, identity questions ("are you real?"), or inside jokes for your audience.

---

## Formatting Options

Inside any response, you can use:

| Format | Code | Result |
|--------|------|--------|
| Highlight | `<span class='highlight'>text</span>` | Yellow background |
| Marker style | `<span class='marker'>text</span>` | Handwritten-look accent color |
| Line break | `<br>` | New line |
| Emoji | `E.fire`, `E.star`, etc. | 🔥 ⭐ etc. |

### Available Emojis

```javascript
E.robot     // 🤖    E.fire      // 🔥    E.star     // ⭐
E.sparkle   // ✨    E.wave      // 👋    E.check    // ✅
E.hundred   // 💯    E.party     // 🎉    E.rocket   // 🚀
E.clap      // 👏    E.bulb      // 💡    E.point    // 👉
E.brain     // 🧠    E.book      // 📚    E.eyes     // 👀
E.target    // 🎯
```

To add more emojis, find the code at [unicode.org/emoji/charts](https://unicode.org/emoji/charts/full-emoji-list.html) and add to the `E` object:

```javascript
E.heart = String.fromCodePoint(0x2764);  // ❤️
```

---

## Changing Colors

Find `accentColor` in the CONFIG section:

```javascript
accentColor: '#ff6b9d',  // Pink
```

Some options:
- `#ff6b9d` - Pink
- `#0078bf` - Blue  
- `#00a95c` - Green
- `#ff6b35` - Orange
- `#8b5cf6` - Purple

This color is used for the avatar background, send button, user message bubbles, and accent text.

---

## Troubleshooting

### Bot doesn't appear
- Make sure the code is in Mighty's custom JavaScript section (not CSS)
- Try a hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors (F12 → Console tab)

### Bot appears but doesn't respond correctly
- Keywords must be **lowercase** in your code
- Make sure keywords are inside the `keywords: []` array with quotes and commas
- Check for missing commas between topics

### Styling looks wrong
- The bot uses Google Fonts - make sure the course can load external resources
- If your LMS blocks external fonts, the fallback fonts will be used (still looks fine!)

---

## Advanced: Stripping the Zine Styling

Want a cleaner, more corporate look? The styling is all in the `css` variable. You can:

1. Change the `transform: rotate()` values to `0deg` to remove tilting
2. Remove the `.chatbot-torn`, `.chatbot-tape-1`, `.chatbot-tape-2` styles
3. Change fonts from `'Permanent Marker'` to a standard font
4. Adjust the paper-like background colors

---

## Credits & License

This chatbot template was created by Emily Green as part of "The People's Professors" capstone project.

**Free to use and modify!** If you make something cool with it, I'd love to see it - share in the Mighty community!

---

## Questions?

Drop a comment in the Mighty community thread or reach out to Emily Green.

Happy building! 🚀
