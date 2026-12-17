import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Section, SectionHeader } from "@/components/site/Section";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/mercado")({
  head: () => ({
    meta: [
      { title: "Mercado e modelo de negócio — VoxAir Systems" },
      { name: "description", content: "Oportunidades na agricultura de precisão, posicionamento competitivo e estratégia de entrada da VoxAir Systems." },
      { property: "og:title", content: "Mercado — VoxAir Systems" },
      { property: "og:description", content: "Entrar operando. Escalar como plataforma." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/mercado" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/mercado" }],
  }),
  component: MercadoPage,
});

const culturas = [
  { name: "Soja", value: 315.194904 },
  { name: "Milho", value: 122.109852 },
];

const segmentos = [
  { title: "Produtores rurais", body: "Propriedades com demanda recorrente por aplicações e interesse em reduzir a complexidade operacional." },
  { title: "Cooperativas e grupos agrícolas", body: "Organizações capazes de agregar demanda, organizar operações e apoiar a validação regional." },
  { title: "Prestadores de serviços", body: "Potenciais parceiros para expansão da plataforma após a validação do sistema integrado." },
];

const comparacao = [
  ["Pulverizador terrestre", "Capacidade de aplicação em grandes áreas", "Tráfego sobre o solo e condições de acesso"],
  ["Aeronave agrícola tripulada", "Cobertura de grandes extensões", "Infraestrutura, logística e requisitos operacionais"],
  ["Drone agrícola convencional", "Flexibilidade e aplicação localizada", "Autonomia energética e reposição de calda"],
  ["Plataforma VoxAir (conceito)", "Integração de frota, Dock e dados", "Desempenho, segurança e viabilidade ainda a validar"],
];

const dimensionamento = [
  { label: "TAM", title: "Mercado nacional teórico", value: "R$ 76,80 bi", body: "51.203 kits × R$ 1,5 milhão. Universo de referência: estabelecimentos agropecuários com 1.000 ha ou mais." },
  { label: "SAM", title: "Mercado nacional elegível", value: "R$ 15,36 bi", body: "10.240 kits × R$ 1,5 milhão. Cenário de elegibilidade técnica e comercial de 20%." },
  { label: "SOM", title: "Cenário comercial em cinco anos", value: "R$ 150 mi", body: "100 kits × R$ 1,5 milhão. Equivale a cerca de 0,98% do SAM; meta ilustrativa após validação." },
];

const fases = [
  { label: "01 / Entrada", title: "Serviços agrícolas B2B", body: "Pulverização, mapeamento e monitoramento agrícola em diferentes culturas, após validação e autorizações aplicáveis.", revenue: "Cobrança por hectare, missão ou contrato." },
  { label: "02 / Expansão", title: "Kit integrado VoxAir", body: "Frota de drones pulverizadores, VANT de análise, Dock de troca de baterias e reabastecimento automático de calda, IA embarcada e coordenação swarm.", revenue: "Preço indicativo de R$ 1,5 milhão por kit." },
  { label: "03 / Recorrência", title: "VoxAir SaaS", body: "Mission Control, machine learning, inteligência agrícola, histórico operacional e atualizações de software, integrados aos kits.", revenue: "Assinatura mensal ou anual; preço ainda a validar." },
];

