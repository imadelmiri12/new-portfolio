import { FormEvent, useState } from "react";
import { config } from "../config";
import "./styles/Chat.css";

type Message = { role: "user" | "assistant"; content: string };

// Used when the AI endpoint is unavailable (no key, quota reached, local dev)
const fallback = (q: string) => {
  const t = q.toLowerCase();
  if (/project|projet/.test(t))
    return "Main projects: " + config.projects.slice(0, 5).map((p) => p.title).join(", ") + ".";
  if (/skill|comp|stack|tech/.test(t))
    return [...config.skills.develop.tools, ...config.skills.design.tools].join(", ") + ".";
  if (/intern|stage|pfe|available|dispo/.test(t))
    return "Imad is looking for a 4 to 6 month AI / data internship starting early 2027.";
  if (/contact|mail|hire/.test(t)) return "You can email Imad at " + config.contact.email + ".";
  return config.about.description;
};

const Chat = () => {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! Ask me anything about Imad." },
  ]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    let answer = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (res.ok) answer = (await res.json()).choices?.[0]?.message?.content ?? "";
    } catch {
      /* offline: use the fallback below */
    }
    setMessages([...next, { role: "assistant", content: answer || fallback(text) }]);
    setBusy(false);
  };

  return (
    <div className="chat" data-lenis-prevent>
      {open && (
        <div className="chat-panel">
          <div className="chat-log">
            {messages.map((m, i) => (
              <p key={i} className={`chat-${m.role}`}>{m.content}</p>
            ))}
            {busy && <p className="chat-assistant">…</p>}
          </div>
          <form onSubmit={send}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me anything…" maxLength={500} />
            <button type="submit">→</button>
          </form>
        </div>
      )}
      <button className="chat-toggle" onClick={() => setOpen(!open)} data-cursor="disable">
        {open ? "Close" : "Ask my AI"}
      </button>
    </div>
  );
};

export default Chat;
