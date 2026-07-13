"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, MapPin, CheckCircle2 } from "lucide-react";
import Card from "../ui/Card";

const CONTACT_EMAIL = "abdramannassour@gmail.com";

export const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      form.subject || `New message from ${form.name || "your website"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClasses =
    "w-full rounded-xl bg-bg-elevated/50 border border-border-subtle px-4 py-3 text-sm text-text-primary placeholder:text-text-ghost focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/40 transition-all duration-300";
  const labelClasses =
    "block mb-2 text-[11px] font-mono font-bold uppercase tracking-wider text-text-tertiary";

  return (
    <section
      id="contact"
      className="relative py-28 md:py-36 bg-void px-6 md:px-12 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-radial-[circle,hsla(217,92%,60%,0.06)_0%,transparent_70%] z-0 pointer-events-none" />

      <div className="max-w-[1100px] w-full mx-auto relative z-10">
        {/* Profile photo + inviting caption */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative mb-6">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-accent-500 to-fuchsia-500 opacity-70 blur-[6px]" />
            <img
              src="/images/profile.jpg"
              alt="Abdraman Nassour"
              className="relative w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-2 border-void shadow-lg"
            />
          </div>

          <p className="text-base md:text-lg text-text-secondary font-light">
            Let&apos;s build something great together.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-14 items-stretch">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl md:text-3xl font-extrabold text-text-primary tracking-tight">
                Get in touch
              </h3>
              <p className="text-base text-text-secondary leading-relaxed max-w-sm">
                I'm always open to discussing new projects, freelance work, or
                collaboration. Reach me directly or send a message using the
                form.
              </p>

              {/* Direct email */}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center gap-4 rounded-2xl border border-border-subtle bg-bg-elevated/40 p-4 hover:border-accent-500 transition-all duration-300"
              >
                <span className="w-11 h-11 rounded-xl bg-accent-subtle text-accent-400 flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-text-tertiary">
                    Email
                  </span>
                  <span className="text-sm font-semibold text-text-primary group-hover:text-accent-300 transition-colors break-all">
                    {CONTACT_EMAIL}
                  </span>
                </span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl border border-border-subtle bg-bg-elevated/40 p-4">
                <span className="w-11 h-11 rounded-xl bg-accent-subtle text-accent-400 flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-text-tertiary">
                    Based in
                  </span>
                  <span className="text-sm font-semibold text-text-primary">
                    Kigali, Rwanda
                  </span>
                </span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-6 border-t border-border-subtle pt-6">
              {[
                {
                  label: "GitHub",
                  href: "https://github.com",
                  path: (
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2" />
                  ),
                },
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                  path: (
                    <>
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-text-tertiary hover:text-accent-500 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {s.path}
                  </svg>
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <Card className="p-6 md:p-8" hoverEffect={false}>
              {sent ? (
                <div className="flex flex-col items-center justify-center text-center gap-4 py-16">
                  <CheckCircle2 size={48} className="text-success" />
                  <h4 className="text-xl font-bold text-text-primary">
                    Your email is ready to send!
                  </h4>
                  <p className="text-sm text-text-secondary max-w-xs">
                    Your email app just opened with your message pre-filled. Hit
                    send there and it will reach me.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-2 text-sm font-semibold text-accent-400 hover:text-accent-300 transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className={labelClasses}>
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClasses}>
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClasses}>
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What is this about?"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className={labelClasses}>
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or idea..."
                      className={`${inputClasses} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-500 text-white font-semibold px-8 py-3.5 text-sm md:text-base border border-accent-500 shadow-md shadow-accent-500/10 hover:bg-accent-600 hover:shadow-accent-500/25 transition-all duration-300 active:scale-[0.98] cursor-pointer"
                  >
                    <span>Send</span>
                    <Send
                      size={16}
                      className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300"
                    />
                  </button>
                </form>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
