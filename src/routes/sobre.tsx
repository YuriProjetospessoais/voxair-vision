import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Section, SectionHeader } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Photo } from "@/components/site/Photo";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre — VoxAir Systems | Engenharia e Inteligência Agrícola" },
      {
        name: "description",
        content: "Conheça o propósito, a visão e os princípios da VoxAir Systems, startup de engenharia aeronáutica, robótica e inteligência agrícola.",
      },
      { property: "og:title", content: "Sobre — VoxAir Systems" },
      {
        property: "og:description",
        content: "Engenharia integrada para uma agricultura mais inteligente.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/sobre" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/sobre" }],
  }),
  component: SobrePage,
});

const principios = [
  {
    index: "01",
    title: "Engenharia de sistemas",
    body: "Integração entre aeronaves, robótica, software e dados desde a concepção.",
  },
  {
    index: "02",
    title: "Segurança e responsabilidade",
    body: "Automação progressiva, supervisão humana e respeito aos requisitos aplicáveis.",
  },
  {
    index: "03",
    title: "Validação tecnológica",
    body: "Evolução orientada por testes, evidências e necessidades reais do campo.",
  },
];

function SobrePage() {
  return (
    <main>
      <div className="border-b border-border tech-grid">
        <Container className="grid items-center gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">Sobre a VoxAir Systems</p>
            <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-semibold sm:text-5xl">
              Engenharia para uma agricultura mais inteligente.
            </h1>
            <p className="mt-5 max-w-[55ch] text-lg leading-relaxed text-muted-foreground">
              Somos uma startup de base tecnológica que integra engenharia aeronáutica,
              robótica e inteligência artificial para desenvolver operações agrícolas
              mais precisas, eficientes e progressivamente autônomas.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              Deep Tech · AgTech · Sistemas autônomos
            </p>
          </Reveal>
          <Reveal className="overflow-hidden rounded-xl border border-border">
            <Photo
              src="/images/swarm-operacao.webp"
              alt="Representação conceitual de uma frota de drones agrícolas coordenados sobre uma lavoura"
              ratio="aspect-video"
              priority
            />
          </Reveal>
        </Container>
      </div>

      <Section>
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <Reveal className="border-l-2 border-accent pl-6 sm:pl-8">
            <p className="eyebrow">Nossa missão</p>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Transformar tecnologia em eficiência no campo.
            </h2>
            <p className="mt-4 max-w-[55ch] leading-relaxed text-muted-foreground">
              Desenvolver sistemas integrados que tornem a aplicação de insumos
              mais precisa, previsível e automatizada.
            </p>
          </Reveal>
          <Reveal delay={80} className="border-l-2 border-accent pl-6 sm:pl-8">
            <p className="eyebrow">Nossa visão</p>
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">
              Conectar robótica e inteligência à agricultura.
            </h2>
            <p className="mt-4 max-w-[55ch] leading-relaxed text-muted-foreground">
              Construir uma plataforma escalável de autonomia agrícola,
              evoluindo conforme a maturidade tecnológica e regulatória.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeader eyebrow="Nossos princípios" title="Engenharia com propósito." />
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {principios.map((item, i) => (
            <Reveal key={item.index} delay={i * 70} className="border-t border-border pt-6">
              <p className="text-2xl font-semibold text-accent">{item.index}</p>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="equipe">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            eyebrow="Equipe"
            title="Quem está construindo a VoxAir."
            description="Um núcleo técnico dedicado à engenharia de sistemas e à integração entre hardware, software e operação agrícola."
          />
          <Reveal className="border-l-2 border-accent pl-6">
            <p className="leading-relaxed text-muted-foreground">
              Os perfis públicos da equipe ainda não foram divulgados.
              Investidores e parceiros podem solicitar informações diretamente.
            </p>
            <Link
              to="/contato"
              search={{ assunto: "Investimento" }}
              className="mt-6 inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Solicitar informações da equipe
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section tone="deep">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-deep-foreground/60">Construindo o futuro</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Conheça a engenharia por trás da VoxAir.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-deep-foreground/70">
            Tecnologia em desenvolvimento, com evolução orientada por validação e integração de sistemas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/tecnologia" className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">
              Conheça a tecnologia
            </Link>
            <Link to="/contato" className="rounded-md border border-deep-foreground/25 px-6 py-3 text-sm font-medium transition-colors hover:bg-deep-foreground/10">
              Fale com a VoxAir
            </Link>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
