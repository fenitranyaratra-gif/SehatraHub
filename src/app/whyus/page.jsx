export const metadata = { title: "Why SEHATRA Hub?" };

// À REMPLACER : numéro au format international (sans + ni espaces) et adresse Gmail
const WHATSAPP = "+261349159637";
const EMAIL = "mbinina.razafiarivony@yahoo.com";

const engagements = [
  [
    "Community responsibility",
    "Raising and supporting young people is a shared task involving students, families, teachers and partners.",
  ],
  [
    "Students as contributors",
    "Students are not passive beneficiaries. They are readers, thinkers, creators, peer supporters and future community leaders.",
  ],
  [
    "Teachers as professionals",
    "Teachers’ knowledge, time and care have value. The Hub supports their work rather than expecting endless unpaid labor.",
  ],
  [
    "Partnership over duplication",
    "SEHATRA connects with specialist NGOs and local organizations rather than pretending to be an expert in every field.",
  ],
  [
    "Dignity and accountability",
    "We build with the community, communicate honestly about resources, recognize participation and report clearly on how support is used.",
  ],
];

const surtitre =
  "text-xs font-semibold uppercase tracking-[0.2em] text-[#B92F3B]";
const titre =
  "mt-5 text-balance text-3xl font-bold leading-tight tracking-[-0.04em] md:text-5xl";
const bloc =
  "grid gap-8 border-t border-[#302321]/15 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-20 md:py-24";
const texte = "space-y-5 text-lg leading-8 text-[#302321]/75";

export default function EcolePage() {
  return (
    <main lang="en" className="bg-[#F5F5F2] text-[#302321]">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        <header className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Texte */}
          <div>
            <p className={surtitre}>Why SEHATRA Hub?</p>

            <h1 className="mt-6 text-balance text-5xl font-bold leading-[1.08] tracking-[-0.045em] md:text-7xl">
              “It takes a village to raise{" "}
              <span className="text-[#B92F3B]">a child.”</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#302321]/75">
              SEHATRA is a community-based local initiative in Madagascar, built
              on 10 years of research and monitoring. The Hub aims to prevent
              school dropout and give young people real-life perspectives.
            </p>
          </div>

          {/* Illustration */}
          <img
            src="/illustrations/community.png"
            alt=""
            className="hidden w-full max-w-md justify-self-center object-contain lg:block"
          />
        </header>

        <section className={bloc}>
          <div>
            <p className={surtitre}>The challenge</p>
            <h2 className={titre}>Barriers to staying in school.</h2>
          </div>
          <div className={texte}>
            <p>
              Students in our rural public-school community face limited access
              to books, learning materials, safe study space, wellbeing support
              and pathways beyond school.
            </p>
            <p>
              These barriers increase disengagement and dropout risk. Teachers
              want to do more, but they already work under significant time and
              resource constraints.
            </p>
          </div>
        </section>

        <section className={bloc}>
          <div>
            <p className={surtitre}>Mission</p>
            <h2 className={titre}>A school needs its whole community.</h2>
          </div>
          <div className={texte}>
            <p>
              Rural public school depends on the wider community, not only on
              classroom instruction. SEHATRA Hub creates a shared space for
              students, teachers, parents and community partners to strengthen
              learning, wellbeing, participation and opportunity.
            </p>
            <p>
              Through literacy, mentoring, cultural and educational activities,
              teacher support, family engagement and specialist partnerships, we
              help the community raise its young people together.
            </p>
            <p>
              The community already has knowledge, commitment and relationships.
              Funding helps make that collective work sustainable and fair.
            </p>
          </div>
        </section>
      </div>

      <section className="relative overflow-hidden bg-[#F2E4C9] px-6 py-24 text-center md:py-36">
  {/* Illustrations de fond */}
  <img
    src="/illustrations/vision-gauche.png"
    alt=""
    className="pointer-events-none absolute -bottom-6 -left-10 w-48 opacity-15 mix-blend-multiply md:w-80"
  />
  <img
    src="/illustrations/vision-droite.png"
    alt=""
    className="pointer-events-none absolute -right-10 -top-6 hidden w-80 opacity-15 mix-blend-multiply md:block"
  />

  <div className="relative">
    <p className={surtitre}>Vision</p>
    <p className="mx-auto mt-7 max-w-4xl text-balance text-2xl font-semibold leading-snug md:text-4xl">
      We envision a community where every child is surrounded by people,
      knowledge, care and opportunities that enable them to grow with
      confidence, dignity and a sense of possibility.
    </p>
    <p className="mx-auto mt-8 max-w-2xl leading-8 text-[#302321]/75">
      We see school not as an isolated institution, but as part of a
      village: students, families, teachers, community members and partners
      working together so that every young person can find their place and
      shape their future.
    </p>
  </div>
</section>

      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        <section className="py-20 md:py-28">
          <p className={surtitre}>Our approach</p>
          <h2 className={`${titre} max-w-3xl`}>
            Young people do not need to be “saved.”
          </h2>
          <p className="mb-12 mt-6 max-w-2xl text-lg leading-8 text-[#302321]/75">
            They need a community that has the space, tools, time and
            connections to support them. SEHATRA is built around five
            commitments.
          </p>
          <ol>
            {engagements.map(([nom, detail], i) => (
              <li
                key={nom}
                className="grid gap-3 border-t border-[#302321]/15 py-8 md:grid-cols-[5rem_1fr_1.4fr] md:gap-8"
              >
                <span className="text-3xl font-bold text-[#B92F3B]">
                  0{i + 1}
                </span>
                <h3 className="text-2xl font-bold tracking-tight">{nom}</h3>
                <p className="leading-8 text-[#302321]/75">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-[#302321]/15 py-24 text-center">
          <h2 className={`${titre} mx-auto max-w-3xl`}>
            Together, we can make sure every young person is surrounded by
            people and opportunities that help them grow.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#302321]/70">
            Donate, share expertise, provide materials, sponsor a program or
            become a long-term partner.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#B92F3B] px-8 py-4 text-sm font-semibold text-white hover:bg-[#A92732]"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="rounded-full border border-[#302321]/30 px-8 py-4 text-sm font-semibold hover:bg-white"
            >
              Write to our Gmail
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
