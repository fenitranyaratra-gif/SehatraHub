"use client";
import Link from "next/link";
import { motion } from "motion/react";

const apparition = {
  cache: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const vue = {
  variants: apparition,
  initial: "cache",
  whileInView: "visible",
  viewport: { once: true, amount: 0.2 },
};

// Illustrations au trait
const dessins = {
  livre:
    "M32 18C25 12 15 12 8 15v35c7-3 17-3 24 3 7-6 17-6 24-3V15c-7-3-17-3-24 3Zm0 0v35",
  pousse:
    "M32 56V30m0 8C18 38 12 30 12 18c14 0 20 8 20 20Zm0-8c0-14 8-22 20-22 0 14-8 22-20 22Z",
  cercle:
    "M32 8a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM14 36a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm36 0a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM22 19 16 33m26-14 6 14M23 48q9 5 18 0",
  mains:
    "M32 54C18 45 8 36 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 12-10 21-24 30Z",
};

function Dessin({ nom, className = "h-14 w-14" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={dessins[nom]} />
    </svg>
  );
}

// Mets tes images dans public/photos/. Sans image, un bloc crème reste affiché.
function Photo({ src, alt, className }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`bg-[#F2E4C9] bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url('/photos/${src}')` }}
    />
  );
}

const piliers = [
  {
    illustration: "cultural-expression.png",
    titre: "Cultural expression",
    texte:
      "Celebrating Malagasy knowledge, books, authors, and indigenous intellectual traditions.",
  },
  {
    illustration: "community-learning.png",
    titre: "Community learning",
    texte:
      "Bringing students, parents, teachers, and organizations together through shared experiences.",
  },
  {
    illustration: "regenerative-education.png",
    titre: "Regenerative education",
    texte:
      "Creating opportunities to learn beyond mandatory curricula, with an open mind toward African and global cultures.",
  },
];

const espaces = [
  {
    titre: "Art Library",
    categorie: "Culture & resources",
    photo: "bibliotheque.jpg",
    dessin: "livre",
    textes: [
      "A growing collection of books featuring Malagasy authors, supported by book donations and shared reading.",
      "The library also provides audiovisual materials, including films, documentaries, and educational resources.",
    ],
  },
  {
    titre: "Volunteer Space",
    categorie: "Youth & leadership",
    photo: "benevoles.jpg",
    dessin: "pousse",
    textes: [
      "A space where student volunteers contribute to community learning and help maintain our vibrant art space.",
      "Through their commitment, volunteers develop leadership and responsibility, earning certificates of achievement. They are part of SEHATRA's legacy: passing down knowledge and supporting others.",
    ],
  },
  {
    titre: "Collaborative Projects",
    categorie: "Partnerships & initiatives",
    photo: "projets.jpg",
    dessin: "cercle",
    textes: [
      "We collaborate with organizations that use creativity, education, and well-being to strengthen communities.",
    ],
    liens: [
      [
        "Nifin'Akanga — Artivism Programme",
        "Creativity and community engagement through art.",
        "http://www.nifinakanga.org/en/projects/",
      ],
      [
        "Water Yourself",
        "Psychosocial support and mental health awareness to help prevent school dropout and bullying.",
        "https://water-yourself.com/fr/",
      ],
    ],
  },
  {
    titre: "Community Space",
    categorie: "Parents & teachers",
    photo: "communaute.jpg",
    dessin: "mains",
    textes: [
      "Parents and teachers are active participants in the learning environment, creating a shared system of support.",
      "A space where everyone can contribute, learn from one another, and find support within the community.",
    ],
  },
];

const surtitre =
  "mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#B92F3B]";
const grandTitre =
  "text-balance text-4xl font-extrabold leading-[1.1] tracking-[-0.035em] md:text-6xl";
const page = "mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32";

