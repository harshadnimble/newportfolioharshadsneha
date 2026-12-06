"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA Banner */}
        <div className="bg-[#1a1a1a] rounded-3xl p-10 border border-white/5 mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-2">
              Have an Awesome Project<br />Idea? <span className="text-[#c8ff00]">Let&apos;s Discuss</span>
            </h2>
            {/* Quick email form */}
            <div className="flex gap-3 mt-6">
              <input
                type="email"
                placeholder="Enter Email Address"
                className="flex-1 max-w-xs bg-[#0d0d0d] border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c8ff00]/30"
              />
              <button className="bg-[#c8ff00] text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-[#b4e600] transition-colors">
                Send
              </button>
            </div>
          </div>

          {/* Stats pills */}
          <div className="flex flex-wrap gap-4 shrink-0">
            {[
              { value: "4.9/5", label: "Average Ratings" },
              { value: "25+", label: "Winning Awards" },
              { value: "Certified", label: "Product Designer" },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0d0d0d] rounded-2xl px-5 py-3 text-center min-w-[110px]">
                <p className="text-[#c8ff00] font-black text-lg">{stat.value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Full Contact Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#c8ff00] font-semibold text-sm uppercase tracking-widest mb-2">Get in Touch</p>
            <h3 className="text-3xl font-black text-white mb-4">Let&apos;s Connect</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim.
            </p>

            <div className="space-y-5">
              {[
                {
                  label: "Phone",
                  value: "+91 7738443636",
                  icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                },
                {
                  label: "Email",
                  value: "harshadnimble@gmail.com",
                  icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                },
                {
                  label: "Website",
                  value: "Portfolio-jcrea.com",
                  icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#c8ff00]/10 border border-[#c8ff00]/20 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-[#c8ff00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                    <p className="text-white font-semibold text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded-3xl p-8 border border-white/5">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Harshad Nimble"
                    className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#c8ff00]/30 focus:border-[#c8ff00]/40 transition"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Enter Email"
                    className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#c8ff00]/30 focus:border-[#c8ff00]/40 transition"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project Discussion"
                  className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#c8ff00]/30 focus:border-[#c8ff00]/40 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-1.5">Message</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                  className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#c8ff00]/30 focus:border-[#c8ff00]/40 transition resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#c8ff00] text-black font-bold py-3.5 rounded-xl hover:bg-[#b4e600] transition-colors text-sm"
              >
                {sent ? "✓ Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
