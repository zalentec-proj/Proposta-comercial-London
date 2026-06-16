"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Boxes,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  ClipboardCheck,
  CreditCard,
  Database,
  Download,
  FileText,
  Gauge,
  Landmark,
  LockKeyhole,
  Megaphone,
  MessageCircle,
  PackageCheck,
  Receipt,
  Repeat2,
  Search,
  Sparkles,
  Target,
  Truck,
  Users,
  Zap,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const heroCards = [
  "Estoque disponivel",
  "Estrutura pronta",
  "Canal digital novo",
  "Foco em B2C",
  "CRM e recompra",
  "Trafego validado",
];

const opportunityCards = [
  ["Marca reconhecida", BadgeCheck],
  ["Estoque disponivel", Boxes],
  ["Mercos e Eficaz", Database],
  ["Logistica operacional", Truck],
  ["Materiais oficiais", FileText],
  ["Equipe local", Users],
];

const currentProblems = [
  "Baixa captura de clientes finais",
  "Pouca automacao de recompra",
  "Estoque com potencial de giro digital",
  "Dependencia do modelo tradicional",
  "Ausencia de funil proprio de relacionamento",
];

const flowSteps = [
  ["Visitante", Search],
  ["Diagnostico Capilar", BrainCircuit],
  ["Produto/Kits", PackageCheck],
  ["Checkout", CreditCard],
  ["Entrega", Truck],
  ["Pos-venda", MessageCircle],
  ["Recompra", Repeat2],
];

const categories = [
  "Cabelos danificados",
  "Cabelos loiros",
  "Pos-quimica",
  "Hidratacao profunda",
  "Reconstrucao",
  "Anti-frizz",
  "Brilho e maciez",
  "Kits profissionais em casa",
  "Outlet / estoque estrategico",
  "Mais vendidos",
];

const benchmarks = [
  {
    name: "Saint Germain",
    items: [
      "Navegacao por desejo de compra",
      "Grupo VIP",
      "Ofertas agressivas",
      "Comunicacao de comunidade",
    ],
  },
  {
    name: "Alba",
    items: [
      "Kits prontos",
      "Paginas de produto mais comerciais",
      "Apelo visual e promocional",
    ],
  },
  {
    name: "D'Lima Cosmeticos",
    items: [
      "Estrutura regional",
      "Conteudo institucional",
      "Representantes e atendimento",
    ],
  },
];

const partnership = [
  {
    title: "London Parana / Diretor",
    icon: Landmark,
    items: [
      "CNPJ",
      "Estoque",
      "Estrutura fisica",
      "Conta bancaria",
      "Emissao fiscal",
      "Sistemas Mercos/Eficaz",
      "Operacao de separacao e envio",
      "Autorizacao comercial",
    ],
  },
  {
    title: "William",
    icon: Users,
    items: [
      "Gestao comercial interna",
      "Ponte com o diretor",
      "Acesso ao estoque",
      "Definicao de produtos e campanhas",
      "Coordenacao operacional",
      "Relacionamento com a London",
      "Validacao de regras comerciais",
    ],
  },
  {
    title: "Jefferson / Zalen",
    icon: Zap,
    items: [
      "Loja virtual",
      "Estrategia de e-commerce",
      "Integracoes",
      "CRM e automacoes",
      "Diagnostico capilar com IA",
      "Trafego pago",
      "Conteudo e criativos",
      "Analise de dados",
      "Otimizacao de conversao",
    ],
  },
];

const costFormula = [
  "Faturamento Bruto",
  "Custo do produto",
  "Taxas de pagamento",
  "Frete subsidiado",
  "Embalagem",
  "Trafego pago",
  "Ferramentas",
  "Impostos",
  "Custo operacional proporcional",
  "Lucro Liquido",
];

const costCards = [
  "Produto pela Tabela Gold",
  "Taxas de cartao/gateway",
  "Embalagem",
  "Frete",
  "Trafego pago",
  "Ferramentas digitais",
  "Impostos",
  "Operacao proporcional",
];

