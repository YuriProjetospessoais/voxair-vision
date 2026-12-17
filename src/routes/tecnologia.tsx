import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Section, SectionHeader } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Photo } from "@/components/site/Photo";
import { SystemDiagram } from "@/components/site/SystemDiagram";

export const Route = createFileRoute("/tecnologia")({
  head: () => ({
    meta: [
      { title: "Tecnologia — VoxAir Systems | Engenharia e autonomia" },
      { name: "description", content: "Arquitetura integrada de drones agrícolas, robótica, coordenação de frota e inteligência artificial da VoxAir Systems." },
      { property: "og:title", content: "Tecnologia — VoxAir Systems" },
      { property: "og:description", content: "Engenharia de sistemas e autonomia progressiva para a agricultura de precisão." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/tecnologia" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/tecnologia" }],
  }),
  component: TecnologiaPage,
});

const layers = [
  { title: "Engenharia aeronáutica", text: "Aeronaves voltadas à aplicação de precisão e à integração com a infraestrutura terrestre.", details: ["Arquitetura de voo, telemetria e gerenciamento energético.", "Controle de vazão, distribuição de calda e validação da aplicação."] },
  { title: "Robótica e automação", text: "Atendimento automatizado entre missões, com troca de baterias e reposição de calda.", details: ["Posicionamento, manipulação robótica e verificação de encaixe.", "Gerenciamento de baterias, bombeamento e intertravamentos de segurança."] },
  { title: "Swarm e comunicação", text: "Distribuição de tarefas e coordenação de recursos da frota sob supervisão humana.", details: ["Planejamento de trajetórias, divisão de talhões e prevenção de conflitos.", "Comunicação, gerenciamento de filas no Dock e procedimentos de contingência."] },
  { title: "Inteligência agrícola", text: "Processamento de imagens e identificação de regiões prioritárias para inspeção.", details: ["Imagens RGB e multiespectrais, georreferenciamento e visão computacional.", "Hipóteses de anomalias sujeitas à validação agronômica; apoio a mapas de prescrição."] },
];

const cycle = [
  { title: "Mapear", text: "Adquirir imagens e dados." },
  { title: "Planejar", text: "Definir missões e distribuir tarefas." },
  { title: "Aplicar", text: "Executar missões coordenadas." },
  { title: "Retornar", text: "Atender a frota no Dock." },
  { title: "Reabastecer", text: "Trocar baterias e repor calda." },
  { title: "Verificar", text: "Registrar e analisar resultados." },
];

