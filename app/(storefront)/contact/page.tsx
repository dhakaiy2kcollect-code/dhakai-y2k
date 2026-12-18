"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);

  // Admin Settings থেকে আসা Contact Info
  const [contactPhone, setContactPhone] = useState("+880 1700 000000");
  const [contactEmail, setContactEmail] = useState("support@dhakaiy2k.com");

  // সেটিংস লোড
  useEffect(() => {
    const loadSettings = async () => {
      const { data } = await supabase
        .from("site_settings")
        .select("key, value")
        .in("key", ["contact_phone", "contact_email"]);

      if (data) {
        data.forEach((item) => {
          if (item.key === "contact_phone") setContactPhone(item.value);
          if (item.key === "contact_email") setContactEmail(item.value);
        });
      }
    };
    loadSettings();
  }, []);

  // কুলডাউন টাইমার
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldown > 0 || sending) return;

    setSending(true);
    setError("");

    try {
      const { error } = await supabase.from("messages").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
      });

      if (error) throw error;

      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
      setCooldown(60);
      setTimeout(() => setSuccess(false), 5000);
    } catch {
      setError("Failed to send message. Try again.");
    } finally {
      setSending(false);
    }
  };

  // WhatsApp লিংক (শুধু ডিজিট)
  const whatsappNumber = contactPhone.replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-16 bg-bg flex flex-col items-center">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="font-display text-5xl md:text-7xl text-offwhite">
          GET IN <span className="text-red-glow">TOUCH</span>
        </h1>
        <p className="text-gray-400 mt-4 tracking-widest uppercase text-xs md:text-sm">
          We're here to help
        </p>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        
        {/* Left Side: Contact Info */}
        <div className="space-y-10">
          <div>
            <h3 className="font-display text-2xl text-offwhite mb-2 tracking-widest">EMAIL US</h3>
            <a
              href={`mailto:${contactEmail}`}
              className="text-gray-400 hover:text-red-glow transition"
            >
              {contactEmail}
            </a>
          </div>

          <div>
            <h3 className="font-display text-2xl text-offwhite mb-2 tracking-widest">CALL US</h3>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-glow transition inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.347-.347.52-.52.174-.174.232-.297.347-.495.116-.198.058-.372-.058-.52-.116-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              {contactPhone}
            </a>
          </div>

          <div>
            <h3 className="font-display text-2xl text-offwhite mb-2 tracking-widest">VISIT US</h3>
            <p className="text-gray-400">
              Dhaka, Bangladesh<br />
              (Online Store Only)
            </p>
          </div>

          <div>
            <h3 className="font-display text-2xl text-offwhite mb-2 tracking-widest">FOLLOW US</h3>
            <div className="flex gap-6 text-gray-400">
              <a href="https://www.instagram.com/dhakai.y2k/" target="_blank" rel="noopener noreferrer" className="hover:text-red-glow transition">
                Instagram
              </a>
              <a href="https://www.facebook.com/share/152Ys5Zv69d/" target="_blank" rel="noopener noreferrer" className="hover:text-red-glow transition">
                Facebook
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-red-glow transition">
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              required
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-surface border border-gray-700 p-4 text-offwhite placeholder-gray-500 focus:outline-none focus:border-red-glow transition-colors"
            />
          </div>
          <div>
            <input
              type="email"
              required
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-surface border border-gray-700 p-4 text-offwhite placeholder-gray-500 focus:outline-none focus:border-red-glow transition-colors"
            />
          </div>
          <div>
            <textarea
              required
              placeholder="Your Message"
              rows={6}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-surface border border-gray-700 p-4 text-offwhite placeholder-gray-500 focus:outline-none focus:border-red-glow transition-colors resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={sending || cooldown > 0}
            className="w-full bg-red-main text-offwhite font-display tracking-widest py-4 hover:bg-red-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending
              ? "SENDING..."
              : cooldown > 0
              ? `WAIT ${cooldown}s`
              : "SEND MESSAGE"}
          </button>

          {success && (
            <p className="text-green-500 text-sm text-center">
              Message sent successfully!
            </p>
          )}
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}
        </form>

      </div>
    </div>
  );
}