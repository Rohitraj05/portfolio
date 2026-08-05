import { useState, useRef, type FormEvent, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { slideIn } from "../utils/motion";
import { EarthCanvas } from "./canvas";
import { FaPaperPlane, FaEnvelope, FaUser, FaTag, FaCommentAlt } from "react-icons/fa";

// Backend API endpoint — reads from Vite env var, falls back to localhost for dev
const API_URL = (import.meta.env.VITE_BACKEND_URL as string) || "http://localhost:5000";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full bg-tertiary text-white py-4 px-5 rounded-xl outline-none border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/20 transition-all duration-200 placeholder-secondary text-sm disabled:opacity-60 disabled:cursor-not-allowed";

export const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot — hidden from real users, bots fill it
  });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Client-side validation (mirrors server-side)
  const validateForm = (): boolean => {
    const { name, email, subject, message } = form;
    if (name.trim().length < 2) {
      toast.error("Please enter your full name (min 2 characters).");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    if (subject.trim().length < 3) {
      toast.error("Please enter a subject (min 3 characters).");
      return false;
    }
    if (message.trim().length < 10) {
      toast.error("Please write a message (min 10 characters).");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot check — bots fill in the hidden 'website' field, humans don't
    if (form.website) return;

    if (!validateForm()) return;

    setStatus("sending");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        toast.success("✅ Message sent successfully! I'll get back to you soon.");
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
        formRef.current?.reset();
      } else {
        // Server returned a meaningful error (e.g. validation, rate limit)
        setStatus("error");
        toast.error(`❌ ${data.message || "Failed to send message. Please try again."}`);
      }
    } catch {
      // Network error — backend not reachable
      setStatus("error");
      toast.error(
        "❌ Could not reach the server. Please email me directly at rohitraj000200@gmail.com"
      );
    } finally {
      // Always return button to idle after a short delay
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const isSending = status === "sending";

  return (
    <SectionWrapper idName="contact">
      <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
        {/* ── Contact Form ── */}
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="flex-[0.75] bg-black-100 p-8 rounded-2xl relative"
        >
          {/* Availability badge */}
          <div className="absolute top-6 right-6 flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-xs font-semibold text-green-400">Available for Work</span>
          </div>

          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact Me.</h3>

          {/* ── Success State ── */}
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-10 flex flex-col items-center justify-center py-14 text-center"
            >
              <div className="text-6xl mb-4">🎉</div>
              <h4 className="text-white font-bold text-xl mb-2">Message Sent!</h4>
              <p className="text-secondary">
                Thank you! I'll get back to you as soon as possible.
              </p>
            </motion.div>
          )}

          {/* ── Form ── */}
          {status !== "success" && (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-10 flex flex-col gap-5"
              noValidate
            >
              {/* Honeypot — visually hidden, accessible to bots */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] opacity-0 pointer-events-none"
              />

              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-white font-medium text-sm flex items-center gap-2"
                  >
                    <FaUser className="text-cyan-400" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    disabled={isSending}
                    autoComplete="name"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-white font-medium text-sm flex items-center gap-2"
                  >
                    <FaEnvelope className="text-cyan-400" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    disabled={isSending}
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="text-white font-medium text-sm flex items-center gap-2"
                >
                  <FaTag className="text-cyan-400" />
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Collaboration, Internship Offer, Freelance Work"
                  disabled={isSending}
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-white font-medium text-sm flex items-center gap-2"
                >
                  <FaCommentAlt className="text-cyan-400" />
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, idea, or opportunity..."
                  disabled={isSending}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSending}
                aria-label={isSending ? "Sending message" : "Send message"}
                className="mt-2 py-4 px-10 bg-tertiary rounded-xl font-bold text-white shadow-card flex items-center justify-center gap-3 hover:bg-[#1f1d35] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    <div
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
                      role="status"
                      aria-label="Sending"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="transition-transform group-hover:translate-x-1" />
                    Send Message
                  </>
                )}
              </button>

              {/* Direct email fallback */}
              <p className="text-center text-secondary text-xs mt-1">
                Or email me directly at{" "}
                <a
                  href="mailto:rohitraj000200@gmail.com"
                  className="text-cyan-400 hover:underline font-medium transition-colors"
                >
                  rohitraj000200@gmail.com
                </a>
              </p>
            </form>
          )}
        </motion.div>

        {/* ── Earth 3D Canvas ── */}
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
        >
          <EarthCanvas />
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
