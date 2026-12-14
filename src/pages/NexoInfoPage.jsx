import React from 'react';
import { incrementAppDownload } from '../services/db';

const LAST_UPDATED = '13 de dezembro de 2026';
const CONTACT_EMAIL = 'giovani.azevedo06@gmail.com';

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#F6F9F7',
    color: '#0F1F17',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    lineHeight: 1.65,
  },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #E2ECE6',
    padding: '16px 24px',
  },
  headerInner: {
    maxWidth: '920px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '12px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none',
    color: '#0F1F17',
  },
  logo: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
  },
  nav: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
    fontSize: '14px',
    fontWeight: 600,
  },
  navLink: {
    color: '#0E7A4B',
    textDecoration: 'none',
  },
  container: {
    maxWidth: '920px',
    margin: '0 auto',
    padding: '32px 24px 56px',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '20px',
    border: '1px solid #E2ECE6',
    padding: '28px',
    boxShadow: '0 8px 24px rgba(14, 122, 75, 0.06)',
    marginBottom: '20px',
  },
  heroTitle: {
    margin: '0 0 8px 0',
    fontSize: '30px',
    fontWeight: 800,
    color: '#0F1F17',
  },
  subtitle: {
    margin: '0 0 18px 0',
    fontSize: '16px',
    color: '#4B6356',
  },
  h2: {
    margin: '24px 0 10px 0',
    fontSize: '20px',
    fontWeight: 800,
    color: '#0B5E3A',
  },
  p: {
    margin: '0 0 12px 0',
    fontSize: '15px',
    color: '#1E293B',
  },
  ul: {
    margin: '0 0 14px 0',
    paddingLeft: '22px',
    fontSize: '15px',
    color: '#1E293B',
  },
  li: {
    marginBottom: '6px',
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#E9F7F0',
    color: '#0B5E3A',
    padding: '4px 12px',
    borderRadius: '999px',
    fontSize: '12.5px',
    fontWeight: 700,
    marginBottom: '12px',
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginTop: '18px',
  },
  primaryBtn: {
    display: 'inline-block',
    backgroundColor: '#0E7A4B',
    color: '#FFFFFF',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '15px',
    padding: '12px 22px',
    borderRadius: '12px',
  },
  secondaryBtn: {
    display: 'inline-block',
    backgroundColor: '#E9F7F0',
    color: '#0B5E3A',
    textDecoration: 'none',
    fontWeight: 700,
    fontSize: '15px',
    padding: '12px 22px',
    borderRadius: '12px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '14px',
    marginTop: '16px',
  },
  featureBox: {
    backgroundColor: '#F8FBF9',
    border: '1px solid #E2ECE6',
    borderRadius: '14px',
    padding: '16px',
  },
  featureTitle: {
    margin: '0 0 6px 0',
    fontSize: '15.5px',
    fontWeight: 800,
    color: '#0F1F17',
  },
  code: {
    backgroundColor: '#F1F5F9',
    padding: '2px 6px',
    borderRadius: '6px',
    fontSize: '13px',
    fontFamily: 'monospace',
  },
  footer: {
    borderTop: '1px solid #E2ECE6',
    backgroundColor: '#FFFFFF',
    padding: '22px 24px',
    textAlign: 'center',
    fontSize: '13px',
    color: '#64748B',
  },
};

function NexoShell({ active, children }) {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <a href="/nexo" style={styles.brand}>
            <img src="/downloads/nexo-icon.png" alt="NEXO" style={styles.logo} />
            <div>
              <div style={{ fontWeight: 800, fontSize: '18px', lineHeight: 1.1 }}>NEXO</div>
              <div style={{ fontSize: '12px', color: '#4B6356' }}>
                Plataforma Acadêmica • IFPI CATCE
              </div>
            </div>
          </a>
          <nav style={styles.nav}>
            <a
              href="/nexo"
              style={{
                ...styles.navLink,
                textDecoration: active === 'home' ? 'underline' : 'none',
              }}
            >
              Sobre o App
            </a>
            <a
              href="/nexo/privacidade"
              style={{
                ...styles.navLink,
                textDecoration: active === 'privacy' ? 'underline' : 'none',
              }}
            >
              Política de Privacidade
            </a>
            <a
              href="/nexo/termos"
              style={{
                ...styles.navLink,
                textDecoration: active === 'terms' ? 'underline' : 'none',
              }}
            >
              Termos de Serviço
            </a>
          </nav>
        </div>
      </header>

      <main style={styles.container}>{children}</main>

      <footer style={styles.footer}>
        <div>
          <strong>NEXO — Plataforma Acadêmica IFPI Campus Teresina Central (CATCE)</strong>
        </div>
        <div style={{ marginTop: '6px' }}>
          <a href="/nexo" style={styles.navLink}>
            Página Inicial
          </a>{' '}
          •{' '}
          <a href="/nexo/privacidade" style={styles.navLink}>
            Política de Privacidade
          </a>{' '}
          •{' '}
          <a href="/nexo/termos" style={styles.navLink}>
            Termos de Serviço
          </a>{' '}
          • Contato:{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} style={styles.navLink}>
            {CONTACT_EMAIL}
          </a>
        </div>
      </footer>
    </div>
  );
}

