# Nexus — Modern Financial & Task Workspace

A sleek, responsive, and performance-focused single-page dashboard built with vanilla **HTML5**, **CSS3 (Custom Properties)**, and **Modern JavaScript (ES6+)**.

Nexus allows freelancers and small teams to track their cash flows, monitor real-time financial balance, and manage high-priority tasks in an intuitive dark/light environment.

---

## 🚀 Live Demo

- **Online Demo:** [View Live Site](https://rezamousavi0078.github.io/nexus-dashboard/)
- **Repository:** [GitHub Repository](https://github.com/rezamousavi0078/nexus-dashboard)

---

## 🌟 Key Features

- **Automated Financial Calculation:**
  - Real-time calculation of **Total Inflow**, **Total Outflow**, and **Net Available Balance**.
  - Currency formatting via JavaScript `Intl.NumberFormat` / `toLocaleString`.
  - Smart status indicators (negative balances alert in accent danger palette).

- **Task Execution & Deliverables:**
  - Quick task generation with dynamic priority tagging (`High`, `Medium`, `Low`).
  - Real-time completion rate indicator and task progress analytics.

- **Persistent State:**
  - Zero-database dependency. Everything persists across sessions utilizing browser `localStorage`.
  - Built-in initial mock state for instant evaluation.

- **Custom UI / Theming:**
  - First-class Dark and Light mode powered by pure CSS variables.
  - Modern typography powered by Google Fonts (_Plus Jakarta Sans_ & _JetBrains Mono_).
  - Fully responsive grid and flexbox architecture tailored for desktop, tablet, and mobile displays.

- **Client-Side Security:**
  - Strict input sanitization function (`escapeHTML`) preventing cross-site scripting (XSS) vectors.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic markup, accessibility labels, and clean layout structure.
- **CSS3:** Modern design system using CSS variables, Flexbox, Grid, and fluid animations.
- **JavaScript (ES6+):** Pure Vanilla JS without external runtime libraries or frameworks.
- **Storage:** Browser LocalStorage API.

---

## 💻 Local Setup & Development

To run this dashboard locally on your machine:

1. Clone the repository:

```bash
   git clone https://github.com/rezamousavi0078/nexus-dashboard.git

```
