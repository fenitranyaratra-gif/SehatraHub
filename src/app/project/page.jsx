import Link from "next/link";

export const metadata = { title: "Her story · SEHATRA Hub" };

const chapitres = [
  {
    role: "Educator",
    titre: "Learner-centered experiences.",
    photo: "story-2.avif",
    textes: [
      "I design and facilitate inclusive, learner-centered experiences that promote academic excellence, citizenship and creative expression.",
      "With a deep commitment to neurodiversity and social-emotional learning, I mentor students and teachers, create trilingual curricula, implement effective classroom management practices, organize literacy clubs and champion positive youth development.",
    ],
  },
  {
    role: "Practitioner-researcher",
    titre: "Research rooted in real life.",
    photo: "story-3.avif",
    textes: [
      "A practitioner-researcher in educational sciences, with Master’s-level research and leadership in real-world educational projects.",
      "I conduct participatory action research to bridge educational gaps and foster resilience. I develop inclusive assessment tools, analyze postcolonial, rural and urban education, and evaluate programs, always centering the voices of students and educators.",
    ],
  },
  {
    role: "Community organizer",
    titre: "Amplifying marginalized voices.",
    photo: "story-4.avif",
    textes: [
      "I lead initiatives that promote neurodiversity, youth empowerment and gender equity in Madagascar. I drive collaborative projects, coordinate volunteer training and develop regenerative camp curricula.",
      "My work focuses on educational programming that helps NGOs achieve their goals and vision.",
    ],
  },
];

const surtitre = "text-xs font-semibold uppercase tracking-[0.2em] text-[#B92F3B]";

// Images dans public/photos/
function Photo({ src, alt, className }) {
  return (
    <div role="img" aria-label={alt} className={`bg-[#F2E4C9] bg-cover bg-center ${className}`} style={{ backgroundImage: `url('/photos/${src}')` }} />
  );
}

export default function StoryPage() {
  return (
    <main lang="en" className="bg-[#F5F5F2] text-[#302321]">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        <header className="py-20 md:py-28">
          <h1 className="mt-8 max-w-4xl text-balance text-5xl font-bold leading-[1.05] tracking-[-0.05em] md:text-7xl">
            After 10 years of teaching, I planted the seeds of <span className="text-[#B92F3B]">my ambition.</span>
          </h1>
        </header>

        <Photo src="story-1.avif" alt="SEHATRA at Lycée public TASC Alasora" className="aspect-[4/3] rounded-2xl md:aspect-[21/9]" />

        {/* SEHATRA */}
        <section className="grid gap-8 py-16 md:grid-cols-2 md:gap-20 md:py-24">
          <div>
            <p className={surtitre}>SEHATRA</p>
            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.04em] md:text-5xl">Culture and popular education space.</h2>
          </div>
          <p className="self-end text-lg leading-8 text-[#302321]/75">
            A hybrid center between a leisure library and a neighborhood cultural center, created within the Lycée public TASC Alasora to make reading, culture and popular education accessible to public-school students in a suburban area.
          </p>
        </section>

        {/* Parcours */}
        {chapitres.map((c, i) => (
          <section key={c.role} className="grid items-center gap-8 border-t border-[#302321]/15 py-16 md:grid-cols-2 md:gap-16 md:py-24">
            <Photo src={c.photo} alt={c.role} className={`aspect-[4/3] rounded-2xl ${i % 2 ? "md:order-2" : ""}`} />
            <div>
              <p className={surtitre}>{c.role}</p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.04em] md:text-4xl">{c.titre}</h2>
              {c.textes.map((t) => (
                <p key={t} className="mt-5 leading-8 text-[#302321]/75">{t}</p>
              ))}
            </div>
          </section>
        ))}

        <section className="border-t border-[#302321]/15 py-20 text-center">
          <p className="text-lg">Discover my other work in language, hair wellness and art therapy.</p>
          <Link href="/founder/more"  rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-[#B92F3B] px-8 py-4 text-sm font-semibold text-white hover:bg-[#A92732]">
            Discover More &#8599;&#xFE0E;
          </Link>
        </section>
      </div>
    </main>
  );
}