"use client";

import { useState } from "react";
import { useLang } from "../i18n/client";

export default function ContactSection() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError(t("contact.form.error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-soft py-10 sm:py-16 lg:py-20 px-4">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">

        {/* Left — info */}
        <div>
          <p className="text-teal text-sm font-bold tracking-widest uppercase mb-3 relative inline-block">
            {t("contact.badge")}
            <span className="absolute -bottom-1 left-0 right-0 h-px bg-teal opacity-40" />
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy dark:text-white mt-3 mb-4 sm:mb-6 leading-snug">
            {t("contact.heading")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-10">
            {t("contact.description")}
          </p>

          <div className="flex flex-col gap-6">
            <ContactInfo
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              }
              label={t("contact.info.location")}
              value={t("contact.info.locationValue")}
            />
            <ContactInfo
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.15 3.38 2 2 0 0 1 3.12 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/>
                </svg>
              }
              label={t("contact.info.phone")}
              value={t("contact.info.phoneValue")}
            />
            <ContactInfo
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              }
              label={t("contact.info.email")}
              value={t("contact.info.emailValue")}
            />
            <ContactInfo
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              }
              label={t("contact.info.hours")}
              value={t("contact.info.hoursValue")}
            />
          </div>
        </div>

        {/* Right — form */}
        <div className="bg-elevated rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700/60 p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#3BBFB3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-navy dark:text-white">{t("contact.form.successTitle")}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{t("contact.form.successDesc")}</p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", subject: "", message: "" }); }}
                className="mt-2 text-teal text-sm font-semibold hover:underline"
              >
                {t("contact.form.sendAnother")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h3 className="text-xl font-bold text-navy dark:text-white mb-1">{t("contact.form.title")}</h3>

              <Field label={t("contact.form.fullName")} name="name" type="text" placeholder={t("contact.form.fullNamePh")} value={form.name} onChange={handleChange} required />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label={t("contact.form.phone")} name="phone" type="tel" placeholder={t("contact.form.phonePh")} value={form.phone} onChange={handleChange} />
                <Field label={t("contact.form.subject")} name="subject" type="text" placeholder={t("contact.form.subjectPh")} value={form.subject} onChange={handleChange} />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">{t("contact.form.message")}</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder={t("contact.form.messagePh")}
                  className="w-full border border-gray-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm text-gray-800 dark:text-gray-100 bg-input placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal resize-none transition"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal hover:bg-teal-dark text-white font-bold text-sm tracking-widest py-4 rounded-lg transition-colors mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? t("contact.form.submitting") : t("contact.form.submit")}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-full bg-teal/10 flex items-center justify-center text-teal shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-gray-700 dark:text-gray-200 text-sm font-medium" dangerouslySetInnerHTML={{ __html: value }} />
      </div>
    </div>
  );
}

function Field({
  label, name, type, placeholder, value, onChange, required,
}: {
  label: string; name: string; type: string; placeholder: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="border border-gray-200 dark:border-slate-700 rounded-lg px-4 py-3 text-sm text-gray-800 dark:text-gray-100 bg-input placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition"
      />
    </div>
  );
}
