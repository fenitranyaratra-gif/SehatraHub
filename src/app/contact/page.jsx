"use client";
import { useState } from "react";
const EMAIL = "fenitranyaratra@gmail.com";
const CLE = "58abce34-f3d9-4a61-8e46-36b306c34b48";
const objectifs = [
  "A well-equipped and regularly used school library.",
  "A vibrant, multi-purpose space for meetings and activities.",
  "An expanded book collection better suited to students’ needs.",
  "Increased engagement with books and reading for pleasure.",
  "A stronger cultural and educational identity within the TASC High School in Alasora.",
];

const actions = [
  "Curate a functional library room.",
  "Create a multipurpose room for life and learning activities.",
  "Diversify the collection with books for pleasure reading.",
  "Introduce Francophone authors from Africa and Asia, and Malagasy works.",
  "Organize regular cultural, educational and extracurricular activities.",
  "Strengthen ties between students, the high school, teachers and the community.",
  "Introduce teenagers to a variety of opinions and develop critical thinking.",
];

const surtitre =
  "text-xs font-semibold uppercase tracking-[0.2em] text-[#B92F3B]";

const champ =
  "mt-3 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#C44A4A] focus:ring-2 focus:ring-[#C44A4A]/30";

export default function ContactPage() {
  const [statut, setStatut] = useState("");

  const envoyer = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    d.append("access_key", CLE);
    d.append("subject", `SEHATRA Hub: ${d.get("aim")}`);
    setStatut("envoi");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: d,
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      form.reset();
      setStatut("ok");
    } catch {
      setStatut("erreur");
    }
  };

  return (
    <main lang="en" className="bg-[#F5F5F2] text-[#302321]">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        {/* 01 — Hero / Our vision */}
        <header className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Texte */}
          <div>
            <p className={surtitre}>Our vision · Our commitment</p>

            <h1 className="mt-6 text-balance text-5xl font-bold leading-[1.06] tracking-[-0.045em] md:text-7xl xl:text-8xl">
              Creating space for{" "}
              <span className="text-[#B92F3B]">equal possibilities.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#302321]/70">
              We believe every student deserves access to knowledge, cultural
              expression and opportunities that extend beyond the classroom.
            </p>
          </div>

          {/* Illustration */}
          <img
            src="/illustrations/contact.png"
            alt=""
            className="hidden w-full max-w-md justify-self-center object-contain lg:block"
          />
        </header>

        {/* 02 — Our vision & roadmap */}
        <div className="grid gap-16 border-t border-[#302321]/15 py-20 md:grid-cols-2 md:gap-20 md:py-28">
          {/* Vision */}
          <section>
            <p className={surtitre}>01 — Our vision</p>

            <h2 className="mb-10 mt-5 text-3xl font-bold tracking-[-0.04em] md:text-4xl">
              What we aim to see.
            </h2>

            <ul className="divide-y divide-[#302321]/15 border-t border-[#302321]/15">
              {objectifs.map((texte, i) => (
                <li key={texte} className="flex gap-5 py-6">
                  <span className="text-sm font-semibold text-[#B92F3B]">
                    0{i + 1}
                  </span>
                  <p className="max-w-sm text-base leading-7">{texte}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Actions */}
          <section>
            <p className={surtitre}>02 — Our roadmap</p>

            <h2 className="mb-10 mt-5 text-3xl font-bold tracking-[-0.04em] md:text-4xl">
              What we need to do.
            </h2>

            <ol className="divide-y divide-[#302321]/15 border-t border-[#302321]/15">
              {actions.map((texte, i) => (
                <li key={texte} className="flex gap-5 py-6">
                  <span className="text-sm font-semibold text-[#B92F3B]">
                    0{i + 1}
                  </span>
                  <p className="max-w-sm text-base leading-7">{texte}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 03 — Transparency & progress */}
        <section className="border-t border-[#302321]/15 py-24 md:py-32">
          <p className={surtitre}>03 — Transparency & progress</p>

          <h2 className="mt-8 max-w-5xl text-3xl font-semibold leading-[1.2] tracking-[-0.04em] md:text-5xl">
            Openness creates trust.
            <span className="text-[#B92F3B]">
              {" "}
              Shared progress creates change.
            </span>
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#302321]/65">
            We believe in openness and shared progress. This website will keep
            you informed about completed actions, ongoing work and the next
            steps in building SEHATRA.
          </p>
        </section>

        {/* 04 — Get involved */}
        <section className="my-16 grid gap-12 rounded-2xl bg-[#24201F] p-7 text-[#F5F3EF] md:my-24 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:p-14">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C44A4A]">
                04 — Get involved
              </p>

              <h2 className="mt-8 text-4xl font-bold leading-[1.08] tracking-[-0.045em] md:text-6xl">
                Let&apos;s make
                <br />
                things <span className="text-[#C44A4A]">happen.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/60">
              Have an idea, want to volunteer, or interested in supporting our
              work? We&apos;d love to hear from you.
            </p>
          </div>

          <form onSubmit={envoyer} className="space-y-6">
            <label className="block text-sm font-medium">
              Your aim
              <select name="aim" required defaultValue="" className={champ}>
                <option value="" disabled className="text-black">
                  Choose one
                </option>
                <option className="text-black">Donate</option>
                <option className="text-black">Volunteer</option>
                <option className="text-black">Partner with us</option>
                <option className="text-black">Other</option>
              </select>
            </label>

            <label className="block text-sm font-medium">
              Your email
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={champ}
              />
            </label>

            <label className="block text-sm font-medium">
              Your inquiry
              <textarea
                name="inquiry"
                required
                rows={5}
                placeholder="Tell us about your idea..."
                className={`${champ} resize-y`}
              />
            </label>

            <button
              type="submit"
              disabled={statut === "envoi"}
              className="rounded-full bg-[#B92F3B] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#A92732] disabled:opacity-60"
            >
              {statut === "envoi" ? "Sending..." : "Send your message"}
            </button>

            <p role="status" className="text-sm text-white/80">
              {statut === "ok" && "Thank you! Your message has been sent."}
              {statut === "erreur" && "Something went wrong. Please try again."}
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
