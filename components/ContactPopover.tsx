"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/site";
import { Icon } from "./Icons";
import { useUI } from "./Providers";

export function ContactPopover() {
  const { contactOpen, setContactOpen } = useUI();
  const ref = useRef<HTMLDialogElement>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (contactOpen && !d.open) d.showModal();
    if (!contactOpen && d.open) d.close();
  }, [contactOpen]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setToast("Email copied");
    } catch {
      setToast(contact.email);
    }
    setTimeout(() => setToast(""), 2400);
  };

  return (
    <dialog
      ref={ref}
      className="popover glass glass-strong"
      aria-label="Contact"
      data-lenis-prevent
      onClose={() => setContactOpen(false)}
      onClick={(e) => {
        // click outside the panel closes it
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) setContactOpen(false);
      }}
    >
      <div className="list">
        <a href={`mailto:${contact.email}`}>
          <span>Email<small>{contact.email}</small></span>
          <Icon name="mail" className="icon chev" />
        </a>
        <button type="button" onClick={copy}>
          <span>Copy email address</span>
          <Icon name="copy" className="icon chev" />
        </button>
        <a href={contact.phoneHref}>
          <span>Phone<small>{contact.phone}</small></span>
          <Icon name="phone" className="icon chev" />
        </a>
        <a href={contact.linkedin} target="_blank" rel="noopener">
          <span>LinkedIn<small>Rafi Rasendrya Favian</small></span>
          <Icon name="arrowUpRight" className="icon chev" />
        </a>
        <a href={contact.resume} target="_blank" rel="noopener">
          <span>Resume<small>Google Drive</small></span>
          <Icon name="arrowUpRight" className="icon chev" />
        </a>
      </div>
      <p className="toast" role="status" aria-live="polite">{toast}</p>
    </dialog>
  );
}
