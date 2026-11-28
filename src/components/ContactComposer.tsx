"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function ContactComposer() {
  const [opened, setOpened] = useState(false);

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:${profile.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <div className="contact-form-wrap">
      <form className="contact-form" onSubmit={submitMessage}>
        <div className="contact-form-heading"><span>OR SEND A NOTE</span><p>The message opens in your email app so you can review it before sending.</p></div>
        <label>
          <span>Your name</span>
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          <span>Your email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={160} />
        </label>
        <label className="message-field">
          <span>Message</span>
          <textarea name="message" rows={4} required maxLength={2000} />
        </label>
        <div className="contact-form-actions">
          <button className="button button-primary" type="submit">Prepare email <ArrowUpRight size={15} aria-hidden="true" /></button>
          <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
        </div>
        {opened ? <p className="form-status" role="status">Your email app should open with the message ready to send. If it didn’t, email me directly or connect on LinkedIn.</p> : null}
      </form>
    </div>
  );
}
