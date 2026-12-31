import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { config } from "../config";
import { lenis } from "./Navbar";
import "./styles/HireModal.css";

const HireModal = ({ onClose }: { onClose: () => void }) => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // freeze the page behind the form, close with Escape
  useEffect(() => {
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [onClose]);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return createPortal(
    <div className="hire-overlay" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="hire-box" role="dialog" aria-label="Send me a message">
        <button className="hire-close" onClick={onClose} aria-label="Close">×</button>
        <h3>Let's <span>build.</span></h3>
        {status === "sent" ? (
          <p className="hire-note">Message sent. I will reply as soon as possible.</p>
        ) : (
          <form onSubmit={send}>
            <p className="hire-note">Internship opportunity or project? Send me a message.</p>
            <input name="name" placeholder="Your name" required maxLength={100} />
            <input name="email" type="email" placeholder="Your email" required maxLength={200} />
            <input name="subject" placeholder="Subject" required maxLength={150} />
            <textarea name="message" placeholder="Your message" required rows={5} maxLength={4000} />
            <input name="website" className="hire-trap" tabIndex={-1} autoComplete="off" />
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message →"}
            </button>
            {status === "error" && (
              <p className="hire-error">
                Sending failed. Email me directly at <a href={`mailto:${config.contact.email}`}>{config.contact.email}</a>.
              </p>
            )}
          </form>
        )}
      </div>
    </div>,
    document.body
  );
};

export default HireModal;
