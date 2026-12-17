import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Section, SectionHeader } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { MissionFlow } from "@/components/site/MissionFlow";
import { Photo } from "@/components/site/Photo";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VoxAir Systems — Sistemas autônomos para a agricultura" },
      {
        name: "description",
        content:
          "A VoxAir Systems desenvolve uma plataforma integrada de hardware, software e dados para pulverização agrícola de precisão com frotas de drones coordenadas.",
      },
      { property: "og:title", content: "VoxAir Systems — Sistemas autônomos para a agricultura" },
      {
        property: "og:description",
        content:
          "Robótica aplicada à agricultura: drones, Dock, software de coordenação de frota e dados operacionais em um único sistema.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "VoxAir Systems",
          description:
            "Empresa de sistemas autônomos e robótica aplicada à agricultura, desenvolvendo uma plataforma integrada de hardware, software e dados para pulverização agrícola de precisão.",
          email: "voxairsystems@gmail.com",
          url: "/",
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main>
      <Hero />
      <Problema />
      <Solucao />
      <Tecnologia />
      <Roadmap />
      <Modelo />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border tech-grid">
      <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 xl:gap-24">
        <div>
          <Reveal>
            <p className="eyebrow">
              Autonomous Systems · Robotics · AgTech
            </p>

            <h1 className="mt-5 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-[3.4rem]">
              O futuro da agricultura é autônomo.
            </h1>

            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
              Desenvolvemos uma plataforma que integra drones coordenados,
              robótica e inteligência artificial para a agricultura de precisão.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/tecnologia"
              className="rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Conheça a tecnologia
            </Link>

            <Link
              to="/contato"
              className="rounded-md border border-border bg-background px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Fale conosco
            </Link>
          </Reveal>

          <Reveal delay={200} className="mt-8 text-sm text-muted-foreground">
            <span>Tecnologia em desenvolvimento · TRL 3–4 declarado</span>
          </Reveal>
        </div>

        <Reveal
          delay={140}
          className="overflow-hidden rounded-xl border border-border"
        >
          <Photo
            src="/images/hero.webp"
            alt="Representação conceitual de drones agrícolas coordenados sobre uma lavoura"
            priority
            ratio="aspect-[4/3]"
          />
        </Reveal>
      </Container>
    </section>
  );
}



function Problema() {
  return (
    <Section id="problema" tone="surface">
      <SectionHeader
        index="01"
        eyebrow="O problema"
        title="A agricultura exige mais eficiência."
        description="Custos, limitações operacionais e informações fragmentadas desafiam a produtividade no campo."
      />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <Reveal className="overflow-hidden rounded-xl border border-border bg-card">
          <Photo
            src="/images/problema-maquina.webp"
            alt="Pulverizador autopropelido em uma lavoura"
            ratio="aspect-video"
          />

          <div className="p-6 sm:p-8">
            <h3 className="text-xl font-semibold">
              Custo operacional
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Máquinas pesadas, logística e impacto no solo
              influenciam a eficiência das operações agrícolas.
            </p>
          </div>
        </Reveal>

        <Reveal
          delay={80}
          className="overflow-hidden rounded-xl border border-border bg-card"
        >
          <Photo
            src="/images/problema-registro.webp"
            alt="Produtor rural consultando registros em uma prancheta"
            ratio="aspect-video"
          />

          <div className="p-6 sm:p-8">
            <h3 className="text-xl font-semibold">
              Rastreabilidade limitada
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Registros fragmentados dificultam o acompanhamento
              das aplicações e as decisões agronômicas.
            </p>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-8 border-l-2 border-accent pl-5">
        <h3 className="text-base font-semibold">
          Janelas de aplicação
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          Condições meteorológicas e o estágio da cultura
          limitam o tempo disponível para operar.
        </p>
      </Reveal>
    </Section>
  );
}



