import React, { useState } from "react";
import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("Home");

  const menu = ["Home", "Dashboard", "Settings"];

  const content = {
    Home: {
      description: "Welcome to your starter page. Use this area to show simple app content.",
      cards: [
        { title: "Daily Goal", text: "Finish one small coding task." },
        { title: "Tip", text: "Keep component names clear and short." },
      ],
      tasks: ["Read React basics", "Practice state with useState", "Build one mini component"],
    },
    Dashboard: {
      description: "This is a basic dashboard preview with simple stats.",
      cards: [
        { title: "Users", text: "124 Active" },
        { title: "Projects", text: "8 Ongoing" },
      ],
      tasks: ["Add more cards", "Connect real API data", "Show loading state"],
    },
    Settings: {
      description: "Manage your preferences here in a clean and simple way.",
      cards: [
        { title: "Theme", text: "Light mode" },
        { title: "Language", text: "English" },
      ],
      tasks: ["Add profile section", "Add form validation", "Save settings to localStorage"],
    },
  };

  const section = content[active];

  return (
    <div className={`layout ${collapsed ? "collapsed" : ""}`}>
      <aside className="sidebar">
        <button
          className="toggle-btn"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? ">" : "<"}
        </button>

        <h2 className="brand">Menu</h2>

        <nav className="menu-list" aria-label="Main navigation">
          {menu.map((item) => (
            <button
              key={item}
              className={`menu-item ${active === item ? "active" : ""}`}
              onClick={() => setActive(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <h1>{active}</h1>
        <p>{section.description}</p>

        <div className="content-grid">
          {section.cards.map((card) => (
            <article key={card.title} className="content-card">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>

        <section className="task-box">
          <h2>Next Steps</h2>
          <ul>
            {section.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;