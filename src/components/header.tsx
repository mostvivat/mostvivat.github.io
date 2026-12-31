"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Command, Menu, Moon, Search, Sun, X } from "lucide-react";
import { sections } from "@/data/profile";
import { Brand } from "./marks";

type Destination = { label: string; href: string };
const navigation = sections.map(({ label, id }) => ({ label, href: "/#" + id }));

function ThemeButton() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const sync = () => setLight(document.documentElement.dataset.theme === "light");
    sync();
    window.addEventListener("pageshow", sync);
    return () => window.removeEventListener("pageshow", sync);
  }, []);
  function toggle() {
    const mode = light ? "dark" : "light";
    document.documentElement.dataset.theme = mode;
    setLight(!light);
    try { localStorage.setItem("theme", mode); } catch { /* Storage may be restricted. */ }
  }
  return (
    <button className="icon-btn theme" onClick={toggle} aria-label={light ? "Switch to dark mode" : "Switch to light mode"}>
      <Sun className="sun" size={20} /><Moon className="moon" size={20} />
    </button>
  );
}

export function Header({ cases }: { cases: Destination[] }) {
  const pathname = usePathname();
  const [current, setCurrent] = useState("overview");
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const results = menu ? navigation : [...navigation, ...cases].filter(item =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  function open(asMenu = false) {
    if (dialog.current?.open) return;
    setMenu(asMenu);
    setQuery("");
    setIndex(0);
    dialog.current?.showModal();
    requestAnimationFrame(() => {
      if (!asMenu) input.current?.focus();
      else dialog.current?.querySelector("a")?.focus();
    });
  }

  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
    function handleKeys(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    function update() {
      const above = sections.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top < 145;
      });
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      setCurrent(end ? "contact" : above.at(-1)?.id ?? "overview");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  const active = pathname === "/" ? current : pathname.startsWith("/projects/") ? "projects" : "";
  return (
    <header className="site-header">
      <div className="wrap topbar">
        <Brand />
        <nav className="desktop-nav" aria-label="Main">
          {sections.map(({ id, label }) => (
            <a key={id} href={"/#" + id} aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
        <div className="controls">
          <button className="shortcut" onClick={() => open()} aria-label="Open command palette" aria-keyshortcuts="Control+k Meta+k">
            <Command size={15} strokeWidth={1.8} /><span>K</span>
          </button>
          <span className="control-divider" />
          <ThemeButton />
          <button aria-label="Open menu" className="icon-btn mobile-menu" onClick={() => open(true)}><Menu size={22} /></button>
        </div>
      </div>
      <dialog ref={dialog} className="palette" aria-label={menu ? "Navigation" : "Command palette"}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <div className="searchbar">
            {menu ? <strong>Menu</strong> : <>
              <Search size={19} />
              <input ref={input} value={query} aria-label="Search sections and projects" placeholder="Search sections and projects…"
                autoComplete="off" onChange={event => { setQuery(event.target.value); setIndex(0); }}
                role="combobox" aria-expanded="true" aria-controls="matches"
                aria-activedescendant={results.length ? "match-" + index : undefined}
                onKeyDown={event => {
                  if (!results.length) return;
                  if (event.key === "Enter") {
                    event.preventDefault();
                    document.getElementById("match-" + index)?.click();
                  }
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    const next = (index + (event.key === "ArrowUp" ? -1 : 1) + results.length) % results.length;
                    setIndex(next);
                    document.getElementById("match-" + next)?.scrollIntoView({ block: "nearest" });
                  }
                }} />
            </>}
            <button className="icon-btn" aria-label="Close" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          <div className="matches" id="matches" role={menu ? "navigation" : "listbox"} aria-label="Destinations">
            {results.map(({ href, label }, i) => (
              <a href={href} id={"match-" + i} key={href} role={menu ? undefined : "option"}
                tabIndex={menu ? 0 : -1} aria-selected={menu ? undefined : i === index} onClick={() => dialog.current?.close()}>
                {label}{!menu && <span>{href.startsWith("/#") ? "Section" : "Case study"}</span>}
              </a>
            ))}
          </div>
          {!results.length && <p role="status">No matching sections or projects.</p>}
        </div>
      </dialog>
    </header>
  );
}
