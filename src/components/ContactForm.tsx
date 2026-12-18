"use client";

import { useState, type FormEvent } from "react";
import { showToast } from "@/components/ScrollHelpers";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [errName, setErrName] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errMsg, setErrMsg] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const n = name.trim();
    const em = email.trim();
    const m = msg.trim();
    let ok = true;

    if (!n) {
      setErrName("Please tell us your name.");
      ok = false;
    } else setErrName("");

    if (!/.+@.+\..+/.test(em)) {
      setErrEmail("Please enter a valid email address.");
      ok = false;
    } else setErrEmail("");

    if (m.length < 10) {
      setErrMsg("Please write a few words (at least 10 characters).");
      ok = false;
    } else setErrMsg("");

    if (!ok) return;

    const body = encodeURIComponent(`${m}\n\n— ${n} (${em})`);
    window.location.href = `mailto:jhonskaul527@gmail.com?subject=${encodeURIComponent(
      `Budget Wedding message from ${n}`
    )}&body=${body}`;
    showToast("Opening your email app with the message ready to send.");
  }

  return (
    <form className="contact" id="contactForm" onSubmit={handleSubmit} noValidate>
      <label>
        Your name
        <input
          type="text"
          id="cfName"
          autoComplete="name"
          placeholder="e.g. Alex"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <span className="err" id="errName">
          {errName}
        </span>
      </label>
      <label>
        Your email
        <input
          type="email"
          id="cfEmail"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <span className="err" id="errEmail">
          {errEmail}
        </span>
      </label>
      <label>
        Message
        <textarea
          id="cfMsg"
          rows={5}
          placeholder="Tell us which guide it is about and what you need…"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
        <span className="err" id="errMsg">
          {errMsg}
        </span>
      </label>
      <div>
        <button className="btn" type="submit">
          Open in my email app
        </button>
      </div>
    </form>
  );
}
