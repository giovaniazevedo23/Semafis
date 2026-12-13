import { useEffect, useState } from 'react';

const DEFAULT_GOOGLE_CLOUD_CLIENT_ID =
  '352524234640-pv1joh9c67dl94r431c61jsegem392vl.apps.googleusercontent.com';

const GOOGLE_OAUTH_SCOPES = [
  'openid',
  'email',
  'profile',
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/drive.file',
];

function getRequestedClientId() {
  if (typeof window === 'undefined') return DEFAULT_GOOGLE_CLOUD_CLIENT_ID;
  const searchParams = new URLSearchParams(window.location.search);
  const fromQuery = (searchParams.get('client_id') || '').trim();
  if (fromQuery.endsWith('.apps.googleusercontent.com')) {
    try {
      window.sessionStorage.setItem('nexo_google_client_id', fromQuery);
    } catch {
      // ignore storage errors
    }
    return fromQuery;
  }
  try {
    const saved = window.sessionStorage.getItem('nexo_google_client_id');
    if (saved && saved.endsWith('.apps.googleusercontent.com')) return saved;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_GOOGLE_CLOUD_CLIENT_ID;
}

function buildGoogleCloudAuthUrl(clientId) {
  const isSemafisHost =
    window.location.hostname === 'semafis.com.br' ||
    window.location.hostname === 'www.semafis.com.br';
  const redirectUri = isSemafisHost
    ? 'https://www.semafis.com.br/nexo-auth'
    : `${window.location.origin}/nexo-auth`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'token',
    scope: GOOGLE_OAUTH_SCOPES.join(' '),
    include_granted_scopes: 'true',
    prompt: 'consent select_account',
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

function buildNexoCallbackUrl(params) {
  const hash = new URLSearchParams({
    access_token: params.accessToken || '',
    email: params.email || '',
    name: params.name || '',
    expires_in: String(params.expiresIn || 3500),
    scope: params.scope || '',
    has_calendar: params.hasCalendar ? '1' : '0',
    has_drive: params.hasDrive ? '1' : '0',
    provider: 'google-cloud-oauth',
  }).toString();
  return `nexo://google-auth#${hash}`;
}

export function NexoAuthBridge() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | warning | error
  const [message, setMessage] = useState(
    'Conecte sua conta Google via Google Cloud OAuth 2.0 para sincronizar devoluções no Google Agenda e arquivos no Google Drive.',
  );
  const [deepLink, setDeepLink] = useState('');
  const [connectedEmail, setConnectedEmail] = useState('');
  const [missingPermissions, setMissingPermissions] = useState([]);

  useEffect(() => {
    let active = true;

    (async () => {
      if (typeof window === 'undefined') return;
      const hashRaw = window.location.hash.startsWith('#')
        ? window.location.hash.slice(1)
        : window.location.hash;
      const hashParams = new URLSearchParams(hashRaw);
      const queryParams = new URLSearchParams(window.location.search);

      const error = hashParams.get('error') || queryParams.get('error');
      const errorDesc =
        hashParams.get('error_description') || queryParams.get('error_description') || '';
      const accessToken = hashParams.get('access_token') || '';
      const expiresIn = Number(hashParams.get('expires_in') || 3500);
      const grantedScopeStr = hashParams.get('scope') || '';

      if (error) {
        if (!active) return;
        window.history.replaceState(null, '', window.location.pathname);
        setStatus('error');
        setMessage(
          error === 'access_denied'
            ? 'Permissão negada na tela do Google. Tente novamente e marque as permissões de Agenda e Drive.'
            : `O Google retornou erro (${error}${errorDesc ? `: ${errorDesc}` : ''}).`,
        );
        return;
      }

      if (!accessToken) return;

      // Limpa o token da barra de endereços por segurança
      window.history.replaceState(null, '', window.location.pathname);
      setStatus('loading');
      setMessage('Validando permissões do Google Agenda e Google Drive...');

      let email = '';
      let name = '';
      try {
        const profileResp = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (profileResp.ok) {
          const profile = await profileResp.json();
          email = profile?.email || '';
          name = profile?.name || '';
        }
      } catch {
        // segue mesmo sem userinfo
      }

      if (!active) return;

      const scopes = grantedScopeStr.split(/\s+/).filter(Boolean);
      const hasCalendar =
        scopes.length === 0 || scopes.some((s) => s.includes('calendar'));
      const hasDrive =
        scopes.length === 0 || scopes.some((s) => s.includes('drive'));

      const missing = [];
      if (!hasCalendar) missing.push('Google Agenda');
      if (!hasDrive) missing.push('Google Drive');

      const url = buildNexoCallbackUrl({
        accessToken,
        email,
        name,
        expiresIn,
        scope: grantedScopeStr,
        hasCalendar,
        hasDrive,
      });

      setDeepLink(url);
      setConnectedEmail(email);
      setMissingPermissions(missing);

      if (missing.length > 0) {
        setStatus('warning');
        setMessage(
          `Conta conectada, mas faltou marcar a permissão de ${missing.join(' e ')} na tela do Google. Toque em "Autorizar novamente" e marque todas as caixas.`,
        );
        return;
      }

      setStatus('success');
      setMessage('Conta Google autorizada com Agenda e Drive! Retornando para o NEXO...');
      window.location.href = url;
    })();

    return () => {
      active = false;
    };
  }, []);

  const handleStartGoogleCloudLogin = () => {
    setStatus('loading');
    setMessage('Abrindo tela oficial de autorização do Google Cloud...');
    const clientId = getRequestedClientId();
    const authUrl = buildGoogleCloudAuthUrl(clientId);
    window.location.assign(authUrl);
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
          NEXO • Google Cloud OAuth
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
        ) : status === 'warning' && deepLink ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                backgroundColor: '#FEF3C7',
                color: '#92400E',
                padding: '10px 14px',
                borderRadius: '12px',
                fontSize: '12.5px',
                fontWeight: 600,
              }}
            >
              Permissões não marcadas: {missingPermissions.join(', ')}
            </div>
            <button
              type="button"
              onClick={handleStartGoogleCloudLogin}
              style={{
                backgroundColor: '#1A73E8',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '14px',
                padding: '14px 18px',
                fontSize: '15px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Autorizar novamente e marcar tudo
            </button>
            <a
              href={deepLink}
              style={{
                color: '#475569',
                fontSize: '13px',
                textDecoration: 'none',
                padding: '6px',
              }}
            >
              Continuar mesmo assim para o NEXO
            </a>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button
              type="button"
              disabled={status === 'loading'}
              onClick={handleStartGoogleCloudLogin}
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
            marginBottom: '10px',
            fontSize: '12px',
            lineHeight: 1.45,
            color: '#64748B',
          }}
        >
          Na tela do Google, marque as caixas de <strong>Google Agenda</strong> e{' '}
          <strong>Google Drive</strong>. Se aparecer o aviso de app em teste, toque em{' '}
          <strong>Avançado</strong> e continue para liberar a sincronização.
        </p>
        <div style={{ fontSize: '12px', color: '#64748B' }}>
          <a href="/nexo/privacidade" style={{ color: '#0E7A4B', textDecoration: 'none' }}>
            Política de Privacidade
          </a>{' '}
          •{' '}
          <a href="/nexo/termos" style={{ color: '#0E7A4B', textDecoration: 'none' }}>
            Termos de Serviço
          </a>
        </div>
      </div>
    </div>
  );
}
