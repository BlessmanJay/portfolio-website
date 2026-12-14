"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${data.get("name")}`,
    );
    const body = encodeURIComponent(
      `From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:blessedjohn.dev@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    e.currentTarget.reset();
  }
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Your name</label>
      <input
        id="name"
        name="name"
        autoComplete="name"
        placeholder="Name"
        required
      />
      <label htmlFor="email">Email address</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="hello@example.com"
        required
      />
      <label htmlFor="message">What’s on your mind?</label>
      <textarea
        id="message"
        name="message"
        rows="4"
        placeholder="A little about your project or idea…"
        required
      />
      <button className="button button-primary form-submit" type="submit">
        {sent ? "Opening your email app" : "Send a message"}{" "}
        <ArrowUpRightIcon aria-hidden="true" />
      </button>
      <p className="form-hint" aria-live="polite">
        {sent
          ? "If your email app didn’t open, write to the email address above."
          : "This form opens your email app with your message ready to send."}
      </p>
    </form>
  );
}
