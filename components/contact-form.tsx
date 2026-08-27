"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/app/contact-action";

const initialState: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={action}>
      <div className="flex flex-col gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fname" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Name <span aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="fname"
              name="name"
              placeholder="Jane Smith"
              required
              autoComplete="name"
              className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3 placeholder-zinc-600 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="femail" className="block text-xs font-medium text-zinc-400 mb-1.5">
              Email <span aria-hidden="true">*</span>
            </label>
            <input
              type="email"
              id="femail"
              name="email"
              placeholder="jane@company.com"
              required
              autoComplete="email"
              className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3 placeholder-zinc-600 focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        <div>
          <label htmlFor="fsubject" className="block text-xs font-medium text-zinc-400 mb-1.5">
            Subject
          </label>
          <input
            type="text"
            id="fsubject"
            name="subject"
            placeholder="Project inquiry"
            className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3 placeholder-zinc-600 focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        <div>
          <label htmlFor="fmessage" className="block text-xs font-medium text-zinc-400 mb-1.5">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="fmessage"
            name="message"
            rows={4}
            placeholder="Tell me about your project..."
            required
            className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3 placeholder-zinc-600 focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        {state.status !== "idle" && (
          <p
            className={`text-sm px-4 py-3 rounded-xl ${
              state.status === "success"
                ? "bg-green-900/30 text-green-400 border border-green-800"
                : "bg-red-900/30 text-red-400 border border-red-800"
            }`}
            role="alert"
          >
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="shimmer w-full bg-accent text-white font-display font-bold text-sm py-3.5 rounded-xl hover:bg-accent-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {pending ? "Sending…" : "Send message →"}
        </button>
      </div>
    </form>
  );
}
