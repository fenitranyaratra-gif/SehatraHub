"use client";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
const titre = "A Community Learning Hub Rooted in Malagasy Culture.";

const piliers = [
  {
    numero: "01",
    titre: "Cultural expression",
    texte:
      "Celebrating Malagasy knowledge, books, authors, and indigenous intellectual traditions.",
  },
  {
    numero: "02",
    titre: "Community learning",
    texte:
      "Bringing students, parents, teachers, and organizations together through shared experiences.",
  },
  {
    numero: "03",
    titre: "Regenerative education",
    texte:
      "Creating opportunities to learn beyond mandatory curricula, with an open mind toward African and global cultures.",
  },
];

const apparition = {
  cache: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const espaces = [
  {
    numero: "01",
    titre: "Art Library",
    categorie: "CULTURE & RESOURCES",
    description:
      "A growing collection of books featuring Malagasy authors, supported by book donations and shared reading.",
    detail:
      "The library also provides audiovisual materials, including films, documentaries, and educational resources.",
  },
  {
    numero: "02",
    titre: "Volunteer Space",
    categorie: "YOUTH & LEADERSHIP",
    description:
      "A space where student volunteers contribute to community learning and help maintain our vibrant art space.",
    detail:
      "Through their commitment, volunteers develop leadership and responsibility, earning certificates of achievement. They are part of SEHATRA's legacy: passing down knowledge and supporting others.",
  },
  {
    numero: "03",
    titre: "Collaborative Projects",
    categorie: "PARTNERSHIPS & INITIATIVES",
    description:
      "We collaborate with organizations that use creativity, education, and well-being to strengthen communities.",
    detail: "",
  },
  {
    numero: "04",
    titre: "Community Space",
    categorie: "PARENTS & TEACHERS",
    description:
      "Parents and teachers are active participants in the learning environment, creating a shared system of support.",
    detail:
      "A space where everyone can contribute, learn from one another, and find support within the community.",
  },
];

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        lang="en"
        className="relative -mt-[84px] flex min-h-svh items-center overflow-hidden"
      >
        {/* Image de fond */}
        <motion.div
          className="absolute inset-0 bg-[url('/hero.avif')] bg-cover bg-center"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: "easeOut" }}
        />

        {/* Overlay dégradé noir */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />

        {/* Contenu */}
        <motion.div
          className="relative mx-auto w-full max-w-[1400px] px-6 pb-16 pt-32 text-white lg:px-10"
          initial="cache"
          animate="visible"
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.p
            variants={apparition}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2E4C9] md:text-sm"
          >
            TASC Alasora · Madagascar
          </motion.p>

          <h1 className="max-w-[18ch] text-balance text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">
            {" "}
            {titre.split(" ").map((mot, i) => (
              <span key={i}>
                <motion.span className="inline-block" variants={apparition}>
                  {mot}
                </motion.span>{" "}
              </span>
            ))}
          </h1>

          <motion.p
            variants={apparition}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/90 md:text-xl"
          >
            Open 6 days a week, uniting students, parents, and teachers through
            books, programs, and Malagasy <em>kolontsaina</em>.
          </motion.p>

          <motion.div variants={apparition} className="mt-8">
            <Link
              href="/formations"
              className="inline-flex items-center gap-3 rounded-full bg-[#B92F3B] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#A92732]"
            >
              Explore our programs
              <span aria-hidden="true">&#8599;&#xFE0E;</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
