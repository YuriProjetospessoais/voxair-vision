
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Container,
  Section,
  SectionHeader,
} from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { MissionFlow } from "@/components/site/MissionFlow";


export const Route = createFileRoute("/solucoes")({
  head: () => ({
    meta: [
      {
        title:
          "Soluções — VoxAir Systems | Drones, Robótica e Inteligência Agrícola",
      },
      {
        name: "description",
        content:
          "Conheça a plataforma integrada da VoxAir: drones agrícolas, Dock robótico, coordenação de frotas e inteligência artificial.",
      },
      {
        property: "og:title",
        content: "Soluções — VoxAir Systems",
      },
      {
        property: "og:description",
        content:
          "Quatro pilares tecnológicos integrados para a agricultura de precisão.",
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: "/solucoes",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "/solucoes",
      },
    ],
  }),
  component: SolucoesPage,
});

const solucoes = [
  {
    id: "fleet",
    index: "01",
    tag: "Hardware aéreo",
    name: "VoxAir Fleet",
    title: "Aeronaves projetadas para operar em conjunto.",
    body: "Drones agrícolas projetados para pulverização de precisão, execução coordenada de missões e integração com a infraestrutura terrestre.",
    image: "/images/solucao-drone.webp",
    alt: "Drone agrícola pulverizando uma lavoura",
    points: [
      "Aplicação direcionada",
      "Telemetria e monitoramento",
      "Integração com o Dock",
    ],
  },
  {
    id: "dock",
    index: "02",
    tag: "Robótica e automação",
    name: "VoxAir Dock",
    title: "Menos interrupções. Mais continuidade.",
    body: "Estação terrestre projetada para automatizar o atendimento das aeronaves entre missões, integrando robótica, gerenciamento energético e abastecimento de calda.",
    image: "/images/dock-robotico.webp",
    alt: "Estação conceitual com braço robótico, baterias e sistema de abastecimento",
    points: [
      "Troca automatizada de baterias",
      "Abastecimento automatizado de calda",
      "Manipulação robótica",
      "Sensores e segurança operacional",
    ],
  },
  {
    id: "swarm",
    index: "03",
    tag: "Coordenação inteligente",
    name: "VoxAir Swarm",
    title: "Uma missão. Múltiplas aeronaves.",
    body: "Software projetado para distribuir tarefas, coordenar aeronaves e acompanhar as condições operacionais da frota, com supervisão humana.",
    image: "/images/swarm-operacao.webp",
    alt: "Representação de quatro drones agrícolas operando de maneira coordenada",
    points: [
      "Planejamento de missões",
      "Divisão inteligente de talhões",
      "Gerenciamento de frota",
      "Coordenação com a estação robótica",
    ],
  },
  {
    id: "inteligencia-agricola",
    index: "04",
    tag: "Inteligência artificial e dados",
    name: "VoxAir Intelligence",
    title: "Da imagem à decisão agronômica.",
    body: "Uma camada de inteligência agrícola projetada para interpretar imagens, identificar possíveis anomalias e apoiar a definição de regiões prioritárias de manejo.",
    image: "/images/inteligencia-fitopatologia.webp",
    alt: "Representação conceitual de inteligência artificial identificando possíveis anomalias em folhas de soja",
    points: [
      "Imagens RGB e multiespectrais",
      "Visão computacional",
      "Identificação de possíveis anomalias",
      "Mapas e histórico georreferenciado",
    ],
  },
];

function SolucoesPage() {
  return (
    <main>
      <div className="border-b border-border tech-grid">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <p className="eyebrow">Soluções</p>

            <h1 className="mt-4 max-w-4xl text-4xl leading-tight font-semibold sm:text-5xl">
              Quatro tecnologias.
              Uma plataforma integrada.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Engenharia aeronáutica, robótica e inteligência
              artificial aplicadas à agricultura de precisão.
            </p>

            <p className="mt-5 text-sm text-muted-foreground">
              Conceitos tecnológicos em desenvolvimento.
            </p>
          </Reveal>
        </Container>
      </div>

      {solucoes.map((item, i) => (
        <Section
          key={item.id}
          id={item.id}
          tone={i % 2 === 0 ? undefined : "surface"}
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <Reveal
              className={`overflow-hidden rounded-xl border border-border ${
                i % 2 !== 0 ? "lg:order-2" : ""
              }`}
            >
              <Photo
                
<figure className="relative aspect-video w-full overflow-hidden">
  <img
    src={item.image}
    alt={item.alt}
    loading="eager"
    decoding="async"
    className="block h-full w-full object-cover"
  />

  <figcaption className="absolute right-2 bottom-2 rounded bg-black/60 px-2 py-0.5 text-[10px] text-white">
    Imagem ilustrativa
  </figcaption>
</figure>

                alt={item.alt}
                ratio="aspect-video"
              />
            </Reveal>

            <Reveal
              delay={100}
              className={i % 2 !== 0 ? "lg:order-1" : ""}
            >
              <p className="eyebrow text-accent">
                {item.index} / {item.tag}
              </p>

              <p className="mt-4 text-sm font-medium tracking-wide">
                {item.name}
              </p>

              <h2 className="mt-3 text-3xl leading-tight font-semibold sm:text-4xl">
                {item.title}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                {item.body}
              </p>

              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full bg-accent"
                    />

                    <span className="text-muted-foreground">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              {item.id === "inteligencia-agricola" && (
                <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                  Capacidades previstas, sujeitas ao desenvolvimento
                  tecnológico e à validação agronômica.
                </p>
              )}
            </Reveal>
          </div>
        </Section>
      ))}

      <Section tone="surface">
        <SectionHeader
          eyebrow="Integração tecnológica"
          title="Do mapeamento à aplicação."
          description="Um ciclo integrado de operação aérea, automação terrestre e inteligência agrícola."
        />

        <MissionFlow />

        <Reveal className="mt-8">
          <p className="text-sm text-muted-foreground">
            Arquitetura conceitual em desenvolvimento,
            prevista para operação com supervisão humana.
          </p>

          <Link
            to="/tecnologia"
            className="mt-5 inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
          >
            Explore nossa tecnologia →
          </Link>
        </Reveal>
      </Section>

      <Section tone="deep">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-deep-foreground/60">
            VoxAir Systems
          </p>

          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Engenharia para transformar o campo.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-deep-foreground/70">
            Conheça nossa proposta de desenvolvimento
            tecnológico e oportunidades de parceria.
          </p>

          <Link
            to="/contato"
            className="mt-8 inline-flex rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Fale com a VoxAir
          </Link>
        </Reveal>
      </Section>
    </main>
  );
}
