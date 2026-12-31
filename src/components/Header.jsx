"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Google_Sans } from "next/font/google";

const logo = Google_Sans({ subsets: ["latin"], weight: "400" });

const ECOLE = "SEHATRA HUB";

const liens = [
  ["Home", "/"],
  ["Donate", "/donate"],
  ["Contact", "/contact"],
  ["Why Sehatra Hub", "/whyus"],
  ["Founder", "/founder"],
  ["Project", "/project"]
];

export default function Header() {
  const pathname = usePathname();
  const [ouvert, setOuvert] = useState(false);

  const fermer = () => setOuvert(false);

  const estActif = (url) =>
    url === "/" ? pathname === "/" : pathname.startsWith(url);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#B92F3B] text-white">
      <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between border-b border-white/15 px-6 lg:px-14">

        {/* Logo */}
        <Link
          href="/"
          onClick={fermer}
          className={`${logo.className} text-xl tracking-tight lg:text-2xl`}
        >
          {ECOLE}
          <span className="ml-1 text-white/60">.</span>
        </Link>

        {/* Navigation desktop */}
        <nav className="hidden items-center gap-10 lg:flex">
          {liens.map(([nom, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={estActif(url) ? "page" : undefined}
              className="group relative py-2 text-[14px] font-medium text-white/85 transition-colors hover:text-white"
            >
              {nom}
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-white transition-transform duration-300 ${
                  estActif(url)
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Inscription */}
        <Link
          href="/donate"
          className="hidden rounded-full border border-white/80 px-6 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-all duration-300 hover:bg-white hover:text-[#B92F3B] lg:block"
        >
          Donate
          <span className="ml-2">&#8599;&#xFE0E;</span>
        </Link>

        {/* Mobile button */}
        <button
          type="button"
          onClick={() => setOuvert(!ouvert)}
          aria-expanded={ouvert}
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-full border border-white/50 lg:hidden"
        >
          <span className="h-px w-4 bg-white" />
          <span className="h-px w-4 bg-white" />
        </button>
      </div>

      {/* Mobile navigation */}
      {ouvert && (
        <nav className="flex flex-col gap-2 border-b border-white/20 bg-[#B92F3B] px-6 py-5 lg:hidden">
          {liens.map(([nom, url]) => (
            <Link
              key={url}
              href={url}
              onClick={fermer}
              className="border-b border-white/10 py-3 text-sm font-medium"
            >
              {nom}
            </Link>
          ))}

          <Link
            href="/donate"
            onClick={fermer}
            className="mt-3 rounded-full border border-white px-5 py-3 text-center text-sm font-semibold transition-colors hover:bg-white hover:text-[#B92F3B]"
          >
            Donate &#8599;&#xFE0E;
          </Link>
        </nav>
      )}
    </header>
  );
}