const financialRows = [
  ["Faturamento bruto", "R$ 10.000", "plus"],
  ["Custo dos produtos", "R$ 5.200", "minus"],
  ["Trafego pago", "R$ 1.000", "minus"],
  ["Taxas de pagamento", "R$ 400", "minus"],
  ["Frete subsidiado", "R$ 500", "minus"],
  ["Embalagem", "R$ 100", "minus"],
  ["Ferramentas", "R$ 200", "minus"],
  ["Operacao proporcional", "R$ 300", "minus"],
  ["Total de custos", "R$ 7.700", "total"],
  ["Lucro liquido estimado", "R$ 2.300", "result"],
  ["Divisao Jefferson/Zalen", "R$ 1.150", "split"],
  ["Divisao William/operacao", "R$ 1.150", "split"],
];

const projection = [
  { mes: "Mes 1", faturamento: 10000, lucro: 2300 },
  { mes: "Mes 2", faturamento: 13000, lucro: 2990 },
  { mes: "Mes 3", faturamento: 16900, lucro: 3887 },
  { mes: "Mes 4", faturamento: 21970, lucro: 5053 },
  { mes: "Mes 5", faturamento: 28561, lucro: 6569 },
  { mes: "Mes 6", faturamento: 37129, lucro: 8539 },
];

const trafficPlans = [
  {
    title: "Mes 1",
    value: "R$ 1.000",
    items: [
      "70% Meta Ads",
      "30% Google Search",
      "Teste de criativos",
      "Teste de kits",
      "Remarketing basico",
    ],
  },
  {
    title: "Mes 2",
    value: "R$ 2.000",
    items: [
      "Escalar produtos vencedores",
      "Ampliar publicos",
      "Criar campanhas de recompra",
      "Otimizar paginas de produto",
      "Medir CAC e ROAS",
    ],
  },
];

const campaigns = [
  ["Kit Recuperacao Profunda", "cabelos danificados, ressecados e com quimica.", "ticket medio maior."],
  ["Linha CMC Restore", "recuperacao e nutricao.", "produto campeao."],
  ["Cabelos loiros e descoloridos", "loiras, descoloracao, matizacao.", "apelo visual e dor clara."],
  ["Outlet estrategico", "compradores sensiveis a preco.", "girar estoque fora de linha."],
  ["Diagnostico Capilar", "frio e topo de funil.", "capturar lead e recomendar produtos."],
];

const crmJourney = [
  "Dia 0 - Compra",
  "Dia 3 - Confirmacao e orientacao de uso",
  "Dia 7 - Conteudo educativo",
  "Dia 15 - Produto complementar",
  "Dia 30 - Recompra",
  "Dia 45 - Kit especial",
  "Dia 60 - Campanha VIP",
];

const crmItems = [
  "Recuperacao de carrinho",
  "Grupo VIP",
  "WhatsApp de consultoria",
  "E-mail marketing",
  "Pos-venda automatizado",
  "Cupons segmentados",
];

const aiQuestions = [
  "Seu cabelo tem quimica?",
  "Esta ressecado ou quebradico?",
  "E loiro ou descolorido?",
  "Tem frizz?",
  "Qual seu objetivo principal?",
];

const timeline = [
  {
    days: "Dias 1 a 15",
    items: ["Definicao de produtos", "Validacao de regras", "Estrutura da loja", "Cadastro inicial"],
  },
  {
    days: "Dias 16 a 30",
    items: ["Integracoes", "Checkout", "Frete", "Paginas de produto", "Testes internos"],
  },
  {
    days: "Dias 31 a 60",
    items: ["Campanhas iniciais", "Meta Ads", "Google Search", "Ajustes de conversao", "Primeiros relatorios"],
  },
  {
    days: "Dias 61 a 90",
    items: ["Otimizacao", "CRM", "Remarketing", "Kits vencedores", "Escala controlada"],
  },
];

