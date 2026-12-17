import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Section, SectionHeader } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { MissionFlow } from "@/components/site/MissionFlow";
import { Photo } from "@/components/site/Photo";

export const Route = createFileRoute("/solucoes")({
  head: () => ({
    meta: [
      { title: "Soluções — VoxAir Systems | Robótica e Inteligência Agrícola" },
      {
        name: "description",
        content: "Drones agrícolas, Dock robótico, coordenação de frotas e inteligência agrícola em uma plataforma integrada.",
      },
      { property: "og:title", content: "Soluções — VoxAir Systems" },
      {
        property: "og:description",
        content: "Quatro pilares tecnológicos para a agricultura de precisão.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/solucoes" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/solucoes" }],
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
    body: "Drones agrícolas projetados para pulverização de precisão, missões coordenadas e integração com a infraestrutura terrestre.",
    image: "/images/solucao-drone.webp",
    alt: "Drone agrícola pulverizando uma lavoura",
    points: ["Aplicação direcionada", "Telemetria e monitoramento", "Integração com o Dock"],
  },
  {
    id: "dock",
    index: "02",
    tag: "Robótica e automação",
    name: "VoxAir Dock",
    title: "Menos interrupções. Mais continuidade.",
    body: "Estação terrestre projetada para automatizar o atendimento das aeronaves entre missões.",
    image: "/images/dock-robotico.webp",
    alt: "Conceito de estação com braço robótico, baterias e abastecimento de calda",
    points: ["Troca automatizada de baterias", "Abastecimento de calda", "Manipulação robótica", "Sensores e segurança operacional"],
  },
  {
    id: "swarm",
    index: "03",
    tag: "Coordenação inteligente",
    name: "VoxAir Swarm",
    title: "Uma missão. Múltiplas aeronaves.",
    body: "Software projetado para distribuir tarefas e coordenar a frota com supervisão humana.",
    image: "/images/swarm-operacao.webp",
    alt: "Representação conceitual de drones agrícolas em operação coordenada",
    points: ["Planejamento de missões", "Divisão de talhões", "Gerenciamento de frota", "Coordenação com o Dock"],
  },
  {
    id: "inteligencia-agricola",
    index: "04",
    tag: "Inteligência artificial e dados",
    name: "VoxAir Intelligence",
    title: "Da imagem à decisão agronômica.",
    body: "Inteligência agrícola projetada para interpretar imagens, identificar possíveis anomalias e apoiar decisões de manejo.",
    image: "/images/inteligencia-fitopatologia.webp",
    alt: "Representação conceitual de análise de anomalias em folhas de soja",
    points: ["Imagens RGB e multiespectrais", "Visão computacional", "Identificação de possíveis anomalias", "Mapas e histórico georreferenciado"],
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
              Quatro tecnologias. Uma plataforma integrada.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Engenharia aeronáutica, robótica e inteligência artificial aplicadas à agricultura de precisão.
            </p>
            <p className="mt-5 text-sm text-muted-foreground">
              Conceitos tecnológicos em desenvolvimento.
            </p>
          </Reveal>
        </Container>
      </div>

      {solucoes.map((item, i) => (
        <Section key={item.id} id={item.id} tone={i % 2 === 0 ? "default" : "surface"}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal className={i % 2 === 0 ? "lg:order-1" : "lg:order-2"}>
              <div className="overflow-hidden rounded-xl border border-border">
                <Photo src={item.image} alt={item.alt} ratio="aspect-video" />
              </div>
            </Reveal>
            <Reveal delay={100} className={i % 2 === 0 ? "lg:order-2" : "lg:order-1"}>
              <p className="eyebrow text-accent">{item.index} / {item.tag}</p>
              <p className="mt-4 text-sm font-medium tracking-wide">{item.name}</p>
              <h2 className="mt-3 text-3xl leading-tight font-semibold sm:text-4xl">{item.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{item.body}</p>
              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>
              {item.id === "inteligencia-agricola" && (
                <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                  Capacidades previstas, sujeitas ao desenvolvimento tecnológico e à validação agronômica.
                </p>
              )}
            </Reveal>
          </div>
        </Section>
      ))}

      <Section tone="surface">
        <SectionHeader eyebrow="Integração tecnológica" title="Do mapeamento à aplicação." description="Um ciclo integrado de operação aérea, automação terrestre e inteligência agrícola." />
        <MissionFlow />
        <Reveal className="mt-8">
          <p className="text-sm text-muted-foreground">
            Arquitetura conceitual em desenvolvimento, prevista para operação com supervisão humana.
          </p>
          <Link to="/tecnologia" className="mt-5 inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary">
            Explore nossa tecnologia →
          </Link>
        </Reveal>
      </Section>

      <Section tone="deep">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-deep-foreground/60">VoxAir Systems</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Engenharia para transformar o campo.</h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-deep-foreground/70">
            A entrada de mercado prevista é a pulverização como serviço. Conheça nossa proposta e oportunidades de parceria.
          </p>
          <Link to="/contato" search={{ assunto: "Operação" }} className="mt-8 inline-flex rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">
            Fale com a VoxAir
          </Link>
        </Reveal>
      </Section>
    </main>
  );
}
