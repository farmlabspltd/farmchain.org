"use client";

import { FormEvent, useState } from "react";

export default function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <div className="footer-newsletter">
      <h4>Stay Connected</h4>

      <p>
        Get the latest Farm Chain ecosystem updates and announcements.
      </p>

      <form onSubmit={handleSubmit} className="newsletter-form">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          aria-label="Email address"
        />

        <button type="submit">
          Subscribe
        </button>
      </form>

      {submitted && (
        <p className="newsletter-success">
          Thank you for subscribing.
        </p>
      )}
    </div>
  );
}