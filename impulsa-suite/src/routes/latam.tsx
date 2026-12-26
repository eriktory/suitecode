import { usePortalForm } from "@/hooks/use-portal-form";
import { useRef } from "react";
import { useState } from "react";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/latam.css?raw";

export const Route = createFileRoute("/latam")({
  head: () => ({
    meta: [
      { title: "Digitalización Comercial en Latinoamérica - IMPULSA Suite" },
      {
        name: "description",
        content: "Digitalización Comercial en Latinoamérica - IMPULSA Suite",
      },
      {
        property: "og:title",
        content: "Digitalización Comercial en Latinoamérica - IMPULSA Suite",
      },
      {
        property: "og:description",
        content: "Digitalización Comercial en Latinoamérica - IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "es-CL" }, body: {} } },
  component: Index,
});

function Index() {
  useEffect(() => {
    document.body.setAttribute(
      "data-import-hydrated",
      window.location.pathname,
    );
    return () => document.body.removeAttribute("data-import-hydrated");
  }, []);
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{[data-site-import-svg-default-fit="contain"]{object-fit:contain}}'
        }
      </style>
      <svg className="absolute" width="0" height="0" aria-hidden="true">
        <defs>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path d="M20 6 9 17l-5-5" />
          </symbol>
          <symbol id="i-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </symbol>
          <symbol id="i-arrow-l" viewBox="0 0 24 24">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </symbol>
          <symbol id="i-plus" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" />
          </symbol>
          <symbol id="i-bolt" viewBox="0 0 24 24">
            <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
          </symbol>
          <symbol id="i-chat" viewBox="0 0 24 24">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
          </symbol>
          <symbol id="i-kanban" viewBox="0 0 24 24">
            <rect x="3.5" y="3" width="5" height="11" rx="1.5" />
            <rect x="9.5" y="3" width="5" height="7" rx="1.5" />
            <rect x="15.5" y="3" width="5" height="14" rx="1.5" />
          </symbol>
          <symbol id="i-mail" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </symbol>
          <symbol id="i-users" viewBox="0 0 24 24">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
          </symbol>
          <symbol id="i-sparkle" viewBox="0 0 24 24">
            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
          </symbol>
          <symbol id="i-shield" viewBox="0 0 24 24">
            <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
          </symbol>
          <symbol id="i-headset" viewBox="0 0 24 24">
            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
            <path d="M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" />
            <path d="M18 19a4 4 0 0 1-4 3h-2" />
          </symbol>
          <symbol id="i-phone" viewBox="0 0 24 24">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </symbol>
          <symbol id="i-pin" viewBox="0 0 24 24">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
          </symbol>
          <symbol id="i-globe" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
          </symbol>
          <symbol id="i-rocket" viewBox="0 0 24 24">
            <path d="M5 13c-2 1-3 5-3 5s4-1 5-3M12 15l-3-3a13 13 0 0 1 8-9 13 13 0 0 1-9 8z" />
            <circle cx="15" cy="9" r="1.5" />
          </symbol>
          <symbol id="i-cog" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.5 14H3a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V10a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.2 1z" />
          </symbol>
          <symbol id="i-star" viewBox="0 0 24 24">
            <path d="M12 2l3 6.9 7.6.6-5.8 4.9 1.8 7.4L12 18l-6.4 3.8 1.8-7.4L1.6 9.5l7.6-.6z" />
          </symbol>
          <symbol id="i-target" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.4" />
          </symbol>
          <symbol id="i-chart" viewBox="0 0 24 24">
            <path d="M3 3v18h18" />
            <path d="M7 14l3-4 3 3 4-6" />
          </symbol>
          <symbol id="i-chev" viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" />
          </symbol>
          <symbol id="i-dollar" viewBox="0 0 24 24">
            <path d="M12 2v20" />
            <path d="M17 5.5H9.75a3.25 3.25 0 0 0 0 6.5h4.5a3.25 3.25 0 0 1 0 6.5H6" />
          </symbol>
          <symbol id="i-wa" viewBox="0 0 24 24">
            <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zM12.04 20.15h-.004a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14-.01-.31-.01-.48-.01s-.43.06-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
          </symbol>
          <symbol id="i-bot" viewBox="0 0 24 24">
            <rect x="4" y="8" width="16" height="11" rx="3" />
            <path d="M12 8V4.5" />
            <circle cx="12" cy="3" r="1.2" />
            <circle cx="9.5" cy="13" r="1.1" />
            <circle cx="14.5" cy="13" r="1.1" />
            <path d="M9.5 16.4h5" />
          </symbol>
        </defs>
      </svg>
      <ImportedNav />
      <ImportedHeaderDigitalizaTuProcesoComercial />
      <ImportedSection500EmpresasEn12 />
      <ImportedSectionElCicloComercialCompleto />
      <ImportedSectionDigitalizarTuProcesoComercial />
      <ImportedSection3SolucionesDiseAdas />
      <ImportedSectionDigitalizaciNComercialTecnolog />
      <ImportedSectionNosConectamosConLas />
      <ImportedSectionEmpresasDeTodaLatinoam />
      <ImportedSectionAgendaTuDemoY />
      <ImportedFooter />
      <a
        className="wa-float place-items-center [z-index:200]"
        aria-label="Escríbenos por WhatsApp"
        href="https://wa.me/56900000000?text=Hola%2C%20me%20interesan%20las%20soluciones%20de%20IMPULSA%20Suite"
        rel="noopener"
        target="_blank"
      >
        <svg className="[fill:#fff]" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.748-.983zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>
    </>
  );
}

function ImportedNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [mobileMenuOpen]);
  return (
    <nav
      className={mobileMenuOpen ? "nav menu-open" : "nav"}
      id="nav"
      data-site-import-scroll-header={
        '{"desktop":{"added":["scrolled"],"removed":[],"threshold":648},"mobile":{"added":["scrolled"],"removed":[],"threshold":633}}'
      }
    >
      <div className="nav-inner">
        <a aria-label="IMPULSA Suite" href="/">
          <img
            className="logo-img"
            width={1848}
            height={537}
            src="/site-assets/97bdc4f8d1ed7e94.png"
            alt="IMPULSA Suite"
          />
        </a>
        <div className="nav-links" id="navLinks">
          <a href="#clientes">Clientes</a>
          <div className="nav-drop">
            <span className="ndt">
              Soluciones{" "}
              <svg className="ndc" viewBox="0 0 24 24">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
            <div className="nav-drop-menu">
              <div className="nd-grid cols">
                <a className="nd-item" href="#soluciones">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>CRM Comercial</strong>
                    <small>Digitalice su proceso comercial</small>
                  </span>
                </a>
                <a className="nd-item" href="#soluciones">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>CRM Marketing</strong>
                    <small>
                      Mailings, Landing pages y forms, fácil e integrado.
                    </small>
                  </span>
                </a>
                <a className="nd-item" href="/sachtml-039f14c87ea58b96">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>CRM Conversacional</strong>
                    <small>
                      En 1 WhatsApp varios agentes + IA + FB + Instagram.
                    </small>
                  </span>
                </a>
                <a className="nd-item" href="#soluciones">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Intranet Social</strong>
                    <small>Digitalice sus comunicaciones internas</small>
                  </span>
                </a>
                <a className="nd-item" href="#proceso">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Metodología</strong>
                    <small>
                      Te apoyamos en todo el proceso, incluido en planes.
                    </small>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <a href="#integraciones">Integraciones</a>
          <div className="nav-drop">
            <span className="ndt">
              Recursos{" "}
              <svg className="ndc" viewBox="0 0 24 24">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
            <div className={"nav-drop-menu \x61lign-end"}>
              <div className="nd-grid cols">
                <a className="nd-item" href="#">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Sé Partner</strong>
                    <small>Asóciate con IMPULSA</small>
                  </span>
                </a>
                <a className="nd-item" href="#">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Academia</strong>
                    <small>Tutoriales para capacitación</small>
                  </span>
                </a>
                <a className="nd-item" href="#">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Herramientas Gratis</strong>
                    <small>Accede a recursos sin costo</small>
                  </span>
                </a>
                <a className="nd-item" href="#">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>¡Refiere y Gana!</strong>
                    <small>Gana Dinero por tus Referidos</small>
                  </span>
                </a>
                <a className="nd-item" href="#">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Blog</strong>
                    <small>Contenidos de valor</small>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav-drop">
            <span className="ndt">
              Ingresar{" "}
              <svg className="ndc" viewBox="0 0 24 24">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
            <div className={"nav-drop-menu simple \x61lign-end"}>
              <div className="nd-grid">
                <a
                  className="nd-item"
                  href="https://app.impulsasuite.com"
                  rel="noopener"
                  target="_blank"
                >
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>CRM</strong>
                  </span>
                </a>
                <a
                  className="nd-item"
                  href="https://app.sistemaimpulsa.com/"
                  rel="noopener"
                  target="_blank"
                >
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>SAC</strong>
                  </span>
                </a>
                <a className="nd-item" href="#">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Click</strong>
                  </span>
                </a>
                <a className="nd-item" href="#">
                  <span className="nd-arrow">›</span>
                  <span>
                    <strong>Unidos</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="country-selector" id="countrySel">
            <span style={{ fontSize: "1.05rem" }}>🌎</span>
            <span>LATAM</span>
            <svg
              className="cs-caret"
              style={
                {
                  stroke: "var(--muted)",
                  strokeWidth: "2.5",
                  fill: "none",
                  width: "12px",
                  height: "12px",
                } as CSSProperties
              }
            >
              <path d="M3 6l3 3 3-3" />
            </svg>
            <div className="cs-menu" id="csMenu">
              <a className="active" href="#">
                <span className="cs-fl">🌎</span> LATAM{" "}
                <svg className="cs-chk" viewBox="0 0 24 24">
                  <path d="M5 12l5 5 9-11" />
                </svg>
              </a>
              <a href="/chile">
                <span className="cs-fl">🇨🇱</span> Chile
              </a>
              <a href="/mexico">
                <span className="cs-fl">🇲🇽</span> México
              </a>
              <a href="/colombia">
                <span className="cs-fl">🇨🇴</span> Colombia
              </a>
              <a href="/peru">
                <span className="cs-fl">🇵🇪</span> Perú
              </a>
            </div>
          </div>
        </div>
        <div className="nav-right">
          <a className="nav-cta" href="#contacto">
            Agenda tu demo
          </a>
          <button
            className="nav-burger"
            id="navBurger"
            aria-label="Abrir menú"
            aria-expanded={mobileMenuOpen}
            aria-controls="navLinks"
            ref={mobileMenuButton}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}

function ImportedHeaderDigitalizaTuProcesoComercial() {
  return (
    <header className="hero relative">
      <div className="absolute [background:radial-gradient(ellipse_70%_60%_at_78%_12%,rgba(7,168,166,.16)_0%,transparent_55%),radial-gradient(ellipse_55%_50%_at_8%_30%,rgba(53,120,170,.12)_0%,transparent_55%),linear-gradient(180deg,var(--teal-soft)_0%,#fff_58%)] [inset:0] [z-index:-2]" />
      <div className="hero-grid-overlay absolute [-webkit-mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000,transparent_75%)] [background-image:linear-gradient(rgba(5,139,138,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(5,139,138,.05)_1px,transparent_1px)] [background-size:46px_46px] [inset:0] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000,transparent_75%)] [z-index:-1]" />
      <div
        className={
          "\x63ontainer hero-grid items-center grid relative [max-width:var(--max)]"
        }
      >
        <div className="reveal in">
          <span className="pill items-center rounded-[999px] inline-flex gap-[9px] [backdrop-filter:blur(8px)] [background:rgba(255,255,255,.75)] [border:1px_solid_var(--teal-light)] [color:var(--teal-dark)] [font-size:.84rem] [font-weight:600]">
            <span className="rounded-[50%] grid h-[22px] place-items-center w-[22px] [background:var(--grad-brand)] [color:#fff] [font-size:.7rem]">
              🌎
            </span>{" "}
            Hecho para toda Latinoamérica
          </span>
          <h1 className="[color:var(--text-dark)] [font-size:clamp(2.3rem,5.2vw,3.7rem)] [font-weight:800] [letter-spacing:-.02em] [line-height:1.05]">
            Digitaliza tu{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              proceso comercial
            </span>{" "}
            de punta a punta.
          </h1>
          <p className="lead max-w-[540px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            CRM Comercial, WhatsApp Multiagente con IA, Email Marketing — la
            suite todo-en-uno que usan más de 500 empresas en Latinoamérica para
            vender más y ordenar su operación.
          </p>
          <div className="hero-ctas flex flex-wrap [@media(max-width:760px)]:flex-col [@media(max-width:760px)]:[width:100%]">
            <a
              className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-size:1.04rem] [font-weight:600] [@media(max-width:760px)]:justify-center"
              href="#contacto"
            >
              Agenda tu demo{" "}
              <svg className="h-[18px] w-[18px]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
            <div className="greview items-center rounded-[13px] inline-flex gap-[11px] [background:#fff] [border:1px_solid_var(--gray-200)] [@media(max-width:760px)]:justify-center [@media(max-width:760px)]:[width:auto]">
              <svg
                className="g h-[24px] w-[24px] [flex-shrink:0]"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#4285F4"
                  d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.3-4.9 3.3-7.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.3 1.1-3.7 1.1-2.8 0-5.2-1.9-6.1-4.5H2.2v2.8A11 11 0 0 0 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.9 14.2a6.6 6.6 0 0 1 0-4.2V7.2H2.2a11 11 0 0 0 0 9.8z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.4c1.6 0 3 .5 4.1 1.6l3.1-3.1A11 11 0 0 0 2.2 7.2L5.9 10c.9-2.6 3.3-4.6 6.1-4.6z"
                />
              </svg>
              <div className="rv flex flex-col [line-height:1.05]">
                <div className="rt items-center flex gap-[6px]">
                  <span className="score [color:var(--text-dark)] [font-size:1.04rem] [font-weight:800]">
                    4,8
                  </span>
                  <span className="inline-flex [gap:1px]">
                    <svg className="h-[14px] w-[14px] [fill:#FBBC05]">
                      <use {...({ href: "#i-star" } as any)} />
                    </svg>
                    <svg className="h-[14px] w-[14px] [fill:#FBBC05]">
                      <use {...({ href: "#i-star" } as any)} />
                    </svg>
                    <svg className="h-[14px] w-[14px] [fill:#FBBC05]">
                      <use {...({ href: "#i-star" } as any)} />
                    </svg>
                    <svg className="h-[14px] w-[14px] [fill:#FBBC05]">
                      <use {...({ href: "#i-star" } as any)} />
                    </svg>
                    <svg className="h-[14px] w-[14px] [fill:#FBBC05]">
                      <use {...({ href: "#i-star" } as any)} />
                    </svg>
                  </span>
                </div>
                <span className="cap [color:var(--muted)] [font-size:.72rem]">
                  Reseñas de Google
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="hero-visual reveal in relative [@media(max-width:760px)]:items-stretch [@media(max-width:760px)]:flex [@media(max-width:760px)]:flex-col [@media(max-width:760px)]:gap-[14px]"
          data-site-import-responsive="133"
        >
          <div className="absolute [background:radial-gradient(circle_at_55%_45%,rgba(7,168,166,.22),transparent_65%)] [filter:blur(40px)] [inset:-6%_0] [z-index:0]" />
          <div
            className="app-mock relative [background:#fff] [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1] [@media(max-width:760px)]:[overflow:hidden] [@media(max-width:767px)]:block! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:[zoom:0.406818]!"
            role="img"
            aria-label="Panel de IMPULSA Suite: pipeline de ventas, métricas y WhatsApp Multiagente con IA"
            data-site-import-responsive="135"
          >
            <div className="app-bar items-center flex gap-[12px] [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)]">
              <div className="flex gap-[6px]">
                <i className="rounded-[50%] block h-[11px] w-[11px] [background:#ff5f57]" />
                <i className="rounded-[50%] block h-[11px] w-[11px] [background:#febc2e]" />
                <i className="rounded-[50%] block h-[11px] w-[11px] [background:#28c840]" />
              </div>
              <div className="app-url items-center rounded-[8px] flex flex-1 gap-[8px] max-w-[280px] [background:#fff] [border:1px_solid_var(--gray-200)] [color:var(--muted)] [font-size:.74rem]">
                <svg
                  className="fill-none h-[12px] w-[12px] [stroke:var(--teal)] [stroke-width:2]"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
                </svg>{" "}
                app.impulsasuite.com
              </div>
            </div>
            <div className="grid grid-cols-[54px_1fr] min-h-[340px]">
              <div className="app-side items-center flex flex-col gap-[7px] [background:var(--teal-deep)]">
                <div className="on rounded-[9px] grid h-[32px] place-items-center w-[32px] [background:rgba(255,255,255,.16)] [color:#fff] [transition:.2s]">
                  <svg
                    className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:1.9]"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3.5" y="3" width="5" height="11" rx="1.5" />
                    <rect x="9.5" y="3" width="5" height="7" rx="1.5" />
                    <rect x="15.5" y="3" width="5" height="14" rx="1.5" />
                  </svg>
                </div>
                <div className="rounded-[9px] grid h-[32px] place-items-center w-[32px] [color:rgba(255,255,255,.6)] [transition:.2s]">
                  <svg
                    className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:1.9]"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
                  </svg>
                </div>
                <div className="rounded-[9px] grid h-[32px] place-items-center w-[32px] [color:rgba(255,255,255,.6)] [transition:.2s]">
                  <svg
                    className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:1.9]"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </div>
                <div className="rounded-[9px] grid h-[32px] place-items-center w-[32px] [color:rgba(255,255,255,.6)] [transition:.2s]">
                  <svg
                    className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:1.9]"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 3v18h18" />
                    <path d="M7 14l3-4 3 3 4-6" />
                  </svg>
                </div>
                <div className="rounded-[9px] grid h-[32px] place-items-center w-[32px] [color:rgba(255,255,255,.6)] [transition:.2s]">
                  <svg
                    className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:1.9]"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                </div>
              </div>
              <div className="app-main [background:linear-gradient(180deg,#fff,var(--gray-50))]">
                <div className="app-head items-center flex justify-between">
                  <h5 className="[color:var(--text-dark)] [font-size:.92rem] [font-weight:700]">
                    Pipeline comercial
                  </h5>
                  <span className="tag rounded-[999px] uppercase [background:var(--teal-soft)] [color:var(--teal-dark)] [font-size:.66rem] [font-weight:700] [letter-spacing:.06em]">
                    En vivo
                  </span>
                </div>
                <div className="kpis grid gap-[9px] grid-cols-[repeat(3,1fr)]">
                  <div className="kpi rounded-[11px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="k [color:var(--text-dark)] [font-size:1.18rem] [font-weight:800] [line-height:1]">
                      $48,2M
                    </div>
                    <div className="l uppercase [color:var(--muted)] [font-size:.6rem] [letter-spacing:.04em]">
                      Pipeline
                    </div>
                  </div>
                  <div className="kpi rounded-[11px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="k up [color:var(--teal)] [font-size:1.18rem] [font-weight:800] [line-height:1]">
                      +38%
                    </div>
                    <div className="l uppercase [color:var(--muted)] [font-size:.6rem] [letter-spacing:.04em]">
                      Leads mes
                    </div>
                  </div>
                  <div className="kpi rounded-[11px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="k [color:var(--text-dark)] [font-size:1.18rem] [font-weight:800] [line-height:1]">
                      24
                    </div>
                    <div className="l uppercase [color:var(--muted)] [font-size:.6rem] [letter-spacing:.04em]">
                      Por cerrar
                    </div>
                  </div>
                </div>
                <div className="grid gap-[9px] grid-cols-[repeat(3,1fr)]">
                  <div className="pcol rounded-[11px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="ph items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.62rem] [font-weight:700] [letter-spacing:.04em]">
                      Contactado{" "}
                      <b className="rounded-[999px] [background:var(--teal)] [color:#fff] [font-size:.58rem]">
                        8
                      </b>
                    </div>
                    <div className="deal rounded-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.66rem] [font-weight:600] [overflow:hidden]">
                        Constructora Andes
                      </div>
                      <div className="dm items-center flex justify-between">
                        <span className="dv [color:var(--teal-dark)] [font-size:.64rem] [font-weight:700]">
                          $4,2M
                        </span>
                        <span className="av rounded-[50%] grid h-[15px] place-items-center w-[15px] [background:var(--grad-brand)] [color:#fff] [font-size:.5rem] [font-weight:700]">
                          M
                        </span>
                      </div>
                      <div className="bar rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--grad-brand)] [height:100%] w-[35%]" />
                      </div>
                    </div>
                    <div className="deal rounded-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.66rem] [font-weight:600] [overflow:hidden]">
                        Viña del Mar SpA
                      </div>
                      <div className="dm items-center flex justify-between">
                        <span className="dv [color:var(--teal-dark)] [font-size:.64rem] [font-weight:700]">
                          $2,8M
                        </span>
                        <span className="av rounded-[50%] grid h-[15px] place-items-center w-[15px] [background:var(--grad-brand)] [color:#fff] [font-size:.5rem] [font-weight:700]">
                          R
                        </span>
                      </div>
                      <div className="bar rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--grad-brand)] [height:100%] w-[30%]" />
                      </div>
                    </div>
                    <div className="deal rounded-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.66rem] [font-weight:600] [overflow:hidden]">
                        Retail Sur Ltda
                      </div>
                      <div className="dm items-center flex justify-between">
                        <span className="dv [color:var(--teal-dark)] [font-size:.64rem] [font-weight:700]">
                          $1,9M
                        </span>
                        <span className="av rounded-[50%] grid h-[15px] place-items-center w-[15px] [background:var(--grad-brand)] [color:#fff] [font-size:.5rem] [font-weight:700]">
                          C
                        </span>
                      </div>
                      <div className="bar rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--grad-brand)] [height:100%] [width:25%]" />
                      </div>
                    </div>
                  </div>
                  <div className="pcol rounded-[11px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="ph items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.62rem] [font-weight:700] [letter-spacing:.04em]">
                      Propuesta{" "}
                      <b className="rounded-[999px] [background:var(--blue)] [color:#fff] [font-size:.58rem]">
                        5
                      </b>
                    </div>
                    <div className="deal rounded-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.66rem] [font-weight:600] [overflow:hidden]">
                        Minera Atacama
                      </div>
                      <div className="dm items-center flex justify-between">
                        <span className="dv [color:var(--teal-dark)] [font-size:.64rem] [font-weight:700]">
                          $12,5M
                        </span>
                        <span className="av rounded-[50%] grid h-[15px] place-items-center w-[15px] [background:var(--grad-brand)] [color:#fff] [font-size:.5rem] [font-weight:700]">
                          J
                        </span>
                      </div>
                      <div className="bar rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--grad-brand)] [height:100%] w-[70%]" />
                      </div>
                    </div>
                    <div className="deal rounded-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.66rem] [font-weight:600] [overflow:hidden]">
                        Salud Integral
                      </div>
                      <div className="dm items-center flex justify-between">
                        <span className="dv [color:var(--teal-dark)] [font-size:.64rem] [font-weight:700]">
                          $6,4M
                        </span>
                        <span className="av rounded-[50%] grid h-[15px] place-items-center w-[15px] [background:var(--grad-brand)] [color:#fff] [font-size:.5rem] [font-weight:700]">
                          P
                        </span>
                      </div>
                      <div className="bar rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--grad-brand)] [height:100%] w-[65%]" />
                      </div>
                    </div>
                  </div>
                  <div className="pcol rounded-[11px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="ph items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.62rem] [font-weight:700] [letter-spacing:.04em]">
                      Ganado{" "}
                      <b className="rounded-[999px] [background:var(--mustard)] [color:#fff] [font-size:.58rem]">
                        11
                      </b>
                    </div>
                    <div className="deal rounded-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.66rem] [font-weight:600] [overflow:hidden]">
                        AgroExport Bío Bío
                      </div>
                      <div className="dm items-center flex justify-between">
                        <span className="dv [color:var(--teal-dark)] [font-size:.64rem] [font-weight:700]">
                          $9,1M
                        </span>
                        <span className="av rounded-[50%] grid h-[15px] place-items-center w-[15px] [background:var(--grad-brand)] [color:#fff] [font-size:.5rem] [font-weight:700]">
                          F
                        </span>
                      </div>
                      <div className="bar rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--grad-brand)] [height:100%] [width:100%]" />
                      </div>
                    </div>
                    <div className="deal rounded-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.66rem] [font-weight:600] [overflow:hidden]">
                        Tech Pyme Chile
                      </div>
                      <div className="dm items-center flex justify-between">
                        <span className="dv [color:var(--teal-dark)] [font-size:.64rem] [font-weight:700]">
                          $3,3M
                        </span>
                        <span className="av rounded-[50%] grid h-[15px] place-items-center w-[15px] [background:var(--grad-brand)] [color:#fff] [font-size:.5rem] [font-weight:700]">
                          N
                        </span>
                      </div>
                      <div className="bar rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--grad-brand)] [height:100%] [width:100%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="metric-chip items-center rounded-[13px] gap-[11px] absolute top-[9%] [animation:floaty_8s_ease-in-out_infinite] [animation-delay:-4s]! [background:#fff] [border:1px_solid_var(--gray-100)] [bottom:auto] [right:auto] [z-index:3]">
            <div className="rounded-[10px] grid h-[34px] place-items-center w-[34px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg
                className="fill-none h-[18px] w-[18px] [stroke:currentColor] [stroke-width:2.2]"
                viewBox="0 0 24 24"
              >
                <path d="M3 17l6-6 4 4 8-8" />
                <path d="M21 7v6h-6" />
              </svg>
            </div>
            <div>
              <div className="mc-k [color:var(--text-dark)] [font-size:1.05rem] [font-weight:800] [line-height:1]">
                2.8x
              </div>
              <div className="mc-l [color:var(--muted)] [font-size:.62rem]">
                velocidad de atención
              </div>
            </div>
          </div>
          <div className="wa-stack bottom-[7%] flex-col gap-[10px] absolute [animation:floaty_8s_ease-in-out_infinite] [left:auto] [top:auto] [z-index:5]">
            <div className="hero-chan items-center self-stretch rounded-[14px] flex gap-[11px] justify-center static [background:#fff] [border:1px_solid_var(--gray-100)]">
              <div className="ch-logos flex gap-[7px]">
                <img
                  width={150}
                  height={150}
                  src="/site-assets/52386ed6523124ad.png"
                  alt="WhatsApp"
                  data-site-import-svg-default-fit="contain"
                />
                <img
                  width={150}
                  height={150}
                  src="/site-assets/47d981e7856f60ab.png"
                  alt="Instagram"
                  data-site-import-svg-default-fit="contain"
                />
                <img
                  width={150}
                  height={150}
                  src="/site-assets/59193c51fce7c2a1.png"
                  alt="Facebook"
                  data-site-import-svg-default-fit="contain"
                />
              </div>
              <div className="ch-tx [color:var(--text-dark)] [font-size:.74rem] [font-weight:700] [line-height:1.12]">
                3 canales
                <small className="block [color:var(--muted)] [font-size:.6rem] [font-weight:400]">
                  en una bandeja
                </small>
              </div>
            </div>
            <div className="wa-card rounded-[16px] bottom-[10px] static [animation:none] [background:#fff] [border:1px_solid_var(--gray-100)] [overflow:hidden] [z-index:5]">
              <div className="wa-top items-center flex gap-[9px] [background:#075E54] [color:#fff]">
                <span className="rounded-[50%] grid h-[27px] place-items-center w-[27px] [background:rgba(255,255,255,.2)] [flex-shrink:0]">
                  <svg
                    className="fill-none h-[16px] w-[16px] [flex-shrink:0] [stroke:#fff] [stroke-width:1.8]"
                    viewBox="0 0 24 24"
                  >
                    <rect x="4" y="8" width="16" height="11" rx="3" />
                    <path d="M12 8V4.5" />
                    <circle cx="12" cy="3" r="1.2" />
                    <circle cx="9.5" cy="13" r="1.1" />
                    <circle cx="14.5" cy="13" r="1.1" />
                    <path d="M9.5 16.4h5" />
                  </svg>
                </span>
                <div className="wn flex-1 [font-size:.72rem] [font-weight:600] [line-height:1.1]">
                  WhatsApp Multiagente
                  <small className="block [color:rgba(255,255,255,.7)] [font-size:.58rem] [font-weight:400]">
                    BOT + 3 agentes · en línea
                  </small>
                </div>
                <svg
                  className="wa-logo rounded-[50%] h-[17px] w-[17px] [background:#fff] [fill:#25D366] [flex-shrink:0]"
                  viewBox="0 0 24 24"
                >
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24z" />
                </svg>
              </div>
              <div className="wa-body flex flex-col gap-[7px] [background:#ECE5DD]">
                <div className="bub in self-start rounded-[10px] [background:#fff] [border-top-left-radius:3px]! [color:var(--text-dark)] [font-size:.64rem] [line-height:1.35] [max-width:80%]">
                  Hola, ¿tienen disponibilidad para 50 licencias?
                  <span className="t block text-right [color:var(--muted)] [font-size:.5rem] [line-height:1]">
                    10:24
                  </span>
                </div>
                <div className="bub bot self-start rounded-[10px] [background:#fff] [border:1px_solid_var(--gray-200)] [color:#0d2624] [font-size:.64rem] [line-height:1.35] [max-width:80%]">
                  <b className="items-center inline-flex gap-[4px] uppercase [color:var(--blue)] [font-size:.56rem] [letter-spacing:.04em]">
                    <svg
                      className="fill-none h-[9px] w-[9px] [stroke:currentColor] [stroke-width:2]"
                      viewBox="0 0 24 24"
                    >
                      <rect x="4" y="8" width="16" height="11" rx="3" />
                      <path d="M12 8V4.5" />
                      <circle cx="12" cy="3" r="1.2" />
                    </svg>{" "}
                    BOT
                  </b>{" "}
                  ¡Hola! 🤖 Te conecto con un ejecutivo ahora.
                  <span className="t block text-right [color:var(--muted)] [font-size:.5rem] [line-height:1]">
                    10:24
                  </span>
                </div>
                <div className="bub ai self-start rounded-[10px] [background:linear-gradient(120deg,#fff,var(--teal-soft))] [border:1px_solid_var(--teal-light)] [color:var(--teal-deep)] [font-size:.64rem] [font-weight:500] [line-height:1.35] [max-width:80%]">
                  <b className="items-center inline-flex gap-[4px] uppercase [color:var(--teal)] [font-size:.56rem] [letter-spacing:.04em]">
                    <svg
                      className="w-[9px] h-[9px] fill-none"
                      style={
                        {
                          stroke: "currentcolor",
                          strokeWidth: "2.4",
                        } as CSSProperties
                      }
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                    </svg>{" "}
                    IA
                  </b>{" "}
                  Sugerencia: ofrecer plan Empresa + agendar demo.
                </div>
                <div className="bub out self-end rounded-[10px] [background:#DCF8C6] [border-top-right-radius:3px]! [color:#0d2624] [font-size:.64rem] [line-height:1.35] [max-width:80%]">
                  ¡Claro! Te agendo una demo para mañana 👌
                  <span className="t block text-right [color:#4a8a5a] [font-size:.5rem] [line-height:1]">
                    10:25 ✓✓
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImportedSection500EmpresasEn12() {
  return (
    <section
      className="section clients [background:linear-gradient(180deg,#fff_0%,var(--gray-50)_34%,var(--gray-50)_100%)] [overflow:hidden]"
      id="clientes"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <h2 className="[color:var(--text-dark)] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              +500 empresas en 12 países
            </span>{" "}
            ya operan con IMPULSA Suite.
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Desde grandes corporaciones hasta pymes en crecimiento
          </p>
        </div>
      </div>
      <div className="marquee reveal in relative [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-row items-center flex [gap:0] [width:max-content]">
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇲🇽
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt="DICOM"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt="Satarem"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt="Tumi"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt="Kubos"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇲🇽
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt="Fundación Educa"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt="DAFO Vehicle"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt="Ciprecon"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇲🇽
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt="DICOM"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt="Satarem"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt="Tumi"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt="Kubos"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇲🇽
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt="Fundación Educa"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt="DAFO Vehicle"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt="Ciprecon"
            />
          </div>
        </div>
        <div className="marquee-row r2 items-center flex [gap:0] [width:max-content]">
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇲🇽
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt="Inovatec 3D"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt="Wefuel"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt="CES"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt="OsteoPerú"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt="Figarantías"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt="Alvic"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇲🇽
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt="Inovatec 3D"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt="Wefuel"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt="CES"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt="OsteoPerú"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇴
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt="Figarantías"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇨🇱
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <span className="left-[2px] absolute [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.25))] [font-size:1.05rem] [line-height:1] [top:0] [z-index:3]">
              🇵🇪
            </span>
            <img
              className="max-h-[48px] [transition:filter_.25s,opacity_.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt="Alvic"
            />
          </div>
        </div>
      </div>
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="partners-in reveal in [border-top:1px_solid_var(--gray-200)]">
          <p className="partners-label text-center uppercase [color:var(--muted)] [font-size:.78rem] [font-weight:600] [letter-spacing:.12em]">
            Aliados estratégicos
          </p>
          <div className="partners-row items-center flex flex-wrap gap-[clamp(28px,5vw,64px)] justify-center max-w-[860px]">
            <img
              className="plogo [transition:opacity_.25s,transform_.25s,filter_.25s]"
              width={3840}
              height={939}
              src="/site-assets/f6a7137175d9f515.png"
              alt="Entel Empresas"
            />
            <img
              className="plogo mix-blend-multiply [transition:opacity_.25s,transform_.25s,filter_.25s]"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="plogo [transition:opacity_.25s,transform_.25s,filter_.25s]"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div className="pmeta items-center flex gap-[9px] [transition:opacity_.25s,transform_.25s]">
              <img
                width={150}
                height={150}
                src="/site-assets/9516a0e97978bd72.png"
                alt="Meta"
                data-site-import-svg-default-fit="contain"
              />
              <div className="pm-tx flex flex-col [line-height:1.05]">
                <strong className="[color:var(--ink)] [font-size:.98rem] [font-weight:700]">
                  Meta
                </strong>
                <small className="[color:var(--muted)] [font-size:.66rem] [font-weight:500]">
                  Business Partner
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionElCicloComercialCompleto() {
  return (
    <section
      className="section [background:linear-gradient(180deg,var(--gray-50)_0%,#fff_16%,#fff_58%,var(--gray-50)_100%)]"
      id="modulos"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            ¿Qué solucionamos?
          </span>
          <h2 className="[color:var(--text-dark)] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            El ciclo comercial completo, en{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              6 módulos integrados
            </span>
            .
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Desde que un prospecto te conoce hasta que se convierte en cliente
            recurrente — todo conectado en una sola plataforma.
          </p>
        </div>
        <div className="mod-grid grid gap-[22px]">
          <div
            className={
              "mod-card reveal in [cursor:pointer] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:600px)]:text-center"
            }
            role="button"
            tabIndex={0}
          >
            <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
              <svg className="fill-none h-[27px] relative w-[27px] [stroke:#fff] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_.35s] [z-index:1]">
                <use {...({ href: "#i-target" } as any)} />
              </svg>
            </div>
            <div className="num [color:var(--teal)] [font-size:.8rem] [font-weight:800] [letter-spacing:.1em]">
              01 · PROSPECCIÓN
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.16rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Capta más leads
            </h3>
            <p className="[color:var(--text)] [font-size:.94rem]">
              Reúne leads de tu web, landing pages, formularios y campañas —
              centralizados y con atribución de origen.
            </p>
            <span className="mod-link items-center inline-flex gap-[5px] [color:var(--teal-dark)] [font-size:.82rem] [font-weight:600] [transition:opacity_.3s,transform_.3s]">
              Ver IMPULSA SAC{" "}
              <svg
                className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.4]"
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </div>
          <div
            className={
              "mod-card reveal in [cursor:pointer] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:600px)]:text-center"
            }
            role="button"
            tabIndex={0}
          >
            <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
              <svg className="fill h-[27px] relative stroke-none w-[27px] [fill:#fff] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_.35s] [z-index:1]">
                <use {...({ href: "#i-wa" } as any)} />
              </svg>
            </div>
            <div className="num [color:var(--teal)] [font-size:.8rem] [font-weight:800] [letter-spacing:.1em]">
              02 · CONVERSACIÓN
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.16rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Atiende en un solo lugar
            </h3>
            <p className="[color:var(--text)] [font-size:.94rem]">
              WhatsApp Multiagente con IA, Facebook e Instagram en una bandeja
              unificada para todo el equipo.
            </p>
            <span className="mod-link items-center inline-flex gap-[5px] [color:var(--teal-dark)] [font-size:.82rem] [font-weight:600] [transition:opacity_.3s,transform_.3s]">
              Ver IMPULSA SAC{" "}
              <svg
                className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.4]"
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </div>
          <div
            className={
              "mod-card reveal in [cursor:pointer] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:600px)]:text-center"
            }
            role="button"
            tabIndex={0}
          >
            <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
              <svg className="fill-none h-[27px] relative w-[27px] [stroke:#fff] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_.35s] [z-index:1]">
                <use {...({ href: "#i-dollar" } as any)} />
              </svg>
            </div>
            <div className="num [color:var(--teal)] [font-size:.8rem] [font-weight:800] [letter-spacing:.1em]">
              03 · VENTAS
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.16rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Cierra más rápido
            </h3>
            <p className="[color:var(--text)] [font-size:.94rem]">
              Pipeline visual, cotizaciones y seguimiento sin perder ninguna
              oportunidad en el camino.
            </p>
            <span className="mod-link items-center inline-flex gap-[5px] [color:var(--teal-dark)] [font-size:.82rem] [font-weight:600] [transition:opacity_.3s,transform_.3s]">
              Ver IMPULSA CRM{" "}
              <svg
                className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.4]"
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </div>
          <div
            className={
              "mod-card reveal in [cursor:pointer] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:600px)]:text-center"
            }
            role="button"
            tabIndex={0}
          >
            <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
              <svg className="fill-none h-[27px] relative w-[27px] [stroke:#fff] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_.35s] [z-index:1]">
                <use {...({ href: "#i-headset" } as any)} />
              </svg>
            </div>
            <div className="num [color:var(--teal)] [font-size:.8rem] [font-weight:800] [letter-spacing:.1em]">
              04 · POSVENTA
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.16rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Fideliza y crece
            </h3>
            <p className="[color:var(--text)] [font-size:.94rem]">
              Tickets, encuestas de satisfacción y gestión de cuentas activas
              para crecer en valor por cliente.
            </p>
            <span className="mod-link items-center inline-flex gap-[5px] [color:var(--teal-dark)] [font-size:.82rem] [font-weight:600] [transition:opacity_.3s,transform_.3s]">
              Ver IMPULSA CRM{" "}
              <svg
                className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.4]"
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </div>
          <div
            className={
              "mod-card reveal in [cursor:pointer] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:600px)]:text-center"
            }
            role="button"
            tabIndex={0}
          >
            <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
              <svg className="fill-none h-[27px] relative w-[27px] [stroke:#fff] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_.35s] [z-index:1]">
                <use {...({ href: "#i-mail" } as any)} />
              </svg>
            </div>
            <div className="num [color:var(--teal)] [font-size:.8rem] [font-weight:800] [letter-spacing:.1em]">
              05 · MARKETING
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.16rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Nutre a tus contactos
            </h3>
            <p className="[color:var(--text)] [font-size:.94rem]">
              Mailings, landing pages y formularios integrados al CRM — sin
              saltar entre cinco herramientas.
            </p>
            <span className="mod-link items-center inline-flex gap-[5px] [color:var(--teal-dark)] [font-size:.82rem] [font-weight:600] [transition:opacity_.3s,transform_.3s]">
              Ver IMPULSA Click{" "}
              <svg
                className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.4]"
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </div>
          <div
            className={
              "mod-card reveal in [cursor:pointer] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:600px)]:text-center"
            }
            role="button"
            tabIndex={0}
          >
            <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
              <svg className="fill-none h-[27px] relative w-[27px] [stroke:#fff] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_.35s] [z-index:1]">
                <use {...({ href: "#i-chart" } as any)} />
              </svg>
            </div>
            <div className="num [color:var(--teal)] [font-size:.8rem] [font-weight:800] [letter-spacing:.1em]">
              06 · ANALÍTICA
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.16rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Decide con datos
            </h3>
            <p className="[color:var(--text)] [font-size:.94rem]">
              Dashboards en tiempo real con leads por canal, conversión por
              etapa, pipeline y ROI.
            </p>
            <span className="mod-link items-center inline-flex gap-[5px] [color:var(--teal-dark)] [font-size:.82rem] [font-weight:600] [transition:opacity_.3s,transform_.3s]">
              Ver IMPULSA CRM{" "}
              <svg
                className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.4]"
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDigitalizarTuProcesoComercial() {
  return (
    <section className="section crmi [background:var(--gray-50)]">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            Resultados con IMPULSA
          </span>
          <h2 className="[color:var(--text-dark)] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            Digitalizar tu proceso comercial{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              se nota en los números
            </span>
            .
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Centralizar conversaciones, ventas y seguimiento en un solo CRM
            ordena al equipo, acelera las respuestas y cierra más negocios.
          </p>
        </div>
        <div className="crmi-grid items-stretch grid gap-[26px]">
          <div className="crmi-cmp reveal in rounded-[20px] [background:#fff] [border:1px_solid_var(--gray-100)]">
            <h3 className="[color:var(--text-dark)] [font-size:1.05rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Antes vs. con IMPULSA
            </h3>
            <p className="sub [color:var(--muted)] [font-size:.84rem]">
              Comparativa típica de un equipo comercial al adoptar el CRM
            </p>
            <div className="crmi-leg flex gap-[16px] [color:var(--text-dark)] [font-size:.76rem] [font-weight:600]">
              <span className="items-center inline-flex gap-[7px]">
                <i className="a rounded-[4px] block h-[13px] w-[13px] [background:var(--gray-300)]" />{" "}
                Antes (planillas y chats sueltos)
              </span>
              <span className="items-center inline-flex gap-[7px]">
                <i className="b rounded-[4px] block h-[13px] w-[13px] [background:linear-gradient(90deg,var(--teal),var(--teal-bright))]" />{" "}
                Con IMPULSA
              </span>
            </div>
            <div className="crmi-row">
              <div className="lab [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]">
                Leads con seguimiento
              </div>
              <div className="crmi-pair a items-center flex gap-[9px]">
                <span className="tg [color:var(--muted)] [flex-shrink:0]">
                  Antes
                </span>
                <div
                  className="a rounded-[8px] flex-1 h-[15px] [background:var(--gray-100)] [overflow:hidden]"
                  style={{ "--w": "45%" } as CSSProperties}
                >
                  <i className="rounded-[8px] block [background:var(--gray-300)] [height:100%] [width:var(--w)]" />
                </div>
                <span className="vl text-right [color:var(--text-dark)] [flex-shrink:0] [font-size:.8rem] [font-weight:800]">
                  45%
                </span>
              </div>
              <div className="crmi-pair b items-center flex gap-[9px]">
                <span className="tg [color:var(--muted)] [flex-shrink:0]">
                  Con IMPULSA
                </span>
                <div
                  className="b rounded-[8px] flex-1 h-[15px] [background:var(--gray-100)] [overflow:hidden]"
                  style={{ "--w": "100%" } as CSSProperties}
                >
                  <i className="rounded-[8px] block [background:linear-gradient(90deg,var(--teal),var(--teal-bright))] [height:100%] [width:var(--w)]" />
                </div>
                <span className="vl text-right [color:var(--teal)] [flex-shrink:0] [font-size:.8rem] [font-weight:800]">
                  100%
                </span>
              </div>
            </div>
            <div className="crmi-row">
              <div className="lab [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]">
                Velocidad de cierre
              </div>
              <div className="crmi-pair a items-center flex gap-[9px]">
                <span className="tg [color:var(--muted)] [flex-shrink:0]">
                  Antes
                </span>
                <div
                  className="a rounded-[8px] flex-1 h-[15px] [background:var(--gray-100)] [overflow:hidden]"
                  style={{ "--w": "33%" } as CSSProperties}
                >
                  <i className="rounded-[8px] block [background:var(--gray-300)] [height:100%] [width:var(--w)]" />
                </div>
                <span className="vl text-right [color:var(--text-dark)] [flex-shrink:0] [font-size:.8rem] [font-weight:800]">
                  1x
                </span>
              </div>
              <div className="crmi-pair b items-center flex gap-[9px]">
                <span className="tg [color:var(--muted)] [flex-shrink:0]">
                  Con IMPULSA
                </span>
                <div
                  className="b rounded-[8px] flex-1 h-[15px] [background:var(--gray-100)] [overflow:hidden]"
                  style={{ "--w": "100%" } as CSSProperties}
                >
                  <i className="rounded-[8px] block [background:linear-gradient(90deg,var(--teal),var(--teal-bright))] [height:100%] [width:var(--w)]" />
                </div>
                <span className="vl text-right [color:var(--teal)] [flex-shrink:0] [font-size:.8rem] [font-weight:800]">
                  3x
                </span>
              </div>
            </div>
            <div className="crmi-row">
              <div className="lab [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]">
                Trazabilidad del equipo
              </div>
              <div className="crmi-pair a items-center flex gap-[9px]">
                <span className="tg [color:var(--muted)] [flex-shrink:0]">
                  Antes
                </span>
                <div
                  className="a rounded-[8px] flex-1 h-[15px] [background:var(--gray-100)] [overflow:hidden]"
                  style={{ "--w": "30%" } as CSSProperties}
                >
                  <i className="rounded-[8px] block [background:var(--gray-300)] [height:100%] [width:var(--w)]" />
                </div>
                <span className="vl text-right [color:var(--text-dark)] [flex-shrink:0] [font-size:.8rem] [font-weight:800]">
                  30%
                </span>
              </div>
              <div className="crmi-pair b items-center flex gap-[9px]">
                <span className="tg [color:var(--muted)] [flex-shrink:0]">
                  Con IMPULSA
                </span>
                <div
                  className="b rounded-[8px] flex-1 h-[15px] [background:var(--gray-100)] [overflow:hidden]"
                  style={{ "--w": "100%" } as CSSProperties}
                >
                  <i className="rounded-[8px] block [background:linear-gradient(90deg,var(--teal),var(--teal-bright))] [height:100%] [width:var(--w)]" />
                </div>
                <span className="vl text-right [color:var(--teal)] [flex-shrink:0] [font-size:.8rem] [font-weight:800]">
                  100%
                </span>
              </div>
            </div>
          </div>
          <div className="crmi-stats grid gap-[16px]">
            <div className="crmi-stat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:600px)]:items-center [@media(max-width:600px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg className="fill-none h-[20px] w-[20px] [stroke:currentColor] [stroke-width:2]">
                  <use {...({ href: "#i-dollar" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-weight:800] [line-height:1]">
                +27%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Más ventas
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                al dar seguimiento a cada lead sin que se pierda ninguna
                oportunidad.
              </div>
            </div>
            <div className="crmi-stat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:600px)]:items-center [@media(max-width:600px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg className="fill-none h-[20px] w-[20px] [stroke:currentColor] [stroke-width:2]">
                  <use {...({ href: "#i-rocket" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-weight:800] [line-height:1]">
                +35%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Productividad
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                del equipo comercial al automatizar tareas repetitivas y
                seguimientos.
              </div>
            </div>
            <div className="crmi-stat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:600px)]:items-center [@media(max-width:600px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg className="fill-none h-[20px] w-[20px] [stroke:currentColor] [stroke-width:2]">
                  <use {...({ href: "#i-bolt" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-weight:800] [line-height:1]">
                −45%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Tiempo de respuesta
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                atención más rápida y consistente en todos los canales del
                negocio.
              </div>
            </div>
            <div className="crmi-stat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:600px)]:items-center [@media(max-width:600px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg className="fill-none h-[20px] w-[20px] [stroke:currentColor] [stroke-width:2]">
                  <use {...({ href: "#i-kanban" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-weight:800] [line-height:1]">
                100%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Orden y trazabilidad
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                cada conversación, tarea y venta queda registrada en un solo
                lugar.
              </div>
            </div>
          </div>
        </div>
        <p className="crmi-src text-center [color:var(--muted)] [font-size:.76rem]">
          Estimaciones basadas en benchmarks públicos de adopción de CRM y casos
          de clientes IMPULSA. Los resultados varían según industria y madurez
          comercial.
        </p>
      </div>
    </section>
  );
}

function ImportedSection3SolucionesDiseAdas() {
  return (
    <section
      className="section solutions [background:linear-gradient(180deg,var(--gray-50)_0%,#fff_100%)] [scroll-margin-top:90px]"
      id="soluciones"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            ¿Cómo lo hacemos?
          </span>
          <h2 className="[color:var(--text-dark)] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            3 soluciones diseñadas para{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              integrarse entre sí
            </span>
            .
          </h2>
        </div>
        <div
          className="feat reveal in items-center grid [border-radius:var(--r-xl)]"
          id="sol-crm"
        >
          <div className="feat-text">
            <img
              className="feat-logo"
              width={200}
              height={46}
              src="/site-assets/eb6498bed928886e.png"
              alt="IMPULSA CRM"
            />
            <span className="feat-tag items-center inline-flex gap-[8px] uppercase [color:var(--c)] [font-size:.76rem] [font-weight:700] [letter-spacing:.12em]">
              CRM Comercial
            </span>
            <h3 className="[color:var(--text-dark)] [font-size:clamp(1.5rem,2.7vw,2.05rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Optimiza tu gestión comercial y potencia tus ventas.
            </h3>
            <p className="max-w-[520px] [color:var(--text)] [font-size:1.02rem] [line-height:1.65]">
              Un pipeline visual donde ves cada oportunidad, su etapa y su
              responsable. Cotizaciones, tareas e historial completo en un solo
              lugar.
            </p>
            <ul className="feat-list flex flex-col gap-[12px] list-none">
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Pipeline configurable a tu proceso comercial
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Cotizaciones y propuestas integradas
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Indicadores de gestión en tiempo real
              </li>
            </ul>
            <a
              className="feat-cta items-center gap-[9px] [font-size:.96rem] [font-weight:600]"
              href="#contacto"
            >
              Conoce IMPULSA CRM{" "}
              <svg className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:2.2] [transition:transform_.2s]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
          </div>
          <div className="feat-visual" data-site-import-responsive="580">
            <div
              className="fmock relative [background:#fff] [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1] [@media(max-width:760px)]:[animation:none] [@media(max-width:767px)]:block! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:[width:440px]! [@media(max-width:767px)]:[zoom:0.813636]!"
              data-site-import-responsive="581"
            >
              <div className="fbar items-center flex gap-[10px] [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)]">
                <div className="d flex gap-[6px]">
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#ff5f57]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#febc2e]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#28c840]" />
                </div>
                <div className="u items-center rounded-[8px] flex flex-1 gap-[7px] max-w-[250px] [background:#fff] [border:1px_solid_var(--gray-200)] [color:var(--muted)] [font-size:.72rem]">
                  <svg className="fill-none h-[12px] w-[12px] [flex-shrink:0] [stroke:var(--c)] [stroke-width:2]">
                    <use {...({ href: "#i-kanban" } as any)} />
                  </svg>{" "}
                  app.impulsasuite.com/crm
                </div>
              </div>
              <div className="fbody h-[312px] relative [background:linear-gradient(180deg,#fff,var(--gray-50))] [overflow:hidden]">
                <div className="grid gap-[8px] grid-cols-[repeat(4,1fr)] [height:100%]">
                  <div className="crm-col rounded-[9px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.56rem] [font-weight:700] [letter-spacing:.02em]">
                      Brief{" "}
                      <b className="rounded-[999px] [background:var(--c)] [color:#fff] [font-size:.5rem]">
                        2
                      </b>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Constructora Andes
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        $4,2M
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--c)] [height:100%] w-[30%]" />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Retail Sur
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        $1,9M
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--c)] [height:100%] w-[22%]" />
                      </div>
                    </div>
                  </div>
                  <div className="crm-col rounded-[9px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.56rem] [font-weight:700] [letter-spacing:.02em]">
                      Elaboración{" "}
                      <b className="rounded-[999px] [background:var(--c)] [color:#fff] [font-size:.5rem]">
                        2
                      </b>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Viña del Mar
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        $2,8M
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--c)] [height:100%] w-[48%]" />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Salud Integral
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        $6,4M
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--c)] [height:100%] w-[55%]" />
                      </div>
                    </div>
                  </div>
                  <div className="crm-col rounded-[9px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.56rem] [font-weight:700] [letter-spacing:.02em]">
                      Revisión{" "}
                      <b className="rounded-[999px] [background:var(--c)] [color:#fff] [font-size:.5rem]">
                        1
                      </b>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Minera Atacama
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        $12,5M
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--c)] [height:100%] w-[78%]" />
                      </div>
                    </div>
                  </div>
                  <div className="crm-col rounded-[9px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.56rem] [font-weight:700] [letter-spacing:.02em]">
                      Cierre{" "}
                      <b className="rounded-[999px] [background:var(--c)] [color:#fff] [font-size:.5rem]">
                        2
                      </b>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        AgroExport
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        $9,1M
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--c)] [height:100%] [width:100%]" />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Tech Pyme
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        $3,3M
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i className="block [background:var(--c)] [height:100%] [width:100%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)] [z-index:3] top-[18px] right-[-14px]">
              <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                <svg className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2.2]">
                  <use {...({ href: "#i-star" } as any)} />
                </svg>
              </div>
              <div>
                <div className="k [color:var(--text-dark)] [font-weight:800] [line-height:1]">
                  13
                </div>
                <div className="l [color:var(--muted)] [font-size:.64rem]">
                  oportunidades abiertas
                </div>
              </div>
            </div>
            <div className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)] [z-index:3] bottom-[16px] left-[-16px]">
              <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                <svg className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2.2]">
                  <use {...({ href: "#i-bolt" } as any)} />
                </svg>
              </div>
              <div>
                <div className="k [color:var(--text-dark)] [font-weight:800] [line-height:1]">
                  $66,4M
                </div>
                <div className="l [color:var(--muted)] [font-size:.64rem]">
                  pipeline total
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="feat f-sac rev reveal in items-center grid [border-radius:var(--r-xl)]"
          id="sol-sac"
        >
          <div className="feat-text">
            <img
              className="feat-logo"
              width={200}
              height={45}
              src="/site-assets/1398d24835db656e.png"
              alt="IMPULSA SAC"
            />
            <span className="feat-tag items-center inline-flex gap-[8px] uppercase [color:var(--c)] [font-size:.76rem] [font-weight:700] [letter-spacing:.12em]">
              WhatsApp Multiagente + IA
            </span>
            <h3 className="[color:var(--text-dark)] [font-size:clamp(1.5rem,2.7vw,2.05rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Atiende a todos tus clientes desde una sola plataforma.
            </h3>
            <p className="max-w-[520px] [color:var(--text)] [font-size:1.02rem] [line-height:1.65]">
              Varios agentes en un mismo número, una bandeja unificada con
              Facebook e Instagram, y una IA contextual que responde y deriva
              conversaciones.
            </p>
            <ul className="feat-list flex flex-col gap-[12px] list-none">
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                1 número de WhatsApp, múltiples agentes
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                IA que contesta con tu estilo y clasifica
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Messenger e Instagram Direct integrados
              </li>
            </ul>
            <a
              className="feat-cta items-center gap-[9px] [font-size:.96rem] [font-weight:600]"
              href="/sachtml-039f14c87ea58b96"
            >
              Conoce IMPULSA SAC{" "}
              <svg className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:2.2] [transition:transform_.2s]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
          </div>
          <div className="feat-visual" data-site-import-responsive="675">
            <div
              className="fmock relative [background:#fff] [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1] [@media(max-width:760px)]:[animation:none] [@media(max-width:767px)]:block! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:[width:440px]! [@media(max-width:767px)]:[zoom:0.813636]!"
              data-site-import-responsive="676"
            >
              <div className="fbar items-center flex gap-[10px] [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)]">
                <div className="d flex gap-[6px]">
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#ff5f57]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#febc2e]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#28c840]" />
                </div>
                <div className="u items-center rounded-[8px] flex flex-1 gap-[7px] max-w-[250px] [background:#fff] [border:1px_solid_var(--gray-200)] [color:var(--muted)] [font-size:.72rem]">
                  <svg className="fill-none h-[12px] w-[12px] [flex-shrink:0] [stroke:var(--c)] [stroke-width:2]">
                    <use {...({ href: "#i-chat" } as any)} />
                  </svg>{" "}
                  Bandeja unificada · 3 agentes
                </div>
              </div>
              <div className="fbody h-[312px] relative [background:linear-gradient(180deg,#fff,var(--gray-50))] [overflow:hidden]">
                <div className="grid gap-[9px] grid-cols-[.82fr_1.18fr] [height:100%]">
                  <div className="sac-list rounded-[9px] flex flex-col gap-[5px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="sac-li on items-center rounded-[7px] flex gap-[8px] [background:color-mix(in_srgb,var(--c)_10%,#fff)]">
                      <span className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [background:var(--c)] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]">
                        JP
                      </span>
                      <div className="flex flex-1 flex-col gap-[4px] [min-width:0]">
                        <i className="rounded-[3px] block h-[5px] w-[65%] [background:var(--gray-200)]" />
                        <i className="rounded-[3px] block h-[5px] w-[88%] [background:var(--gray-100)]" />
                      </div>
                      <span className="sac-badge rounded-[999px] grid h-[15px] min-w-[15px] place-items-center [background:#ff3b30] [color:#fff] [flex-shrink:0] [font-size:.46rem] [font-weight:700]">
                        2
                      </span>
                    </div>
                    <div className="sac-li items-center rounded-[7px] flex gap-[8px]">
                      <span className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [background:var(--c)] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]">
                        MR
                      </span>
                      <div className="flex flex-1 flex-col gap-[4px] [min-width:0]">
                        <i className="rounded-[3px] block h-[5px] w-[65%] [background:var(--gray-200)]" />
                        <i className="rounded-[3px] block h-[5px] w-[88%] [background:var(--gray-100)]" />
                      </div>
                    </div>
                    <div className="sac-li items-center rounded-[7px] flex gap-[8px]">
                      <span className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [background:var(--c)] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]">
                        CL
                      </span>
                      <div className="flex flex-1 flex-col gap-[4px] [min-width:0]">
                        <i className="rounded-[3px] block h-[5px] w-[65%] [background:var(--gray-200)]" />
                        <i className="rounded-[3px] block h-[5px] w-[88%] [background:var(--gray-100)]" />
                      </div>
                      <span className="sac-badge rounded-[999px] grid h-[15px] min-w-[15px] place-items-center [background:#ff3b30] [color:#fff] [flex-shrink:0] [font-size:.46rem] [font-weight:700]">
                        1
                      </span>
                    </div>
                    <div className="sac-li items-center rounded-[7px] flex gap-[8px]">
                      <span className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [background:var(--c)] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]">
                        VS
                      </span>
                      <div className="flex flex-1 flex-col gap-[4px] [min-width:0]">
                        <i className="rounded-[3px] block h-[5px] w-[65%] [background:var(--gray-200)]" />
                        <i className="rounded-[3px] block h-[5px] w-[88%] [background:var(--gray-100)]" />
                      </div>
                    </div>
                    <div className="sac-li items-center rounded-[7px] flex gap-[8px]">
                      <span className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [background:var(--c)] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]">
                        AT
                      </span>
                      <div className="flex flex-1 flex-col gap-[4px] [min-width:0]">
                        <i className="rounded-[3px] block h-[5px] w-[65%] [background:var(--gray-200)]" />
                        <i className="rounded-[3px] block h-[5px] w-[88%] [background:var(--gray-100)]" />
                      </div>
                    </div>
                  </div>
                  <div className="sac-chat rounded-[9px] flex flex-col gap-[6px] [background:#ECE5DD] [border:1px_solid_var(--gray-100)]">
                    <div className="sac-head items-center rounded-[8px] flex gap-[7px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                      <span className="sac-hav rounded-[50%] grid h-[21px] place-items-center w-[21px] [background:var(--c)] [color:#fff] [flex-shrink:0] [font-size:.5rem] [font-weight:700]">
                        CN
                      </span>
                      <div className="sac-hn flex flex-col [line-height:1.12]">
                        <strong className="[color:var(--text-dark)] [font-size:.56rem] [font-weight:600]">
                          Cliente nuevo
                        </strong>
                        <small className="[color:#1faa55] [font-size:.46rem] [font-weight:600]">
                          WhatsApp · en línea
                        </small>
                      </div>
                    </div>
                    <div className="sac-bub in self-start rounded-[9px] max-w-[82%] [background:#fff] [border-top-left-radius:2px]! [color:#0d2624] [font-size:.55rem] [line-height:1.32]">
                      Hola, me interesan sus productos 👋
                    </div>
                    <div className="sac-bub out self-end rounded-[9px] max-w-[82%] [background:#DCF8C6] [border-top-right-radius:2px]! [color:#0d2624] [font-size:.55rem] [line-height:1.32]">
                      ¡Hola! Te habla Iván del equipo comercial.
                    </div>
                    <div className="sac-bub in self-start rounded-[9px] max-w-[82%] [background:#fff] [border-top-left-radius:2px]! [color:#0d2624] [font-size:.55rem] [line-height:1.32]">
                      ¿Tienen disponibilidad este mes?
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)] [z-index:3] top-[16px] left-[-16px]">
              <div className="sac-chan flex flex-col gap-[7px]">
                <img
                  width={150}
                  height={150}
                  src="/site-assets/52386ed6523124ad.png"
                  alt="WhatsApp"
                  data-site-import-svg-default-fit="contain"
                />
                <img
                  width={150}
                  height={150}
                  src="/site-assets/47d981e7856f60ab.png"
                  alt="Instagram"
                  data-site-import-svg-default-fit="contain"
                />
                <img
                  width={150}
                  height={150}
                  src="/site-assets/59193c51fce7c2a1.png"
                  alt="Facebook"
                  data-site-import-svg-default-fit="contain"
                />
              </div>
              <div>
                <div className="k [color:var(--text-dark)] [font-weight:800] [line-height:1]">
                  3
                </div>
                <div className="l [color:var(--muted)] [font-size:.64rem]">
                  canales · 1 bandeja
                </div>
              </div>
            </div>
            <div className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)] [z-index:3] top-[16px] right-[-14px]">
              <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                <svg className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2.2]">
                  <use {...({ href: "#i-bot" } as any)} />
                </svg>
              </div>
              <div>
                <div className="k [color:var(--text-dark)] [font-weight:800] [line-height:1]">
                  BOT
                </div>
                <div className="l [color:var(--muted)] [font-size:.64rem]">
                  respuestas automáticas
                </div>
              </div>
            </div>
            <div className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)] [z-index:3] bottom-[16px] right-[-14px]">
              <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                <svg className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2.2]">
                  <use {...({ href: "#i-sparkle" } as any)} />
                </svg>
              </div>
              <div>
                <div className="k [color:var(--text-dark)] [font-weight:800] [line-height:1]">
                  IA
                </div>
                <div className="l [color:var(--muted)] [font-size:.64rem]">
                  respuesta sugerida
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="feat f-click reveal in items-center grid [border-radius:var(--r-xl)]"
          id="sol-click"
        >
          <div className="feat-text">
            <img
              className="feat-logo"
              width={200}
              height={47}
              src="/site-assets/64048fe8936d8528.png"
              alt="IMPULSA Click"
            />
            <span className="feat-tag items-center inline-flex gap-[8px] uppercase [color:var(--c)] [font-size:.76rem] [font-weight:700] [letter-spacing:.12em]">
              Email &amp; Landing Pages
            </span>
            <h3 className="[color:var(--text-dark)] [font-size:clamp(1.5rem,2.7vw,2.05rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Crea campañas y landings sin depender de nadie.
            </h3>
            <p className="max-w-[520px] [color:var(--text)] [font-size:1.02rem] [line-height:1.65]">
              Editor visual para armar campañas de email marketing y landing
              pages en minutos — todo conectado al CRM y con plantillas
              integradas.
            </p>
            <ul className="feat-list flex flex-col gap-[12px] list-none">
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Editor visual sin código, con asistencia de IA
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Email y landings conectados al CRM
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:.98rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg className="fill-none h-[14px] w-[14px] [stroke:currentColor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Estadísticas de apertura y conversión
              </li>
            </ul>
            <a
              className="feat-cta items-center gap-[9px] [font-size:.96rem] [font-weight:600]"
              href="#contacto"
            >
              Conoce IMPULSA Click{" "}
              <svg className="fill-none h-[17px] w-[17px] [stroke:currentColor] [stroke-width:2.2] [transition:transform_.2s]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
          </div>
          <div className="feat-visual" data-site-import-responsive="768">
            <div
              className="fmock relative [background:#fff] [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1] [@media(max-width:760px)]:[animation:none] [@media(max-width:767px)]:block! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:[width:440px]! [@media(max-width:767px)]:[zoom:0.813636]!"
              data-site-import-responsive="769"
            >
              <div className="fbar items-center flex gap-[10px] [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)]">
                <div className="d flex gap-[6px]">
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#ff5f57]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#febc2e]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#28c840]" />
                </div>
                <div className="u items-center rounded-[8px] flex flex-1 gap-[7px] max-w-[250px] [background:#fff] [border:1px_solid_var(--gray-200)] [color:var(--muted)] [font-size:.72rem]">
                  <svg className="fill-none h-[12px] w-[12px] [flex-shrink:0] [stroke:var(--c)] [stroke-width:2]">
                    <use {...({ href: "#i-mail" } as any)} />
                  </svg>{" "}
                  Editor de campañas
                </div>
              </div>
              <div className="fbody h-[312px] relative [background:linear-gradient(180deg,#fff,var(--gray-50))] [overflow:hidden]">
                <div className="grid gap-[9px] grid-cols-[1fr_44px] [height:100%]">
                  <div className="click-canvas rounded-[9px] flex flex-col [background:#fff] [border:1px_solid_var(--gray-100)] [overflow:hidden]">
                    <div className="lp-bar items-center flex justify-between [border-bottom:1px_solid_var(--gray-100)]">
                      <span className="rounded-[3px] h-[9px] w-[32px] [background:color-mix(in_srgb,var(--c)_65%,#fff)]" />
                      <span className="flex gap-[5px]">
                        <i className="rounded-[3px] h-[5px] w-[15px] [background:var(--gray-200)]" />
                        <i className="rounded-[3px] h-[5px] w-[15px] [background:var(--gray-200)]" />
                        <i className="rounded-[3px] h-[5px] w-[15px] [background:var(--gray-200)]" />
                      </span>
                    </div>
                    <div className="lp-hero items-center flex gap-[11px] [overflow:hidden]">
                      <div className="flex flex-1 flex-col gap-[6px] relative [z-index:1]">
                        <i className="rounded-[3px] block h-[7px] w-[82%] [background:rgba(255,255,255,.92)]" />
                        <i className="rounded-[3px] block h-[7px] w-[56%] [background:rgba(255,255,255,.92)]" />
                        <span className="lp-cta self-start rounded-[6px] [background:#fff] [color:var(--c)] [font-size:.5rem] [font-weight:700]">
                          Más información
                        </span>
                      </div>
                      <div className="rounded-[50%] h-[48px] relative w-[48px] [background:rgba(255,255,255,.45)] [border:2px_solid_rgba(255,255,255,.85)] [flex-shrink:0] [z-index:1]" />
                    </div>
                    <div className="lp-list flex flex-col gap-[6px]">
                      <div className="lp-row items-center rounded-[7px] flex gap-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                        <span className="ic rounded-[5px] grid h-[19px] place-items-center w-[19px] [background:color-mix(in_srgb,var(--c)_16%,#fff)] [color:var(--c)] [flex-shrink:0]">
                          <svg className="fill-none h-[11px] w-[11px] [stroke:currentColor] [stroke-width:2]">
                            <use {...({ href: "#i-mail" } as any)} />
                          </svg>
                        </span>
                        <div className="flex flex-1 flex-col gap-[3px] [min-width:0]">
                          <i className="rounded-[3px] block h-[5px] w-[52%] [background:var(--gray-300)]" />
                          <i className="rounded-[3px] block h-[5px] w-[78%] [background:var(--gray-200)]" />
                        </div>
                        <span className="st rounded-[999px] uppercase [background:#e6f6ec] [color:#1a9c4d] [flex-shrink:0] [font-size:.46rem] [font-weight:700] [letter-spacing:.03em]">
                          Enviada
                        </span>
                      </div>
                      <div className="lp-row items-center rounded-[7px] flex gap-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                        <span className="ic rounded-[5px] grid h-[19px] place-items-center w-[19px] [background:color-mix(in_srgb,var(--c)_16%,#fff)] [color:var(--c)] [flex-shrink:0]">
                          <svg className="fill-none h-[11px] w-[11px] [stroke:currentColor] [stroke-width:2]">
                            <use {...({ href: "#i-mail" } as any)} />
                          </svg>
                        </span>
                        <div className="flex flex-1 flex-col gap-[3px] [min-width:0]">
                          <i className="rounded-[3px] block h-[5px] w-[52%] [background:var(--gray-300)]" />
                          <i className="rounded-[3px] block h-[5px] w-[78%] [background:var(--gray-200)]" />
                        </div>
                        <span className="st rounded-[999px] uppercase [background:color-mix(in_srgb,var(--c)_16%,#fff)] [color:var(--c)] [flex-shrink:0] [font-size:.46rem] [font-weight:700] [letter-spacing:.03em]">
                          Programada
                        </span>
                      </div>
                      <div className="lp-row items-center rounded-[7px] flex gap-[8px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                        <span className="ic rounded-[5px] grid h-[19px] place-items-center w-[19px] [background:color-mix(in_srgb,var(--c)_16%,#fff)] [color:var(--c)] [flex-shrink:0]">
                          <svg className="fill-none h-[11px] w-[11px] [stroke:currentColor] [stroke-width:2]">
                            <use {...({ href: "#i-mail" } as any)} />
                          </svg>
                        </span>
                        <div className="flex flex-1 flex-col gap-[3px] [min-width:0]">
                          <i className="rounded-[3px] block h-[5px] w-[52%] [background:var(--gray-300)]" />
                          <i className="rounded-[3px] block h-[5px] w-[78%] [background:var(--gray-200)]" />
                        </div>
                        <span className="st rounded-[999px] uppercase [background:var(--gray-100)] [color:var(--muted)] [flex-shrink:0] [font-size:.46rem] [font-weight:700] [letter-spacing:.03em]">
                          Borrador
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="click-tools items-center rounded-[9px] flex flex-col gap-[7px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <i className="on rounded-[7px] grid h-[24px] place-items-center w-[24px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [border:1px_solid_var(--gray-100)] [border-color:transparent]!">
                      <svg className="fill-none h-[13px] w-[13px] [stroke:var(--c)] [stroke-width:2]">
                        <use {...({ href: "#i-kanban" } as any)} />
                      </svg>
                    </i>
                    <i className="rounded-[7px] grid h-[24px] place-items-center w-[24px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <svg className="fill-none h-[13px] w-[13px] [stroke:var(--muted)] [stroke-width:2]">
                        <use {...({ href: "#i-mail" } as any)} />
                      </svg>
                    </i>
                    <i className="rounded-[7px] grid h-[24px] place-items-center w-[24px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <svg className="fill-none h-[13px] w-[13px] [stroke:var(--muted)] [stroke-width:2]">
                        <use {...({ href: "#i-users" } as any)} />
                      </svg>
                    </i>
                    <i className="rounded-[7px] grid h-[24px] place-items-center w-[24px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <svg className="fill-none h-[13px] w-[13px] [stroke:var(--muted)] [stroke-width:2]">
                        <use {...({ href: "#i-sparkle" } as any)} />
                      </svg>
                    </i>
                  </div>
                </div>
              </div>
            </div>
            <div className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)] [z-index:3] top-[14px] right-[-8px]">
              <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                <svg className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2.2]">
                  <use {...({ href: "#i-sparkle" } as any)} />
                </svg>
              </div>
              <div>
                <div
                  className="k [color:var(--text-dark)] [font-weight:800] [line-height:1]"
                  style={{ fontSize: "0.82rem" }}
                >
                  Generar con IA
                </div>
                <div className="l [color:var(--muted)] [font-size:.64rem]">
                  contenido automático
                </div>
              </div>
            </div>
            <div className="fstat rounded-[14px] absolute w-[158px] [background:#fff] [border:1px_solid_var(--gray-100)] [z-index:3] bottom-[14px] left-[-18px]">
              <div className="ttl uppercase [color:var(--c)] [font-size:.62rem] [font-weight:700] [letter-spacing:.05em]">
                Ver estadísticas
              </div>
              <div className="flex flex-col gap-[5px]">
                <i className="rounded-[3px] block h-[7px] w-[90%] [background:color-mix(in_srgb,var(--c)_70%,#fff)]" />
                <i className="rounded-[3px] block h-[7px] w-[65%] [background:color-mix(in_srgb,var(--c)_45%,#fff)]" />
                <i className="rounded-[3px] block h-[7px] w-[78%] [background:color-mix(in_srgb,var(--c)_55%,#fff)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDigitalizaciNComercialTecnolog() {
  return (
    <section className="section" id="proceso">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            ¿Por qué? · Metodología IMPULSA
          </span>
          <h2 className="[color:var(--text-dark)] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            Digitalización comercial{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              + tecnología + servicio
            </span>
            .
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            No te entregamos solo una plataforma: te acompañamos paso a paso
            para que tu inversión en tecnología se traduzca en resultados reales
            — con asesoría estratégica incluida, sin costo adicional.
          </p>
        </div>
        <div className="onb">
          <div className="onb-step reveal in items-center flex flex-col gap-[4px] relative text-center [z-index:1]">
            <div className="onb-num rounded-[15px] grid h-[50px] place-items-center w-[50px] [background:var(--grad-brand)] [border:4px_solid_#fff] [color:#fff] [font-size:1.18rem] [font-weight:800]">
              1
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.08rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Planificamos
            </h3>
            <p className="max-w-[235px] [color:var(--text)] [font-size:.9rem]">
              Entendemos tu empresa, definimos objetivos y revisamos tus
              procesos comerciales.
            </p>
          </div>
          <div className="onb-step reveal in items-center flex flex-col gap-[4px] relative text-center [z-index:1]">
            <div className="onb-num rounded-[15px] grid h-[50px] place-items-center w-[50px] [background:var(--grad-brand)] [border:4px_solid_#fff] [color:#fff] [font-size:1.18rem] [font-weight:800]">
              2
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.08rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Configuramos
            </h3>
            <p className="max-w-[235px] [color:var(--text)] [font-size:.9rem]">
              Configuración dedicada, gestión de datos e integraciones (web,
              Zapier, ERP).
            </p>
          </div>
          <div className="onb-step reveal in items-center flex flex-col gap-[4px] relative text-center [z-index:1]">
            <div className="onb-num rounded-[15px] grid h-[50px] place-items-center w-[50px] [background:var(--grad-brand)] [border:4px_solid_#fff] [color:#fff] [font-size:1.18rem] [font-weight:800]">
              3
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.08rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Capacitamos
            </h3>
            <p className="max-w-[235px] [color:var(--text)] [font-size:.9rem]">
              Capacitaciones a tu equipo y procesos de concientización digital.
            </p>
          </div>
          <div className="onb-step reveal in items-center flex flex-col gap-[4px] relative text-center [z-index:1]">
            <div className="onb-num rounded-[15px] grid h-[50px] place-items-center w-[50px] [background:var(--grad-brand)] [border:4px_solid_#fff] [color:#fff] [font-size:1.18rem] [font-weight:800]">
              4
            </div>
            <h3 className="[color:var(--text-dark)] [font-size:1.08rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Optimizamos
            </h3>
            <p className="max-w-[235px] [color:var(--text)] [font-size:.9rem]">
              Tips y recomendaciones de mejora continua según el uso inicial.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNosConectamosConLas() {
  return (
    <section className="section integr [overflow:hidden]" id="integraciones">
      <div
        className="int-scatter pointer-events-none absolute w-[min(100%,1320px)] [bottom:0] [left:50%] [top:0] [z-index:1] [@media(max-width:1140px)]:hidden"
        aria-hidden="true"
      >
        <div className="ichip deco items-center rounded-[14px] flex gap-[9px] h-[48px] absolute whitespace-nowrap [background:rgba(255,255,255,.13)] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[6%] left-[10%]" />
        <div className="ichip deco items-center rounded-[14px] flex gap-[9px] h-[48px] absolute whitespace-nowrap [background:rgba(255,255,255,.13)] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[8%] left-[74%]" />
        <div className="ichip deco items-center rounded-[14px] flex gap-[9px] h-[48px] absolute whitespace-nowrap [background:rgba(255,255,255,.13)] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[48%] left-[1%]" />
        <div
          className="ichip deco items-center rounded-[14px] flex gap-[9px] h-[48px] absolute whitespace-nowrap [background:rgba(255,255,255,.13)] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[54%] right-[2%]"
          style={{ width: "150px" }}
        />
        <div className="ichip deco items-center rounded-[14px] flex gap-[9px] h-[48px] absolute whitespace-nowrap [background:rgba(255,255,255,.13)] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[90%] [left:40%]" />
        <div className="ichip deco items-center rounded-[14px] flex gap-[9px] h-[48px] absolute whitespace-nowrap [background:rgba(255,255,255,.13)] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[86%] [left:80%]" />
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[4%] left-[16%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/04f3864a70b48e8f.png"
            alt="Airtable"
          />
          <span>Airtable</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[6%] left-[46%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/7b2231e6d9e72023.png"
            alt="Notion"
          />
          <span>Notion</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[5%] left-[76%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/3ea41bab450aa466.png"
            alt="Trello"
          />
          <span>Trello</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[24%] left-[11%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/c9783179f8fbb4cb.png"
            alt="Shopify"
          />
          <span>Shopify</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[22%] left-[85%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/ddbc2ca46a2c4bc3.png"
            alt="Dropbox"
          />
          <span>Dropbox</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[30%] left-[49%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/d851dd5632703ebd.png"
            alt="ClickUp"
          />
          <span>ClickUp</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[47%] left-[13%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/d0222aaada69188a.png"
            alt="Asana"
          />
          <span>Asana</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] [top:50%] left-[86%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/80efbc84cbca48f2.png"
            alt="Stripe"
          />
          <span>Stripe</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[70%] left-[10%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/09e2dfe4dfcac155.png"
            alt="Typeform"
          />
          <span>Typeform</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[73%] left-[85%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/7aeb7d7816213673.png"
            alt="Calendly"
          />
          <span>Calendly</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[90%] left-[28%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/f7f7de314a8a029c.png"
            alt="WooCommerce"
          />
          <span>WooCommerce</span>
        </div>
        <div className="ichip far items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[92%] left-[64%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/70329bbf67b5c76d.png"
            alt="Zoom"
          />
          <span>Zoom</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[15%] left-[30%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/a381eae512c72c3f.png"
            alt="Telegram"
          />
          <span>Telegram</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[16%] left-[62%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/47d981e7856f60ab.png"
            alt="Instagram"
          />
          <span>Instagram</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[38%] left-[72%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/c82424a7ab1d3453.png"
            alt="WordPress"
          />
          <span>WordPress</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[36%] left-[26%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/88dd4a484f95b396.png"
            alt="Google Drive"
          />
          <span>Drive</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] [top:60%] left-[28%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/df36c200e1624fd2.png"
            alt="Google Sheets"
          />
          <span>Sheets</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[62%] left-[68%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/dcf0684a6bff5046.png"
            alt="Mailchimp"
          />
          <span>Mailchimp</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[78%] left-[48%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/4154398b7a105af6.png"
            alt="Google Forms"
          />
          <span>Forms</span>
        </div>
        <div className="ichip back items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [filter:blur(2.5px)] [font-size:.9rem] [font-weight:600] [z-index:0] top-[44%] left-[48%]">
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/2484acb9b5647d36.png"
            alt="HubSpot"
          />
          <span>HubSpot</span>
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[8%] left-[13%]"
          style={{ transform: "rotate(-3deg)" }}
          data-site-import-responsive="936"
        >
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/52386ed6523124ad.png"
            alt="WhatsApp"
          />
          <span>WhatsApp</span>
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[33%] left-[9%]"
          style={{ transform: "rotate(2deg)" }}
          data-site-import-responsive="939"
        >
          <img
            className="wide [flex-shrink:0]"
            width={440}
            height={200}
            src="/site-assets/43ea69525f317ac2.png"
            alt="SAP ERP"
          />
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[58%] left-[14%]"
          style={{ transform: "rotate(-2deg)" }}
          data-site-import-responsive="941"
        >
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/d2932e30e06d9d29.png"
            alt="Zapier"
          />
          <span>Zapier</span>
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[84%] left-[10%]"
          style={{ transform: "rotate(3deg)" }}
          data-site-import-responsive="944"
        >
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/f3ac6c44b6c73989.png"
            alt="Gmail"
          />
          <span>Gmail</span>
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[12%] right-[12%]"
          style={{ transform: "rotate(3deg)" }}
          data-site-import-responsive="947"
        >
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/59193c51fce7c2a1.png"
            alt="Facebook"
          />
          <span>Facebook</span>
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[39%] right-[8%]"
          style={{ transform: "rotate(-2deg)" }}
          data-site-import-responsive="950"
        >
          <img
            className="wide [flex-shrink:0]"
            width={783}
            height={204}
            src="/site-assets/ced0bf163b0ad537.webp"
            alt="Laudus ERP"
          />
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[63%] right-[13%]"
          style={{ transform: "rotate(2deg)" }}
          data-site-import-responsive="952"
        >
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/8945263e12235457.png"
            alt="Make"
          />
          <span>Make</span>
        </div>
        <div
          className="ichip items-center rounded-[14px] flex gap-[9px] absolute whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600] top-[86%] right-[9%]"
          style={{ transform: "rotate(-3deg)" }}
          data-site-import-responsive="955"
        >
          <img
            className="[flex-shrink:0]"
            width={150}
            height={150}
            src="/site-assets/cf53a627b153f483.png"
            alt="Google Calendar"
          />
          <span>Calendar</span>
        </div>
      </div>
      <div
        className={"\x63ontainer relative [max-width:var(--max)] [z-index:5]"}
      >
        <div className="int-center reveal in max-w-[540px] text-center [@media(max-width:760px)]:items-center [@media(max-width:760px)]:flex [@media(max-width:760px)]:flex-col">
          <span className="eyebrow items-center inline-flex gap-[8px] justify-center uppercase [color:var(--teal-light)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            Integraciones
          </span>
          <h2 className="[color:#fff] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            Nos conectamos con las herramientas que ya usas.
          </h2>
          <p className="lead max-w-[620px] [color:rgba(255,255,255,.74)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7] [@media(max-width:760px)]:hidden">
            CRM, WhatsApp, ERP, agenda y automatización trabajando en conjunto —
            para que tu información fluya sin pasar de una herramienta a otra.
          </p>
          <a
            className="btn btn-primary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-size:.98rem] [font-weight:600] [@media(max-width:760px)]:[order:3]"
            href="#contacto"
          >
            Agenda tu demo{" "}
            <svg className="h-[18px] w-[18px]">
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </a>
          <div className="int-logos flex-wrap gap-[11px] justify-center [@media(max-width:760px)]:[order:2]">
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="wide [flex-shrink:0]"
                width={440}
                height={200}
                src="/site-assets/43ea69525f317ac2.png"
                alt="SAP ERP"
              />
            </div>
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="wide [flex-shrink:0]"
                width={783}
                height={204}
                src="/site-assets/ced0bf163b0ad537.webp"
                alt="Laudus ERP"
              />
            </div>
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="[flex-shrink:0]"
                width={150}
                height={150}
                src="/site-assets/52386ed6523124ad.png"
                alt="WhatsApp"
              />
              <span>WhatsApp</span>
            </div>
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="[flex-shrink:0]"
                width={150}
                height={150}
                src="/site-assets/59193c51fce7c2a1.png"
                alt="Facebook"
              />
              <span>Facebook</span>
            </div>
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="[flex-shrink:0]"
                width={150}
                height={150}
                src="/site-assets/f3ac6c44b6c73989.png"
                alt="Gmail"
              />
              <span>Gmail</span>
            </div>
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="[flex-shrink:0]"
                width={150}
                height={150}
                src="/site-assets/d2932e30e06d9d29.png"
                alt="Zapier"
              />
              <span>Zapier</span>
            </div>
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="[flex-shrink:0]"
                width={150}
                height={150}
                src="/site-assets/8945263e12235457.png"
                alt="Make"
              />
              <span>Make</span>
            </div>
            <div className="ichip items-center rounded-[14px] flex gap-[9px] static whitespace-nowrap [background:#fff] [color:var(--ink)] [font-size:.9rem] [font-weight:600]">
              <img
                className="[flex-shrink:0]"
                width={150}
                height={150}
                src="/site-assets/cf53a627b153f483.png"
                alt="Google Calendar"
              />
              <span>Calendar</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionEmpresasDeTodaLatinoam() {
  return (
    <section
      className="section cases [background:#fff] [overflow:hidden]"
      id="testimonios"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            Testimonios
          </span>
          <h2 className="[color:var(--text-dark)] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            Empresas de{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              toda Latinoamérica
            </span>{" "}
            que ya usan IMPULSA.
          </h2>
        </div>
        <div className="tst-grid items-start gap-[24px] [-webkit-overflow-scrolling:touch] [overflow-x:auto] [scroll-snap-type:x_mandatory] [scrollbar-width:none]">
          <div className="tst reveal in flex gap-[20px]">
            <div className="tst-bubble [transition:transform_.25s,box-shadow_.25s]">
              <p className="[color:var(--text-dark)] [font-size:1.02rem] [font-weight:500] [line-height:1.62]">
                50.000 leads gestionados por IMPULSA, que nos facilitó muchísimo
                el proceso comercial.
              </p>
              <a
                className="tst-link items-center [font-size:.92rem] [font-weight:600]"
                href="#"
              >
                Ver testimonio{" "}
                <svg
                  className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2]"
                  viewBox="0 0 24 24"
                >
                  <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                  <path d="M15.5 10.5l6-3.2v9.4l-6-3.2z" />
                </svg>
              </a>
            </div>
            <div className="tst-person items-center flex gap-[14px]">
              <div className="tst-av rounded-[50%] grid h-[58px] place-items-center relative w-[58px] [background:var(--grad-brand)] [color:#fff] [flex-shrink:0] [font-size:1.18rem] [font-weight:700]">
                DG
                <span className="tst-flag rounded-[50%] bottom-[-3px] grid h-[22px] place-items-center absolute right-[-3px] w-[22px] [background:#fff] [border:2px_solid_#fff] [font-size:.74rem] [line-height:1]">
                  🇨🇴
                </span>
              </div>
              <div className="tst-info flex flex-col gap-[2px] [min-width:0]">
                <span className="co uppercase [color:var(--teal-dark)] [font-size:.7rem] [font-weight:700] [letter-spacing:.05em] [line-height:1.3]">
                  Revive
                </span>
                <strong className="[color:var(--text-dark)] [font-size:1.02rem] [line-height:1.2]">
                  Danna González
                </strong>
                <span className="[color:var(--muted)] [font-size:.85rem] [line-height:1.3]">
                  Directora de Marketing
                </span>
              </div>
            </div>
          </div>
          <div className="tst reveal in flex gap-[20px]">
            <div className="tst-bubble [transition:transform_.25s,box-shadow_.25s]">
              <p className="[color:var(--text-dark)] [font-size:1.02rem] [font-weight:500] [line-height:1.62]">
                Nos ha dado mayor rendimiento en ventas, porque ahora tenemos un
                mejor control de todo.
              </p>
              <a
                className="tst-link items-center [font-size:.92rem] [font-weight:600]"
                href="#"
              >
                Ver testimonio{" "}
                <svg
                  className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2]"
                  viewBox="0 0 24 24"
                >
                  <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                  <path d="M15.5 10.5l6-3.2v9.4l-6-3.2z" />
                </svg>
              </a>
            </div>
            <div className="tst-person items-center flex gap-[14px]">
              <div className="tst-av rounded-[50%] grid h-[58px] place-items-center relative w-[58px] [background:var(--grad-brand)] [color:#fff] [flex-shrink:0] [font-size:1.18rem] [font-weight:700]">
                LC
                <span className="tst-flag rounded-[50%] bottom-[-3px] grid h-[22px] place-items-center absolute right-[-3px] w-[22px] [background:#fff] [border:2px_solid_#fff] [font-size:.74rem] [line-height:1]">
                  🇲🇽
                </span>
              </div>
              <div className="tst-info flex flex-col gap-[2px] [min-width:0]">
                <span className="co uppercase [color:var(--teal-dark)] [font-size:.7rem] [font-weight:700] [letter-spacing:.05em] [line-height:1.3]">
                  DICOM
                </span>
                <strong className="[color:var(--text-dark)] [font-size:1.02rem] [line-height:1.2]">
                  Lissian Cedillo
                </strong>
                <span className="[color:var(--muted)] [font-size:.85rem] [line-height:1.3]">
                  Directora General
                </span>
              </div>
            </div>
          </div>
          <div className="tst reveal in flex gap-[20px]">
            <div className="tst-bubble [transition:transform_.25s,box-shadow_.25s]">
              <p className="[color:var(--text-dark)] [font-size:1.02rem] [font-weight:500] [line-height:1.62]">
                2 años trabajando con IMPULSA. Hemos visto mejoras claras en
                ventas y postventa.
              </p>
              <a
                className="tst-link items-center [font-size:.92rem] [font-weight:600]"
                href="#"
              >
                Ver testimonio{" "}
                <svg
                  className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2]"
                  viewBox="0 0 24 24"
                >
                  <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                  <path d="M15.5 10.5l6-3.2v9.4l-6-3.2z" />
                </svg>
              </a>
            </div>
            <div className="tst-person items-center flex gap-[14px]">
              <div className="tst-av rounded-[50%] grid h-[58px] place-items-center relative w-[58px] [background:var(--grad-brand)] [color:#fff] [flex-shrink:0] [font-size:1.18rem] [font-weight:700]">
                AB
                <span className="tst-flag rounded-[50%] bottom-[-3px] grid h-[22px] place-items-center absolute right-[-3px] w-[22px] [background:#fff] [border:2px_solid_#fff] [font-size:.74rem] [line-height:1]">
                  🇵🇪
                </span>
              </div>
              <div className="tst-info flex flex-col gap-[2px] [min-width:0]">
                <span className="co uppercase [color:var(--teal-dark)] [font-size:.7rem] [font-weight:700] [letter-spacing:.05em] [line-height:1.3]">
                  Huguito Import
                </span>
                <strong className="[color:var(--text-dark)] [font-size:1.02rem] [line-height:1.2]">
                  Alejandro Bolívar
                </strong>
                <span className="[color:var(--muted)] [font-size:.85rem] [line-height:1.3]">
                  Jefe de Marketing
                </span>
              </div>
            </div>
          </div>
          <div className="tst reveal flex gap-[20px]">
            <div className="tst-bubble [transition:transform_.25s,box-shadow_.25s]">
              <p className="[color:var(--text-dark)] [font-size:1.02rem] [font-weight:500] [line-height:1.62]">
                La plataforma es amigable y nos fueron ayudando en todo lo que
                se fue presentando.
              </p>
              <a
                className="tst-link items-center [font-size:.92rem] [font-weight:600]"
                href="#"
              >
                Ver testimonio{" "}
                <svg
                  className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2]"
                  viewBox="0 0 24 24"
                >
                  <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                  <path d="M15.5 10.5l6-3.2v9.4l-6-3.2z" />
                </svg>
              </a>
            </div>
            <div className="tst-person items-center flex gap-[14px]">
              <div className="tst-av rounded-[50%] grid h-[58px] place-items-center relative w-[58px] [background:var(--grad-brand)] [color:#fff] [flex-shrink:0] [font-size:1.18rem] [font-weight:700]">
                AS
                <span className="tst-flag rounded-[50%] bottom-[-3px] grid h-[22px] place-items-center absolute right-[-3px] w-[22px] [background:#fff] [border:2px_solid_#fff] [font-size:.74rem] [line-height:1]">
                  🇵🇦
                </span>
              </div>
              <div className="tst-info flex flex-col gap-[2px] [min-width:0]">
                <span className="co uppercase [color:var(--teal-dark)] [font-size:.7rem] [font-weight:700] [letter-spacing:.05em] [line-height:1.3]">
                  GS1
                </span>
                <strong className="[color:var(--text-dark)] [font-size:1.02rem] [line-height:1.2]">
                  Ámbar Soto
                </strong>
                <span className="[color:var(--muted)] [font-size:.85rem] [line-height:1.3]">
                  Asistente de Gerencia
                </span>
              </div>
            </div>
          </div>
          <div className="tst reveal flex gap-[20px]">
            <div className="tst-bubble [transition:transform_.25s,box-shadow_.25s]">
              <p className="[color:var(--text-dark)] [font-size:1.02rem] [font-weight:500] [line-height:1.62]">
                Es económico, incluye asesoría personalizada y es muy fácil de
                implementar.
              </p>
              <a
                className="tst-link items-center [font-size:.92rem] [font-weight:600]"
                href="#"
              >
                Ver testimonio{" "}
                <svg
                  className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2]"
                  viewBox="0 0 24 24"
                >
                  <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                  <path d="M15.5 10.5l6-3.2v9.4l-6-3.2z" />
                </svg>
              </a>
            </div>
            <div className="tst-person items-center flex gap-[14px]">
              <div className="tst-av rounded-[50%] grid h-[58px] place-items-center relative w-[58px] [background:var(--grad-brand)] [color:#fff] [flex-shrink:0] [font-size:1.18rem] [font-weight:700]">
                AA
                <span className="tst-flag rounded-[50%] bottom-[-3px] grid h-[22px] place-items-center absolute right-[-3px] w-[22px] [background:#fff] [border:2px_solid_#fff] [font-size:.74rem] [line-height:1]">
                  🇬🇹
                </span>
              </div>
              <div className="tst-info flex flex-col gap-[2px] [min-width:0]">
                <span className="co uppercase [color:var(--teal-dark)] [font-size:.7rem] [font-weight:700] [letter-spacing:.05em] [line-height:1.3]">
                  Grupo Mustella
                </span>
                <strong className="[color:var(--text-dark)] [font-size:1.02rem] [line-height:1.2]">
                  Axel Acosta
                </strong>
                <span className="[color:var(--muted)] [font-size:.85rem] [line-height:1.3]">
                  Gerente Comercial
                </span>
              </div>
            </div>
          </div>
          <div className="tst reveal flex gap-[20px]">
            <div className="tst-bubble [transition:transform_.25s,box-shadow_.25s]">
              <p className="[color:var(--text-dark)] [font-size:1.02rem] [font-weight:500] [line-height:1.62]">
                Tuvo una adopción rapidísima, tanto del equipo de marketing como
                de los ejecutivos. Un acierto.
              </p>
              <a
                className="tst-link items-center [font-size:.92rem] [font-weight:600]"
                href="#"
              >
                Ver testimonio{" "}
                <svg
                  className="fill-none h-[19px] w-[19px] [stroke:currentColor] [stroke-width:2]"
                  viewBox="0 0 24 24"
                >
                  <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                  <path d="M15.5 10.5l6-3.2v9.4l-6-3.2z" />
                </svg>
              </a>
            </div>
            <div className="tst-person items-center flex gap-[14px]">
              <div className="tst-av rounded-[50%] grid h-[58px] place-items-center relative w-[58px] [background:var(--grad-brand)] [color:#fff] [flex-shrink:0] [font-size:1.18rem] [font-weight:700]">
                JM
                <span className="tst-flag rounded-[50%] bottom-[-3px] grid h-[22px] place-items-center absolute right-[-3px] w-[22px] [background:#fff] [border:2px_solid_#fff] [font-size:.74rem] [line-height:1]">
                  🇨🇱
                </span>
              </div>
              <div className="tst-info flex flex-col gap-[2px] [min-width:0]">
                <span className="co uppercase [color:var(--teal-dark)] [font-size:.7rem] [font-weight:700] [letter-spacing:.05em] [line-height:1.3]">
                  Atika
                </span>
                <strong className="[color:var(--text-dark)] [font-size:1.02rem] [line-height:1.2]">
                  Jorgelina Milesi
                </strong>
                <span className="[color:var(--muted)] [font-size:.85rem] [line-height:1.3]">
                  Gerente de Marketing
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="t-nav flex gap-[12px] justify-center">
          <button
            className="grid h-[44px] place-items-center w-[44px] [cursor:pointer] [transition:all_.2s]"
            type="button"
            aria-label="Testimonios anteriores"
          >
            <svg
              className="fill-none h-[20px] w-[20px] [stroke:currentColor] [stroke-width:2]"
              viewBox="0 0 24 24"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="grid h-[44px] place-items-center w-[44px] [cursor:pointer] [transition:all_.2s]"
            type="button"
            aria-label="Más testimonios"
          >
            <svg
              className="fill-none h-[20px] w-[20px] [stroke:currentColor] [stroke-width:2]"
              viewBox="0 0 24 24"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionAgendaTuDemoY() {
  const portalForm = usePortalForm("/latam");
  return (
    <section
      className="section contact [color:#fff] [overflow:hidden]"
      id="contacto"
    >
      <div className={"\x63ontainer relative [max-width:var(--max)]"}>
        <div
          className="section-head reveal in max-w-[720px] text-center"
          style={{ marginBottom: "8px" }}
        >
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal-light)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            Hablemos
          </span>
          <h2 className="[color:#fff] [font-size:clamp(1.8rem,3.6vw,2.7rem)] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
            Agenda tu demo y conoce IMPULSA en 30 minutos.
          </h2>
        </div>
        <div className="contact-grid items-start grid gap-[clamp(32px,5vw,56px)]">
          <div className="contact-faq reveal in">
            <h3 className="cf-title [color:#fff] [font-size:1.3rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Preguntas frecuentes
            </h3>
            <details className="faq-item [transition:border-color_.25s,background_.25s]">
              <summary className="items-center gap-[16px] justify-between list-none [color:#fff] [cursor:pointer] [font-size:.96rem] [font-weight:600]">
                ¿Cuánto cuesta IMPULSA Suite?{" "}
                <span className="q-ic grid h-[28px] place-items-center w-[28px] [flex-shrink:0] [transition:transform_.3s,background_.3s,color_.3s]">
                  <svg className="h-[14px] w-[14px] [stroke-width:2.4]">
                    <use {...({ href: "#i-chev" } as any)} />
                  </svg>
                </span>
              </summary>
              <p className="[color:rgba(255,255,255,.72)] [font-size:.96rem]">
                El precio depende del tamaño del equipo y los módulos que
                actives. Tenemos planes desde pymes hasta empresas grandes. En
                la demo te entregamos una propuesta a medida según tu caso.
              </p>
            </details>
            <details className="faq-item [transition:border-color_.25s,background_.25s]">
              <summary className="items-center gap-[16px] justify-between list-none [color:#fff] [cursor:pointer] [font-size:.96rem] [font-weight:600]">
                ¿Cómo funciona el WhatsApp Multiagente?{" "}
                <span className="q-ic grid h-[28px] place-items-center w-[28px] [flex-shrink:0] [transition:transform_.3s,background_.3s,color_.3s]">
                  <svg className="h-[14px] w-[14px] [stroke-width:2.4]">
                    <use {...({ href: "#i-chev" } as any)} />
                  </svg>
                </span>
              </summary>
              <p className="[color:rgba(255,255,255,.72)] [font-size:.96rem]">
                Conectas tu número de WhatsApp Business y varios agentes
                atienden simultáneamente desde una bandeja unificada. La IA
                contextual sugiere respuestas y deriva conversaciones según las
                reglas que definas.
              </p>
            </details>
            <details className="faq-item [transition:border-color_.25s,background_.25s]">
              <summary className="items-center gap-[16px] justify-between list-none [color:#fff] [cursor:pointer] [font-size:.96rem] [font-weight:600]">
                ¿Cuánto tarda la implementación?{" "}
                <span className="q-ic grid h-[28px] place-items-center w-[28px] [flex-shrink:0] [transition:transform_.3s,background_.3s,color_.3s]">
                  <svg className="h-[14px] w-[14px] [stroke-width:2.4]">
                    <use {...({ href: "#i-chev" } as any)} />
                  </svg>
                </span>
              </summary>
              <p className="[color:rgba(255,255,255,.72)] [font-size:.96rem]">
                Entre 7 y 14 días según la complejidad. Te asignamos un
                especialista de IMPULSA que configura todo, conecta tus canales
                y migra tus datos actuales.
              </p>
            </details>
            <details className="faq-item [transition:border-color_.25s,background_.25s]">
              <summary className="items-center gap-[16px] justify-between list-none [color:#fff] [cursor:pointer] [font-size:.96rem] [font-weight:600]">
                ¿El soporte es local en cada país?{" "}
                <span className="q-ic grid h-[28px] place-items-center w-[28px] [flex-shrink:0] [transition:transform_.3s,background_.3s,color_.3s]">
                  <svg className="h-[14px] w-[14px] [stroke-width:2.4]">
                    <use {...({ href: "#i-chev" } as any)} />
                  </svg>
                </span>
              </summary>
              <p className="[color:rgba(255,255,255,.72)] [font-size:.96rem]">
                Sí. Nuestro equipo trabaja en horario local y atiende por chat,
                email, WhatsApp y videollamada — sin tickets que se pierden en
                colas internacionales.
              </p>
            </details>
            <details className="faq-item [transition:border-color_.25s,background_.25s]">
              <summary className="items-center gap-[16px] justify-between list-none [color:#fff] [cursor:pointer] [font-size:.96rem] [font-weight:600]">
                ¿Puedo migrar desde otra plataforma o Excel?{" "}
                <span className="q-ic grid h-[28px] place-items-center w-[28px] [flex-shrink:0] [transition:transform_.3s,background_.3s,color_.3s]">
                  <svg className="h-[14px] w-[14px] [stroke-width:2.4]">
                    <use {...({ href: "#i-chev" } as any)} />
                  </svg>
                </span>
              </summary>
              <p className="[color:rgba(255,255,255,.72)] [font-size:.96rem]">
                Sí. Migramos tu base de contactos, deals históricos y
                configuración. La migración la hace nuestro equipo dentro del
                proceso de implementación.
              </p>
            </details>
            <details className="faq-item [transition:border-color_.25s,background_.25s]">
              <summary className="items-center gap-[16px] justify-between list-none [color:#fff] [cursor:pointer] [font-size:.96rem] [font-weight:600]">
                ¿Se integra con Facebook e Instagram?{" "}
                <span className="q-ic grid h-[28px] place-items-center w-[28px] [flex-shrink:0] [transition:transform_.3s,background_.3s,color_.3s]">
                  <svg className="h-[14px] w-[14px] [stroke-width:2.4]">
                    <use {...({ href: "#i-chev" } as any)} />
                  </svg>
                </span>
              </summary>
              <p className="[color:rgba(255,255,255,.72)] [font-size:.96rem]">
                Sí. Los mensajes de Facebook Messenger e Instagram Direct llegan
                a la misma bandeja del WhatsApp Multiagente, junto con todas las
                interacciones del CRM.
              </p>
            </details>
          </div>
          <form
            className="contact-form reveal in [border-radius:var(--r-xl)] [color:var(--text-dark)] [overflow:hidden]"
            method="post"
            onSubmit={portalForm.onSubmit}
            aria-busy={portalForm.isPending}
          >
            <h3 className="items-center flex gap-[9px] [color:var(--text-dark)] [font-size:1.38rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Solicita tu demo
            </h3>
            <p className="form-subtitle [color:var(--text)] [font-size:.92rem]">
              Te respondemos en menos de 24 horas hábiles.
            </p>
            <div className="form-row grid gap-[13px]">
              <div className="form-group">
                <label
                  className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                  htmlFor="nombre"
                >
                  Nombre <span className="req [color:var(--mustard)]">*</span>
                </label>
                <input
                  className={
                    "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                  }
                  type="text"
                  id="nombre"
                  name="nombre-contacto"
                  placeholder="Nombre"
                  required
                />
              </div>
              <div className="form-group">
                <label
                  className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                  htmlFor="empresa"
                >
                  Empresa <span className="req [color:var(--mustard)]">*</span>
                </label>
                <input
                  className={
                    "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                  }
                  type="text"
                  id="empresa"
                  name="nombre-cliente"
                  placeholder="Empresa"
                  required
                />
              </div>
            </div>
            <div className="form-row grid gap-[13px]">
              <div className="form-group">
                <label
                  className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                  htmlFor="email"
                >
                  Mail <span className="req [color:var(--mustard)]">*</span>
                </label>
                <input
                  className={
                    "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                  }
                  type="email"
                  id="email"
                  name="email-contacto"
                  placeholder="Mail"
                  required
                />
              </div>
              <div className="form-group">
                <label
                  className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                  htmlFor="web"
                >
                  Página web de tu empresa
                </label>
                <input
                  className={
                    "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                  }
                  type="text"
                  id="web"
                  name="web-empresa"
                  placeholder="Página web de tu empresa"
                />
              </div>
            </div>
            <div className="form-group">
              <label
                className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                htmlFor="telefono"
              >
                Teléfono <span className="req [color:var(--mustard)]">*</span>
              </label>
              <div
                className="iti items-stretch flex relative [background:#fff] [transition:border-color_.2s,box-shadow_.2s]"
                id="iti"
              >
                <button
                  className="iti-btn items-center flex gap-[7px] whitespace-nowrap [background:transparent] [border:none] [border-right:1px_solid_var(--gray-200)]! [color:var(--text-dark)] [cursor:pointer] [font-family:inherit] [font-size:.93rem]"
                  type="button"
                  id="itiBtn"
                  aria-label="Código de país"
                >
                  <span className="[font-size:1.15rem] [line-height:1]">
                    🇨🇱
                  </span>
                  <span className="iti-dial [font-weight:600]">+56</span>
                  <svg className="iti-caret fill-none h-[11px] w-[11px] [stroke:var(--muted)] [stroke-width:2.5] [transition:transform_.2s]">
                    <use {...({ href: "#i-chev" } as any)} />
                  </svg>
                </button>
                <input
                  className={
                    "flex-1 [background:transparent] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [min-width:0] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                  }
                  type="tel"
                  id="telefono"
                  name="telefono-contacto"
                  placeholder="9 1234 5678"
                  required
                />
                <div
                  className="iti-dropdown rounded-[11px] absolute top-[calc(100%_+_6px)] [background:#fff] [border:1px_solid_var(--gray-200)] [left:0] [overflow:hidden] [right:0] [z-index:30]"
                  id="itiDrop"
                  hidden
                >
                  <input
                    className={
                      "iti-search [background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.88rem] [outline:none] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                    }
                    type="text"
                    id="itiSearch"
                    placeholder="Buscar país o código…"
                    autoComplete="off"
                  />
                  <ul
                    className="iti-list list-none max-h-[208px] [overflow-y:auto]"
                    id="itiList"
                  >
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇨🇱</span>
                      <span className="flex-1">Chile</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +56
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇦🇷</span>
                      <span className="flex-1">Argentina</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +54
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇧🇴</span>
                      <span className="flex-1">Bolivia</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +591
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇧🇷</span>
                      <span className="flex-1">Brasil</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +55
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇨🇴</span>
                      <span className="flex-1">Colombia</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +57
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇨🇷</span>
                      <span className="flex-1">Costa Rica</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +506
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇪🇨</span>
                      <span className="flex-1">Ecuador</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +593
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇸🇻</span>
                      <span className="flex-1">El Salvador</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +503
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇪🇸</span>
                      <span className="flex-1">España</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +34
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇺🇸</span>
                      <span className="flex-1">Estados Unidos</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +1
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇬🇹</span>
                      <span className="flex-1">Guatemala</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +502
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇭🇳</span>
                      <span className="flex-1">Honduras</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +504
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇲🇽</span>
                      <span className="flex-1">México</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +52
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇳🇮</span>
                      <span className="flex-1">Nicaragua</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +505
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇵🇦</span>
                      <span className="flex-1">Panamá</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +507
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇵🇾</span>
                      <span className="flex-1">Paraguay</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +595
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇵🇪</span>
                      <span className="flex-1">Perú</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +51
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇩🇴</span>
                      <span className="flex-1">República Dominicana</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +1
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇺🇾</span>
                      <span className="flex-1">Uruguay</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +598
                      </span>
                    </li>
                    <li
                      className={
                        "items-center rounded-[7px] flex gap-[10px] [color:var(--text-dark)] [cursor:pointer] [font-size:.9rem] [&:hover]:[background:var(--teal-soft)]"
                      }
                    >
                      <span className="fl [font-size:1.15rem]">🇻🇪</span>
                      <span className="flex-1">Venezuela</span>
                      <span className="dl [color:var(--muted)] [font-size:.84rem] [font-weight:600]">
                        +58
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <input
                className={
                  "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                }
                type="hidden"
                name="telefono-codigo"
                id="itiCode"
                defaultValue="+56"
              />
            </div>
            <div className="form-group">
              <label
                className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                htmlFor="ventas"
                id="bb-customSelect-vR5dR-label"
              >
                ¿Cuántas personas trabajan en ventas en tu negocio?{" "}
                <span className="req [color:var(--mustard)]">*</span>
              </label>
              <div>
                <select
                  className={
                    "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                  }
                  id="ventas"
                  name="personas-ventas"
                  required
                  tabIndex={0}
                  defaultValue=""
                >
                  <option value="">Selecciona una opción</option>
                  <option>1 a 2</option>
                  <option>3 a 4</option>
                  <option>5 a 9</option>
                  <option>10 a 20</option>
                  <option>+20</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]">
                ¿Qué solución deseas?{" "}
                <span className="req [color:var(--mustard)]">*</span>
              </label>
              <div className="checks grid gap-[8px]">
                <label
                  className={
                    "check-item items-center block gap-[9px] [color:var(--text-dark)] [cursor:pointer] [font-size:.8rem] [font-weight:600] [transition:all_.2s] [&:hover]:[background:var(--teal-soft)]"
                  }
                >
                  <input
                    className={
                      "h-[16px] w-[16px] [accent-color:var(--teal)] [background:#fff] [color:var(--text-dark)] [flex-shrink:0] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [&:focus]:[outline:none]"
                    }
                    type="checkbox"
                    name="opcion_crm"
                  />{" "}
                  CRM comercial
                </label>
                <label
                  className={
                    "check-item items-center block gap-[9px] [color:var(--text-dark)] [cursor:pointer] [font-size:.8rem] [font-weight:600] [transition:all_.2s] [&:hover]:[background:var(--teal-soft)]"
                  }
                >
                  <input
                    className={
                      "h-[16px] w-[16px] [accent-color:var(--teal)] [background:#fff] [color:var(--text-dark)] [flex-shrink:0] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [&:focus]:[outline:none]"
                    }
                    type="checkbox"
                    name="opcion_whatsapp"
                  />{" "}
                  WhatsApp multiagente
                </label>
              </div>
            </div>
            <div
              className="cond-group hidden [animation:condIn_.3s_ease] [border-left:2px_solid_var(--teal-light)]"
              id="obj-crm"
            >
              <label
                className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                htmlFor="objetivo_crm"
                id="bb-customSelect-13CH5-label"
              >
                Con el CRM comercial, ¿cuál es tu principal objetivo?
              </label>
              <div>
                <select
                  className={
                    "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [width:100%] [&:focus]:[outline:none]"
                  }
                  id="objetivo_crm"
                  name="objetivo_crm"
                  tabIndex={0}
                  defaultValue=""
                >
                  <option value="">Selecciona una opción</option>
                  <option>Generar y gestionar cotizaciones</option>
                  <option>Ordenar a mi equipo comercial</option>
                  <option>Mejor visibilidad del embudo de ventas</option>
                  <option>Buscar una alternativa a mi proveedor actual</option>
                </select>
              </div>
            </div>
            <div
              className="cond-group hidden [animation:condIn_.3s_ease] [border-left:2px_solid_var(--teal-light)]"
              id="obj-wa"
            >
              <label
                className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                htmlFor="objetivo_wa"
                id="bb-customSelect-diIMF-label"
              >
                Con WhatsApp multiagente, ¿cuál es tu principal objetivo?
              </label>
              <div>
                <select
                  className={
                    "[background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [width:100%] [&:focus]:[outline:none]"
                  }
                  id="objetivo_wa"
                  name="objetivo_whatsapp"
                  tabIndex={0}
                  defaultValue=""
                >
                  <option value="">Selecciona una opción</option>
                  <option>Atender clientes por WhatsApp con BOT / IA</option>
                  <option>Enviar mensajes masivos a clientes</option>
                  <option>Centralizar la atención en un solo número</option>
                  <option>Buscar una alternativa a mi proveedor actual</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label
                className="block [color:var(--text-dark)] [font-size:.8rem] [font-weight:600]"
                htmlFor="comentarios"
              >
                Comentarios
              </label>
              <textarea
                className={
                  "min-h-[84px] resize-y [background:#fff] [color:var(--text-dark)] [font-family:inherit] [font-size:.93rem] [transition:border-color_.2s,box-shadow_.2s] [width:100%] [&:focus]:[outline:none]"
                }
                id="comentarios"
                name="comentarios"
                placeholder="Cuéntenos en detalle qué necesita"
              />
            </div>
            <button
              className="btn btn-primary btn-lg items-center gap-[9px] justify-center whitespace-nowrap [cursor:pointer] [font-size:1.04rem] [font-weight:600] [width:100%]"
              type="submit"
            >
              Solicitar{" "}
              <svg className="h-[18px] w-[18px]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </button>
            <p className="form-note text-center [color:var(--muted)] [font-size:.78rem]">
              Sin compromiso · Tus datos están protegidos
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer
      className="footer [background:var(--ink)] [color:rgba(255,255,255,.6)] [font-size:.92rem]"
      id="footer"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="footer-grid grid gap-[32px]">
          <div>
            <img
              className="footer-logo"
              style={{ filter: "none" } as CSSProperties}
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="footer-desc [line-height:1.6]">
              Digitalización comercial + tecnología + servicio. Operamos en
              Chile, Perú, Colombia, México y +12 países de Latinoamérica.
            </p>
            <div className="footer-partners flex flex-wrap gap-[11px]">
              <div className="fp-badge items-center rounded-[10px] flex gap-[9px] [background:#fff]">
                <img
                  width={960}
                  height={575}
                  src="/site-assets/148cd9114d4741fb.png"
                  alt="Amazon Web Services Partner"
                />
              </div>
              <div className="fp-badge items-center rounded-[10px] flex gap-[9px] [background:#fff]">
                <img
                  width={150}
                  height={150}
                  src="/site-assets/9516a0e97978bd72.png"
                  alt="Meta"
                  data-site-import-svg-default-fit="contain"
                />
                <div className="mt flex flex-col [line-height:1.05]">
                  <strong className="[color:#1c2b33] [font-size:.82rem]">
                    Meta
                  </strong>
                  <small className="[color:#5a6b73] [font-size:.62rem]">
                    Business Partner
                  </small>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h4 className="[color:#fff] [font-size:.92rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Soluciones
            </h4>
            <ul className="list-none">
              <li>
                <a href="#">CRM Comercial</a>
              </li>
              <li>
                <a href="/sachtml-039f14c87ea58b96">WhatsApp Multiagente</a>
              </li>
              <li>
                <a href="#">Email Marketing</a>
              </li>
              <li>
                <a href="#">Intranet Social</a>
              </li>
              <li>
                <a href="#">Metodología IMPULSA</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="[color:#fff] [font-size:.92rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Recursos
            </h4>
            <ul className="list-none">
              <li>
                <a href="#">Blog de Ventas</a>
              </li>
              <li>
                <a href="#">Blog IMPULSA</a>
              </li>
              <li>
                <a href="#">Tutoriales</a>
              </li>
              <li>
                <a href="#">¿Qué es un CRM?</a>
              </li>
              <li>
                <a href="#">Herramientas gratuitas</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="[color:#fff] [font-size:.92rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Empresa
            </h4>
            <ul className="list-none">
              <li>
                <a href="#">Nosotros</a>
              </li>
              <li>
                <a href="#">Contacto</a>
              </li>
              <li>
                <a href="#">Novedades</a>
              </li>
              <li>
                <a href="#">Trabaja con nosotros</a>
              </li>
              <li>
                <a href="#">Sé Partner</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="[color:#fff] [font-size:.92rem] [font-weight:700] [letter-spacing:-.02em] [line-height:1.12]">
              Países
            </h4>
            <ul className="list-none">
              <li>
                <a href="/indexhtml-213456c5dc963e03">🇨🇱 Chile</a>
              </li>
              <li>
                <a href="/peruhtml-9fb8a488f608c5f1">🇵🇪 Perú</a>
              </li>
              <li>
                <a href="/colombiahtml-26b970d9b209e51d">🇨🇴 Colombia</a>
              </li>
              <li>
                <a href="/mexicohtml-0fea4889c7edb7c5">🇲🇽 México</a>
              </li>
              <li>
                <a href="/latamhtml-aee28666f00b3e38">🌎 LATAM</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom flex flex-wrap gap-[16px] justify-between [border-top:1px_solid_rgba(255,255,255,.08)] [font-size:.84rem]">
          <span>
            © 2026 IMPULSA Suite Latinoamérica. Todos los derechos reservados.
          </span>
          <span>
            <a href="#">Términos</a> · <a href="#">Privacidad</a> ·{" "}
            <a href="#">Cookies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(
      document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"),
    );
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-site-import-scroll-header]",
      ),
    )
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(
            node.dataset["siteImportScrollHeader"] || "{}",
          );
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const {
        node,
        states,
        original,
        originalFill,
        transform,
        priority,
      } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true")
          continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if (
          [states.desktop, states.mobile].some(
            (entry) => entry && Object.hasOwn(entry, "fill"),
          )
        ) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform)
            node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [
            ...(value.added || []),
            ...(value.removed || []),
          ]) {
            if (typeof token !== "string" || !token || /\s/.test(token))
              continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (
          reset ||
          !state ||
          !Number.isFinite(state.threshold) ||
          scrollTop() < state.threshold
        )
          continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor)
            until =
              anchor.getBoundingClientRect().top +
              scrollTop() +
              innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (
          typeof state.fill === "string" &&
          state.fill.length <= 256 &&
          !/url\(/i.test(state.fill)
        )
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token))
            node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token))
            node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
