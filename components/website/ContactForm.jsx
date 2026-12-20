"use client";

import toast, { Toaster } from "react-hot-toast";

export default function ContactForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
    toast.success("Thank you for contacting Kokan Help Foundation.");
    event.currentTarget.reset();
  };

  return (
    <>
      <Toaster position="bottom-right" toastOptions={{ duration: 3500 }} />
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
              Your Name *
            </label>
            <input
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-brand-blue"
              placeholder="Full Name"
              required
              type="text"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
              Phone / WhatsApp *
            </label>
            <input
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-brand-blue"
              placeholder="+92 300 0000000"
              required
              type="tel"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
            Department / Inquiry Type
          </label>
          <select className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-brand-blue">
            <option>Privilege Discount Card Desk (KCP)</option>
            <option>Monthly Ration &amp; Essential Family Aid</option>
            <option>Schools &amp; Universities Concession Desk</option>
            <option>Hospitals, Ambulance &amp; Medical Aid</option>
            <option>Partner MoU Request (School / University / Hospital)</option>
            <option>Donations, Zakat &amp; General Inquiry</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
            Message *
          </label>
          <textarea
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-brand-blue"
            placeholder="How can Kokan Help Foundation assist you or collaborate?"
            required
            rows={4}
          />
        </div>
        <button
          className="px-8 py-4 rounded-xl bg-brand-blue hover:bg-brand-navy text-white font-extrabold text-sm shadow transition"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </>
  );
}
