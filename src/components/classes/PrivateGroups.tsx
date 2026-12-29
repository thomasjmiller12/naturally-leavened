"use client";

import { useRef, useState } from "react";
import { HAYLEE_EMAIL, privateClassInquiry } from "@/lib/contact";

export default function PrivateGroups() {
  const groupSize = useRef<HTMLInputElement>(null);
  const draft = useRef<HTMLDialogElement>(null);
  const [size, setSize] = useState("");
  const [dates, setDates] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const inquiry = privateClassInquiry(size, dates);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(inquiry.message);
      setCopyStatus("Message copied.");
    } catch {
      setCopyStatus("Select the message above and copy it manually.");
    }
  }

  return (
    <section
      id="private-groups"
      className="mx-auto w-[var(--sheet)] max-w-6xl scroll-mt-24 bg-brown-deep text-warm-white grid md:grid-cols-2 gap-8 lg:gap-16 items-center p-6 sm:p-12 rounded-sm"
    >
      <div>
        <h2 className="font-serif text-5xl tracking-tight">Private groups</h2>
        <p className="mt-4 max-w-sm leading-relaxed">
          Email or text me for available dates and pricing.
        </p>
        <p className="mt-4 select-all text-sm">{HAYLEE_EMAIL}</p>
      </div>
      <div className="space-y-5">
        <label className="block text-sm font-medium">
          Group size
          <input
            ref={groupSize}
            type="number"
            min="2"
            inputMode="numeric"
            placeholder="4"
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="block w-full bg-warm-white text-brown-dark mt-2 rounded-lg px-4 py-3 text-base"
          />
        </label>
        <label className="block text-sm font-medium">
          Preferred dates
          <input
            type="text"
            placeholder="Saturday afternoons in March"
            maxLength={140}
            value={dates}
            onChange={(event) => setDates(event.target.value)}
            className="block w-full bg-warm-white text-brown-dark mt-2 rounded-lg px-4 py-3 text-base"
          />
        </label>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 max-sm:justify-center">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              if (!groupSize.current?.reportValidity()) return;
              setCopyStatus("");
              draft.current?.showModal();
            }}
            className="inline-block font-semibold bg-warm-white text-olive rounded-full px-6 py-3 hover:bg-cream"
          >
            Open email draft
          </button>
          <a
            onClick={(event) => {
              if (!groupSize.current?.reportValidity()) event.preventDefault();
            }}
            href={inquiry.sms}
            className="underline underline-offset-4 font-medium"
          >
            Text Haylee
          </a>
        </div>
      </div>
      <dialog
        ref={draft}
        aria-labelledby="draft-title"
        className="m-auto w-[var(--sheet)] max-w-lg rounded-sm bg-cream p-6 text-brown-dark backdrop:bg-brown-deep/70 sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <h3 id="draft-title" className="font-serif text-4xl tracking-tight">Email draft</h3>
          <button type="button" onClick={() => draft.current?.close()} className="text-link py-3">
            Close
          </button>
        </div>
        <p className="mt-4 text-sm">To <span className="select-all">{HAYLEE_EMAIL}</span></p>
        <p className="my-5 select-all border-y border-golden/50 py-5 leading-relaxed wrap-anywhere">
          {inquiry.message}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 max-sm:justify-center">
          <a
            href={inquiry.gmail}
            target="_blank"
            rel="noopener noreferrer"
            className="book-link max-sm:w-full"
          >
            Open Gmail
          </a>
          <a href={inquiry.email} className="text-link py-2">Use mail app</a>
          <button type="button" onClick={copyMessage} className="text-link py-2">
            Copy message
          </button>
        </div>
        <p role="status" className="mt-3 text-sm empty:mt-0">{copyStatus}</p>
      </dialog>
    </section>
  );
}
