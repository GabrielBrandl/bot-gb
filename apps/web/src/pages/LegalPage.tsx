import { Link, useParams } from "react-router-dom";

type DocKey = "privacidade" | "termos" | "cookies" | "reembolso" | "empresa";

const DOCS: Record<
  DocKey,
  { title: string; updated: string; sections: { heading: string; body: string[] }[] }
> = {
  privacidade: {
    title: "Política de Privacidade",
    updated: "09/12/2026",
    sections: [
      {
        heading: "1. Quem somos",
        body: [
          "A GB Systems opera a plataforma omnichannel de atendimento (WhatsApp, Instagram, automações e CRM) em nome das empresas contratantes (controladoras dos dados dos seus clientes finais).",
          "Contato do encarregado / privacidade: privacidade@gbsystems.com.br",
        ],
      },
      {
        heading: "2. Dados que tratamos",
        body: [
          "Coletamos apenas o necessário para prestar o serviço: nome, e-mail, telefone/WhatsApp, mensagens de atendimento, metadados técnicos (IP, navegador, logs de segurança) e dados de faturamento quando aplicável.",
          "Não solicitamos dados sensíveis além do que o próprio usuário ou a empresa envia espontaneamente nas conversas.",
        ],
      },
      {
        heading: "3. Finalidades (LGPD)",
        body: [
          "Execução de contrato (atendimento, automações, relatórios).",
          "Segurança da conta, prevenção a fraude e cumprimento de obrigações legais.",
          "Melhoria do produto com métricas agregadas, sem venda de dados pessoais.",
        ],
      },
      {
        heading: "4. Bases legais e direitos",
        body: [
          "Tratamos dados com base em contrato, legítimo interesse (segurança/melhoria) e consentimento quando exigido (cookies não essenciais).",
          "Você pode solicitar acesso, correção, portabilidade, anonimização ou exclusão pelo e-mail de privacidade, respeitados prazos legais e deveres de retenção.",
        ],
      },
      {
        heading: "5. Compartilhamento e retenção",
        body: [
          "Dados podem ser processados por provedores de infraestrutura (hospedagem, banco, WhatsApp/Evolution) estritamente para operação do serviço.",
          "Mantemos registros pelo tempo necessário ao contrato, obrigações fiscais e defesa em eventuais disputas.",
        ],
      },
    ],
  },
  termos: {
    title: "Termos de Serviço",
    updated: "09/12/2026",
    sections: [
      {
        heading: "1. Aceite",
        body: [
          "Ao criar conta ou usar a plataforma GB Systems, você concorda com estes Termos e com a Política de Privacidade.",
        ],
      },
      {
        heading: "2. Conta e uso adequado",
        body: [
          "Você é responsável por credenciais, conteúdo enviado e conformidade das campanhas/mensagens com a lei e políticas do WhatsApp/Meta.",
          "É proibido spam, phishing, conteúdo ilícito, engenharia social ou uso que viole direitos de terceiros.",
        ],
      },
      {
        heading: "3. Disponibilidade e integrações",
        body: [
          "Nos esforçamos por operação contínua (24h), mas a disponibilidade também depende de WhatsApp/Meta, internet e sessão conectada do aparelho.",
          "A empresa contratante deve manter a instância WhatsApp autenticada (QR / aparelhos conectados).",
        ],
      },
      {
        heading: "4. Planos e cobrança",
        body: [
          "Recursos variam conforme o plano. Valores, trial e renovação seguem a página de planos e o contrato comercial vigente.",
        ],
      },
      {
        heading: "5. Limitação",
        body: [
          "A plataforma é fornecida “como está” no limite permitido em lei. Não garantimos resultados comerciais específicos nem disponibilidade de APIs de terceiros.",
        ],
      },
    ],
  },
  cookies: {
    title: "Aviso de Cookies",
    updated: "09/12/2026",
    sections: [
      {
        heading: "1. O que usamos",
        body: [
          "Cookies essenciais: autenticação de sessão, preferência de tema e segurança.",
          "Cookies de preferência: lembrar consentimento do banner e layout.",
          "Cookies de medição (somente com consentimento): estatísticas agregadas de uso para melhorar o produto.",
        ],
      },
      {
        heading: "2. Controle",
        body: [
          "Você pode aceitar apenas essenciais ou todos os cookies no banner. Também pode limpar cookies no navegador a qualquer momento.",
          "Scripts de tracking de marketing só são carregados após consentimento explícito.",
        ],
      },
    ],
  },
  reembolso: {
    title: "Política de Reembolso",
    updated: "09/12/2026",
    sections: [
      {
        heading: "1. Trial",
        body: [
          "Planos com período de teste gratuito podem ser cancelados antes do fim do trial sem cobrança.",
        ],
      },
      {
        heading: "2. Assinaturas pagas",
        body: [
          "Pedidos de reembolso em até 7 dias após a primeira cobrança recorrente, se não houver uso abusivo da plataforma, podem ser analisados pela equipe comercial.",
          "Após esse prazo, o cancelamento interrompe renovações futuras; ciclos já faturados em geral não são estornados, salvo falha comprovada do serviço.",
        ],
      },
      {
        heading: "3. Como solicitar",
        body: [
          "Envie e-mail para financeiro@gbsystems.com.br com a conta, NF/recibo e motivo. Resposta em até 5 dias úteis.",
        ],
      },
    ],
  },
  empresa: {
    title: "Dados da Empresa",
    updated: "09/12/2026",
    sections: [
      {
        heading: "GB Systems",
        body: [
          "Nome fantasia: GB Systems",
          "Atividade: software de atendimento omnichannel e automação",
          "E-mails: contato@gbsystems.com.br · privacidade@gbsystems.com.br · financeiro@gbsystems.com.br",
          "Suporte técnico: via painel do cliente e canais comerciais contratados",
          "Atualize CNPJ, endereço e inscrição estadual no contrato comercial / nota fiscal emitida.",
        ],
      },
      {
        heading: "Conformidade",
        body: [
          "Tratamos dados pessoais em conformidade com a LGPD (Lei 13.709/2018).",
          "Não publicamos avaliações falsas nem promessas enganosas de resultados.",
          "Imagens e marcas de terceiros (ex.: WhatsApp) pertencem aos respectivos titulares.",
        ],
      },
    ],
  },
};

