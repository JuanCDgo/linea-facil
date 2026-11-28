import React, { useEffect, useState } from 'react';
import {
  CheckSquare,
  ExternalLink,
  MessageCircle,
  MonitorSmartphone,
  Moon,
  Sun,
} from 'lucide-react';
import {
  APPS_LINEA_FACIL,
  PACKS_NEGOCIOS,
  construirUrlWhatsapp,
  mensajeWhatsappGeneral,
  type CategoriaFiltro,
} from './data/catalogo';

type TemaPortal = 'dia' | 'noche';
const TEMA_KEY = 'linea_facil_portal_tema';

function leerTemaInicial(): TemaPortal {
  try {
    return localStorage.getItem(TEMA_KEY) === 'noche' ? 'noche' : 'dia';
  } catch {
    return 'dia';
  }
}

export function App(): React.JSX.Element {
  const [tema, setTema] = useState<TemaPortal>(() => leerTemaInicial());
  const [filtro, setFiltro] = useState<CategoriaFiltro>('todas');

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    try {
      localStorage.setItem(TEMA_KEY, tema);
    } catch {
      // Ignorar si storage no está disponible
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', tema === 'noche' ? '#161A22' : '#F7F3EA');
    }
  }, [tema]);

  const mostrarLineaFacil = filtro === 'todas' || filtro === 'linea-facil';
  const mostrarPacks = filtro === 'todas' || filtro === 'pack-negocios';
  const esNoche = tema === 'noche';

  return (
    <div className="lf-page">
      <header className="lf-header">
        <div className="lf-container lf-header-inner">
          <div className="lf-brand">
            <span className="lf-brand-square" aria-hidden="true" />
            <span className="lf-brand-name">LÍNEA FÁCIL</span>
          </div>

          <div className="lf-header-actions">
            <button
              type="button"
              className="lf-btn lf-btn-theme"
              onClick={() => setTema(esNoche ? 'dia' : 'noche')}
              aria-label={esNoche ? 'Cambiar a modo Día' : 'Cambiar a modo Noche'}
            >
              {esNoche ? <Sun size={16} /> : <Moon size={16} />}
              <span>{esNoche ? 'Día' : 'Noche'}</span>
            </button>

            <a
              href={construirUrlWhatsapp(mensajeWhatsappGeneral())}
              target="_blank"
              rel="noopener noreferrer"
              className="lf-btn lf-btn-wa"
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <div className="lf-ribbon">
        <div className="lf-container lf-ribbon-inner">
          <span>BASE LOCAL VERIFICADA · 100% OFFLINE</span>
          <span>AR</span>
        </div>
      </div>

      <main className="lf-main">
        <section className="lf-hero">
          <div className="lf-container">
            <span className="lf-eyebrow">SISTEMAS DE BOLSILLO</span>
            <h1>
              Apps rápidas para tu comercio<span className="lf-dot">.</span>
            </h1>
            <p className="lf-hero-copy">
              En tu celular, sin internet y sin abonos mensuales. Probalas gratis.
            </p>

            <div className="lf-filters" role="tablist" aria-label="Categorías de productos">
              <button
                type="button"
                role="tab"
                aria-selected={filtro === 'todas'}
                className={`lf-filter-btn ${filtro === 'todas' ? 'active-all' : ''}`}
                onClick={() => setFiltro('todas')}
              >
                TODAS
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filtro === 'linea-facil'}
                className={`lf-filter-btn lf-filter-cobalt ${
                  filtro === 'linea-facil' ? 'active-cobalt' : ''
                }`}
                onClick={() => setFiltro('linea-facil')}
              >
                LÍNEA FÁCIL
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filtro === 'pack-negocios'}
                className={`lf-filter-btn lf-filter-emerald ${
                  filtro === 'pack-negocios' ? 'active-emerald' : ''
                }`}
                onClick={() => setFiltro('pack-negocios')}
              >
                PACK NEGOCIOS
              </button>
            </div>
          </div>
        </section>

        <div className="lf-container lf-sections">
          {mostrarLineaFacil ? (
            <section className="lf-section" aria-labelledby="sec-linea-facil">
              <div className="lf-section-head">
                <h2 id="sec-linea-facil" className="lf-section-tag cobalt">
                  LÍNEA FÁCIL
                </h2>
                <span className="lf-section-line" aria-hidden="true" />
              </div>

              <div className="lf-grid">
                {APPS_LINEA_FACIL.map((app) => (
                  <article
                    key={app.id}
                    className={`lf-card ${app.destacada ? 'lf-card-featured' : ''}`}
                  >
                    <div className="lf-card-top">
                      <div>
                        <h3>{app.nombre}</h3>
                        <span className="lf-card-sub">{app.subtitulo}</span>
                      </div>
                      <span className={`lf-badge ${app.badgeTipo}`}>{app.badge}</span>
                    </div>

                    <p className="lf-card-desc">{app.descripcion}</p>

                    <ul className={`lf-check-list ${app.destacada ? 'lf-check-list-featured' : ''}`}>
                      {app.beneficios.map((item) => (
                        <li key={item}>
                          <CheckSquare size={16} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={`lf-card-actions ${app.urlCatalogoPublico ? 'lf-card-actions-three' : ''}`}
                    >
                      <a
                        href={app.urlDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`lf-btn ${app.destacada ? 'lf-btn-coral' : 'lf-btn-cobalt'}`}
                      >
                        <span>ABRIR APP</span>
                        <ExternalLink size={15} />
                      </a>
                      {app.urlCatalogoPublico ? (
                        <a
                          href={app.urlCatalogoPublico}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="lf-btn lf-btn-cobalt"
                        >
                          <span>VER CATÁLOGO</span>
                          <ExternalLink size={15} />
                        </a>
                      ) : null}
                      <a
                        href={construirUrlWhatsapp(app.mensajeConsulta)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lf-btn lf-btn-outline"
                      >
                        CONSULTAR
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          {mostrarPacks ? (
            <section className="lf-section" aria-labelledby="sec-pack-negocios">
              <div className="lf-section-head">
                <h2 id="sec-pack-negocios" className="lf-section-tag emerald">
                  PACK NEGOCIOS
                </h2>
                <span className="lf-section-line" aria-hidden="true" />
              </div>

              <div className="lf-grid single">
                {PACKS_NEGOCIOS.map((pack) => (
                  <article key={pack.id} className="lf-card lf-card-pack">
                    <div className="lf-pack-top-row">
                      <span className="lf-badge emerald-outline">{pack.badge}</span>
                      <span className="lf-pack-qty">{pack.etiquetaCantidad}</span>
                    </div>

                    <div>
                      <h3>{pack.nombre}</h3>
                      <p className="lf-card-desc" style={{ marginTop: 8 }}>
                        {pack.descripcion}
                      </p>
                    </div>

                    <div className="lf-pack-modules">
                      {pack.modulos.map((mod, idx) => (
                        <div key={mod.codigo} className="lf-pack-module">
                          <span className={`lf-mod-label ${idx === 0 ? 'coral' : 'emerald'}`}>
                            {mod.codigo}
                          </span>
                          <strong>{mod.titulo}</strong>
                        </div>
                      ))}
                    </div>

                    <a
                      href={construirUrlWhatsapp(pack.mensajeConsulta)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lf-btn lf-btn-emerald lf-btn-full"
                    >
                      <MessageCircle size={17} />
                      <span>CONSULTAR POR ESTE PACK</span>
                    </a>
                  </article>
                ))}
              </div>
            </section>
          ) : null}

          <section className="lf-compat-card" aria-label="Compatibilidad">
            <span className="lf-compat-icon" aria-hidden="true">
              <MonitorSmartphone size={22} />
            </span>
            <div>
              <strong>COMPATIBILIDAD TOTAL</strong>
              <p>
                Funciona en Android y navegadores móviles de cualquier gama sin requerir datos
                móviles.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="lf-footer">
        <div className="lf-container lf-footer-inner">
          <p>Línea Fácil · Herramientas para comercios de barrio.</p>
          <span>HECHO EN ARGENTINA · SIN ABONOS · DATOS LOCALES</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
