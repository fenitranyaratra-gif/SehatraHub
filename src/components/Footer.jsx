import Link from "next/link";

const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/nambinina-razafiarivony-949040145/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/annieline.arivony",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/stilnturfriendmbinina/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

function Ravinala() {
  return (
    <svg
      viewBox="-200 0 800 520"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="pointer-events-none absolute -right-48 bottom-0 w-[760px] max-w-none text-[#F2E4C9] opacity-[0.07] md:-right-32 md:w-[900px]"
    >
      {[-80, -64, -48, -32, -16, 0, 16, 32, 48, 64, 80].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 430)`}>
          <path d="M200 430V40M200 240C165 200 170 90 200 40c30 50 35 160 0 200Z" />
          <path d="M200 210l-24-30m24-5-25-32m25-3-20-30m20 95 24-30m-24-5 25-32m-25-3 20-30" />
        </g>
      ))}
      <path d="M184 520l8-90h16l8 90" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#24201F] text-[#F5F3EF]">
      <Ravinala />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Main footer */}
        <div className="grid gap-14 py-16 md:grid-cols-2 md:py-24">
          {/* Brand statement */}
          <div className="flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C44A4A]">
                SEHATRA HUB · TASC ALASORA
              </p>

              <h2 className="mt-8 text-4xl font-semibold leading-[1.1] tracking-[-0.045em] md:text-6xl">
                A space to learn.
                <br />
                A culture to share.
                <br />
                <span className="text-[#C44A4A]">A community to grow.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#AAA29C]">
              A community learning and cultural hub bringing people together
              through education, creativity and Malagasy culture.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-10 md:grid-cols-2 md:pl-12 md:pt-3">
            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-4"
            >
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C44A4A]">
                Explore
              </p>
              {[
                { label: "Project", href: "/project" },
                { label: "Donate", href: "/donate" },
                { label: "Founder", href: "/founder" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#D5D0CB] transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col items-start gap-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C44A4A]">
                Connect
              </p>

              <p className="text-sm leading-6 text-[#D5D0CB]">
                TASC Alasora
                <br />
                Antananarivo, Madagascar
              </p>

              <p className="text-sm text-[#AAA29C]">Open 6 days a week</p>
              <a
                href="mailto:mbinina.razafiarivony@yahoo.com"
                className="break-all text-sm text-[#D5D0CB] underline underline-offset-4 transition-colors hover:text-white"
              >
                mbinina.razafiarivony@yahoo.com
              </a>
              <div className="mt-2 flex items-center gap-5">
                {socials.map(({ name, href, icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="text-[#AAA29C] transition-colors hover:text-[#C44A4A]"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-xs text-[#AAA29C] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SEHATRA HUB. All rights reserved.</p>
          <p className="uppercase tracking-[0.12em]">
            Rooted in Malagasy kolontsaina.
          </p>
        </div>
      </div>
    </footer>
  );
}
