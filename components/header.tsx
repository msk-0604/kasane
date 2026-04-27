"use client";

import { useEffect, useState } from "react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="brand">
          kasane
        </a>
        <nav className="header-actions">
          <a className="header-link" href="#reserve">
            予約
          </a>
          <a className="header-link" href="tel:078-977-8898" aria-label="電話する">
            電話
          </a>
        </nav>
      </div>
    </header>
  );
}
