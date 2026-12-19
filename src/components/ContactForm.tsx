"use client";

import { useState, type FormEvent } from "react";
import { showToast } from "@/components/ScrollHelpers";
import { getSupabaseClient } from "@/lib/supabase";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [errName, setErrName] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent) {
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

    setSending(true);
    try {
      const sb = getSupabaseClient();
      const { error } = await sb.from("contact_messages").insert({
        site: "budget-wedding",
        name: n.slice(0, 100),
        email: em.slice(0, 200),
        message: m.slice(0, 4000),
        status: "new",
      });
      if (error) {
        showToast("Could not send right now. Please try again.");
        return;
      }
      setName("");
      setEmail("");
      setMsg("");
      showToast("Message sent! Thanks for reaching out.");
    } catch {
      showToast("Network error. Please try again.");
    } finally {
      setSending(false);
    }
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
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
