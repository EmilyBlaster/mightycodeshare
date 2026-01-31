# 🤖 Mighty Rise Chatbot v2

**A free, customizable chatbot for Articulate Rise courses using the Mighty plugin.**

No AI. No API keys. No monthly fees. Just a helpful little widget that answers learner questions based on keywords you define.

![Chatbot Preview](preview.gif)
*^ Add your own screenshot or GIF here!*

---

## ✨ Features

- **Keyword-based responses** - Define topics and the bot responds when learners ask about them
- **Lesson-aware greetings** - Bot detects which lesson learners are on and greets them accordingly
- **Per-lesson suggestion buttons** - Different quick-reply options per lesson context
- **Custom image avatar** - Use your own image or stick with emoji
- **Clear button** - Let learners reset the conversation
- **Fun responses** - Add easter eggs and personality
- **Encouragement mode** - Automatic supportive responses when learners say they're stuck
- **Typing indicator** - Feels more natural and conversational
- **Mobile responsive** - Works great on phones and tablets
- **Clean, readable design** - Zine-inspired but professional

---

## 📁 What's Included

| File | Description |
|------|-------------|
| [**QUICK-START-GUIDE.md**](QUICK-START-GUIDE.md) | Step-by-step setup instructions for non-coders |
| [**chatbot-starter-template.js**](chatbot-starter-template.js) | Blank template with placeholder content - start here! |
| [**pp-algorithm-chatbot.js**](pp-algorithm-chatbot.js) | Full working example from "The People's Professors" course |

---

## 🚀 Quick Start

1. Copy the code from `chatbot-starter-template.js`
2. Paste into Mighty's custom JavaScript section in your Rise course
3. Preview - you should see a chat tab in the bottom-right corner!
4. Customize by searching for `EDIT HERE` in the code

**Full instructions:** [QUICK-START-GUIDE.md](QUICK-START-GUIDE.md)

---

## 🎨 Customization at a Glance

```javascript
var CONFIG = {
  botName: 'Helper Bot',           // Your bot's name
  accentColor: '#ff6b9d',          // Main color (buttons, highlights)
  headerColor: '#FFE566',          // Header background
  avatarEmoji: E.robot,            // Use emoji...
  // avatarImage: 'https://...',   // ...or your own image!
};
```

Add topics like this:

```javascript
myTopic: {
  keywords: ['keyword1', 'keyword2', 'keyword3'],
  response: function () { 
    return "Your response here! Use <b>bold</b> for emphasis."; 
  }
},
```

---

## 💡 Use Cases

- **Onboarding courses** - Answer common new-hire questions
- **Compliance training** - Clarify policy details on demand
- **Software training** - Provide quick tips and shortcuts
- **Sales enablement** - Reinforce techniques and handle objections
- **Any course** - Add personality and reduce learner frustration!

---

## 🙋 FAQ

**Do I need coding experience?**
Nope! The template has clear `EDIT HERE` markers. If you can copy/paste and follow instructions, you can do this.

**Does this use AI?**
No - it's simple keyword matching. You define the questions and answers. No API costs, no data privacy concerns.

**Will it work outside of Rise/Mighty?**
The code is vanilla JavaScript, so it could work anywhere you can inject custom JS. But it's designed and tested for Rise + Mighty.

**Can I remove the zine styling?**
Absolutely! The guide includes tips for making it more corporate/clean.

---

## 📸 See It In Action

Check out "The People's Professors" course where this chatbot helps learners understand TikTok creator strategies for instructional design.

*[Add link to your course or portfolio here!]*

---

## 🤝 Credits

Created by **Emily Green** as part of the Full Sail University IDT680 capstone project, "The People's Professors: How Content Creators Democratize Education Through Short-Form Video."

- Portfolio: [emilygreendesign.com](https://emilygreendesign.com)
- Project: The People's Professors

---

## 📝 License

Free to use, modify, and share! No attribution required (but always appreciated 💕).

If you build something cool with it, I'd love to see it - drop a comment in the Mighty community!

---

**Happy building!** 🚀