function Solucao() {
  const solucoes = [
    {
      index: "01",
      tag: "Hardware aéreo",
      title: "Drones agrícolas",
      body: "Aeronaves projetadas para aplicação de precisão e operação coordenada.",
      image: "/images/solucao-drone.webp",
      alt: "Drone agrícola pulverizando uma lavoura",
    },
    {
      index: "02",
      tag: "Automação terrestre",
      title: "Dock robótico",
      body: "Estação projetada para automatizar a troca de baterias e o abastecimento de calda.",
      image: "/images/solucao-dock.webp",
      alt: "Representação de drone agrícola pousado em uma plataforma",
    },
    {
      index: "03",
      tag: "Software",
      title: "Swarm Control",
      body: "Planejamento, distribuição e coordenação inteligente de missões entre múltiplas aeronaves.",
      image: "/images/solucao-software.webp",
      alt: "Representação conceitual de uma frota coordenada de drones",
    },
    {
      index: "04",
      tag: "Inteligência artificial",
      title: "Agro Intelligence",
      body: "Análise de imagens agrícolas para identificar possíveis anomalias e orientar decisões agronômicas.",
      image: "/images/solucao-dados.webp",
      alt: "Mapa ilustrativo de variabilidade da vegetação",
    },
  ];

  return (
    <Section id="solucao">
      <SectionHeader
        index="02"
        eyebrow="A solução"
        title="Quatro tecnologias. Um único sistema."
        description="Uma plataforma projetada para conectar operação aérea, automação terrestre e inteligência agrícola."
      />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {solucoes.map((item, i) => (
          <Reveal
            key={item.index}
            delay={i * 70}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <Photo
              src={item.image}
              alt={item.alt}
              ratio="aspect-video"
            />

            <div className="p-6 sm:p-8">
              <p className="eyebrow flex items-center gap-2">
                <span className="text-accent">
                  {item.index}
                </span>
                {item.tag}
              </p>

              <h3 className="mt-3 text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 text-center">
        <p className="mb-5 text-xs text-muted-foreground">
          Conceitos tecnológicos em desenvolvimento.
        </p>

        <Link
          to="/solucoes"
          className="inline-flex rounded-md border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary"
        >
          Explore nossas soluções →
        </Link>
      </Reveal>
    </Section>
  );
}






function Tecnologia() {
  return (
    <Section id="tecnologia" tone="surface">
      <SectionHeader
        index="03"
        eyebrow="Tecnologia"
        title="Do mapeamento à aplicação."
        description="Um ciclo integrado de operação aérea, automação terrestre e inteligência agrícola."
      />

      <MissionFlow />

      <Reveal className="mt-10 flex flex-col items-start gap-5">
        <p className="max-w-[60ch] text-sm text-muted-foreground">
          Arquitetura em desenvolvimento, prevista para
          operação com supervisão humana e evolução
          progressiva da autonomia.
        </p>

        <Link
          to="/tecnologia"
          className="inline-flex rounded-md border border-border bg-background px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
        >
          Explore nossa arquitetura tecnológica →
        </Link>
      </Reveal>
    </Section>
  );
}


function Roadmap() {
  const marcos = [
    {
      fase: "01",
      status: "Desenvolvimento",
      title: "Engenharia e integração",
      body: "Arquitetura, prototipagem e desenvolvimento dos subsistemas.",
    },
    {
      fase: "02",
      status: "Validação",
      title: "Demonstração integrada",
      body: "Testes do ciclo operacional entre drones, Dock, software e dados.",
    },
    {
      fase: "03",
      status: "Operação",
      title: "Escala comercial",
      body: "Implantação progressiva do modelo de serviço e da plataforma.",
    },
  ];

  return (
    <Section id="roadmap">
      <SectionHeader
        index="04"
        eyebrow="Roadmap"
        title="Da engenharia ao campo."
        description="Desenvolvimento progressivo e validação tecnológica."
      />

      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {marcos.map((item, i) => (
          <Reveal
            as="li"
            key={item.fase}
            delay={i * 70}
            className="border-t-2 border-accent pt-6"
          >
            <p className="text-3xl font-semibold text-accent">
              {item.fase}
            </p>

            <p className="eyebrow mt-5">
              {item.status}
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {item.body}
            </p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-10 border-t border-border pt-6">
        <p className="text-sm text-muted-foreground">
          Estágio tecnológico declarado: TRL 3–4.
          Capacidades operacionais sujeitas à validação.
        </p>
      </Reveal>
    </Section>
  );
}



function Modelo() {
  const fases = [
    {
      fase: "01",
      title: "Serviço B2B",
      body: "Pulverização agrícola como serviço.",
    },
    {
      fase: "02",
      title: "Hardware + SaaS",
      body: "Equipamentos e software integrados.",
    },
    {
      fase: "03",
      title: "Ecossistema",
      body: "Inteligência e dados agrícolas.",
    },
  ];

  return (
    <Section id="modelo" tone="surface">
      <SectionHeader
        index="05"
        eyebrow="Modelo de negócio"
        title="Projetado para escalar."
        description="Uma estratégia de evolução comercial em três etapas."
      />

      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {fases.map((item, i) => (
          <Reveal
            as="li"
            key={item.fase}
            delay={i * 70}
            className="border-l-2 border-accent pl-6"
          >
            <p className="eyebrow text-accent">
              Fase {item.fase}
            </p>

            <h3 className="mt-3 text-xl font-semibold">
              {item.title}
            </h3>

            <p className="mt-3 text-sm text-muted-foreground">
              {item.body}
            </p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-10">
        <Link
          to="/mercado"
          className="text-sm font-medium underline-offset-4 hover:underline"
        >
          Conheça nosso modelo de negócio →
        </Link>

        <p className="mt-3 text-xs text-muted-foreground">
          Estratégia comercial prevista.
        </p>
      </Reveal>
    </Section>
  );
}










function CTA() {
  return (
    <Section tone="deep">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="eyebrow text-deep-foreground/60">
          Conecte-se à VoxAir
        </p>

        <h2 className="mt-5 text-3xl leading-tight font-semibold sm:text-5xl">
          Vamos construir o futuro da agricultura.
        </h2>

        <p className="mx-auto mt-6 max-w-[52ch] text-base leading-relaxed text-deep-foreground/70 sm:text-lg">
          Conecte-se à VoxAir e participe do desenvolvimento
          da próxima geração de sistemas agrícolas inteligentes.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/contato"
            className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Fale com a VoxAir
          </Link>

          <Link
            to="/investidores"
            className="rounded-md border border-deep-foreground/25 px-6 py-3 text-sm font-medium transition-colors hover:bg-deep-foreground/10"
          >
            Para investidores
          </Link>
        </div>

        <a
          href="mailto:voxairsystems@gmail.com"
          className="mt-8 inline-block text-sm text-deep-foreground/60 underline-offset-4 hover:underline"
        >
          voxairsystems@gmail.com
        </a>
      </Reveal>
    </Section>
  );
}
