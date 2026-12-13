import { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  Smartphone,
  Sparkles,
  CheckCircle2,
  QrCode,
  Search,
  HardDrive,
  Cpu,
  ShieldCheck,
  Info,
  X,
  Copy,
  Check,
  Rocket,
  Layers,
  Package,
  Settings,
  BellRing,
  RefreshCw,
  Calendar,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Share2,
  MessageCircle,
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { APPS_CATALOG } from '../data/appsCatalog';
import './AppsPortal.css';

function formatDownloadCount(count) {
  const num = Number(count) || 0;
  return `${num.toLocaleString('pt-BR')} ${num === 1 ? 'download' : 'downloads'}`;
}

function formatShortDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function AppsPortal({ apps = APPS_CATALOG, onTrackDownload }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [modalApp, setModalApp] = useState(null);
  const [modalTab, setModalTab] = useState('qrcode'); // 'qrcode' | 'share' | 'install'
  const [copiedId, setCopiedId] = useState(null);
  const [sharedFeedbackId, setSharedFeedbackId] = useState(null);
  const [activeSpotlightIdx, setActiveSpotlightIdx] = useState(0);
  const lastTrackedRef = useRef({});
  const handledQueryRef = useRef(false);
  const isOrganizer = sessionStorage.getItem('userRole') === 'organizador';

  const catalog = apps && apps.length > 0 ? apps : APPS_CATALOG;

  const handleTrackDownload = (app) => {
    if (!app?.id || typeof onTrackDownload !== 'function') return;
    const now = Date.now();
    const last = lastTrackedRef.current[app.id] || 0;
    if (now - last < 5000) return;
    lastTrackedRef.current[app.id] = now;
    onTrackDownload(app.id);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setModalApp(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Suporte a QR Code rastreado (/apps?download=<id>) e link compartilhado (/apps?app=<id>)
  useEffect(() => {
    if (typeof window === 'undefined' || handledQueryRef.current) return;
    const params = new URLSearchParams(window.location.search);
    const downloadId = params.get('download');
    const sharedAppId = params.get('app');

    if (downloadId) {
      const targetApp = catalog.find((a) => a.id === downloadId && a.downloadUrl);
      if (!targetApp) return;
      handledQueryRef.current = true;
      handleTrackDownload(targetApp);

      const link = document.createElement('a');
      link.href = targetApp.downloadUrl;
      if (targetApp.fileName) link.setAttribute('download', targetApp.fileName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.history.replaceState(null, '', window.location.pathname);
      return;
    }

    if (sharedAppId) {
      const targetApp = catalog.find((a) => a.id === sharedAppId);
      if (!targetApp) return;
      handledQueryRef.current = true;
      setModalApp(targetApp);
      setModalTab('qrcode');
    }
  }, [catalog]);

  // Mantém o modal sincronizado caso o contador de downloads atualize em tempo real
  const liveModalApp = useMemo(() => {
    if (!modalApp) return null;
    return catalog.find((a) => a.id === modalApp.id) || modalApp;
  }, [catalog, modalApp]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(catalog.map((app) => app.category).filter(Boolean)));
    return ['Todos', ...unique];
  }, [catalog]);

  // Painel azul dinâmico: exibe apenas apps marcados para o painel de novidades/atualizações
  // (mais recente primeiro, sem troca automática que volte para apps antigos)
  const spotlightApps = useMemo(() => {
    const sortedAvailable = catalog
      .filter((app) => app.status === 'available')
      .sort((a, b) => {
        const timeB = new Date(b.updatedAt || b.releaseYear || 0).getTime() || 0;
        const timeA = new Date(a.updatedAt || a.releaseYear || 0).getTime() || 0;
        return timeB - timeA;
      });
    const highlighted = sortedAvailable.filter((app) => Boolean(app.featured));
    if (highlighted.length > 0) return highlighted;
    return sortedAvailable.slice(0, 1);
  }, [catalog]);

  useEffect(() => {
    if (activeSpotlightIdx >= spotlightApps.length) {
      setActiveSpotlightIdx(0);
    }
  }, [spotlightApps.length, activeSpotlightIdx]);

  const activeSpotlightApp = spotlightApps[activeSpotlightIdx] || catalog[0];

  const filteredApps = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return catalog.filter((app) => {
      const matchesCategory = selectedCategory === 'Todos' || app.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        (app.name || '').toLowerCase().includes(query) ||
        (app.subtitle || '').toLowerCase().includes(query) ||
        (app.description || '').toLowerCase().includes(query) ||
        (app.category || '').toLowerCase().includes(query) ||
        (app.tags || []).some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [catalog, searchTerm, selectedCategory]);

  const availableCount = catalog.filter((a) => a.status === 'available').length;
  const totalDownloads = useMemo(
    () => catalog.reduce((sum, app) => sum + (Number(app.downloads) || 0), 0),
    [catalog]
  );

  const getAbsoluteDownloadUrl = (downloadUrl) => {
    if (!downloadUrl) return '';
    if (typeof window === 'undefined') return downloadUrl;
    if (downloadUrl.startsWith('http://') || downloadUrl.startsWith('https://')) {
      return downloadUrl;
    }
    return `${window.location.origin}${downloadUrl}`;
  };

  const getTrackedQrUrl = (app) => {
    if (!app?.id || typeof window === 'undefined') {
      return getAbsoluteDownloadUrl(app?.downloadUrl);
    }
    return `${window.location.origin}/apps?download=${encodeURIComponent(app.id)}`;
  };

  const getShareAppUrl = (app) => {
    if (!app?.id || typeof window === 'undefined') {
      return getAbsoluteDownloadUrl(app?.downloadUrl);
    }
    return `${window.location.origin}/apps?app=${encodeURIComponent(app.id)}`;
  };

  const getWhatsAppShareUrl = (app) => {
    const shareUrl = getShareAppUrl(app);
    const msg = `Confira o aplicativo ${app.name} na plataforma SEMAFIS!\n${app.subtitle || ''}\nBaixe aqui: ${shareUrl}`;
    return `https://wa.me/?text=${encodeURIComponent(msg)}`;
  };

  const getDownloadLinkProps = (app) => {
    const isExternal = /^https?:\/\//i.test(app?.downloadUrl || '');
    return {
      href: app?.downloadUrl || '#',
      download: app?.fileName || undefined,
      onClick: () => handleTrackDownload(app),
      ...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
    };
  };

  const handleCopyLink = async (app, mode = 'share') => {
    try {
      const url = mode === 'download' ? getTrackedQrUrl(app) : getShareAppUrl(app);
      await navigator.clipboard.writeText(url);
      setCopiedId(`${app.id}-${mode}`);
      setTimeout(() => setCopiedId(null), 2500);
    } catch (err) {
      console.error('Erro ao copiar link:', err);
    }
  };

  const handleShareApp = async (app) => {
    if (!app) return;
    const shareUrl = getShareAppUrl(app);
    const shareData = {
      title: `${app.name} — Apps SEMAFIS`,
      text: `Confira o aplicativo ${app.name}: ${app.subtitle || 'Disponível gratuitamente na SEMAFIS.'}`,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        setSharedFeedbackId(app.id);
        setTimeout(() => setSharedFeedbackId(null), 2500);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    openModal(app, 'share');
  };

  const openModal = (app, tab = 'qrcode') => {
    setModalApp(app);
    setModalTab(tab);
  };

  const goToPrevSpotlight = () => {
    if (spotlightApps.length <= 1) return;
    setActiveSpotlightIdx((prev) => (prev - 1 + spotlightApps.length) % spotlightApps.length);
  };

  const goToNextSpotlight = () => {
    if (spotlightApps.length <= 1) return;
    setActiveSpotlightIdx((prev) => (prev + 1) % spotlightApps.length);
  };

  const isUpdateNotice = activeSpotlightApp?.releaseType === 'update';
  const activeUpdatedDate = formatShortDate(activeSpotlightApp?.updatedAt);

  return (
    <div className="container apps-page">
      {/* Hero Banner */}
      <section className="apps-hero">
        <div className="apps-hero-inner">
          <span className="apps-hero-badge">
            <Rocket size={16} />
            SEMAFIS Apps • Hub Oficial de Aplicativos
          </span>
          <h1>Aplicativos Desenvolvidos para a SEMAFIS</h1>
          <p>
            Espaço dedicado exclusivamente aos aplicativos interativos, simulações científicas e
            experiências imersivas em Física, Astrofísica e Matemática. Baixe gratuitamente direto
            da plataforma.
          </p>
          <div className="apps-hero-stats">
            <span className="apps-stat-pill">
              <Smartphone size={16} color="#38bdf8" />
              {availableCount} {availableCount === 1 ? 'App Disponível' : 'Apps Disponíveis'}
            </span>
            <span className="apps-stat-pill apps-stat-pill-downloads">
              <TrendingUp size={16} color="#34d399" />
              {totalDownloads.toLocaleString('pt-BR')}{' '}
              {totalDownloads === 1 ? 'Download Realizado' : 'Downloads Realizados'}
            </span>
            <span className="apps-stat-pill">
              <ShieldCheck size={16} color="#34d399" />
              Hospedagem Oficial & Download Direto
            </span>
            {isOrganizer && (
              <Link
                to="/organizador?tab=apps"
                className="apps-stat-pill"
                style={{
                  textDecoration: 'none',
                  background: 'rgba(56, 189, 248, 0.22)',
                  borderColor: 'rgba(56, 189, 248, 0.6)',
                  fontWeight: '700',
                }}
              >
                <Settings size={16} color="#7dd3fc" />
                Gerenciar / Hospedar Apps
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Dynamic Releases & Updates Announcement Spotlight */}
      {activeSpotlightApp && (
        <section
          className="featured-app-card"
          aria-label={`Aviso de novidade: ${activeSpotlightApp.name}`}
        >
          {/* Announcement Header & Switcher */}
          <div className="spotlight-topbar">
            <div className="spotlight-topbar-left">
              <span className="spotlight-banner-label">
                <BellRing size={15} />
                Novidades & Atualizações dos Apps
              </span>
              <span
                className={`spotlight-type-pill ${
                  isUpdateNotice ? 'spotlight-type-update' : 'spotlight-type-new'
                }`}
              >
                {isUpdateNotice ? (
                  <>
                    <RefreshCw size={13} /> Atualização Recente
                  </>
                ) : (
                  <>
                    <Rocket size={13} /> Novo Lançamento
                  </>
                )}
              </span>
              {activeUpdatedDate && (
                <span className="spotlight-date-pill">
                  <Calendar size={13} /> {activeUpdatedDate}
                </span>
              )}
            </div>

            {spotlightApps.length > 1 && (
              <div className="spotlight-switcher">
                <div className="spotlight-tabs" role="tablist" aria-label="Avisos recentes de aplicativos">
                  {spotlightApps.map((item, idx) => {
                    const isActive = idx === activeSpotlightIdx;
                    const itemIsUpdate = item.releaseType === 'update';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSpotlightIdx(idx)}
                        className={`spotlight-tab-btn ${isActive ? 'active' : ''}`}
                      >
                        <span className="spotlight-tab-dot" />
                        <span>{item.name}</span>
                        <span className="spotlight-tab-tag">
                          {itemIsUpdate ? 'Atualizado' : 'Novo'}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="spotlight-nav-arrows">
                  <button
                    type="button"
                    onClick={goToPrevSpotlight}
                    className="spotlight-arrow-btn"
                    aria-label="Aviso anterior"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={goToNextSpotlight}
                    className="spotlight-arrow-btn"
                    aria-label="Próximo aviso"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="featured-app-layout">
            <div className="featured-app-icon-wrap">
              <img
                src={activeSpotlightApp.icon}
                alt={`Ícone do aplicativo ${activeSpotlightApp.name}`}
                className="featured-app-icon"
              />
              <span
                style={{
                  fontSize: '0.8rem',
                  color: '#94a3b8',
                  fontFamily: 'monospace',
                  textAlign: 'center',
                }}
              >
                {activeSpotlightApp.packageName}
              </span>
            </div>

            <div>
              <div className="featured-app-meta-row">
                <span className="app-badge-live">
                  <CheckCircle2 size={14} /> Disponível para Download
                </span>
                <span className="app-badge-downloads">
                  <Download size={13} /> {formatDownloadCount(activeSpotlightApp.downloads)}
                </span>
                <span className="app-badge-dark">{activeSpotlightApp.category}</span>
                <span className="app-badge-dark">
                  {activeSpotlightApp.releaseLabel || `v${activeSpotlightApp.version}`}
                </span>
                <span className="app-badge-dark">{activeSpotlightApp.platform}</span>
                <span className="app-badge-dark">{activeSpotlightApp.size}</span>
              </div>

              <h2 className="featured-app-title">{activeSpotlightApp.name}</h2>
              <p className="featured-app-subtitle">{activeSpotlightApp.subtitle}</p>

              {/* Notice / Changelog Box */}
              <div className="spotlight-notice-box">
                <div className="spotlight-notice-title">
                  {isUpdateNotice
                    ? 'O que há de novo nesta atualização:'
                    : 'Lançamento recente na plataforma SEMAFIS:'}
                </div>
                <p className="spotlight-notice-text">
                  {activeSpotlightApp.updateSummary || activeSpotlightApp.description}
                </p>
              </div>

              {(activeSpotlightApp.highlights || []).length > 0 && (
                <div className="featured-highlights">
                  {activeSpotlightApp.highlights.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="featured-highlight-item">
                      <CheckCircle2
                        size={17}
                        color="#38bdf8"
                        style={{ flexShrink: 0, marginTop: '2px' }}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="featured-actions">
                <a
                  {...getDownloadLinkProps(activeSpotlightApp)}
                  className="btn-download-primary"
                >
                  <Download size={20} />
                  Baixar {activeSpotlightApp.name} ({activeSpotlightApp.size})
                </a>

                <button
                  type="button"
                  onClick={() => openModal(activeSpotlightApp, 'qrcode')}
                  className="btn-glass-secondary"
                >
                  <QrCode size={18} />
                  QR Code para Celular
                </button>

                <button
                  type="button"
                  onClick={() => handleShareApp(activeSpotlightApp)}
                  className="btn-glass-secondary"
                >
                  {sharedFeedbackId === activeSpotlightApp.id ? (
                    <>
                      <Check size={18} color="#34d399" />
                      Compartilhado!
                    </>
                  ) : (
                    <>
                      <Share2 size={18} />
                      Compartilhar App
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openModal(activeSpotlightApp, 'install')}
                  className="btn-glass-secondary"
                >
                  <Info size={18} />
                  Como Instalar
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Catalog Section Header & Filters */}
      <section>
        <div className="apps-toolbar">
          <div>
            <h2
              style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
              }}
            >
              <Layers size={24} color="var(--accent-primary)" />
              Catálogo de Aplicativos
            </h2>
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.95rem' }}>
              Todos os aplicativos lançados e hospedados nesta seção exclusiva da plataforma.
            </p>
          </div>

          <div style={{ position: 'relative', minWidth: '260px', flex: '0 1 340px' }}>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar aplicativo..."
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
            />
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '0.9rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-secondary)',
              }}
            />
          </div>
        </div>

        <div className="apps-categories" style={{ marginBottom: '1.75rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`apps-category-btn ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Apps Grid */}
        <div className="apps-catalog-grid">
          {filteredApps.map((app) => (
            <article key={app.id} className="app-catalog-card">
              <div className="app-card-header">
                <img src={app.icon} alt={app.name} className="app-card-icon" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                      marginBottom: '0.2rem',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800' }}>{app.name}</h3>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: '700',
                        padding: '0.15rem 0.55rem',
                        borderRadius: '999px',
                        backgroundColor: app.status === 'available' ? '#dcfce7' : '#fef3c7',
                        color: app.status === 'available' ? '#166534' : '#92400e',
                      }}
                    >
                      {app.status === 'available' ? 'Disponível' : 'Em breve'}
                    </span>
                    {app.status === 'available' && app.releaseType === 'update' && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: '700',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '999px',
                          backgroundColor: '#e0f2fe',
                          color: '#0369a1',
                        }}
                      >
                        Atualizado
                      </span>
                    )}
                    {app.status === 'available' && app.releaseType === 'new' && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: '700',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '999px',
                          backgroundColor: '#fef3c7',
                          color: '#92400e',
                        }}
                      >
                        Novo
                      </span>
                    )}
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.85rem',
                      color: 'var(--accent-primary)',
                      fontWeight: '600',
                    }}
                  >
                    {app.category}
                  </p>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.55, flex: 1 }}>
                {app.description}
              </p>

              {/* Individual Public Download Counter Bar */}
              <div className="app-card-download-bar">
                <span className="app-card-download-label">
                  <Download size={15} /> Downloads deste app
                </span>
                <strong className="app-card-download-count">
                  {formatDownloadCount(app.downloads)}
                </strong>
              </div>

              <div className="app-card-specs">
                <span className="app-spec-chip">
                  <Smartphone size={13} /> {app.platform}
                </span>
                <span className="app-spec-chip">
                  <HardDrive size={13} /> {app.size}
                </span>
                <span className="app-spec-chip">
                  <Package size={13} /> {app.releaseLabel || `v${app.version}`}
                </span>
                {app.architecture && (
                  <span className="app-spec-chip">
                    <Cpu size={13} /> {app.architecture}
                  </span>
                )}
                {formatShortDate(app.updatedAt) && (
                  <span className="app-spec-chip">
                    <Calendar size={13} /> {formatShortDate(app.updatedAt)}
                  </span>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '0.55rem',
                  marginTop: '0.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-color)',
                }}
              >
                {app.status === 'available' ? (
                  <>
                    <a
                      {...getDownloadLinkProps(app)}
                      className="btn btn-primary"
                      style={{ flex: 1, textDecoration: 'none', padding: '0.7rem 0.9rem' }}
                    >
                      <Download size={17} /> Baixar APK
                    </a>
                    <button
                      type="button"
                      onClick={() => handleShareApp(app)}
                      className="btn btn-outline"
                      title="Compartilhar aplicativo"
                      aria-label={`Compartilhar ${app.name}`}
                      style={{ padding: '0.7rem 0.8rem' }}
                    >
                      {sharedFeedbackId === app.id ? (
                        <Check size={18} color="#10b981" />
                      ) : (
                        <Share2 size={18} />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal(app, 'qrcode')}
                      className="btn btn-outline"
                      title="Abrir QR Code para baixar no celular"
                      aria-label={`QR Code de ${app.name}`}
                      style={{ padding: '0.7rem 0.8rem' }}
                    >
                      <QrCode size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal(app, 'install')}
                      className="btn btn-outline"
                      title="Detalhes e instruções de instalação"
                      aria-label={`Como instalar ${app.name}`}
                      style={{ padding: '0.7rem 0.8rem' }}
                    >
                      <Info size={18} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="btn btn-outline"
                    style={{ width: '100%', opacity: 0.65, cursor: 'not-allowed' }}
                  >
                    Em breve
                  </button>
                )}
              </div>
            </article>
          ))}

          {/* Placeholder card for upcoming apps */}
          <div className="app-coming-soon-card">
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                backgroundColor: '#dbeafe',
                color: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Sparkles size={28} />
            </div>
            <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: '700', color: '#0f172a' }}>
              Novos Aplicativos em Breve
            </h3>
            <p style={{ margin: 0, fontSize: '0.9rem', maxWidth: '300px', lineHeight: 1.55 }}>
              Esta área foi preparada para receber todos os próximos aplicativos de Física,
              Matemática e Realidade Virtual desenvolvidos para a SEMAFIS.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Android Install Guide */}
      {activeSpotlightApp && (activeSpotlightApp.installSteps || []).length > 0 && (
        <section className="install-guide-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <ShieldCheck size={24} color="#10b981" />
            <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800' }}>
              Como instalar aplicativos Android (.APK) com segurança
            </h2>
          </div>
          <p style={{ margin: 0, fontSize: '0.95rem' }}>
            Como nossos aplicativos são hospedados diretamente aqui na plataforma oficial da SEMAFIS
            (fora da Play Store), basta seguir estes passos rápidos no seu celular Android:
          </p>

          <div className="install-steps-grid">
            {activeSpotlightApp.installSteps.map((step, index) => (
              <div key={index} className="install-step-card">
                <span className="install-step-num">{index + 1}</span>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#334155', lineHeight: 1.5 }}>
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* QR Code, Share & Installation Modal */}
      {liveModalApp && (
        <div
          className="apps-modal-backdrop"
          onClick={() => setModalApp(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="apps-modal-title"
        >
          <div className="apps-modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img
                  src={liveModalApp.icon}
                  alt={liveModalApp.name}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    objectFit: 'cover',
                    border: '1px solid var(--border-color)',
                  }}
                />
                <div>
                  <h3 id="apps-modal-title" style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>
                    {liveModalApp.name}
                  </h3>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {liveModalApp.releaseLabel || `v${liveModalApp.version}`} • {liveModalApp.size} •{' '}
                    <strong style={{ color: '#047857' }}>
                      {formatDownloadCount(liveModalApp.downloads)}
                    </strong>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalApp(null)}
                className="btn btn-outline"
                style={{ padding: '0.4rem', borderRadius: '50%' }}
                aria-label="Fechar modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Tabs */}
            <div style={{ display: 'flex', gap: '0.45rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setModalTab('qrcode')}
                className={`btn ${modalTab === 'qrcode' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, fontSize: '0.86rem', padding: '0.6rem 0.7rem' }}
              >
                <QrCode size={15} /> QR Code
              </button>
              <button
                type="button"
                onClick={() => setModalTab('share')}
                className={`btn ${modalTab === 'share' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, fontSize: '0.86rem', padding: '0.6rem 0.7rem' }}
              >
                <Share2 size={15} /> Compartilhar
              </button>
              <button
                type="button"
                onClick={() => setModalTab('install')}
                className={`btn ${modalTab === 'install' ? 'btn-primary' : 'btn-outline'}`}
                style={{ flex: 1, fontSize: '0.86rem', padding: '0.6rem 0.7rem' }}
              >
                <Info size={15} /> Instalação
              </button>
            </div>

            {modalTab === 'qrcode' ? (
              <div style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                  Aponte a câmera do seu celular Android para baixar{' '}
                  <strong>{liveModalApp.fileName}</strong> diretamente:
                </p>

                <div
                  style={{
                    display: 'inline-flex',
                    padding: '1.25rem',
                    backgroundColor: '#ffffff',
                    border: '1px solid var(--border-color)',
                    borderRadius: '16px',
                    boxShadow: 'var(--shadow-md)',
                    marginBottom: '1.25rem',
                  }}
                >
                  <QRCodeCanvas
                    value={getTrackedQrUrl(liveModalApp)}
                    size={210}
                    level="M"
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <a
                    {...getDownloadLinkProps(liveModalApp)}
                    className="btn btn-primary"
                    style={{ flex: 1, textDecoration: 'none', padding: '0.75rem 1rem' }}
                  >
                    <Download size={18} /> Baixar Agora ({liveModalApp.size})
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyLink(liveModalApp, 'download')}
                    className="btn btn-outline"
                    style={{ padding: '0.75rem 1rem' }}
                  >
                    {copiedId === `${liveModalApp.id}-download` ? (
                      <>
                        <Check size={17} color="#10b981" /> Link Copiado!
                      </>
                    ) : (
                      <>
                        <Copy size={17} /> Copiar Link
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : modalTab === 'share' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <p style={{ margin: 0, fontSize: '0.94rem', color: '#475569', lineHeight: 1.55 }}>
                  Compartilhe o <strong>{liveModalApp.name}</strong> com colegas, turmas e grupos.
                  Quem abrir o link verá o aplicativo pronto para download na SEMAFIS.
                </p>

                <div className="app-share-link-box">
                  <input
                    type="text"
                    readOnly
                    value={getShareAppUrl(liveModalApp)}
                    className="form-input"
                    style={{ fontSize: '0.84rem', backgroundColor: '#f8fafc', flex: 1 }}
                    onFocus={(e) => e.target.select()}
                  />
                  <button
                    type="button"
                    onClick={() => handleCopyLink(liveModalApp, 'share')}
                    className="btn btn-primary"
                    style={{ whiteSpace: 'nowrap', padding: '0.65rem 1rem' }}
                  >
                    {copiedId === `${liveModalApp.id}-share` ? (
                      <>
                        <Check size={16} /> Copiado!
                      </>
                    ) : (
                      <>
                        <Copy size={16} /> Copiar
                      </>
                    )}
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <a
                    href={getWhatsAppShareUrl(liveModalApp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn app-share-whatsapp-btn"
                  >
                    <MessageCircle size={18} />
                    Compartilhar no WhatsApp
                  </a>

                  {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                    <button
                      type="button"
                      onClick={() => handleShareApp(liveModalApp)}
                      className="btn btn-outline"
                      style={{ width: '100%', padding: '0.75rem 1rem' }}
                    >
                      <Share2 size={17} /> Mais opções de compartilhamento
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>Requisitos Técnicos</h4>
                  <ul style={{ paddingLeft: '1.25rem', color: '#475569', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {(liveModalApp.requirements || ['Android 9.0 ou superior']).map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.6rem' }}>Passo a Passo</h4>
                  <ol style={{ paddingLeft: '1.25rem', color: '#475569', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {(liveModalApp.installSteps || ['Baixe o arquivo e abra no dispositivo para instalar.']).map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '0.9rem 1rem',
                    fontSize: '0.82rem',
                    color: '#475569',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.5rem',
                  }}
                >
                  <div>
                    <strong>Pacote:</strong> {liveModalApp.packageName}
                  </div>
                  <div>
                    <strong>Versão:</strong> {liveModalApp.releaseLabel || liveModalApp.version}
                  </div>
                  <div>
                    <strong>Downloads:</strong> {formatDownloadCount(liveModalApp.downloads)}
                  </div>
                  <div>
                    <strong>Arquitetura:</strong> {liveModalApp.architecture}
                  </div>
                </div>

                <a
                  {...getDownloadLinkProps(liveModalApp)}
                  className="btn btn-primary"
                  style={{ width: '100%', textDecoration: 'none', padding: '0.8rem 1rem' }}
                >
                  <Download size={18} /> Baixar {liveModalApp.fileName} ({liveModalApp.size})
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