function NexoHomeContent() {
  return (
    <>
      <section style={styles.card}>
        <span style={styles.badge}>Aplicativo Acadêmico Gratuito • IFPI CATCE</span>
        <h1 style={styles.heroTitle}>NEXO — Sua vida acadêmica em um só lugar</h1>
        <p style={styles.subtitle}>
          O <strong>NEXO</strong> é um aplicativo móvel educacional desenvolvido para estudantes do{' '}
          <strong>Instituto Federal do Piauí — Campus Teresina Central (IFPI CATCE)</strong>. Ele
          integra empréstimos da biblioteca (Pergamum), organização de estudos (PPC), lembretes no
          Google Agenda e armazenamento de materiais acadêmicos no Google Drive pessoal do estudante.
        </p>

        <div style={styles.ctaRow}>
          <a
            href="/downloads/NEXO-v1.1.1.apk"
            download="NEXO-v1.1.1.apk"
            onClick={() => {
              incrementAppDownload('nexo').catch(() => {});
            }}
            style={styles.primaryBtn}
          >
            Baixar NEXO v1.1.1 para Android (APK)
          </a>
          <a href="/nexo/privacidade" style={styles.secondaryBtn}>
            Ler Política de Privacidade
          </a>
        </div>

        <div style={styles.grid}>
          <div style={styles.featureBox}>
            <h3 style={styles.featureTitle}>📚 Biblioteca Pergamum IFPI</h3>
            <p style={{ ...styles.p, marginBottom: 0, fontSize: '14px' }}>
              Consulta ao acervo da Biblioteca Dr. Francisco Montojos (CATCE), acompanhamento de
              empréstimos, contagem real de renovações e renovação online oficial.
            </p>
          </div>
          <div style={styles.featureBox}>
            <h3 style={styles.featureTitle}>📅 Integração com Google Agenda</h3>
            <p style={{ ...styles.p, marginBottom: 0, fontSize: '14px' }}>
              Cria e atualiza lembretes automáticos na agenda principal do estudante para datas de
              devolução de livros e prazos de entrega de atividades acadêmicas.
            </p>
          </div>
          <div style={styles.featureBox}>
            <h3 style={styles.featureTitle}>☁️ Integração com Google Drive</h3>
            <p style={{ ...styles.p, marginBottom: 0, fontSize: '14px' }}>
              Organiza PDFs, slides e trabalhos por disciplina dentro da pasta dedicada{' '}
              <em>NEXO — Arquivos do Curso</em> no Google Drive pessoal do usuário.
            </p>
          </div>
          <div style={styles.featureBox}>
            <h3 style={styles.featureTitle}>🎓 Estudos, PPC e NEXO IA</h3>
            <p style={{ ...styles.p, marginBottom: 0, fontSize: '14px' }}>
              Matriz curricular baseada no PPC do curso, indicações de livros do acervo, videoaulas e
              tutor acadêmico com suporte a fórmulas matemáticas, fotos e áudio.
            </p>
          </div>
        </div>
      </section>

      <section style={styles.card}>
        <h2 style={{ ...styles.h2, marginTop: 0 }}>
          Como o NEXO utiliza as APIs do Google (Transparência)
        </h2>
        <p style={styles.p}>
          A conexão com a conta Google no NEXO é <strong>100% opcional</strong> e acionada somente
          quando o estudante escolhe conectar sua conta na aba <strong>Perfil</strong>. O NEXO
          solicita exclusivamente os escopos mínimos necessários:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <span style={styles.code}>openid</span>, <span style={styles.code}>email</span> e{' '}
            <span style={styles.code}>profile</span>: para exibir o nome e o e-mail da conta Google
            conectada dentro do aplicativo.
          </li>
          <li style={styles.li}>
            <span style={styles.code}>https://www.googleapis.com/auth/calendar.events</span>: para
            criar e atualizar eventos de devolução de livros da biblioteca e prazos de atividades
            acadêmicas na agenda do próprio estudante.
          </li>
          <li style={styles.li}>
            <span style={styles.code}>https://www.googleapis.com/auth/drive.file</span>: para criar
            pastas de disciplinas e enviar/visualizar apenas os arquivos criados ou enviados pelo
            próprio usuário através do NEXO (sem acesso aos demais arquivos pessoais do Drive).
          </li>
        </ul>
        <p style={{ ...styles.p, marginBottom: 0 }}>
          Para mais detalhes sobre proteção de dados e revogação de acesso, consulte nossa{' '}
          <a href="/nexo/privacidade" style={styles.navLink}>
            Política de Privacidade
          </a>{' '}
          e nossos{' '}
          <a href="/nexo/termos" style={styles.navLink}>
            Termos de Serviço
          </a>
          .
        </p>
      </section>
    </>
  );
}

