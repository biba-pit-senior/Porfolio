"use client";

import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    if (!form.current) return;

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        }
      )
      .then(
        () => {
          setStatus('success');
          form.current?.reset();
        },
        (error) => {
          console.error('FAILED...', error.text);
          setStatus('error');
        }
      );
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-white border-4 border-black rounded-[2rem] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <h2 className="text-2xl font-black text-black mb-6 uppercase tracking-wide">Say Hello</h2>
      
      <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="font-bold text-black text-sm uppercase">Name</label>
          <input
            type="text"
            name="from_name"
            required
            className="p-3 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-black/20 transition-all font-medium"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold text-black text-sm uppercase">Email</label>
          <input
            type="email"
            name="from_email"
            required
            className="p-3 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-black/20 transition-all font-medium"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-bold text-black text-sm uppercase">Message</label>
          <textarea
            name="message"
            required
            rows={4}
            className="p-3 border-4 border-black rounded-xl focus:outline-none focus:ring-4 focus:ring-black/20 transition-all font-medium resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="mt-4 py-3 px-6 bg-black text-white font-black uppercase tracking-wider rounded-xl border-4 border-black hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'sending' ? 'Sending...' : 'Send Message'}
        </button>

        {status === 'success' && (
          <p className="text-center font-bold text-green-600 mt-2">Message sent successfully!</p>
        )}
        {status === 'error' && (
          <p className="text-center font-bold text-red-600 mt-2">Something went wrong. Try again.</p>
        )}
      </form>
    </div>
  );
}