export default function Sections() {
  return (
    <>
      <section
        lang="en"
        className="overflow-hidden bg-[#FAF8F3] text-[#302321]"
      >
        <div className={page}>
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <motion.div {...vue}>
              <p className={surtitre}>Who we are</p>
              <h2 className={grandTitre}>
                Learning rooted in culture.{" "}
                <span className="text-[#B92F3B]">
                  Growing through community.
                </span>
              </h2>
              <p className="mt-8 text-lg leading-[1.8]">
                SEHATRA Hub is a living, evolving initiative that brings
                cultural expression, community learning, and educational
                transformation together.
              </p>
              <p className="mt-4 leading-[1.8] text-[#302321]/70">
                Grounded in a decolonial and regenerative philosophy, we place
                Malagasy knowledge and indigenous intellectual traditions at the
                center, while opening pathways to African, API, and global
                literatures.
              </p>
              <Link
                href="/ecole"
                className="mt-8 inline-block rounded-full bg-[#B92F3B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A92732]"
              >
                Donate
              </Link>
            </motion.div>

            {/* Collage */}
            <motion.div {...vue} className="relative pb-20 pr-10">
              <Photo
                src="groupe.jpg"
                alt="Students of the hub together"
                className="aspect-[4/5] w-full rounded-t-full"
              />
              <Photo
                src="lecture.jpg"
                alt="Students reading"
                className="absolute bottom-0 right-0 aspect-square w-1/2 rounded-2xl border-8 border-[#FAF8F3]"
              />
              <Dessin
                nom="pousse"
                className="absolute -left-4 bottom-8 h-28 w-28 -rotate-12 text-[#C44848]"
              />
            </motion.div>
          </div>

          <div className="mt-24 grid gap-5 md:grid-cols-3">
            {piliers.map((pilier) => (
              <motion.div
                key={pilier.titre}
                {...vue}
                className="rounded-3xl border-2 border-[#B92F3B]/20 p-8 transition-colors hover:border-[#B92F3B]/50"
              >
                <img
                  src={`/illustrations/${pilier.illustration}`}
                  alt=""
                  aria-hidden="true"
                  className="mb-8 h-28 w-28 object-contain"
                />

                <h3 className="mb-3 text-2xl font-bold tracking-tight">
                  {pilier.titre}
                </h3>

                <p className="leading-[1.7] text-[#302321]/75">
                  {pilier.texte}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section lang="en" className="bg-white text-[#302321]">
        <div className={page}>
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <p className={surtitre}>Our spaces & initiatives</p>
            <h2 className={grandTitre}>
              A space to explore,{" "}
              <span className="text-[#B92F3B]">create and connect.</span>
            </h2>
          </div>

          <div className="space-y-20 md:space-y-28">
            {espaces.map((e, i) => (
              <motion.article
                key={e.titre}
                {...vue}
                className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
              >
                <Photo
                  src={e.photo}
                  alt={e.titre}
                  className={`aspect-[4/3] rounded-3xl ${i % 2 ? "md:order-2" : ""}`}
                />
                <div>
                  <Dessin
                    nom={e.dessin}
                    className="mb-5 h-12 w-12 text-[#C44848]"
                  />
                  <p className={surtitre}>{e.categorie}</p>
                  <h3 className="mb-5 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
                    {e.titre}
                  </h3>
                  {e.textes.map((t) => (
                    <p key={t} className="mb-4 leading-[1.8] text-[#302321]/75">
                      {t}
                    </p>
                  ))}
                  {e.liens?.map(([nom, desc, url]) => (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border-t border-[#302321]/20 py-4 text-sm font-semibold hover:text-[#B92F3B]"
                    >
                      {nom} &#8599;&#xFE0E;
                      <span className="mt-1 block font-normal text-[#302321]/60">
                        {desc}
                      </span>
                    </a>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            {...vue}
            className="relative mt-24 border-t border-[#302321]/15 py-20 text-center md:mt-36 md:py-28"
          >
            {/* Illustrations sur les côtés */}
            <img
              src="/illustrations/vision-gauche.png"
              alt=""
              className="pointer-events-none absolute bottom-10 left-0 hidden w-60 object-contain xl:block"
            />
            <img
              src="/illustrations/vision-droite.png"
              alt=""
              className="pointer-events-none absolute right-0 top-16 hidden w-60 object-contain xl:block"
            />

            <div className="mx-auto flex max-w-3xl flex-col items-center">
              <h2 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-[-0.035em] md:text-6xl">
                Different spaces.{" "}
                <span className="text-[#B92F3B]">One shared purpose.</span>
              </h2>
              <p className="mt-6 max-w-xl leading-relaxed text-[#302321]/70 md:text-lg">
                Volunteer, donate books, or partner with us. There is a place
                for you at SEHATRA Hub.
              </p>
              <Link
                href="/contact"
                className="mt-9 rounded-full bg-[#B92F3B] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#A92732]"
              >
                Engage with us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