function NexoPrivacyContent() {
  return (
    <article style={styles.card}>
      <span style={styles.badge}>Última atualização: {LAST_UPDATED}</span>
      <h1 style={styles.heroTitle}>Política de Privacidade — NEXO</h1>
      <p style={styles.subtitle}>
        Esta Política de Privacidade descreve como o aplicativo <strong>NEXO</strong> (pacote{' '}
        <span style={styles.code}>br.edu.ifpi.catce.biblio</span>) coleta, utiliza, armazena e
        protege as informações dos usuários, incluindo dados obtidos por meio das APIs do Google.
      </p>

      <h2 style={styles.h2}>1. Dados coletados e finalidade</h2>
      <ul style={styles.ul}>
        <li style={styles.li}>
          <strong>Conta do Meu Pergamum (IFPI):</strong> matrícula e credenciais informadas pelo
          estudante para consultar empréstimos e realizar renovações diretamente nos servidores
          oficiais do Pergamum (<span style={styles.code}>sardes.ifpi.edu.br</span>). O token de
          sessão é armazenado localmente no armazenamento seguro do dispositivo (
          <span style={styles.code}>SecureStore</span>).
        </li>
        <li style={styles.li}>
          <strong>Dados da Conta Google (opcional):</strong> quando o usuário autoriza via Google
          OAuth 2.0, o NEXO acessa:
          <ul>
            <li>
              <strong>Perfil básico</strong> (<span style={styles.code}>openid</span>,{' '}
              <span style={styles.code}>email</span>, <span style={styles.code}>profile</span>):
              nome e e-mail para identificar a conta conectada na tela de Perfil.
            </li>
            <li>
              <strong>Google Agenda</strong> (
              <span style={styles.code}>https://www.googleapis.com/auth/calendar.events</span>):
              usado exclusivamente para criar e atualizar eventos de devolução de livros da
              biblioteca e prazos de atividades acadêmicas cadastradas pelo próprio estudante.
            </li>
            <li>
              <strong>Google Drive</strong> (
              <span style={styles.code}>https://www.googleapis.com/auth/drive.file</span>): usado
              exclusivamente para criar a pasta <em>NEXO — Arquivos do Curso</em>, organizar pastas
              de disciplinas, fazer upload e abrir arquivos enviados pelo próprio estudante no app.
              O NEXO não lê, modifica nem exclui outros arquivos existentes no Google Drive do
              usuário.
            </li>
          </ul>
        </li>
      </ul>

      <h2 style={styles.h2}>2. Armazenamento e compartilhamento de dados</h2>
      <p style={styles.p}>
        O NEXO comunica-se <strong>diretamente do dispositivo do estudante</strong> com as APIs
        oficiais do Google (Google Calendar API e Google Drive API) e do Pergamum IFPI. Tokens de
        acesso do Google, preferências de estudo, cronograma e metadados de arquivos ficam salvos{' '}
        <strong>localmente no dispositivo do usuário</strong>.
      </p>
      <p style={styles.p}>
        O NEXO <strong>não vende, não aluga e não compartilha</strong> dados pessoais ou dados do
        Google Workspace com terceiros, anunciantes ou corretores de dados.
      </p>

      <h2 style={styles.h2}>
        3. Conformidade com a Google API Services User Data Policy (Limited Use)
      </h2>
      <p style={styles.p}>
        O uso e a transferência de informações recebidas das APIs do Google pelo aplicativo{' '}
        <strong>NEXO</strong> obedecem integralmente à{' '}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.navLink}
        >
          Google API Services User Data Policy
        </a>
        , incluindo os requisitos de <strong>Uso Limitado (Limited Use)</strong>:
      </p>
      <ul style={styles.ul}>
        <li style={styles.li}>
          Os dados do Google Agenda e do Google Drive são usados unicamente para fornecer as
          funcionalidades voltadas ao estudante dentro do aplicativo NEXO.
        </li>
        <li style={styles.li}>
          Os dados obtidos via APIs do Google Workspace <strong>não</strong> são utilizados para
          treinar modelos generalizados de Inteligência Artificial (IA) ou aprendizado de máquina
          (ML).
        </li>
        <li style={styles.li}>
          Nenhum humano lê os dados privados da agenda ou dos arquivos do Google Drive do usuário.
        </li>
      </ul>
      <p style={{ ...styles.p, fontSize: '13.5px', color: '#475569' }}>
        <em>
          English Disclosure: NEXO&apos;s use and transfer to any other app of information received
          from Google APIs will adhere to the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.navLink}
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. Google Workspace data (Calendar events and Drive
          files created by the app) is never shared with third parties, never used for advertising,
          and never used to train generalized AI/ML models.
        </em>
      </p>

      <h2 style={styles.h2}>4. Retenção, desconexão e exclusão de dados</h2>
      <p style={styles.p}>O usuário tem controle total sobre seus dados e pode, a qualquer momento:</p>
      <ul style={styles.ul}>
        <li style={styles.li}>
          Desconectar sua conta Google diretamente no aplicativo em{' '}
          <strong>Perfil → Desconectar</strong> (apagando imediatamente o token local do
          dispositivo);
        </li>
        <li style={styles.li}>
          Revogar o acesso do NEXO diretamente na página de segurança da sua Conta Google em{' '}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.navLink}
          >
            https://myaccount.google.com/permissions
          </a>
          ;
        </li>
        <li style={styles.li}>
          Remover todos os dados locais desinstalando o aplicativo ou limpando o armazenamento nas
          configurações do Android.
        </li>
      </ul>

      <h2 style={styles.h2}>5. Contato</h2>
      <p style={{ ...styles.p, marginBottom: 0 }}>
        Dúvidas ou solicitações relacionadas à privacidade podem ser enviadas para{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} style={styles.navLink}>
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </article>
  );
}

