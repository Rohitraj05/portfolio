 import { useState, useRef, type FormEvent, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { slideIn } from "../utils/motion";
import { EarthCanvas } from "./canvas";

export const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const validateForm = () => {
    const { name, email, message } = form;
    if (name.trim().length < 3) {
      toast.error("Please enter your full name.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return false;
    }
    if (message.trim().length < 5) {
      toast.error("Please write a short message.");
      return false;
    }
    return true;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    emailjs
      .send(
        import.meta.env.VITE_APP_SERVICE_ID,
        import.meta.env.VITE_APP_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Rohit Raj",
          from_email: form.email,
          to_email: import.meta.env.VITE_APP_EMAILJS_RECIEVER,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_KEY
      )
      .then(() => {
        toast.success("✅ Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => toast.error("❌ Failed to send message. Try again later."))
      .finally(() => setLoading(false));
  };

  return (
    <SectionWrapper idName="contact">
      <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
        {/* Contact Form */}
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="flex-[0.75] bg-[#1a1a2e] p-8 rounded-2xl shadow-xl border border-gray-700"
        >
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact Me</h3>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-6"
          >
            {["name", "email"].map((field, i) => (
              <div key={i} className="flex flex-col">
                <label
                  htmlFor={field}
                  className="text-white font-medium mb-2 capitalize"
                >
                  {field}*
                </label>
                <input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  id={field}
                  value={form[field as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={
                    field === "email"
                      ? "example@email.com"
                      : "Enter your name"
                  }
                  disabled={loading}
                  className="bg-[#232347] text-white py-3 px-5 rounded-lg outline-none border border-transparent focus:border-cyan-400 focus:shadow-cyan-500/20 focus:shadow-md transition-all"
                />
              </div>
            ))}

            {/* Message */}
            <div className="flex flex-col">
              <label
                htmlFor="message"
                className="text-white font-medium mb-2 capitalize"
              >
                Message*
              </label>
              <textarea
                name="message"
                id="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Type your message here..."
                disabled={loading}
                className="bg-[#232347] text-white py-3 px-5 rounded-lg outline-none border border-transparent focus:border-cyan-400 focus:shadow-cyan-500/20 focus:shadow-md transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-4 py-3 px-8 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-500 transition-all shadow-md hover:shadow-cyan-500/40 disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>

        {/* Earth 3D model */}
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
