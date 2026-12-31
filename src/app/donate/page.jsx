import Link from "next/link";
import { PousseLivre, Dessin } from "@/components/Illustrations";

export const metadata = { title: "Donate · SEHATRA Hub" };

const besoins = [
  {
    id: "books",
    titre: "Books for the library",
    texte:
      "Books that get students reading and help them develop their interests.",
    liste: [
      "Malagasy authors",
      "African authors",
      "API (Asian Pacific Islander) authors",
    ],
    note: "From Malagasy, African and API publishers, in Malagasy and other indigenous languages, English or French.",
  },
  {
    id: "supplies",
    titre: "Stationery and craft supplies",
    texte:
      "Create a space for interaction and relaxation. Art and painting bring life to the walls and let students have fun.",
    liste: [
      "Paper",
      "Pens",
      "Markers",
      "Scissors",
      "Glue",
      "Notebooks",
      "Folders",
      "Art supplies",
    ],
  },
  {
    id: "people",
    titre: "People and NGO programmes",
    texte: (
      <>
        Our objective: to inspire, and{" "}
        <em lang="fr">ouvrir le champ des possibles</em> (open up the realm of
        possibilities).
      </>
    ),
    liste: [
      "NGO programmes from different fields",
      "People willing to show their younger selves different paths and ways of life",
      "Someone to guide students through soft or hard skills",
    ],
  },
  {
    id: "logistics",
    titre: "Material and logistics support",
    texte:
      "Make work, management and communication easier between volunteers, monitors and beneficiaries.",
    liste: [
      "Wi-Fi",
      "Office printer",
      "Paper",
      "Teachers’ office stationery",
      "Computers",
      "Furniture",
      "Plants",
    ],
  },
];

const categories = [
  "Knowledge & culture",
  "Creativity & expression",
  "People & opportunities",
  "Infrastructure & resources",
];

export default function DonatePage() {
  return (
    <main lang="en" className="bg-[#F5F5F2] text-[#302321]">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        {/* Introduction */}
        <header className="py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Texte */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B92F3B]">
                Support our community
              </p>

              <h1 className="mt-6 text-balance text-5xl font-bold leading-[1.06] tracking-[-0.045em] md:text-7xl xl:text-8xl">
                Help us make room for{" "}
                <span className="text-[#B92F3B]">possibilities.</span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-[#302321]/70">
                A book, a creative tool, a shared skill or a helping hand. Every
                contribution can open new perspectives for students and
                strengthen our learning community.
              </p>
            </div>

            {/* Illustration */}
            <img
              src="/illustrations/love.png"
              alt=""
              className="hidden w-full max-w-md justify-self-center object-contain lg:block"
            />
          </div>

          {/* Navigation */}
          <nav
            aria-label="Our needs"
            className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {besoins.map((b, i) => (
              <a
                key={b.id}
                href={`#${b.id}`}
                className="rounded-full border border-[#302321]/15 px-5 py-3.5 text-center text-sm font-medium transition-colors hover:border-[#B92F3B] hover:text-[#B92F3B]"
              >
                0{i + 1} · {b.titre}
              </a>
            ))}
          </nav>
        </header>

        {/* Les quatre besoins */}
        {besoins.map((b, i) => (
          <section
            key={b.id}
            id={b.id}
            className="grid scroll-mt-24 gap-10 border-t border-[#302321]/15 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:py-24"
          >
            <div>
              <Dessin index={i} className="mb-6 h-16 w-16 text-[#B92F3B]" />

              <div className="flex items-center gap-4">
                <span className="text-5xl font-bold tracking-[-0.06em] text-[#B92F3B] md:text-6xl">
                  0{i + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#302321]/45">
                  {categories[i]}
                </span>
              </div>

              <h2 className="mt-8 max-w-md text-3xl font-bold leading-tight tracking-[-0.04em] md:text-5xl">
                {b.titre}
              </h2>

              <p className="mt-5 max-w-md text-base leading-8 text-[#302321]/70">
                {b.texte}
              </p>
            </div>

            <div className="flex flex-col justify-end">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-[#302321]/45">
                What would help
              </p>

              <ul className="divide-y divide-[#302321]/15 border-t border-[#302321]/15">
                {b.liste.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between gap-4 py-4 text-sm font-medium md:text-base"
                  >
                    <span>{item}</span>
                    <span className="text-[#B92F3B]">&#8599;&#xFE0E;</span>
                  </li>
                ))}
              </ul>

              {b.note && (
                <p className="mt-5 max-w-lg text-sm leading-7 text-[#302321]/55">
                  {b.note}
                </p>
              )}
            </div>
          </section>
        ))}

        {/* Appel à l’action */}
        <section className="relative my-16 flex min-h-[560px] items-center justify-center overflow-hidden rounded-2xl bg-[#24201F] text-center text-white md:my-24">
          {/* Photo et voile sombre */}
          <div className="absolute inset-0 bg-[url('/photos/donate.jpg')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative px-6 py-20 md:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2E4C9]">
              Be part of the journey
            </p>

            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold leading-[1.08] tracking-[-0.05em] md:text-6xl">
              Every contribution{" "}
              <span className="text-[#F2E4C9]">opens a door.</span>
            </h2>

            <p className="mx-auto mb-9 mt-6 max-w-lg leading-8 text-white/85">
              Whether you have books to share, skills to teach or resources to
              offer, we would love to hear from you.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#B92F3B] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#A92732]"
            >
              Contact us to donate
              <span aria-hidden="true">&#8599;&#xFE0E;</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
