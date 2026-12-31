import Link from "next/link";

export const metadata = { title: "More about the founder · SEHATRA Hub" };

const services = [
  {
    id: "literacy", nom: "Literacy", sousTitre: "Regenerative Language Learning", depuis: 2017,
    textes: [
      "A comprehensive practice of language acquisition, building learning strategies that go far beyond traditional instruction. I draw on culturally responsive pedagogy and neurodiversity-aware teaching to help learners become confident multilingual communicators who celebrate their heritage.",
      "I meet learners where they are and build on their existing linguistic wisdom, especially for multilingual minds.",
    ],
    points: [
      ["Cultural asset recognition", "I map your linguistic heritage, celebrating strengths across all your languages."],
      ["Holistic language integration", "Your native tongue becomes a bridge to new learning."],
      ["Emergent spaces", "Storytelling and culturally grounded content allow organic growth."],
      ["Community approach", "Peer collaboration and cultural exchange are central."],
      ["Adaptive facilitation", "I keep adjusting to your learning patterns and goals."],
    ],
  },
  {
    id: "fagneva", nom: "Fagneva", sousTitre: "Hair wellness", depuis: 2014,
    textes: [
      "Fagneva means “beautiful”, or “what makes you beautiful”, in Malagasy. I approach hair wellness as a lifelong partnership, not just a service.",
      "I teach you to care for your own and your children’s hair, so that you call on professionals by choice, not necessity.",
    ],
    points: [
      ["Hair history assessment", "Exploring your unique hair journey and goals."],
      ["Personalized diagnostic", "A care plan with scalp analysis and lifestyle evaluation."],
      ["Ongoing partnership", "Support and care that evolve over time."],
      ["Culturally informed care", "Specializing in Black hair textures, rooted in training and lived experience."],
    ],
  },
  {
    id: "art", nom: "Community Art Therapy", sousTitre: "Healing-centered creative sessions", depuis: 2024,
    textes: [
      "After three years of personal therapy, I discovered how making art with others creates uplifting healing spaces. Creativity unlocks what words cannot express.",
      "I facilitate community-based spaces, especially for women, inspired by movements like #ArtJam Madagascar.",
    ],
    points: [
      ["Disconnect", "Step away from daily stress and connect to your inner world."],
      ["Co-create", "Embodied moments using culturally infused art practices."],
      ["Grow", "A welcoming, non-judgmental environment for emotional processing."],
    ],
  },
  {
    id: "consultancy", nom: "Consultancy", sousTitre: "Cultural consultancy", depuis: 2021,
    textes: [
      "A unified advisory service for organizations, communities and educators, drawing on hair wellness, literacy, art therapy and research in educational sciences as a practitioner-researcher.",
    ],
    points: [
      ["Co-discovery", "We map your goals against Malagasy context and indigenous wisdom."],
      ["Co-design", "Interactive workshops that honor neurodiversity and communal healing traditions."],
      ["Implementation", "Hands-on guidance, tools and practitioner support."],
      ["Evaluation", "We measure impact and refine strategies for lasting renewal."],
    ],
  },
];

export default function MorePage() {
  return (
    <main lang="en" className="bg-[#F5F5F2] text-[#302321]">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        <header className="py-20 md:py-28">
          <Link href="/founder" className="text-sm font-semibold hover:text-[#B92F3B]">← The founder</Link>
          <h1 className="mt-8 max-w-3xl text-balance text-5xl font-bold leading-[1.05] tracking-[-0.05em] md:text-7xl">
            One regenerative philosophy, <span className="text-[#B92F3B]">four services.</span>
          </h1>
          <nav aria-label="Services" className="mt-10 flex flex-wrap gap-3">
            {services.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full bg-[#F2E4C9] px-5 py-2.5 text-sm font-semibold">{s.nom}</a>
            ))}
          </nav>
        </header>

        {services.map((s) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-24 gap-10 border-t border-[#302321]/15 py-16 md:grid-cols-2 md:gap-20 md:py-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B92F3B]">Since {s.depuis}</p>
              <h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] md:text-5xl">{s.nom}</h2>
              <p className="mt-3 text-lg font-semibold">{s.sousTitre}</p>
              {s.textes.map((t) => (
                <p key={t} className="mt-5 leading-8 text-[#302321]/75">{t}</p>
              ))}
            </div>
            <ul className="self-end divide-y divide-[#302321]/15 border-y border-[#302321]/15">
              {s.points.map(([nom, detail]) => (
                <li key={nom} className="py-4">
                  <h3 className="font-bold">{nom}</h3>
                  <p className="mt-1 text-sm leading-7 text-[#302321]/70">{detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="my-16 rounded-2xl bg-[#F2E4C9] px-6 py-16 text-center md:px-16">
          <h2 className="text-3xl font-bold tracking-[-0.04em] md:text-5xl">What we build here</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8">
            My work centers on honoring who you are while becoming who you are meant to be. Each service supports authentic growth and healing through knowledge and community.
          </p>
          <Link href="/donate"  rel="noopener noreferrer" className="mt-8 inline-block rounded-full bg-[#B92F3B] px-8 py-4 text-sm font-semibold text-white hover:bg-[#A92732]">
            Donate &#8599;&#xFE0E;
          </Link>
        </section>
      </div>
    </main>
  );
}