export function LegalPage() {
  const { doc } = useParams();
  const key = (doc as DocKey) in DOCS ? (doc as DocKey) : "privacidade";
  const content = DOCS[key];

  return (
    <div className="min-h-screen px-4 py-10">
      <a href="#conteudo-legal" className="gb-skip-link">
        Ir para o conteúdo
      </a>
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/login" className="flex items-center gap-3">
            <img
              src="/brand/gb-systems-logo.png"
              alt="Logotipo GB Systems"
              className="h-12 w-12 rounded-xl object-cover"
            />
            <div>
              <p className="gb-display text-lg font-bold text-[var(--gb-text)]">GB Systems</p>
              <p className="text-xs text-[var(--gb-muted)]">Documentos legais</p>
            </div>
          </Link>
          <nav className="flex flex-wrap gap-2 text-xs" aria-label="Documentos">
            {(Object.keys(DOCS) as DocKey[]).map((k) => (
              <Link
                key={k}
                to={`/legal/${k}`}
                className={`rounded-lg px-3 py-1.5 border ${
                  k === key
                    ? "border-[var(--gb-blue)] text-[var(--gb-text)]"
                    : "border-[var(--gb-border)] text-[var(--gb-muted)]"
                }`}
              >
                {DOCS[k].title.replace("Política de ", "").replace("Aviso de ", "")}
              </Link>
            ))}
          </nav>
        </header>

        <article id="conteudo-legal" className="gb-card p-6 md:p-8 gb-animate-in">
          <h1 className="gb-display text-3xl font-bold text-[var(--gb-text)]">{content.title}</h1>
          <p className="mt-2 text-sm text-[var(--gb-muted)]">Última atualização: {content.updated}</p>
          <div className="mt-8 space-y-6">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-semibold text-[var(--gb-text)]">{section.heading}</h2>
                {section.body.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-2 text-sm leading-relaxed text-[var(--gb-muted)]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>

        <p className="mt-6 text-center text-xs text-[var(--gb-muted)]">
          <Link to="/login" className="underline-offset-2 hover:underline">
            Voltar ao login
          </Link>
        </p>
      </div>
    </div>
  );
}
