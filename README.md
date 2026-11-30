<div align="center">

# 📝 Monthly To-Do Checklist

**A clean, minimal and beautiful To-Do app to manage your tasks month by month.**

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

Open `index.html` locally or deploy this static site to your preferred host.

</div>

---

## ✨ Features

- 📅 **Month-wise Task Management** — Switch between months and keep tasks organized separately
- ➕ **Add Tasks Instantly** — Type and press Enter or click Add
- ✅ **Mark as Complete** — Checkbox to toggle task status
- 🗑️ **Delete Tasks** — Remove tasks you no longer need
- 🔍 **Filter Tasks** — View All, Pending, or Completed tasks
- 📊 **Live Stats** — Total, Completed, and Pending count always visible
- 💜 **Beautiful UI** — Smooth animations, gradient design, glassmorphism style
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop

---

## 🖥️ Preview

> A purple gradient themed todo app with smooth animations and a clean card-based layout.

---

## 🚀 Getting Started

### Run Locally

```bash
# Clone the repository
git clone https://github.com/aryan45sandilya/TodoList.git

# Open in browser
cd TodoList
start index.html
```

No build tools. No dependencies. Just open `index.html` and go. ⚡

---

## 📁 Project Structure

```
TodoList/
├── index.html       # Main HTML structure
├── index.css        # Styling & animations
├── script.js        # App logic (add, delete, filter, stats)
└── vercel.json      # Vercel deployment config
```

---

## 🛠️ Tech Stack

| Technology | Use |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling, animations, responsive layout |
| Vanilla JavaScript | App logic, DOM manipulation |
| Vercel | Hosting & deployment |

---

## 📦 Deployment

This project is deployed on **Vercel**.

To deploy your own:
1. Fork this repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your forked repo
4. Click **Deploy** — done!

---

## 👨‍💻 Author

**Aryan Sandilya**

[![GitHub](https://img.shields.io/badge/GitHub-aryan45sandilya-181717?style=flat&logo=github)](https://github.com/aryan45sandilya)

---

<div align="center">
  Made with 💜 by Aryan
</div>

## Data and verification

Tasks are saved in this browser using localStorage and grouped by month. Clearing
site data removes them; they are not synced between devices. Task text is rendered
as text, so HTML pasted into a task cannot create page elements.

Run the regression checks with Node.js 20 or later:

```sh
node --test tests/tasks.test.cjs
```
