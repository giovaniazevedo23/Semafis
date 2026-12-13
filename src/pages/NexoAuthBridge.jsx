import { useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  getRedirectResult,
  signInWithPopup,
  signInWithRedirect,
} from 'firebase/auth';
import { auth } from '../firebase';

function buildGoogleProvider(includeWorkspaceScopes = true) {
  const provider = new GoogleAuthProvider();
  provider.addScope('email');
  provider.addScope('profile');
  if (includeWorkspaceScopes) {
    provider.addScope('https://www.googleapis.com/auth/calendar.events');
    provider.addScope('https://www.googleapis.com/auth/drive.file');
  }
  provider.setCustomParameters({
    prompt: 'select_account consent',
  });
  return provider;
}

function buildNexoCallbackUrl(params) {
  const hash = new URLSearchParams({
    access_token: params.accessToken || '',
    email: params.email || '',
    name: params.name || '',
    expires_in: String(params.expiresIn || 3500),
    workspace_scopes: params.workspaceScopes ? '1' : '0',
  }).toString();
  return `nexo://google-auth#${hash}`;
}

export function NexoAuthBridge() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState(
    'Conecte sua conta Google para sincronizar devoluções no Google Agenda e arquivos no Google Drive.',
  );
  const [deepLink, setDeepLink] = useState('');
  const [connectedEmail, setConnectedEmail] = useState('');

  const finishWithResult = (result, workspaceScopes = true) => {
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const accessToken = credential?.accessToken || '';
    const email = result?.user?.email || '';
    const name = result?.user?.displayName || '';

    if (!accessToken) {
      setStatus('error');
      setMessage('O Google não retornou o token de acesso. Tente novamente.');
      return;
    }

    const url = buildNexoCallbackUrl({
      accessToken,
      email,
      name,
      expiresIn: 3500,
      workspaceScopes,
    });
    setDeepLink(url);
    setConnectedEmail(email);
    setStatus('success');
    setMessage('Conta Google autorizada! Retornando automaticamente para o NEXO...');

    // Redireciona automaticamente de volta ao aplicativo NEXO
    window.location.href = url;
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const redirectResult = await getRedirectResult(auth);
        if (!active) return;
        if (redirectResult && redirectResult.user) {
          finishWithResult(redirectResult, true);
        }
      } catch (err) {
        if (!active) return;
        setStatus('error');
        setMessage(
          `Não foi possível concluir o retorno do Google (${err?.code || err?.message || 'erro'}). Tente clicar no botão abaixo.`,
        );
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleStartGoogleLogin = async (includeWorkspaceScopes = true) => {
    setStatus('loading');
    setMessage('Abrindo tela oficial de login do Google...');
    const provider = buildGoogleProvider(includeWorkspaceScopes);

    try {
      const result = await signInWithPopup(auth, provider);
      finishWithResult(result, includeWorkspaceScopes);
    } catch (err) {
      const code = err?.code || '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/cancelled-popup-request'
      ) {
        try {
          setMessage('Redirecionando para o login seguro do Google...');
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirErr) {
          setStatus('error');
          setMessage(
            `Falha ao redirecionar para o Google (${redirErr?.code || redirErr?.message || 'erro'}).`,
          );
          return;
        }
      }

      if (code === 'auth/popup-closed-by-user') {
        setStatus('idle');
        setMessage('Login cancelado. Toque no botão abaixo quando quiser conectar sua conta Google.');
        return;
      }

      setStatus('error');
      setMessage(
        `Erro ao conectar com o Google (${code || err?.message || 'desconhecido'}). Tente novamente.`,
      );
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#F6F9F7',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          backgroundColor: '#FFFFFF',
          borderRadius: '24px',
          padding: '28px 24px',
          boxShadow: '0 12px 32px rgba(14, 122, 75, 0.10)',
          border: '1px solid #E2ECE6',
          textAlign: 'center',
        }}
      >
        <img
          src="/downloads/nexo-icon.png"
          alt="NEXO"
          style={{
            width: '68px',
            height: '68px',
            borderRadius: '18px',
            marginBottom: '12px',
          }}
        />
        <h1
          style={{
            margin: '0 0 4px 0',
            fontSize: '22px',
            fontWeight: 800,
            color: '#0F1F17',
          }}
        >
          NEXO • Conta Google
        </h1>
        <p
          style={{
            margin: '0 0 20px 0',
            fontSize: '14px',
            lineHeight: 1.5,
            color: '#4B6356',
          }}
        >
          {message}
        </p>

        {status === 'success' && deepLink ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {connectedEmail ? (
              <div
                style={{
                  backgroundColor: '#E9F7F0',
                  color: '#0B5E3A',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  fontSize: '13px',
                  fontWeight: 700,
                }}
              >
                ✓ {connectedEmail}
              </div>
            ) : null}
            <a
              href={deepLink}
              style={{
                display: 'inline-block',
                backgroundColor: '#0E7A4B',
                color: '#FFFFFF',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '15px',
                padding: '14px 20px',
                borderRadius: '14px',
              }}
            >
              Voltar para o aplicativo NEXO
            </a>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              type="button"
              disabled={status === 'loading'}
              onClick={() => handleStartGoogleLogin(true)}
              style={{
                backgroundColor: status === 'loading' ? '#94A3B8' : '#1A73E8',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '14px',
                padding: '14px 18px',
                fontSize: '15px',
                fontWeight: 700,
                cursor: status === 'loading' ? 'wait' : 'pointer',
              }}
            >
              {status === 'loading' ? 'Conectando...' : 'Entrar com Google (Agenda e Drive)'}
            </button>

            <a
              href="nexo://google-auth#cancelled=1"
              style={{
                color: '#64748B',
                fontSize: '13px',
                textDecoration: 'none',
                padding: '6px',
              }}
            >
              Cancelar e voltar ao NEXO
            </a>
          </div>
        )}

        <p
          style={{
            marginTop: '18px',
            marginBottom: 0,
            fontSize: '12px',
            lineHeight: 1.45,
            color: '#64748B',
          }}
        >
          Se o Google exibir o aviso de app em verificação, toque em{' '}
          <strong>Avançado</strong> e depois em <strong>Acessar semafis-d6940</strong> para
          liberar a Agenda e o Drive.
        </p>
      </div>
    </div>
  );
}