function TecnologiaPage() {
  return (
    <main>
      <div className="border-b border-border tech-grid">
        <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">Tecnologia</p>
            <h1 className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">
              Engenharia de sistemas. Autonomia progressiva.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Uma arquitetura que conecta aeronaves, robótica, software e inteligência agrícola.
            </p>
            <p className="mt-5 text-sm text-muted-foreground">Arquitetura conceitual em desenvolvimento.</p>
          </Reveal>
          <Reveal className="overflow-hidden rounded-xl border border-border">
            <Photo src="/images/voxair-ecosystem.webp" alt="Representação conceitual da estação robótica integrada à frota agrícola" ratio="aspect-video" priority />
          </Reveal>
        </Container>
      </div>

      <Section id="arquitetura">
        <SectionHeader index="01" eyebrow="Arquitetura" title="Quatro camadas, um sistema." description="A integração entre os subsistemas é o núcleo da proposta de engenharia da VoxAir." />
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal className="overflow-hidden rounded-xl border border-border bg-card p-4 sm:p-6">
            <SystemDiagram className="w-full text-border" />
            <p className="mt-3 text-xs text-muted-foreground">Diagrama conceitual de integração. Não representa um sistema validado.</p>
          </Reveal>
          <div className="divide-y divide-border border-y border-border">
            {layers.map((layer, i) => (
              <details key={layer.title} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center gap-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                  <span className="text-sm text-accent">0{i + 1}</span>
                  <span className="flex-1">{layer.title}</span>
                  <span aria-hidden="true" className="text-xl font-normal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{layer.text}</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  {layer.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section id="mission-control" tone="surface">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="overflow-hidden rounded-xl border border-border">
            <Photo src="/images/solucao-software.webp" alt="Mockup conceitual da interface VoxAir Mission Control com dados fictícios" ratio="aspect-video" />
          </Reveal>
          <div>
            <SectionHeader index="02" eyebrow="Mission Control" title="Uma visão integrada da operação." description="Planejamento, telemetria e gerenciamento dos recursos da frota em uma interface prevista para supervisão humana." />
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              <li>• Distribuição de missões e acompanhamento da frota.</li>
              <li>• Monitoramento de bateria, calda e disponibilidade do Dock.</li>
              <li>• Histórico georreferenciado de aplicações.</li>
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">Mockup ilustrativo com dados fictícios; software em desenvolvimento.</p>
          </div>
        </div>
      </Section>

      <Section id="ciclo-operacional">
        <SectionHeader index="03" eyebrow="Ciclo operacional" title="Do mapeamento à verificação." description="Fluxo previsto para conectar monitoramento, aplicação e atendimento automatizado." />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cycle.map((step, i) => (
            <li key={step.title} className="border-t-2 border-accent pt-5">
              <span className="text-sm font-semibold text-accent">0{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">Após o atendimento no Dock, a aeronave poderá retomar a missão quando as condições operacionais forem verificadas. Os dados coletados subsidiam novos planejamentos.</p>
      </Section>

      <Section id="inteligencia-agricola" tone="surface">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader index="04" eyebrow="Inteligência agrícola" title="Dados que orientam decisões." description="Imagens RGB e multiespectrais, análise de variabilidade vegetal e identificação de possíveis anomalias." />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Os mapas poderão apoiar inspeções e aplicações direcionadas. Diagnósticos e prescrições dependem de validação agronômica.</p>
          </div>
          <Reveal className="overflow-hidden rounded-xl border border-border">
            <Photo src="/images/solucao-dados.webp" alt="Mapa ilustrativo da variabilidade da vegetação em uma lavoura" ratio="aspect-video" />
          </Reveal>
        </div>
      </Section>

      <Section id="autonomia">
        <SectionHeader index="05" eyebrow="Segurança e autonomia" title="Autonomia como trajetória, não como promessa." />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="border-l-2 border-accent pl-5">
            <h3 className="text-xl font-semibold">Supervisão humana</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A operação prevista considera monitoramento humano, procedimentos de contingência e requisitos de segurança.</p>
          </div>
          <div className="border-l-2 border-accent pl-5">
            <h3 className="text-xl font-semibold">Automação progressiva</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A evolução da autonomia depende de testes, maturidade tecnológica e adequação regulatória.</p>
          </div>
        </div>
        <details className="mt-8 rounded-lg border border-border p-5">
          <summary className="cursor-pointer font-medium">Preparação regulatória</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A arquitetura deverá considerar os requisitos aplicáveis às aeronaves não tripuladas e à aplicação de insumos agrícolas. A proposta não implica autorização operacional ou parceria com órgãos reguladores.</p>
        </details>
      </Section>

      <Section id="stack" tone="deep">
        <SectionHeader index="06" eyebrow="Base tecnológica" invert title="Engenharia de integração como diferencial." description="Estratégia de combinar componentes maduros com uma camada própria de coordenação, automação e inteligência." />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="border-t border-deep-foreground/25 pt-5">
            <h3 className="text-lg font-semibold">Base aberta</h3>
            <p className="mt-3 text-sm leading-relaxed text-deep-foreground/70">Avaliação de tecnologias consolidadas para reduzir riscos e acelerar o desenvolvimento.</p>
          </div>
          <div className="border-t border-deep-foreground/25 pt-5">
            <h3 className="text-lg font-semibold">Camada VoxAir</h3>
            <p className="mt-3 text-sm leading-relaxed text-deep-foreground/70">Integração de subsistemas, coordenação de frota, automação do Dock e modelo de dados.</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Contato técnico" title="Vamos conversar sobre engenharia." description="Explore possibilidades de pesquisa, desenvolvimento e parcerias tecnológicas." />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contato" search={{ assunto: "Engenharia" }} className="inline-flex rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90">Falar com a engenharia</Link>
          <Link to="/contato" search={{ assunto: "Parceria" }} className="inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium hover:bg-secondary">Propor parceria tecnológica</Link>
        </div>
      </Section>
    </main>
  );
}
