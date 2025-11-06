import React, { useState } from "react";

export default function App() {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<any[]>([]);

  async function ask() {
    const res = await fetch("http://localhost:8080/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: "demo", question: q })
    });
    const data = await res.json();
    setAnswer(data.answer);
    setSources(data.sources || []);
  }

  return (
    <div style={{ maxWidth: 840, margin: "40px auto", fontFamily: "Inter, system-ui, sans-serif" }}>
      <h1>OddParrot Agentic RAG</h1>
      <p>Type a question and view the cited sources.</p>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ask about your docs..."
          style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #ddd" }}
        />
        <button onClick={ask} style={{ padding: "12px 16px", borderRadius: 12 }}>Ask</button>
      </div>

      {answer && (
        <div style={{ marginTop: 24 }}>
          <h3>Answer</h3>
          <div style={{ background: "#fafafa", padding: 16, borderRadius: 12, border: "1px solid #eee" }}>
            {answer}
          </div>
          <h4 style={{ marginTop: 16 }}>Sources</h4>
          <ul>
            {sources.map((s, i) => (
              <li key={i}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> (score: {s.score})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
