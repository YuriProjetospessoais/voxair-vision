import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Section, SectionHeader } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";
import { Photo } from "@/components/site/Photo";
import { ShareButton } from "@/components/site/ShareButton";

export const Route = createFileRoute("/investidores")({
  head: () => ({
    meta: [
      { title: "Investidores — VoxAir Systems" },
      { name: "description", content: "Tese de investimento, mercado nacional, modelo de receita, maturidade tecnológica e roadmap da VoxAir Systems." },
      { property: "og:title", content: "Investidores — VoxAir Systems" },
      { property: "og:description", content: "Deep Tech brasileira para autonomia agrícola: hardware integrado, IA e SaaS." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.voxairsystems.com.br/investidores" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/investidores" }],
  }),
  component: InvestidoresPage,
});

const mercado = [
  { label: "TAM", value: "R$ 76,80 bi", title: "Universo nacional de referência", detail: "51.203 kits × R$ 1,5 milhão" },
  { label: "SAM", value: "R$ 15,36 bi", title: "Mercado elegível estimado", detail: "10.240 kits · hipótese de 20%" },
  { label: "SOM", value: "R$ 150 mi", title: "Cenário comercial de cinco anos", detail: "100 kits · cerca de 0,98% do SAM" },
];

const modelo = [
  { tag: "01 / Entrada", title: "Serviços B2B", body: "Prestação de serviços de pulverização, mapeamento e monitoramento agrícola, para validar a operação e a economia por hectare.", revenue: "Receita por hectare, missão ou contrato." },
  { tag: "02 / Comercialização", title: "Kit integrado", body: "Frota pulverizadora, VANT de análise, Dock robótico para troca de baterias e reposição de calda, IA embarcada e coordenação swarm.", revenue: "Preço indicativo: R$ 1,5 milhão por kit." },
  { tag: "03 / Recorrência", title: "VoxAir SaaS", body: "Mission Control, machine learning, processamento de imagens, histórico operacional e atualizações, conectados à base instalada.", revenue: "Assinatura mensal ou anual; preço a validar." },
];

const diferenciais = [
  { title: "Integração de sistemas", body: "Aeronaves, automação de solo, software e inteligência agrícola concebidos para funcionar como uma plataforma." },
  { title: "Dados e aprendizado", body: "Potencial de evolução dos modelos com dados de campo autorizados, rotulados e validados agronomicamente." },
  { title: "Engenharia e propriedade intelectual", body: "Potencial de diferenciação em interfaces, coordenação de frota e automação. Proteção de ativos intelectuais a avaliar; sem alegação de patentes concedidas." },
];

const roadmap = [
  { tag: "01 / Engenharia", title: "Subsistemas e integração", body: "Validar interfaces, controle de voo, Dock, VANT de análise e software.", marco: "Ensaios documentados dos subsistemas." },
  { tag: "02 / Demonstração", title: "Ciclo integrado", body: "Demonstrar missão, retorno, atendimento automatizado e registro de dados em ambiente controlado.", marco: "Demonstração integrada e critérios de segurança atendidos." },
  { tag: "03 / Campo", title: "Pilotos e serviços", body: "Validar aplicação, confiabilidade e economia operacional em condições representativas, com as autorizações necessárias.", marco: "Indicadores técnicos e comerciais medidos." },
  { tag: "04 / Escala", title: "Kit + SaaS", body: "Preparar fabricação, suporte, manutenção e expansão nacional multiculturas após validação.", marco: "Produto comercial e estrutura de atendimento validados." },
];

const capital = [
  ["Pesquisa e engenharia", "Aeronaves, IA embarcada, sensoriamento, software e integração."],
  ["Prototipagem", "Dock, sistemas elétricos e hidráulicos, componentes e bancadas."],
  ["Testes e validação", "Segurança, confiabilidade, aplicação agrícola e ensaios de campo."],
  ["Preparação regulatória", "Documentação, avaliação de riscos e requisitos aplicáveis."],
  ["Industrialização e comercial", "Fornecedores, qualidade, suporte e pilotos comerciais."],
];

const riscos = [
  ["Integração tecnológica", "Falhas nas interfaces e no ciclo autônomo.", "Ensaios por subsistema, testes integrados e contingências supervisionadas."],
  ["Segurança e regulação", "Restrições operacionais, de aplicação e de coordenação de aeronaves.", "Avaliação de riscos e autorizações antes das operações correspondentes."],
  ["Validação agronômica", "Precisão variável entre culturas e condições de aquisição de imagens.", "Dados rotulados, ensaios comparativos e avaliação por especialistas."],
  ["Adoção e viabilidade financeira", "Disposição a pagar pelo kit e SaaS ainda não comprovada.", "Pilotos B2B, entrevistas, medição de custo por hectare e testes de preço."],
  ["Industrialização", "Custos, fornecedores, confiabilidade e manutenção em escala.", "Qualificação de componentes, fabricação piloto e planejamento de assistência."],
  ["Dados e cibersegurança", "Falhas de comunicação, privacidade e qualidade dos dados.", "Controle de acesso, proteção de dados, testes de falhas e procedimentos de recuperação."],
];