function NexoTermsContent() {
  return (
    <article style={styles.card}>
      <span style={styles.badge}>Última atualização: {LAST_UPDATED}</span>
      <h1 style={styles.heroTitle}>Termos de Serviço — NEXO</h1>
      <p style={styles.subtitle}>
        Ao utilizar o aplicativo <strong>NEXO</strong>, você concorda com os termos abaixo.
      </p>

      <h2 style={styles.h2}>1. Finalidade do Aplicativo</h2>
      <p style={styles.p}>
        O NEXO é uma ferramenta educacional gratuita voltada a estudantes do IFPI Campus Teresina
        Central (CATCE) para consulta ao acervo da biblioteca, acompanhamento de empréstimos do
        Pergamum, organização de estudos, sincronização de lembretes no Google Agenda e organização
        de arquivos de disciplinas no Google Drive pessoal do usuário.
      </p>

      <h2 style={styles.h2}>2. Responsabilidade do Usuário</h2>
      <ul style={styles.ul}>
        <li style={styles.li}>
          O estudante é responsável pela guarda de suas credenciais institucionais (Pergamum) e de
          sua conta Google.
        </li>
        <li style={styles.li}>
          Renovações de livros dependem da disponibilidade e das regras oficiais do servidor do
          Pergamum IFPI; recomenda-se sempre conferir a data final confirmada pela biblioteca.
        </li>
        <li style={styles.li}>
          Os arquivos enviados ao Google Drive pelo aplicativo são de responsabilidade exclusiva do
          usuário.
        </li>
      </ul>

      <h2 style={styles.h2}>3. Integrações de Terceiros</h2>
      <p style={styles.p}>
        As integrações com Google Agenda, Google Drive e serviços de Inteligência Artificial são
        opcionais e sujeitas aos respectivos termos de serviço e políticas da Google LLC.
      </p>

      <h2 style={styles.h2}>4. Suporte e Contato</h2>
      <p style={{ ...styles.p, marginBottom: 0 }}>
        Para suporte técnico ou esclarecimentos sobre estes termos, entre em contato pelo e-mail{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} style={styles.navLink}>
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </article>
  );
}

export function NexoInfoPage({ section = 'home' }) {
  return (
    <NexoShell active={section}>
      {section === 'privacy' ? (
        <NexoPrivacyContent />
      ) : section === 'terms' ? (
        <NexoTermsContent />
      ) : (
        <NexoHomeContent />
      )}
    </NexoShell>
  );
}