const saasCenarios = [10, 50, 100, 250, 500, 1000];
const moeda = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function MercadoPage() {
  return (
    <main>
      <div className="border-b border-border tech-grid">
        <Container className="py-20 sm:py-24">
          <Reveal className="max-w-4xl">
            <p className="eyebrow">Mercado</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Entrar operando. Escalar como plataforma.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Uma plataforma de alcance nacional e multiculturas: serviços agrícolas como entrada, comercialização de kits integrados e receita recorrente de software.</p>
          </Reveal>
        </Container>
      </div>

      <Section id="oportunidade" tone="surface">
        <SectionHeader index="01" eyebrow="Contexto econômico" title="A escala da agricultura brasileira." description="Soja e milho ilustram a relevância econômica das culturas de interesse para aplicações agrícolas." />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="rounded-xl border border-border bg-card p-7">
            <p className="eyebrow text-accent">Brasil / PAM 2025</p>
            <p className="mt-4 text-4xl font-semibold sm:text-5xl">R$ 437,3 bi</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Valor da produção de soja e milho somadas em 2025. Indicador de contexto econômico, não de receita disponível para pulverização.</p>
          </Reveal>
          <Reveal className="rounded-xl border border-border bg-card p-7">
            <h3 className="text-lg font-semibold">Valor da produção por cultura</h3>
            <p className="mt-1 text-xs text-muted-foreground">Brasil, 2025 · R$ bilhões · escala linear a partir de zero</p>
            <div className="mt-7 space-y-6">
              {culturas.map((c) => (
                <div key={c.name}>
                  <div className="mb-2 flex justify-between gap-3 text-sm"><span>{c.name}</span><span className="font-semibold tabular-nums">{c.value.toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}</span></div>
                  <div className="h-5 overflow-hidden rounded bg-secondary" role="img" aria-label={`${c.name}: ${c.value.toFixed(1)} bilhões de reais`}>
                    <div className="h-full rounded bg-accent" style={{ width: `${c.value / 350 * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>0</span><span>175</span><span>350</span></div>
          </Reveal>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Fonte: IBGE, Produção Agrícola Municipal (PAM), 2025. Valores nominais, arredondados. <a className="underline underline-offset-4" href="https://www.ibge.gov.br/indicadores/agropecu%C3%A1ria" target="_blank" rel="noopener noreferrer">Consultar indicadores do IBGE</a>.</p>
      </Section>

      <Section id="clientes">
        <SectionHeader index="02" eyebrow="Segmentos de interesse" title="Uma entrada comercial direcionada." description="Atuação nacional planejada em soja, milho, algodão, cana-de-açúcar, café, trigo, arroz, feijão e fruticultura, conforme validação técnica e agronômica." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {segmentos.map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="border-t border-border pt-6">
              <p className="eyebrow text-accent">0{i + 1}</p>
              <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="competitividade" tone="surface">
        <SectionHeader index="03" eyebrow="Posicionamento" title="O diferencial está na integração." description="A proposta é coordenar aplicação, atendimento terrestre e dados em uma mesma arquitetura, complementando as alternativas existentes." />
        <div className="mt-10 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[650px] text-left text-sm">
            <caption className="sr-only">Comparação qualitativa de modalidades de aplicação agrícola</caption>
            <thead className="border-b border-border bg-secondary"><tr><th scope="col" className="p-4">Modalidade</th><th scope="col" className="p-4">Característica</th><th scope="col" className="p-4">Aspecto operacional</th></tr></thead>
            <tbody>
              {comparacao.map(([nome, vantagem, limite], i) => (
                <tr key={nome} className={`border-b border-border last:border-0 ${i === comparacao.length - 1 ? "bg-accent/10" : ""}`}>
                  <th scope="row" className="p-4 font-medium">{nome}</th><td className="p-4 text-muted-foreground">{vantagem}</td><td className="p-4 text-muted-foreground">{limite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Comparação conceitual, sem ensaios comparativos. A adequação de cada modalidade depende da cultura, área, condições ambientais e operação.</p>
      </Section>

      <Section id="dimensionamento">
        <SectionHeader index="04" eyebrow="TAM / SAM / SOM" title="Uma oportunidade mensurável." description="Dimensionamento preliminar do mercado brasileiro de kits integrados, com preço indicativo de R$ 1,5 milhão por unidade." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {dimensionamento.map((m, i) => (
            <Reveal key={m.label} delay={i * 70} className="rounded-xl border border-border bg-card p-6">
              <p className="eyebrow text-accent">{m.label}</p>
              <p className="mt-4 text-3xl font-semibold tracking-tight text-accent">{m.value}</p>
              <h3 className="mt-4 font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
            </Reveal>
          ))}
        </div>
        <details className="mt-6 rounded-xl border border-border bg-card p-5">
          <summary className="cursor-pointer font-medium">Metodologia, premissas e fontes</summary>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>Base histórica: Censo Agropecuário 2017 do IBGE, resultados definitivos: 51.203 estabelecimentos com 1.000 hectares ou mais, concentrando 47,6% da área dos estabelecimentos. O dado inclui atividades não agrícolas de lavoura e não equivale a compradores identificados.</p>
            <p>TAM: 51.203 × R$ 1.500.000 = R$ 76.804.500.000. Hipótese de um kit por estabelecimento; potencial teórico acumulado de aquisição, não mercado anual nem demanda comprovada.</p>
            <p>SAM: 20% do universo de referência, arredondado para baixo a 10.240 estabelecimentos × R$ 1.500.000 = R$ 15.360.000.000. A elegibilidade depende de cultura, área efetivamente cultivada, capacidade financeira, infraestrutura e requisitos operacionais. O percentual é hipotético.</p>
            <p>SOM: 100 kits × R$ 1.500.000 = R$ 150.000.000 em cinco anos comerciais após validação. Cenário ilustrativo condicionado a capacidade industrial, financiamento, distribuição e demanda.</p>
            <p>Cooperativas, usinas e prestadores de serviços também são potenciais clientes, mas não foram somados ao universo para evitar dupla contagem. Estabelecimentos menores e vendas de múltiplos kits não foram quantificados.</p>
            <p>Fonte: <a className="underline underline-offset-4" href="https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2013-agencia-de-noticias/releases/25789-censo-agro-2017-populacao-ocupada-nos-estabelecimentos-agropecuarios-cai-8-8" target="_blank" rel="noopener noreferrer">IBGE — Censo Agropecuário 2017, resultados definitivos</a>. Preço do kit: referência interna; demais parâmetros: hipóteses de modelagem.</p>
          </div>
        </details>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">Estimativas de hardware para um segmento de referência nacional, sem restrição a uma cultura. Serviços e SaaS são receitas distintas, não somadas ao TAM de hardware.</p>
        <Link to="/contato" className="mt-6 inline-flex rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary">Solicitar materiais de mercado</Link>
      </Section>

      <Section id="modelo" tone="surface">
        <SectionHeader index="05" eyebrow="Modelo de negócio" title="Três etapas de evolução." description="Uma estratégia condicionada à maturidade técnica e à validação comercial." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {fases.map((f, i) => (
            <Reveal key={f.label} delay={i * 80} className="rounded-xl border border-border bg-card p-6">
              <p className="eyebrow text-accent">{f.label}</p>
              <h3 className="mt-3 text-xl font-semibold">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              <div className="mt-5 border-t border-border pt-4"><p className="text-xs font-medium">Monetização prevista</p><p className="mt-2 text-sm text-muted-foreground">{f.revenue}</p></div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">As etapas representam estratégia futura, não operações comerciais existentes nem receitas realizadas.</p>
      </Section>

      <Section id="recorrencia">
        <SectionHeader index="06" eyebrow="Receita recorrente" title="Cada kit amplia a base potencial do SaaS." description="Simulação com mensalidade hipotética de R$ 5.000 por kit ativo. O preço da assinatura ainda não foi definido." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[{label: "Base ativa ilustrativa", value: "100 kits"}, {label: "MRR potencial", value: "R$ 500 mil"}, {label: "ARR potencial", value: "R$ 6 milhões"}].map((m) => (
            <Reveal key={m.label} className="rounded-xl border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">{m.label}</p>
              <p className="mt-3 text-3xl font-semibold text-accent">{m.value}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="sr-only">Cenários de receita recorrente do SaaS</caption>
            <thead className="border-b border-border bg-secondary"><tr><th scope="col" className="p-4">Kits ativos</th><th scope="col" className="p-4">MRR</th><th scope="col" className="p-4">ARR</th></tr></thead>
            <tbody>{saasCenarios.map((n) => <tr key={n} className="border-b border-border last:border-0"><th scope="row" className="p-4 font-medium">{n.toLocaleString("pt-BR")}</th><td className="p-4">{moeda(n * 5000)}</td><td className="p-4">{moeda(n * 5000 * 12)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">MRR é receita recorrente mensal; ARR é sua anualização, não receita acumulada. A simulação pressupõe assinaturas ativas ao preço integral, antes de impostos, custos, descontos e cancelamentos. Não representa receita contratada. A prestação de serviços será dimensionada separadamente por hectares-aplicação, preço e capacidade operacional em cada cultura.</p>
      </Section>

      <Section tone="deep">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-deep-foreground/60">Parcerias e investimento</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Construir valor a partir da operação.</h2>
          <p className="mx-auto mt-4 max-w-xl text-deep-foreground/70">Conheça a estratégia de desenvolvimento e as oportunidades de colaboração com a VoxAir.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/investidores" className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-accent-foreground hover:opacity-90">Área de investidores</Link>
            <Link to="/contato" className="rounded-md border border-deep-foreground/30 px-6 py-3 text-sm font-medium">Fale com a VoxAir</Link>
          </div>
        </Reveal>
      </Section>
    </main>
  );
}