function InvestidoresPage() {
  return (
    <main>
      <div className="bg-deep text-deep-foreground tech-grid-dark">
        <Container className="py-20 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <p className="eyebrow text-deep-foreground/60">Investor overview / Deep Tech brasileira</p>
              <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">Construir a infraestrutura da autonomia agrícola.</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-deep-foreground/70">Uma plataforma em desenvolvimento que conecta engenharia aeronáutica, robótica, inteligência artificial e software recorrente para atender diferentes culturas em todo o Brasil.</p>
              <p className="mt-5 text-sm text-deep-foreground/70">TRL 3–4 estimado pela empresa · Estágio inicial de desenvolvimento</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contato" search={{ assunto: "Investimento" }} className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">Conversar com a VoxAir</Link>
                <Link to="/tecnologia" className="rounded-md border border-deep-foreground/25 px-5 py-3 text-sm font-medium hover:bg-deep-foreground/10">Conhecer a tecnologia</Link>
              </div>
            </Reveal>
            <Reveal delay={100} className="overflow-hidden rounded-xl border border-deep-foreground/15 bg-card text-card-foreground">
              <Photo src="/images/voxair-ecosystem.webp" alt="Representação conceitual da plataforma integrada VoxAir" ratio="aspect-video" priority />
            </Reveal>
          </div>
        </Container>
      </div>

      <Section id="tese">
        <SectionHeader index="01" eyebrow="Tese de investimento" title="Da operação à plataforma tecnológica." description="A estratégia combina validação inicial por serviços com comercialização de sistemas integrados e receita recorrente sobre a base instalada." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {diferenciais.map((item, i) => (
            <Reveal key={item.title} delay={i * 60} className="border-t-2 border-accent pt-5">
              <p className="eyebrow text-accent">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="mercado" tone="surface">
        <SectionHeader index="02" eyebrow="Oportunidade nacional" title="Um mercado de escala relevante." description="Dimensionamento preliminar do hardware, com referência nos grandes estabelecimentos agropecuários brasileiros. Não representa demanda contratada ou faturamento anual." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {mercado.map((item, i) => (
            <Reveal key={item.label} delay={i * 70} className="card-tech p-7">
              <p className="eyebrow text-accent">{item.label} estimado</p>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-accent sm:text-4xl">{item.value}</p>
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </Reveal>
          ))}
        </div>
        <details className="mt-6 rounded-lg border border-border bg-card p-5 text-sm">
          <summary className="cursor-pointer font-medium">Metodologia, hipóteses e limitações</summary>
          <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
            <p>Base histórica: Censo Agropecuário 2017 do IBGE, 51.203 estabelecimentos com pelo menos 1.000 ha. Hipótese teórica de um kit por estabelecimento, sem correção por atividade, capacidade de compra ou demanda atual.</p>
            <p>Preço indicativo de R$ 1,5 milhão. SAM assume 20% de elegibilidade, arredondada para baixo; SOM simula 100 vendas em cinco anos comerciais após validação. Elegibilidade, capacidade industrial e demanda ainda precisam ser demonstradas.</p>
            <p>Mercado de aquisição de equipamentos, não receita anual. Serviços e SaaS não são somados a esse dimensionamento. Cooperativas e prestadores são segmentos adicionais, sem quantificação para evitar dupla contagem.</p>
            <a href="https://censoagro2017.ibge.gov.br/" target="_blank" rel="noreferrer" className="underline">Fonte de referência: IBGE — Censo Agropecuário 2017</a>
          </div>
        </details>
        <Link to="/mercado" className="mt-6 inline-flex text-sm font-medium underline underline-offset-4">Explorar mercado e modelo comercial</Link>
      </Section>

      <Section id="modelo">
        <SectionHeader index="03" eyebrow="Modelo de receita" title="Serviços. Hardware. Recorrência." description="Cada kit comercializado poderá ampliar a base de assinantes de software. As fases são planejadas, não receitas realizadas." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {modelo.map((item, i) => (
            <Reveal key={item.tag} delay={i * 70} className="card-tech flex flex-col p-7">
              <p className="eyebrow text-accent">{item.tag}</p>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <p className="mt-6 border-t border-border pt-4 text-sm font-medium">{item.revenue}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 rounded-xl border border-border bg-card p-6 sm:p-8">
          <p className="eyebrow">Cenário ilustrativo de recorrência</p>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            {[ ["100", "Kits com assinatura ativa"], ["R$ 500 mil", "MRR potencial"], ["R$ 6 mi", "ARR potencial"] ].map(([value, label]) => (
              <div key={label}><p className="text-3xl font-semibold text-accent">{value}</p><p className="mt-2 text-sm text-muted-foreground">{label}</p></div>
            ))}
          </div>
          <div className="mt-8 space-y-4" aria-label="Receita anualizada ilustrativa por base de assinantes">
            {[10, 50, 100, 250].map((units) => (
              <div key={units}>
                <div className="mb-2 flex justify-between gap-3 text-sm"><span>{units} kits ativos</span><span>R$ {(units * 0.06).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} mi/ano</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-accent" style={{ width: `${units / 250 * 100}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Simulação com mensalidade hipotética de R$ 5 mil por kit ativo, antes de custos, tributos e cancelamentos. MRR é receita mensal recorrente; ARR é sua anualização, não faturamento acumulado. Preço e adesão não validados.</p>
        </Reveal>
      </Section>

      <Section id="estagio" tone="surface">
        <SectionHeader index="04" eyebrow="Maturidade tecnológica" title="Evidência antes da escala." description="TRL 3–4 é uma estimativa declarada no estágio inicial. A maturidade de cada subsistema e do conjunto depende de evidências de ensaio; não é certificação independente." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["Concepção", "Arquitetura e conceito de operação integrados descritos no projeto."],
            ["Desenvolvimento", "Integração, software de missão, automação de solo e inteligência agrícola em desenvolvimento."],
            ["Próximo marco", "Demonstrar o ciclo completo com testes documentados e critérios de segurança."],
          ].map(([title, body]) => <Reveal key={title} className="card-tech p-6"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p></Reveal>)}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Não se apresenta nesta página comprovação de operação comercial, clientes pagantes, desempenho agronômico ou autonomia integral.</p>
      </Section>

      <Section id="roadmap">
        <SectionHeader index="05" eyebrow="Roadmap" title="Capital convertido em marcos verificáveis." description="Sequência proposta, condicionada aos resultados de engenharia, autorizações e disponibilidade de recursos; sem datas artificiais." />
        <ol className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {roadmap.map((item, i) => (
            <Reveal as="li" key={item.tag} delay={i * 60} className="border-t-2 border-accent pt-6">
              <p className="eyebrow text-accent">{item.tag}</p><h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              <p className="mt-5 text-sm font-medium">Marco: {item.marco}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="capital" tone="surface">
        <SectionHeader index="06" eyebrow="Destinação de capital" title="Investir no que reduz risco e comprova valor." description="Frentes prioritárias propostas. Valores, percentuais, rodada e valuation ainda não foram definidos para divulgação pública." />
        <div className="mt-8 divide-y divide-border rounded-xl border border-border bg-card">
          {capital.map(([title, body], i) => (
            <div key={title} className="grid gap-2 p-5 sm:grid-cols-[3rem_1fr_2fr] sm:items-center sm:p-6">
              <span className="eyebrow text-accent">0{i + 1}</span><h3 className="font-semibold">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="riscos">
        <SectionHeader index="07" eyebrow="Riscos e mitigação" title="Desafios tratados desde a concepção." description="Estratégias planejadas de redução de riscos, sem garantia de eliminação ou de sucesso comercial." />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {riscos.map(([title, risk, action]) => (
            <details key={title} className="rounded-lg border border-border bg-card p-6">
              <summary className="cursor-pointer font-semibold">{title}</summary>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{risk}</p>
              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-accent">Mitigação proposta</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{action}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="equipe" tone="surface">
        <SectionHeader index="08" eyebrow="Equipe e diligência" title="Conheça quem está construindo a VoxAir." description="Converse com a equipe sobre competências, arquitetura, evidências disponíveis, planejamento e possíveis parcerias." />
        <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
          <Link to="/sobre" className="underline underline-offset-4">Conhecer a VoxAir</Link>
          <Link to="/contato" search={{ assunto: "Investimento" }} className="underline underline-offset-4">Solicitar informações para diligência</Link>
        </div>
      </Section>

      <Section tone="deep">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-deep-foreground/60">Investidores e parceiros estratégicos</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Construir cedo. Validar com evidência.</h2>
          <p className="mt-5 leading-relaxed text-deep-foreground/70">Estamos abertos a conversas com investidores, parceiros técnicos e instituições de pesquisa e inovação interessados no desenvolvimento da plataforma.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contato" search={{ assunto: "Investimento" }} className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90">Agendar uma conversa</Link>
            <ShareButton title="Investidores — VoxAir Systems" />
          </div>
          <p className="mt-8 text-xs text-deep-foreground/60">Material institucional informativo. Não constitui oferta de valores mobiliários nem promessa de retorno financeiro.</p>
        </Reveal>
      </Section>
    </main>
  );
}
