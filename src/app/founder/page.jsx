export const metadata = { title: "The Founder · SEHATRA Hub" };
import Link from "next/link";
import { Fraunces } from "next/font/google";

const serif = Fraunces({ subsets: ["latin"], style: ["italic"] });
const liens = [
  [
    "About me",
    "My background and experience (PDF).",
    "https://8d52947a-aa10-4ef0-930a-ab410c4f7adc.filesusr.com/ugd/a9bc77_88fbb3fd72c44b28a841547fa7f37256.pdf",
  ],
  [
    "My story",
    "More about who I am and my journey.",
    "/project",
  ],
  [
    "Read my story",
    "My journey as an educator, researcher and organizer.",
    "/founder/more",
  ],
];

const surtitre =
  "text-xs font-semibold uppercase tracking-[0.2em] text-[#B92F3B]";

export default function FounderPage() {
  return (
    <main lang="en" className="bg-[#F5F5F2] text-[#302321]">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        {/* Présentation */}
        <header className="grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className={surtitre}>The founder</p>

            <p lang="mg" className={`${serif.className} mt-8 text-3xl text-[#B92F3B] md:text-4xl`}>
              Mbola tsara e!
            </p>

            <h1 className="mt-4 text-5xl font-bold leading-[1.05] tracking-[-0.045em] md:text-7xl">
              My name is{" "}
              <span className={`${serif.className} block font-medium tracking-[-0.02em] text-[#B92F3B]`}>
                Nambinina.
              </span>
            </h1>

            <p className="mt-6 text-sm uppercase tracking-[0.14em] text-[#302321]/60">
              a.k.a. Binina /been-a/
            </p>

            <p className="mt-6 max-w-md text-lg leading-8">
              I am a Malagasy human being, born in Antsiranana (Diego-Suarez), in the
              north of Madagascar.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
  {/* Motifs décoratifs en arrière-plan */}
  <div
    aria-hidden="true"
    className="absolute -right-5 -top-5 h-32 w-32 rounded-full border-2 border-[#B92F3B]/30 md:-right-10 md:-top-10 md:h-44 md:w-44"
  />

  <div
    aria-hidden="true"
    className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full border border-[#B92F3B]/25"
  />

  {/* Motif circulaire */}
  <div
    aria-hidden="true"
    className="absolute -left-8 top-1/3 h-20 w-20 rounded-full bg-[#F2E4C9] opacity-70"
  />

  {/* Photo */}
  <div
    role="img"
    aria-label="Nambinina, founder of SEHATRA Hub"
    className="relative z-10 aspect-[4/5] w-full rounded-t-full bg-[#F2E4C9] bg-[url('/photos/founder.jpg')] bg-cover bg-center"
  />
</div>
        </header>

        {/* Ce qui l'anime */}
        <section className="grid gap-10 border-t border-[#302321]/15 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:py-24">
          <h2 className="text-3xl font-bold leading-tight tracking-[-0.04em] md:text-5xl">
            Why I build this hub.
          </h2>
          <div className="space-y-5 text-lg leading-8 text-[#302321]/75">
            <p>
              I have dedicated my career to creating spaces where people can
              reconnect with their inner learner. My work comes from personal
              experience: navigating learning differences throughout my
              education.
            </p>
            <p>
              My teaching philosophy values cultural identity and builds
              linguistic confidence. I bring together French, English and
              Malagasy through culturally adapted activities and
              neurodiversity-aware methods.
            </p>
            <p>
              I strive to break cycles of hopelessness through advocacy, program
              innovation, and the empowerment of both students and teachers.
            </p>
          </div>
        </section>

        <figure className="border-t border-[#302321]/15 py-20 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <blockquote className="text-balance text-3xl font-semibold leading-[1.3] tracking-[-0.03em] md:text-5xl">
              <span aria-hidden="true" className="text-[#B92F3B]">
                “
              </span>
              I believe justice begins with affirming every young person's right
              to{" "}
              <span className="text-[#B92F3B]">
                dignity, safety, and self-expression.
              </span>
              <span aria-hidden="true" className="text-[#B92F3B]">
                ”
              </span>
            </blockquote>

            <figcaption className="mt-8 font-bold">Nambinina</figcaption>
          </div>
        </figure>

        {/* Découvrir plus */}
        <section className="py-16 md:py-24">
          <p className={surtitre}>Discover more about me</p>
          <h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] md:text-5xl">
            Masoandro.
          </h2>
          <p className="mb-10 mt-5 max-w-2xl text-lg leading-8 text-[#302321]/75">
            In Malagasy, <em lang="mg">masoandro</em> means "sun", a force of
            life, warmth and healing. It is the philosophy that everyone
            deserves to shine authentically.
          </p>
          <ul>
            {liens.map(([nom, detail, url]) => {
              const interne = url.startsWith("/");
              const Lien = interne ? Link : "a";

              return (
                <li key={url} className="border-t border-[#302321]/15">
                  <Lien
                    href={url}
                    {...(!interne && { target: "_blank", rel: "noopener noreferrer" })}
                    className="flex items-center justify-between gap-6 py-6 transition-colors hover:text-[#B92F3B]"
                  >
                    <span>
                      <span className="block text-xl font-bold">{nom}</span>
                      <span className="mt-1 block text-sm text-[#302321]/60">{detail}</span>
                    </span>
                    <span aria-hidden="true" className="text-2xl">
                      {interne ? "→" : "&#8599;&#xFE0E;"}
                    </span>
                  </Lien>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}