const kpis = [
  "Faturamento mensal",
  "Ticket medio",
  "CAC",
  "ROAS",
  "Taxa de conversao",
  "Custo por compra",
  "Margem liquida",
  "Recompra",
  "Carrinhos abandonados",
  "Produtos campeoes",
];

const risks = [
  ["CAC alto", "Teste de criativos, kits e publicos antes de escalar."],
  ["Frete corroendo margem", "Frete gratis somente acima de ticket minimo."],
  ["Produto com baixa saida", "Testar mix reduzido nos primeiros 60 dias."],
  ["Conflito B2B", "Foco inicial em B2C e cadastro B2B apenas consultivo."],
  ["Estoque desatualizado", "Integracao e rotina de conferencia semanal."],
  ["Margem confusa", "DRE mensal e custos definidos antes da divisao."],
];

const nextSteps = [
  "Aprovar o modelo de parceria",
  "Validar regras comerciais com a London",
  "Confirmar divisao de lucro",
  "Definir orcamento inicial de trafego",
  "Liberar acesso ao Mercos/Eficaz",
  "Definir conta/gateway de pagamento",
  "Selecionar os primeiros 10 a 20 produtos",
  "Montar os primeiros kits",
  "Iniciar construcao da loja",
];

const currencyFormatter = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

function printProposal() {
  window.print();
}

function getSectionSurface(id: string) {
  if (["parceria", "financeiro", "simulacao", "projecao"].includes(id)) {
    return "surface-panel";
  }

  if (["solucao", "benchmarks", "trafego", "ia", "indicadores"].includes(id)) {
    return "surface-dots";
  }

  if (["problema", "posicionamento", "campanhas", "crm", "implantacao", "riscos"].includes(id)) {
    return "surface-deep";
  }

  if (id === "proximos-passos") {
    return "surface-cta";
  }

  return "";
}

