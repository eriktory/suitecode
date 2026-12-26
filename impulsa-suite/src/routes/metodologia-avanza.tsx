import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/metodologia-avanza.css?raw";

export const Route = createFileRoute("/metodologia-avanza")({
  head: () => ({
    meta: [
      { title: "Metodología AVANZA | Diagnóstico de madurez comercial B2B" },
      {
        name: "description",
        content: "Metodología AVANZA | Diagnóstico de madurez comercial B2B",
      },
      {
        property: "og:title",
        content: "Metodología AVANZA | Diagnóstico de madurez comercial B2B",
      },
      {
        property: "og:description",
        content: "Metodología AVANZA | Diagnóstico de madurez comercial B2B",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home" },
    },
  },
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeMobileMenu = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        mobileMenuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeMobileMenu);
    return () => document.removeEventListener("keydown", closeMobileMenu);
  }, [mobileMenuOpen]);
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const menuRoot2 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        ![menuRoot0.current, menuRoot1.current, menuRoot2.current].some(
          (root) => root?.contains(event.target as Node),
        )
      )
        setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu0(null);
    };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openMenu0]);
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="1"]{transform:none!important;}}}'
        }
      </style>
      <svg className="h-0 absolute w-0" aria-hidden="true">
        <defs>
          <symbol id="s-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </symbol>
          <symbol id="s-spark" viewBox="0 0 32 32">
            <path d="M14 3c1.3 7.4 3.6 9.7 11 11-7.4 1.3-9.7 3.6-11 11C12.7 17.6 10.4 15.3 3 14c7.4-1.3 9.7-3.6 11-11Zm12 17c.5 3.3 1.7 4.5 5 5-3.3.5-4.5 1.7-5 5-.5-3.3-1.7-4.5-5-5 3.3-.5 4.5-1.7 5-5Z" />
          </symbol>
          <symbol id="s-check" viewBox="0 0 24 24">
            <path d="m5 12 4.5 4.5L19 7" />
          </symbol>
          <symbol id="s-chart" viewBox="0 0 24 24">
            <path d="M4 20V4m0 16h16M8 15l3-3 3 2 5-6" />
          </symbol>
          <symbol id="s-chat" viewBox="0 0 24 24">
            <path d="M20 11.5a8 8 0 0 1-11.7 7L4 20l1.5-4.4A8 8 0 1 1 20 11.5Z" />
          </symbol>
          <symbol id="s-mail" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </symbol>
          <symbol id="s-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 21v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 10v-2a6 6 0 0 0-3-5.2" />
          </symbol>
          <symbol id="s-cal" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M3 10h18M8 3v4m8-4v4" />
          </symbol>
          <symbol id="s-bolt" viewBox="0 0 24 24">
            <path d="m13 2-9 12h7l-1 8 10-12h-7z" />
          </symbol>
          <symbol id="s-globe" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </symbol>
          <symbol id="s-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </symbol>
          <symbol id="s-chevron" viewBox="0 0 24 24">
            <path d="m6 9 6 6 6-6" />
          </symbol>
          <symbol id="s-route" viewBox="0 0 24 24">
            <path d="M5 5h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h10" />
            <circle cx="5" cy="5" r="1.5" />
            <circle cx="19" cy="17" r="1.5" />
          </symbol>
          <symbol id="s-grid" viewBox="0 0 24 24">
            <rect x="4" y="4" width="6" height="6" rx="1" />
            <rect x="14" y="4" width="6" height="6" rx="1" />
            <rect x="4" y="14" width="6" height="6" rx="1" />
            <rect x="14" y="14" width="6" height="6" rx="1" />
          </symbol>
          <symbol id="s-layers" viewBox="0 0 24 24">
            <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />
          </symbol>
          <symbol id="s-person" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 21v-1.5a7 7 0 0 1 14 0V21" />
          </symbol>
          <symbol id="s-target" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" />
            <circle cx="12" cy="12" r="4" />
            <path d="M12 12h.01" />
          </symbol>
          <symbol id="s-trend" viewBox="0 0 24 24">
            <path d="m4 17 6-6 4 3 6-7m-5 0h5v5" />
          </symbol>
          <symbol id="s-whatsapp" viewBox="0 0 24 24">
            <path d="M5 20l1-3a8 8 0 1 1 3 2.5L5 20Z" />
            <path d="M9 8.5c0 2.7 2.8 5.5 5.5 5.5l1-1.4-2-1.1-.9.8a4.3 4.3 0 0 1-2-2l.7-.8-1-2-1.3 1Z" />
          </symbol>
        </defs>
      </svg>
      <header
        className={mobileMenuOpen ? "suite-nav menu-open" : "suite-nav"}
        ref={(node) => {
          menuRoot0.current = node;
        }}
        id="suiteNav"
        data-site-import-scroll-header={
          '{"desktop":{"added":["is-scrolled"],"removed":[],"threshold":648},"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="suite-nav__inner">
          <a
            className="suite-brand"
            aria-label="IMPULSA Suite, inicio"
            href="/"
          >
            <img
              width={1848}
              height={537}
              src="/site-assets/97bdc4f8d1ed7e94.png"
              alt="IMPULSA Suite"
            />
          </a>
          <nav
            className="suite-nav__links"
            id="suiteMenu"
            aria-label="Navegación principal"
          >
            <a href="/">Inicio</a>
            <div
              className={
                openMenu0 === "observed-0"
                  ? "solutions-menu is-open"
                  : "solutions-menu"
              }
              onMouseEnter={() => {
                if (
                  window.matchMedia("(hover: hover) and (min-width: 981px)")
                    .matches
                )
                  setOpenMenu0("observed-0");
              }}
              onMouseLeave={() => {
                if (
                  window.matchMedia("(hover: hover) and (min-width: 981px)")
                    .matches
                )
                  setOpenMenu0(null);
              }}
            >
              <button
                className="solutions-menu__trigger"
                aria-expanded={openMenu0 === "observed-0"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-0" ? null : "observed-0",
                  );
                }}
                type="button"
                aria-controls="suiteSolutionsMenu"
              >
                Soluciones{" "}
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div
                className="solutions-menu__panel"
                data-import-mobile-style={"0"}
                hidden={openMenu0 === "observed-0" ? undefined : true}
                ref={(node) => {
                  menuRoot1.current = node;
                }}
                style={
                  openMenu0 === "observed-0"
                    ? ({
                        "--solutions-menu-offset": "0px",
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                      } as CSSProperties)
                    : ({
                        "--solutions-menu-offset": "0px",
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                        display: "none",
                      } as CSSProperties)
                }
                id="suiteSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="292"
              >
                <div className="solutions-menu__column">
                  <p>Plataforma</p>
                  <a className="solutions-menu__item" href="/crm">
                    {"\n            "}
                    <span className="solutions-menu__icon">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M4 20V4m0 16h16M8 15l3-3 3 2 5-6" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>IMPULSA CRM</b>
                      <small>Fuerza de ventas, clientes y cotizaciones</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/sac">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--blue">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M20 11.5a8 8 0 0 1-11.7 7L4 20l1.5-4.4A8 8 0 1 1 20 11.5Z" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>IMPULSA SAC</b>
                      <small>
                        Conversaciones por WhatsApp e inteligencia artificial
                      </small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/complementos">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--violet">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <rect x="4" y="4" width="6" height="6" rx="1" />
                        <rect x="14" y="4" width="6" height="6" rx="1" />
                        <rect x="4" y="14" width="6" height="6" rx="1" />
                        <rect x="14" y="14" width="6" height="6" rx="1" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Complementos</b>
                      <small>Capacidades para ampliar la Suite</small>
                    </span>
                    {"\n          "}
                  </a>
                </div>
                <div className="solutions-menu__column">
                  <p>Servicios</p>
                  <a className="solutions-menu__item" href="/metodologia">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--deep">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M5 5h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h10" />
                        <circle cx="5" cy="5" r="1.5" />
                        <circle cx="19" cy="17" r="1.5" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Metodología IMPULSA</b>
                      <small>Implementación, adopción y acompañamiento</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a
                    className="solutions-menu__item is-active"
                    aria-current="page"
                    href="#"
                  >
                    {"\n            "}
                    <span className="solutions-menu__icon">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M4 18l6-6 4 4 6-9m-5 0h5v5" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Metodología AVANZA</b>
                      <small>
                        Diagnóstico de madurez y consultoría comercial
                      </small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/servicios/ti">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--blue">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M9 15l6-6m-7 8-2 2a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m6-4 2-2a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Integraciones TI</b>
                      <small>Proyectos de integración a medida</small>
                    </span>
                    {"\n          "}
                  </a>
                </div>
                <div className="solutions-menu__column solutions-menu__column--agents">
                  <p>Agentes</p>
                  <a
                    className="solutions-menu__item"
                    href="/arm#conversacional"
                  >
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--blue">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M20 11.5a8 8 0 0 1-11.7 7L4 20l1.5-4.4A8 8 0 1 1 20 11.5Z" />
                        <path d="M9 12h6" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Conversacional</b>
                      <small>Atención por WhatsApp</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/arm#prospeccion">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--deep">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="8" />
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 12h.01" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Prospección</b>
                      <small>Califica prospectos</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/arm#oportunidades">
                    {"\n            "}
                    <span className="solutions-menu__icon">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="m4 17 6-6 4 3 6-7m-5 0h5v5" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Oportunidades</b>
                      <small>Seguimiento y cotizaciones</small>
                    </span>
                    {"\n          "}
                  </a>
                  <a className="solutions-menu__item" href="/arm#postventa">
                    {"\n            "}
                    <span className="solutions-menu__icon solutions-menu__icon--violet">
                      <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="m5 12 4.5 4.5L19 7" />
                        <circle cx="12" cy="12" r="9" />
                      </svg>
                    </span>
                    {"\n            "}
                    <span>
                      <b>Postventa</b>
                      <small>Consultas y tickets</small>
                    </span>
                    {"\n          "}
                  </a>
                </div>
              </div>
            </div>
            <a href="/planes">Planes</a>
            <a href="/casos">Casos</a>
            <div
              className={
                openMenu0 === "observed-1"
                  ? "resources-menu is-open"
                  : "resources-menu"
              }
              onMouseEnter={() => {
                if (
                  window.matchMedia("(hover: hover) and (min-width: 981px)")
                    .matches
                )
                  setOpenMenu0("observed-1");
              }}
              onMouseLeave={() => {
                if (
                  window.matchMedia("(hover: hover) and (min-width: 981px)")
                    .matches
                )
                  setOpenMenu0(null);
              }}
            >
              <button
                className="resources-menu__trigger"
                aria-expanded={openMenu0 === "observed-1"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-1" ? null : "observed-1",
                  );
                }}
                type="button"
                aria-controls="suiteResourcesMenu"
              >
                Recursos{" "}
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div
                className="resources-menu__panel"
                data-import-mobile-style={"1"}
                hidden={openMenu0 === "observed-1" ? undefined : true}
                ref={(node) => {
                  menuRoot2.current = node;
                }}
                style={
                  openMenu0 === "observed-1"
                    ? {
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                      }
                    : {
                        opacity: "1",
                        transform: "translateX(-50%)",
                        visibility: "visible",
                        display: "none",
                      }
                }
                id="suiteResourcesMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="378"
              >
                <section
                  className="resources-menu__column"
                  aria-label="Utilidades"
                >
                  <p>Utilidades</p>
                  <a
                    className="resources-menu__item"
                    href="https://tutoriales.impulsasac.com/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Academia <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Tutoriales y guías para utilizar IMPULSA</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e36-32bd-7694-9d0f-549ca77254d4"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Blog Ventas{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>
                        Estrategias de ventas, CRM y gestión comercial
                      </small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="https://impulsagratis.com/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Herramientas Gratis{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>
                        Herramientas gratuitas para gestionar y vender
                      </small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="/trabaja-con-nosotros"
                  >
                    <span>
                      <b>Trabaja con nosotros</b>
                      <small>Únete a nuestro equipo</small>
                    </span>
                  </a>
                </section>
                <section
                  className="resources-menu__column"
                  aria-label="Empresa"
                >
                  <p>Empresa</p>
                  <a
                    className="resources-menu__item"
                    href="/lp/referidos"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Referidos{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Recomienda IMPULSA y accede a beneficios</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="/lp/partner"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Partner <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Conoce nuestro programa de partners</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="/nosotros"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Nosotros <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Conoce a IMPULSA y nuestra historia</small>
                    </span>
                  </a>
                  <a
                    className="resources-menu__item"
                    href="https://www.impulsasuite.com/blog/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>
                      <b>
                        Novedades IMPULSA{" "}
                        <i aria-label="Abre en una nueva pestaña">↗</i>
                      </b>
                      <small>Lo último en nuestra empresa</small>
                    </span>
                  </a>
                </section>
              </div>
            </div>
            <a
              className="suite-nav__login"
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e36-32bd-7694-9d0f-549ca77254d4"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a
              className="suite-nav__cta suite-nav__cta--mobile button button--small"
              href="/contacto"
            >
              Solicitar demostración
            </a>
          </nav>
          <div className="suite-nav__actions">
            <a
              className="suite-nav__cta suite-nav__cta--desktop button button--small"
              href="/contacto"
            >
              Solicitar demostración
            </a>
            <button
              className="suite-menu-button"
              id="suiteMenuButton"
              type="button"
              aria-label="Abrir menú"
              aria-controls="suiteMenu"
              aria-expanded={mobileMenuOpen}
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <svg>
                <use {...({ href: "#s-menu" } as any)} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main className="suite-avanza">
        <ImportedHeaderDiagnosticaTuOperaciN />
        <section
          className="avanza-decision pt-[8px] pr-0 pb-[26px] pl-0"
          aria-labelledby="avanza-decision-title"
        >
          <div className="suite-container avanza-decision__grid items-start [background:linear-gradient(110deg,rgb(244,251,250),rgb(245,249,252))] rounded-[18px] grid gap-y-[22px] gap-x-[45px] m-auto p-[clamp(22px,3.7vw,45px)] [border:1px_solid_var(--avanza-border)]">
            <div>
              <h2
                className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.58rem,3vw,2.4rem)] tracking-[-0.04em]"
                id="avanza-decision-title"
              >
                Una base para decidir qué cambiar primero
              </h2>
              <p className="text-(--avanza-muted) mb-0">
                La evaluación combina entrevistas con gerencias, jefaturas y
                vendedores, datos del negocio y la perspectiva de clientes. Así
                puedes contrastar cómo se diseñó el proceso con lo que ocurre en
                la práctica.
              </p>
            </div>
            <ul
              className="grid gap-[9px] list-none mt-[3px] mr-0 mb-0 ml-0 p-0"
              role="list"
            >
              <li className="items-start flex gap-[8px]">
                <svg
                  className="text-(--suite-teal) fill-none flex-none h-[18px] mt-[3px] w-[18px]"
                  aria-hidden="true"
                >
                  <use {...({ href: "#s-check" } as any)} />
                </svg>{" "}
                Entender cómo se gestiona la venta en cada equipo o unidad.
              </li>
              <li className="items-start flex gap-[8px]">
                <svg
                  className="text-(--suite-teal) fill-none flex-none h-[18px] mt-[3px] w-[18px]"
                  aria-hidden="true"
                >
                  <use {...({ href: "#s-check" } as any)} />
                </svg>{" "}
                Medir la madurez comercial con criterios comparables.
              </li>
              <li className="items-start flex gap-[8px]">
                <svg
                  className="text-(--suite-teal) fill-none flex-none h-[18px] mt-[3px] w-[18px]"
                  aria-hidden="true"
                >
                  <use {...({ href: "#s-check" } as any)} />
                </svg>{" "}
                Identificar las brechas y sus causas.
              </li>
              <li className="items-start flex gap-[8px]">
                <svg
                  className="text-(--suite-teal) fill-none flex-none h-[18px] mt-[3px] w-[18px]"
                  aria-hidden="true"
                >
                  <use {...({ href: "#s-check" } as any)} />
                </svg>{" "}
                Ordenar las mejoras por impacto y esfuerzo.
              </li>
            </ul>
          </div>
        </section>
        <ImportedSectionSeisEtapasDelDiagn />
        <ImportedSection12DimensionesDeMadurez />
        <ImportedSectionEligeLaProfundidadDel />
        <section
          className="py-[clamp(42px,6.2vw,78px)] pt-[15px]!"
          aria-labelledby="avanza-faq-title"
        >
          <div className="suite-container avanza-faq__grid grid gap-y-[14px] gap-x-[30px] m-auto">
            <h2
              className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.58rem,3vw,2.4rem)] tracking-[-0.04em]"
              id="avanza-faq-title"
            >
              Antes de empezar
            </h2>
            <div>
              <details className="py-0 px-[13px] [border-block-start:1px_solid_var(--avanza-border)]">
                <summary className="cursor-pointer font-bold py-[13px]">
                  ¿Necesito usar IMPULSA CRM?
                </summary>
                <p className="text-(--avanza-muted) mb-0 pb-[13px]">
                  Puedes hacer el diagnóstico con tu sistema actual. AVANZA es
                  un proyecto de consultoría y la decisión de implementar
                  tecnología queda en manos de tu empresa.
                </p>
              </details>
              <details className="py-0 px-[13px] [border-block-start:1px_solid_var(--avanza-border)]">
                <summary className="cursor-pointer font-bold py-[13px]">
                  ¿Qué información necesita el equipo?
                </summary>
                <p className="text-(--avanza-muted) mb-0 pb-[13px]">
                  Revisamos los datos disponibles de ventas, cotizaciones,
                  oportunidades y clientes, junto con la documentación del
                  proceso y el acceso a las personas que participan en él.
                </p>
              </details>
              <details className="py-0 px-[13px] [border-block-end:1px_solid_var(--avanza-border)] [border-block-start:1px_solid_var(--avanza-border)]">
                <summary className="cursor-pointer font-bold py-[13px]">
                  ¿Qué pasa después del diagnóstico?
                </summary>
                <p className="text-(--avanza-muted) mb-0 pb-[13px]">
                  Tu equipo recibe los hallazgos y la hoja de ruta para decidir
                  qué llevar a la práctica. Si luego quieres configurar y
                  adoptar IMPULSA, puedes conocer la{" "}
                  <a
                    className="avanza-link items-center inline-flex text-[0.9rem] font-bold gap-[6px]"
                    href="/metodologia"
                  >
                    Metodología IMPULSA
                  </a>
                  .
                </p>
              </details>
            </div>
          </div>
        </section>
        <section
          className="avanza-final pb-[clamp(45px,7vw,82px)]"
          aria-labelledby="avanza-final-title"
        >
          <div className="suite-container avanza-final__panel items-center [background:linear-gradient(115deg,rgb(6,75,82),rgb(23,111,120))] rounded-[19px] text-white grid gap-y-[18px] gap-x-[28px] m-auto p-[clamp(22px,4vw,44px)]">
            <div>
              <h2
                className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.58rem,3vw,2.4rem)] tracking-[-0.04em]"
                id="avanza-final-title"
              >
                Conversemos sobre tu proceso comercial.
              </h2>
              <p className="text-[#deefee] max-w-[600px]">
                En la primera sesión revisamos tus objetivos, las unidades que
                te interesa evaluar y los datos con los que podemos trabajar.
              </p>
            </div>
            <a
              className="button button--white [@media(max-width:800px)]:justify-self-start"
              href="/contacto?servicio=avanza"
            >
              Solicitar sesión de alineamiento{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <ImportedFooter />
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon66922751614"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon223480235420"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedHeaderDiagnosticaTuOperaciN() {
  return (
    <header className="avanza-hero [background:linear-gradient(rgb(243,251,251)_0%,rgb(255,255,255)_81%)] isolate overflow-hidden py-[clamp(46px,6vw,88px)] relative">
      <div
        className="suite-hero-surface__glow inset-0 pointer-events-none absolute -z-1"
        aria-hidden="true"
      />
      <div className="suite-container avanza-hero__grid items-center grid gap-[clamp(28px,4.5vw,68px)] m-auto">
        <div>
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Metodología AVANZA
          </span>
          <h1 className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(2.2rem,4.4vw,4.25rem)] tracking-[-0.04em]">
            Diagnostica tu operación comercial.{" "}
            <em className="[background:linear-gradient(115deg,rgb(8,127,129),rgb(50,120,179))_padding-box_text] text-(--suite-teal) not-italic [-webkit-text-fill-color:transparent]">
              Decide dónde mejorar.
            </em>
          </h1>
          <p className="text-(--avanza-muted) text-[clamp(1rem,1.6vw,1.15rem)] max-w-[540px]">
            Consultoría estratégica para empresas B2B. Evaluamos con tu equipo
            cómo se vende hoy, qué frena el proceso y qué mejoras conviene
            priorizar.
          </p>
          <div className="items-center flex flex-wrap gap-y-[13px] gap-x-[20px] mt-[23px]">
            <a className="button" href="/contacto?servicio=avanza">
              Solicitar sesión de alineamiento{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="avanza-link items-center inline-flex text-[0.9rem] font-bold gap-[6px]"
              href="#etapas-avanza"
            >
              Ver las seis etapas{" "}
              <svg
                className="fill-none flex-none h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </div>
        <figure className="avanza-hero__visual bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffa6] [box-shadow:rgba(0,82,88,0.36)_0px_24px_55px_-29px] m-0 p-[7px]">
          <img
            className="block h-auto w-full"
            src="/site-assets/b3d060d07e304817.webp"
            alt="Equipo comercial en una sesión de trabajo revisando un mapa de procesos y sus datos."
            width="1160"
            height="870"
            fetchPriority="high"
          />
        </figure>
      </div>
    </header>
  );
}

function ImportedSectionSeisEtapasDelDiagn() {
  return (
    <section
      className="py-[clamp(42px,6.2vw,78px)]"
      id="etapas-avanza"
      aria-labelledby="avanza-etapas-title"
    >
      <div className="suite-container m-auto">
        <header className="mb-[clamp(18px,3vw,28px)] max-w-[710px]">
          <h2
            className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.58rem,3vw,2.4rem)] tracking-[-0.04em]"
            id="avanza-etapas-title"
          >
            Seis etapas, del diagnóstico a la hoja de ruta
          </h2>
          <p className="text-(--avanza-muted) mb-0">
            Cada etapa deja un entregable revisable. Contrastamos los hallazgos
            con tu equipo antes de cerrar las recomendaciones.
          </p>
        </header>
        <ol
          className="avanza-stages grid gap-[13px] list-none m-0 p-0"
          role="list"
        >
          <li className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid gap-[12px] grid-cols-[auto_minmax(0px,1fr)] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <span
              className="avanza-stage__letter bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#167f80] rounded-[9px] text-white grid h-[36px] place-items-center w-[36px]"
              aria-hidden="true"
            >
              A
            </span>
            <div>
              <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
                Alineamiento
              </h3>
              <p className="text-(--avanza-muted) text-[0.92rem]">
                Acordamos objetivos, cobertura, preguntas y datos necesarios.
              </p>
              <strong className="text-[#17686c] text-[0.84rem]">
                Carta de alcance
              </strong>
            </div>
          </li>
          <li className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid gap-[12px] grid-cols-[auto_minmax(0px,1fr)] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <span
              className="avanza-stage__letter bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#167f80] rounded-[9px] text-white grid h-[36px] place-items-center w-[36px]"
              aria-hidden="true"
            >
              V
            </span>
            <div>
              <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
                Vista
              </h3>
              <p className="text-(--avanza-muted) text-[0.92rem]">
                Entrevistamos a líderes y equipos de venta. Contrastamos sus
                perspectivas con encuestas y observación del trabajo.
              </p>
              <strong className="text-[#17686c] text-[0.84rem]">
                Hallazgos preliminares
              </strong>
            </div>
          </li>
          <li className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid gap-[12px] grid-cols-[auto_minmax(0px,1fr)] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <span
              className="avanza-stage__letter bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#167f80] rounded-[9px] text-white grid h-[36px] place-items-center w-[36px]"
              aria-hidden="true"
            >
              A
            </span>
            <div>
              <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
                Análisis
              </h3>
              <p className="text-(--avanza-muted) text-[0.92rem]">
                Revisamos datos comerciales para medir conversión, tiempos,
                cartera y desempeño.
              </p>
              <strong className="text-[#17686c] text-[0.84rem]">
                Tablero de indicadores
              </strong>
            </div>
          </li>
          <li className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid gap-[12px] grid-cols-[auto_minmax(0px,1fr)] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <span
              className="avanza-stage__letter bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#3176a9] rounded-[9px] text-white grid h-[36px] place-items-center w-[36px]"
              aria-hidden="true"
            >
              N
            </span>
            <div>
              <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
                Navegación
              </h3>
              <p className="text-(--avanza-muted) text-[0.92rem]">
                Mapeamos cómo se ejecutan los procesos y contrastamos ese
                recorrido con la experiencia de los clientes.
              </p>
              <strong className="text-[#17686c] text-[0.84rem]">
                Mapa del proceso actual y puntos críticos
              </strong>
            </div>
          </li>
          <li className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid gap-[12px] grid-cols-[auto_minmax(0px,1fr)] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <span
              className="avanza-stage__letter bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#3176a9] rounded-[9px] text-white grid h-[36px] place-items-center w-[36px]"
              aria-hidden="true"
            >
              Z
            </span>
            <div>
              <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
                Zonificación
              </h3>
              <p className="text-(--avanza-muted) text-[0.92rem]">
                Evaluamos la madurez de cada dimensión e identificamos las
                causas de las brechas.
              </p>
              <strong className="text-[#17686c] text-[0.84rem]">
                Puntaje de madurez y mapa de calor
              </strong>
            </div>
          </li>
          <li className="content-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] grid gap-[12px] grid-cols-[auto_minmax(0px,1fr)] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <span
              className="avanza-stage__letter bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#3176a9] rounded-[9px] text-white grid h-[36px] place-items-center w-[36px]"
              aria-hidden="true"
            >
              A
            </span>
            <div>
              <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
                Avance
              </h3>
              <p className="text-(--avanza-muted) text-[0.92rem]">
                Priorizamos las iniciativas por impacto y esfuerzo, y validamos
                la hoja de ruta con tu equipo.
              </p>
              <strong className="text-[#17686c] text-[0.84rem]">
                Hoja de ruta y presentación ejecutiva
              </strong>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSection12DimensionesDeMadurez() {
  return (
    <section
      className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--avanza-tint) py-[clamp(42px,6.2vw,78px)]"
      aria-labelledby="avanza-dimensiones-title"
    >
      <div className="suite-container m-auto">
        <header className="mb-[clamp(18px,3vw,28px)] max-w-[710px]">
          <h2
            className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.58rem,3vw,2.4rem)] tracking-[-0.04em]"
            id="avanza-dimensiones-title"
          >
            12 dimensiones de madurez comercial
          </h2>
          <p className="text-(--avanza-muted) mb-0">
            Cruzamos evidencia del proceso con indicadores de tu operación, como
            conversión de cotizaciones, tiempos de respuesta, concentración de
            cartera y precisión de las proyecciones.
          </p>
        </header>
        <div className="avanza-dimensions grid gap-[13px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <h3 className="text-[#14666a] font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
              Estrategia y organización
            </h3>
            <ul className="text-(--avanza-muted) grid text-[0.92rem] gap-[5px] mt-[10px] mr-0 mb-0 ml-0 ps-[18px]">
              <li className="marker:text-(--suite-teal)">
                Estrategia comercial
              </li>
              <li className="marker:text-(--suite-teal)">
                Organización y cobertura
              </li>
            </ul>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <h3 className="text-[#14666a] font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
              Proceso y cliente
            </h3>
            <ul className="text-(--avanza-muted) grid text-[0.92rem] gap-[5px] mt-[10px] mr-0 mb-0 ml-0 ps-[18px]">
              <li className="marker:text-(--suite-teal)">
                Procesos comerciales
              </li>
              <li className="marker:text-(--suite-teal)">
                Gestión de oportunidades
              </li>
              <li className="marker:text-(--suite-teal)">
                Gestión de clientes
              </li>
            </ul>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <h3 className="text-[#14666a] font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
              Personas y gobierno
            </h3>
            <ul className="text-(--avanza-muted) grid text-[0.92rem] gap-[5px] mt-[10px] mr-0 mb-0 ml-0 ps-[18px]">
              <li className="marker:text-(--suite-teal)">
                Personas y capacidades
              </li>
              <li className="marker:text-(--suite-teal)">Gestión y gobierno</li>
            </ul>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <h3 className="text-[#14666a] font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
              Datos, tecnología y resultados
            </h3>
            <ul className="text-(--avanza-muted) grid text-[0.92rem] gap-[5px] mt-[10px] mr-0 mb-0 ml-0 ps-[18px]">
              <li className="marker:text-(--suite-teal)">Datos</li>
              <li className="marker:text-(--suite-teal)">Tecnología</li>
              <li className="marker:text-(--suite-teal)">Automatización</li>
              <li className="marker:text-(--suite-teal)">
                Experiencia del cliente
              </li>
              <li className="marker:text-(--suite-teal)">
                Desempeño comercial
              </li>
            </ul>
          </article>
        </div>
        <div className="avanza-scale items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e9f6f4] border border-solid border-[#d2e7e7] rounded-[13px] grid gap-y-[15px] gap-x-[24px] mt-[16px] p-[17px]">
          <div>
            <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.05rem] tracking-[-0.04em]">
              Escala de madurez
            </h3>
            <p className="text-(--avanza-muted) mb-0">
              Evaluamos cada dimensión de 1 a 5 con comportamientos observables.
              El mapa de calor facilita la comparación entre equipos o unidades
              evaluadas.
            </p>
          </div>
          <ol
            className="grid gap-[6px] list-none m-0 p-0"
            aria-label="Niveles de madurez"
            role="list"
          >
            <li className="items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffc4] rounded-[8px] text-[#244f57] flex flex-col text-[0.8rem] gap-[4px] wrap-anywhere p-[7px]">
              <b className="text-[#17696e]">1</b> Reactivo
            </li>
            <li className="items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffc4] rounded-[8px] text-[#244f57] flex flex-col text-[0.8rem] gap-[4px] wrap-anywhere p-[7px]">
              <b className="text-[#17696e]">2</b> Básico
            </li>
            <li className="items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffc4] rounded-[8px] text-[#244f57] flex flex-col text-[0.8rem] gap-[4px] wrap-anywhere p-[7px]">
              <b className="text-[#17696e]">3</b> Estandarizado
            </li>
            <li className="items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffc4] rounded-[8px] text-[#244f57] flex flex-col text-[0.8rem] gap-[4px] wrap-anywhere p-[7px]">
              <b className="text-[#17696e]">4</b> Gestionado
            </li>
            <li className="items-start bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffc4] rounded-[8px] text-[#244f57] flex flex-col text-[0.8rem] gap-[4px] wrap-anywhere p-[7px]">
              <b className="text-[#17696e]">5</b> Optimizado
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionEligeLaProfundidadDel() {
  return (
    <section
      className="py-[clamp(42px,6.2vw,78px)]"
      id="alcances-avanza"
      aria-labelledby="avanza-alcance-title"
    >
      <div className="suite-container m-auto">
        <header className="mb-[clamp(18px,3vw,28px)] max-w-[710px]">
          <h2
            className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.58rem,3vw,2.4rem)] tracking-[-0.04em]"
            id="avanza-alcance-title"
          >
            Elige la profundidad del diagnóstico
          </h2>
          <p className="text-(--avanza-muted) mb-0">
            Definimos el alcance según las unidades que quieras evaluar, los
            datos disponibles y las decisiones que necesites tomar.
          </p>
        </header>
        <div className="avanza-scopes grid gap-[13px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.24rem] tracking-[-0.04em]">
              Esencial
            </h3>
            <p className="text-(--avanza-muted) mb-0">
              Una lectura ejecutiva de la operación y las primeras mejoras que
              conviene abordar.
            </p>
            <ul className="text-(--avanza-muted) grid text-[0.92rem] gap-[5px] mt-[10px] mr-0 mb-0 ml-0 ps-[18px]">
              <li className="py-px marker:text-(--suite-teal)">
                Diagnóstico de un proceso a alto nivel
              </li>
              <li className="py-px marker:text-(--suite-teal)">
                Principales brechas y primeras acciones a 90 días
              </li>
              <li className="py-px marker:text-(--suite-teal)">
                Presentación a la gerencia comercial
              </li>
            </ul>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f1fbf9] border-[#bcdedb]! rounded-[14px] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.24rem] tracking-[-0.04em]">
              Profesional
            </h3>
            <p className="text-(--avanza-muted) mb-0">
              Un diagnóstico más profundo para decidir inversiones y alinear a
              distintas áreas.
            </p>
            <ul className="text-(--avanza-muted) grid text-[0.92rem] gap-[5px] mt-[10px] mr-0 mb-0 ml-0 ps-[18px]">
              <li className="py-px marker:text-(--suite-teal)">
                Procesos clave y comparación entre unidades
              </li>
              <li className="py-px marker:text-(--suite-teal)">
                Indicadores, brechas y sus causas
              </li>
              <li className="py-px marker:text-(--suite-teal)">
                Hoja de ruta de hasta 12 meses
              </li>
            </ul>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] p-[18px] [border:1px_solid_var(--avanza-border)]">
            <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[1.24rem] tracking-[-0.04em]">
              Estratégico
            </h3>
            <p className="text-(--avanza-muted) mb-0">
              Una visión consolidada para organizaciones con múltiples unidades,
              sucursales o mercados.
            </p>
            <ul className="text-(--avanza-muted) grid text-[0.92rem] gap-[5px] mt-[10px] mr-0 mb-0 ml-0 ps-[18px]">
              <li className="py-px marker:text-(--suite-teal)">
                Comparación con prácticas de referencia del sector
              </li>
              <li className="py-px marker:text-(--suite-teal)">
                Caso de negocio de alto nivel por iniciativa
              </li>
              <li className="py-px marker:text-(--suite-teal)">
                Hoja de ruta por etapas y presentación ejecutiva
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] text-[#d1e5e5] pt-[65px] pr-0 pb-[25px] pl-0">
      <div className="suite-container m-auto">
        <div className="footer-grid grid">
          <div className="[@media(max-width:560px)]:col-start-1 [@media(max-width:560px)]:col-end-[-1] [@media(max-width:860px)]:col-start-1 [@media(max-width:860px)]:col-end-[-1]">
            <img
              className="w-[180px]"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="text-[#a8c7c6] text-[0.88rem] leading-[1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex gap-[9px]">
              <img
                className="max-h-[30px] max-w-[52px] object-contain opacity-80"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="text-white pl-[9px] [border-left:1px_solid_rgba(255,255,255,0.2)] [font:600_0.76rem_Poppins]">
                Meta
                <br />
                <small className="text-[#a8c7c6] font-normal">
                  Business Partner
                </small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Productos
            </h3>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/crm">
              IMPULSA CRM
            </a>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/sac">
              IMPULSA SAC
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/complementos"
            >
              Complementos
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/metodologia"
            >
              Metodología
            </a>
          </div>
          <div>
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Empresa
            </h3>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/nosotros">
              Nosotros
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/trabaja-con-nosotros"
            >
              Trabaja con nosotros
            </a>
            <span className="text-[#b7d1d0] block text-[0.85rem] my-[9px] mx-0">
              <a
                className="inline text-[0.85rem] m-0"
                href="/tos"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="inline text-[0.85rem] m-0"
                href="/privacidad"
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Recursos
            </h3>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e36-32bd-7694-9d0f-549ca77254d4"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/lp/partner"
            >
              Sé Partner
            </a>
          </div>
        </div>
        <div className="footer-bottom text-[#97b9b8] text-[0.75rem] gap-[20px] justify-between mt-[45px] pt-[29px] [border-top:1px_solid_rgba(255,255,255,0.13)] [@media(max-width:560px)]:leading-[1.8]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials items-center gap-[12px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex-row! [@media(max-width:560px)]:flex-nowrap [@media(max-width:560px)]:mt-[14px]"
            aria-label="Redes sociales de IMPULSA"
          >
            {"\n        "}
            <a
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
              aria-label="LinkedIn de IMPULSA"
              href="https://www.linkedin.com/company/impulsasuite/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px] w-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M5.3 3.5A1.8 1.8 0 1 1 5.3 7a1.8 1.8 0 0 1 0-3.5ZM3.8 8.5h3V20h-3V8.5ZM8.8 8.5h2.9v1.6h.1c.4-.8 1.4-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.3V20h-3v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20h-3V8.5Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
              aria-label="Instagram de IMPULSA"
              href="https://www.instagram.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px] w-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M7.5 2.8h9a4.7 4.7 0 0 1 4.7 4.7v9a4.7 4.7 0 0 1-4.7 4.7h-9a4.7 4.7 0 0 1-4.7-4.7v-9a4.7 4.7 0 0 1 4.7-4.7Zm0 2A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.7-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
              aria-label="TikTok de IMPULSA"
              href="https://www.tiktok.com/@impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px] w-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M15.3 3c.3 2.2 1.5 3.6 3.7 3.8v3.1a7 7 0 0 1-3.6-1.1v6.7a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.1a2.5 2.5 0 1 0 1.5 2.3V3h3Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className={
                "grid h-[32px] m-0 place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
              }
              aria-label="Facebook de IMPULSA"
              href="https://www.facebook.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px] w-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M13.7 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.5V13h2.8v8h3.4Z" />
              </svg>
            </a>
            {"\n      "}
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
