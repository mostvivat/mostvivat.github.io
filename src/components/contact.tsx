"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GitHub, LinkedIn } from "./marks";

export function SocialLinks({ includeLocation = false }: { includeLocation?: boolean }) {
  return (
    <div className="socials">
      <a href={profile.social.github} aria-label="GitHub" title="GitHub"><GitHub /></a>
      <a href={profile.social.linkedin} aria-label="LinkedIn" title="LinkedIn"><LinkedIn /></a>
      <a href={"mailto:" + profile.email} aria-label={"Email " + profile.name} title={profile.email}><Mail size={21} /></a>
      {includeLocation && <span className="location"><MapPin size={16} />{profile.location}</span>}
    </div>
  );
}

export function Email() {
  const [message, setMessage] = useState("");
  const address = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Copied");
    } catch {
      if (address.current) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setMessage("Email selected. Copy it manually.");
    }
    timer.current = setTimeout(() => setMessage(""), 3500);
  }
  return (
    <div className="email">
      <div className="flex items-center gap-3">
        <a ref={address} href={"mailto:" + profile.email}>{profile.email}</a>
        <button className="icon-btn" aria-label="Copy email" title="Copy email" onClick={copy}>
          {message === "Copied" ? <Check size={19} /> : <Copy size={19} />}
        </button>
      </div>
      <span role="status">{message}</span>
    </div>
  );
}