function Section({
  id,
  eyebrow,
  title,
  children,
  text,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      className={`section-surface relative w-full ${getSectionSurface(id)}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={stagger}
    >
      <div className="section-content mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <motion.div className="mb-9 max-w-3xl" variants={fadeUp}>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-[#587B82]">{eyebrow}</p>
          <h2 className="text-balance text-3xl font-medium text-[#F4F7F7] sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {text ? <p className="mt-5 text-base leading-7 text-[#F4F7F7]/68 sm:text-lg">{text}</p> : null}
        </motion.div>
        {children}
      </div>
    </motion.section>
  );
}

function updateCardGlow(event: React.PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") {
    return;
  }

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;

  card.style.setProperty("--mouse-x", `${x.toFixed(2)}%`);
  card.style.setProperty("--mouse-y", `${y.toFixed(2)}%`);
}

function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      onPointerMove={updateCardGlow}
      className={`premium-card rounded-[8px] border border-[#587B82]/32 p-5 shadow-2xl shadow-black/20 backdrop-blur ${className}`}
    >
      {children}
    </motion.div>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-6 text-[#F4F7F7]/72">
      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#6366F1]" />
      <span>{children}</span>
    </li>
  );
}

function ChartLoading() {
  return (
    <div className="flex h-full min-h-[320px] items-center justify-center rounded-[8px] border border-[#587B82]/18 bg-[#0F1416]/28 text-sm text-[#F4F7F7]/50">
      Carregando projecao
    </div>
  );
}

function ProjectionChartInner() {
  return (
    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={320}>
      <AreaChart data={projection} margin={{ top: 18, right: 12, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.45} />
            <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="profit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#587B82" stopOpacity={0.55} />
            <stop offset="95%" stopColor="#587B82" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#587B82" strokeOpacity={0.16} vertical={false} />
        <XAxis dataKey="mes" tick={{ fill: "#F4F7F7", opacity: 0.65, fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={(value) => `${Number(value) / 1000}k`} tick={{ fill: "#F4F7F7", opacity: 0.65, fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip
          formatter={(value) => currencyFormatter(Number(value))}
          contentStyle={{
            background: "#0F1416",
            border: "1px solid rgba(88,123,130,.45)",
            borderRadius: 8,
            color: "#F4F7F7",
          }}
        />
        <Area type="monotone" dataKey="faturamento" name="Faturamento" stroke="#6366F1" strokeWidth={3} fill="url(#revenue)" animationDuration={1200} />
        <Area type="monotone" dataKey="lucro" name="Lucro liquido" stroke="#587B82" strokeWidth={3} fill="url(#profit)" animationDuration={1400} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const ProjectionChart = dynamic(() => Promise.resolve(ProjectionChartInner), {
  ssr: false,
  loading: ChartLoading,
});

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0F1416] text-[#F4F7F7]">
      <div className="page-ambient pointer-events-none fixed inset-0" />
      <div className="pointer-events-none fixed right-[-18rem] top-24 h-[36rem] w-[36rem] rounded-full border border-[#587B82]/10 dot-field opacity-20" />

      <nav className="no-print fixed left-0 right-0 top-0 z-40 border-b border-[#587B82]/20 bg-[#0F1416]/78 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#topo" className="flex items-center gap-3" aria-label="Ir para o inicio">
            <Image src="/zalen-logo.svg" alt="Zalen" width={108} height={30} priority />
          </a>
          <div className="hidden items-center gap-7 text-sm text-[#F4F7F7]/68 md:flex">
            <a href="#parceria" className="transition hover:text-white">Parceria</a>
            <a href="#financeiro" className="transition hover:text-white">Financeiro</a>
            <a href="#implantacao" className="transition hover:text-white">90 dias</a>
            <a href="#proximos-passos" className="transition hover:text-white">Proximos passos</a>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#587B82]/25 px-3 py-1.5 text-xs text-[#F4F7F7]/70">
            <LockKeyhole className="h-3.5 w-3.5 text-[#587B82]" />
            Noindex
          </div>
        </div>
      </nav>

      <section id="topo" className="hero-surface relative min-h-screen w-full">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#587B82]/55 to-transparent" />
        <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.div
            variants={fadeUp}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#587B82]/30 bg-[#F4F7F7]/[0.04] px-4 py-2 text-sm text-[#F4F7F7]/72"
          >
            <Sparkles className="h-4 w-4 text-[#6366F1]" />
            Proposta comercial privada para William / London Parana / LD Cosmeticos
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="max-w-4xl text-balance text-5xl font-medium leading-[1.02] text-white sm:text-6xl lg:text-7xl"
          >
            Operacao Digital London Parana
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-xl leading-8 text-[#F4F7F7]/74">
            Proposta estrategica para criacao de um canal proprio de vendas online B2C, utilizando a estrutura ja existente da London Parana e a inteligencia digital da Zalen.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-base leading-7 text-[#F4F7F7]/58">
            Produto, estoque, operacao e marca ja existem. A proposta e transformar essa estrutura em um canal digital validado, mensuravel e escalavel.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#oportunidade"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#F4F7F7] px-5 text-sm font-medium text-[#0F1416] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Ver proposta
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={printProposal}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[#587B82]/40 px-5 text-sm font-medium text-[#F4F7F7] transition hover:-translate-y-0.5 hover:border-[#6366F1]/70 hover:bg-[#6366F1]/10"
            >
              <Download className="h-4 w-4" />
              Baixar PDF
            </button>
            <a
              href="https://wa.me/5545984155354?text=Quero%20falar%20sobre%20a%20proposta%20Operacao%20Digital%20London%20Parana"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[#587B82]/40 px-5 text-sm font-medium text-[#F4F7F7] transition hover:-translate-y-0.5 hover:border-[#587B82] hover:bg-[#587B82]/12"
            >
              <MessageCircle className="h-4 w-4" />
              Falar com Jefferson
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-full bg-[#6366F1]/10 blur-3xl" />
          <div
            onPointerMove={updateCardGlow}
            className="premium-card thin-lines relative overflow-hidden rounded-[8px] border border-[#587B82]/35 p-5 shadow-2xl shadow-black/30"
          >
            <div className="absolute right-0 top-0 h-56 w-56 dot-field opacity-50" />
            <div className="relative flex items-center justify-between border-b border-[#587B82]/24 pb-5">
              <Image src="/zalen-logo.svg" alt="Zalen" width={130} height={36} />
              <span className="font-mono text-xs text-[#F4F7F7]/45">B2C / CRM / IA</span>
            </div>
            <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {heroCards.map((card) => (
                <motion.div
                  key={card}
                  variants={fadeUp}
                  onPointerMove={updateCardGlow}
                  className="premium-card flex min-h-24 items-end rounded-[8px] border border-[#587B82]/25 p-4"
                >
                  <p className="text-lg font-medium text-[#F4F7F7]">{card}</p>
                </motion.div>
              ))}
            </div>
            <motion.div variants={fadeUp} className="relative mt-5 rounded-[8px] border border-[#6366F1]/30 bg-[#6366F1]/10 p-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#6366F1]">Resultado esperado</p>
              <p className="mt-3 text-2xl font-medium">Menos processos manuais. Mais vendas mensuraveis.</p>
            </motion.div>
          </div>
        </motion.div>
        </div>
      </section>

      <Section
        id="oportunidade"
        eyebrow="01 / contexto"
        title="Oportunidade: ativar um canal digital sem comecar do zero"
        text="A London Parana ja possui elementos que reduzem o risco inicial: estoque, CNPJ, logistica, sistemas, material oficial da marca, tabela comercial e estrutura operacional. O que falta e um canal digital proprio, com estrategia de trafego, CRM, automacao e inteligencia comercial."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {opportunityCards.map(([label, Icon]) => (
            <GlassCard key={label as string}>
              <Icon className="mb-6 h-7 w-7 text-[#587B82]" />
              <h3 className="text-xl font-medium">{label as string}</h3>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section
        id="problema"
        eyebrow="02 / problema atual"
        title="O digital ainda nao e explorado como unidade de negocio"
        text="Hoje a operacao depende principalmente dos canais tradicionais. O e-commerce permite criar uma frente complementar, voltada ao consumidor final, com potencial de gerar recorrencia, giro de estoque, captura de dados e novas vendas."
      >
        <div className="grid gap-4 md:grid-cols-5">
          {currentProblems.map((problem) => (
            <GlassCard key={problem} className="md:min-h-48">
              <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#6366F1]/12">
                <Target className="h-5 w-5 text-[#6366F1]" />
              </div>
              <p className="text-base leading-6 text-[#F4F7F7]/82">{problem}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section
        id="solucao"
        eyebrow="03 / solucao"
        title="Uma loja online com estrategia, nao apenas um site"
        text="A proposta e criar uma operacao digital completa: loja virtual, campanhas, CRM, WhatsApp, kits, diagnostico capilar, remarketing e analise de dados."
      >
        <div className="grid gap-3 lg:grid-cols-7">
          {flowSteps.map(([step, Icon]) => (
            <GlassCard key={step as string} className="relative min-h-40">
              <Icon className="mb-6 h-7 w-7 text-[#6366F1]" />
              <p className="text-lg font-medium">{step as string}</p>
              <ChevronRight className="absolute right-4 top-5 hidden h-5 w-5 text-[#587B82] lg:block" />
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section
        id="posicionamento"
        eyebrow="04 / comercial"
        title="Vender rotinas capilares, nao apenas produtos"
        text="Em vez de organizar a loja apenas por linhas tecnicas, a operacao deve facilitar a compra por intencao do cliente."
      >
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <motion.div
              variants={fadeUp}
              key={category}
              className="rounded-full border border-[#587B82]/32 bg-[#F4F7F7]/[0.045] px-4 py-2 text-sm text-[#F4F7F7]/78"
            >
              {category}
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="benchmarks"
        eyebrow="05 / benchmarks"
        title="O mercado ja validou esse comportamento"
        text="Marcas e operacoes digitais de beleza mostram que e-commerce forte nao depende apenas de produto, mas de experiencia, comunidade, oferta, conteudo e recompra."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {benchmarks.map((brand) => (
            <GlassCard key={brand.name}>
              <h3 className="mb-5 text-2xl font-medium">{brand.name}</h3>
              <ul className="space-y-3">
                {brand.items.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
        <motion.div variants={fadeUp} className="mt-5 rounded-[8px] border border-[#6366F1]/30 bg-[#6366F1]/10 p-5 text-[#F4F7F7]/82">
          A London Parana pode aproveitar esses aprendizados, mas com diferencial tecnologico: IA, CRM e automacao.
        </motion.div>
      </Section>

      <Section
        id="parceria"
        eyebrow="06 / parceria"
        title="Modelo de parceria operacional"
        text="A proposta nao e contratar uma agencia. A proposta e construir uma unidade digital em parceria, aproveitando os ativos que cada parte ja possui."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {partnership.map((column) => (
            <GlassCard key={column.title}>
              <column.icon className="mb-6 h-8 w-8 text-[#587B82]" />
              <h3 className="mb-5 text-2xl font-medium">{column.title}</h3>
              <ul className="space-y-3">
                {column.items.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section
        id="financeiro"
        eyebrow="07 / custos antes do lucro"
        title="Como o lucro sera calculado"
        text="Para que a divisao seja justa, todos os custos diretos da operacao digital devem ser descontados antes da divisao do lucro liquido."
      >
        <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <GlassCard>
            <div className="space-y-3">
              {costFormula.map((item, itemIndex) => (
                <div
                  key={item}
                  className={`flex items-center justify-between rounded-[8px] border px-4 py-3 ${
                    itemIndex === 0
                      ? "border-[#587B82]/38 bg-[#587B82]/12"
                      : itemIndex === costFormula.length - 1
                        ? "border-[#6366F1]/45 bg-[#6366F1]/14"
                        : "border-[#587B82]/20 bg-[#0F1416]/35"
                  }`}
                >
                  <span className="text-sm text-[#F4F7F7]/76">{item}</span>
                  <span className="font-mono text-sm text-[#F4F7F7]/55">
                    {itemIndex === 0 ? "" : itemIndex === costFormula.length - 1 ? "=" : "-"}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-[8px] border border-[#F4F7F7]/12 bg-[#F4F7F7]/[0.04] p-5 text-center">
              <p className="text-sm uppercase tracking-[0.2em] text-[#F4F7F7]/45">Depois</p>
              <p className="mt-2 text-2xl font-medium">Lucro Liquido / 2 = Divisao da operacao digital</p>
            </div>
          </GlassCard>
          <div className="grid gap-3 sm:grid-cols-2">
            {costCards.map((cost) => (
              <GlassCard key={cost} className="p-4">
                <Receipt className="mb-4 h-5 w-5 text-[#6366F1]" />
                <p className="text-sm leading-5 text-[#F4F7F7]/78">{cost}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </Section>

      <Section id="simulacao" eyebrow="08 / simulacao" title="Simulacao pratica de uma venda mensal">
        <div className="overflow-hidden rounded-[8px] border border-[#587B82]/30 bg-[#F4F7F7]/[0.04]">
          {financialRows.map(([label, value, type]) => (
            <motion.div
              variants={fadeUp}
              key={label}
              className={`grid grid-cols-[1fr_auto] gap-4 border-b border-[#587B82]/16 px-5 py-4 last:border-b-0 ${
                type === "result" ? "bg-[#6366F1]/14" : type === "total" ? "bg-[#587B82]/12" : ""
              }`}
            >
              <span className="text-sm text-[#F4F7F7]/70">{label}</span>
              <span className="font-mono text-sm font-medium text-[#F4F7F7]">{value}</span>
            </motion.div>
          ))}
        </div>
        <motion.p variants={fadeUp} className="mt-4 text-sm text-[#F4F7F7]/52">
          Valores simulados. A validacao real depende da tabela final de produtos, frete medio, CAC e mix de vendas.
        </motion.p>
      </Section>

      <Section
        id="projecao"
        eyebrow="09 / projecao"
        title="Cenario de crescimento progressivo"
        text="Considerando crescimento mensal de 30% a partir de R$ 10.000 de faturamento inicial, com investimento em trafego acompanhando a escala."
      >
        <GlassCard className="h-[430px] p-4 sm:p-6">
          <ProjectionChart />
        </GlassCard>
      </Section>

      <Section
        id="trafego"
        eyebrow="10 / trafego pago"
        title="Validacao com trafego controlado"
        text="Nos primeiros 60 dias, o objetivo nao e escalar agressivamente. O objetivo e encontrar produtos campeoes, criativos vencedores, CAC real, ticket medio e taxa de conversao."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {trafficPlans.map((plan) => (
            <GlassCard key={plan.title}>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-2xl font-medium">{plan.title}</h3>
                <span className="rounded-[8px] bg-[#6366F1]/15 px-3 py-2 font-mono text-sm text-[#F4F7F7]">{plan.value}</span>
              </div>
              <ul className="space-y-3">
                {plan.items.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section id="campanhas" eyebrow="11 / campanhas" title="Campanhas recomendadas para validacao">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {campaigns.map(([name, audience, goal]) => (
            <GlassCard key={name}>
              <Megaphone className="mb-5 h-6 w-6 text-[#6366F1]" />
              <h3 className="mb-4 text-xl font-medium">{name}</h3>
              <p className="text-sm leading-6 text-[#F4F7F7]/64">Publico: {audience}</p>
              <p className="mt-2 text-sm leading-6 text-[#F4F7F7]/64">Objetivo: {goal}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section
        id="crm"
        eyebrow="12 / crm"
        title="O dinheiro esta na recompra"
        text="Cosmetico tem recorrencia natural. A operacao precisa capturar relacionamento, nao apenas vender uma vez."
      >
        <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <GlassCard>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
              {crmJourney.map((step) => (
                <div key={step} className="rounded-[8px] border border-[#587B82]/20 bg-[#0F1416]/35 p-4">
                  <Clock3 className="mb-4 h-5 w-5 text-[#587B82]" />
                  <p className="text-sm leading-5 text-[#F4F7F7]/76">{step}</p>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <ul className="space-y-3">
              {crmItems.map((item) => (
                <ListItem key={item}>{item}</ListItem>
              ))}
            </ul>
          </GlassCard>
        </div>
      </Section>

      <Section
        id="ia"
        eyebrow="13 / ia aplicada"
        title="Diagnostico capilar inteligente"
        text="A proposta inclui um quiz/assistente que ajuda o cliente a encontrar a rotina ideal com base no tipo de cabelo, quimica, objetivo e nivel de dano."
      >
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard>
            <div className="space-y-3">
              {["Cliente responde perguntas", "IA recomenda rotina", "Produtos entram no carrinho", "WhatsApp acompanha", "CRM ativa recompra"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[8px] border border-[#587B82]/20 bg-[#0F1416]/35 p-4">
                  <Bot className="h-5 w-5 shrink-0 text-[#6366F1]" />
                  <span className="text-sm text-[#F4F7F7]/76">{item}</span>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <h3 className="mb-5 text-xl font-medium">Exemplos de perguntas</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {aiQuestions.map((question) => (
                <div key={question} className="rounded-[8px] border border-[#587B82]/20 bg-[#F4F7F7]/[0.035] p-4 text-sm text-[#F4F7F7]/76">
                  {question}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </Section>

      <Section id="implantacao" eyebrow="14 / 90 dias" title="Plano de execucao em 90 dias">
        <div className="grid gap-4 lg:grid-cols-4">
          {timeline.map((phase) => (
            <GlassCard key={phase.days}>
              <p className="mb-5 font-mono text-sm text-[#6366F1]">{phase.days}</p>
              <ul className="space-y-3">
                {phase.items.map((item) => (
                  <ListItem key={item}>{item}</ListItem>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section
        id="indicadores"
        eyebrow="15 / indicadores"
        title="O que sera medido"
        text="A operacao sera gerida por dados. O objetivo e decidir com base em numeros, nao em opiniao."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {kpis.map((kpi) => (
            <GlassCard key={kpi} className="p-4">
              <Gauge className="mb-4 h-5 w-5 text-[#587B82]" />
              <p className="text-sm text-[#F4F7F7]/78">{kpi}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      <Section id="riscos" eyebrow="16 / controles" title="Principais riscos e como controlar">
        <div className="overflow-hidden rounded-[8px] border border-[#587B82]/30 bg-[#F4F7F7]/[0.04]">
          <div className="grid grid-cols-[0.8fr_1.2fr] border-b border-[#587B82]/24 bg-[#587B82]/12 px-5 py-4 text-sm font-medium text-[#F4F7F7]">
            <span>Risco</span>
            <span>Controle</span>
          </div>
          {risks.map(([risk, control]) => (
            <motion.div
              variants={fadeUp}
              key={risk}
              className="grid grid-cols-1 gap-2 border-b border-[#587B82]/16 px-5 py-4 last:border-b-0 sm:grid-cols-[0.8fr_1.2fr]"
            >
              <span className="text-sm font-medium text-[#F4F7F7]">{risk}</span>
              <span className="text-sm leading-6 text-[#F4F7F7]/68">{control}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="proximos-passos" eyebrow="17 / decisao" title="Proximos passos para iniciar">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.72fr]">
          <GlassCard>
            <div className="grid gap-3 sm:grid-cols-2">
              {nextSteps.map((step) => (
                <div key={step} className="flex items-start gap-3 rounded-[8px] border border-[#587B82]/18 bg-[#0F1416]/35 p-4">
                  <ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#6366F1]" />
                  <span className="text-sm leading-6 text-[#F4F7F7]/78">{step}</span>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="flex flex-col justify-between">
            <div>
              <Image src="/zalen-logo.svg" alt="Zalen" width={150} height={42} />
              <p className="mt-8 text-3xl font-medium leading-tight">Tecnologia que conecta. Estrategia que transforma.</p>
              <p className="mt-5 text-sm leading-6 text-[#F4F7F7]/58">
                Proposta desenvolvida para William / London Parana / LD Cosmeticos.
              </p>
            </div>
            <div className="mt-9 flex flex-col gap-3">
              <button
                type="button"
                onClick={printProposal}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#F4F7F7] px-5 text-sm font-medium text-[#0F1416] transition hover:-translate-y-0.5 hover:bg-white"
              >
                <Download className="h-4 w-4" />
                Baixar proposta completa em PDF
              </button>
              <a
                href="https://wa.me/5545984155354?text=Quero%20avancar%20com%20a%20proposta%20Operacao%20Digital%20London%20Parana"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[#587B82]/40 px-5 text-sm font-medium text-[#F4F7F7] transition hover:-translate-y-0.5 hover:border-[#587B82] hover:bg-[#587B82]/12"
              >
                <MessageCircle className="h-4 w-4" />
                Falar com Jefferson
              </a>
            </div>
          </GlassCard>
        </div>
      </Section>

      <footer className="mx-auto flex w-full max-w-7xl flex-col gap-4 border-t border-[#587B82]/24 px-5 py-10 text-sm text-[#F4F7F7]/52 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p>Zalen - Tecnologia que conecta. Estrategia que transforma.</p>
        <p>Proposta comercial privada / noindex.</p>
      </footer>

      <div className="no-print fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        <button
          type="button"
          onClick={printProposal}
          aria-label="Baixar PDF"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#587B82]/40 bg-[#0F1416]/88 text-[#F4F7F7] shadow-xl backdrop-blur transition hover:-translate-y-0.5 hover:border-[#6366F1]"
        >
          <Download className="h-5 w-5" />
        </button>
        <a
          href="https://wa.me/5545984155354?text=Quero%20falar%20sobre%20a%20proposta%20Operacao%20Digital%20London%20Parana"
          aria-label="Falar no WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6366F1] text-white shadow-xl shadow-[#6366F1]/25 transition hover:-translate-y-0.5"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      </div>
    </main>
  );
}
