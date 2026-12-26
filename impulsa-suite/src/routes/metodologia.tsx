import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/metodologia.css?raw";

export const Route = createFileRoute("/metodologia")({
  head: () => ({
    meta: [
      {
        title:
          "Metodología IMPULSA | Implementación, adopción y acompañamiento",
      },
      {
        name: "description",
        content:
          "Metodología IMPULSA | Implementación, adopción y acompañamiento",
      },
      {
        property: "og:title",
        content:
          "Metodología IMPULSA | Implementación, adopción y acompañamiento",
      },
      {
        property: "og:description",
        content:
          "Metodología IMPULSA | Implementación, adopción y acompañamiento",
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
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuButton = useRef<HTMLButtonElement | null>(null);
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
      <svg className="suite-sprite absolute" aria-hidden="true">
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
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileMenuOpen(false);
            setOpenMenu0(null);
            mobileMenuButton.current?.focus();
          }
        }}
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
                data-site-import-responsive="284"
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
                  <a
                    className="solutions-menu__item is-active"
                    aria-current="page"
                    href="#"
                  >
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
                    className="solutions-menu__item"
                    href="/metodologia-avanza"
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
                data-site-import-responsive="370"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e21-24bf-723c-ab37-201e86ded8b6"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e21-24bf-723c-ab37-201e86ded8b6"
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
              ref={mobileMenuButton}
              type="button"
              aria-label="Abrir menú"
              aria-controls="suiteMenu"
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                setMobileMenuOpen((open) => !open);
                setOpenMenu0(null);
              }}
            >
              <svg>
                <use {...({ href: "#s-menu" } as any)} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main className="suite-methodology bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white">
        <ImportedSectionLaTecnologAFunciona />
        <ImportedSectionUnaMetodologAQue />
        <ImportedSectionDeTusProcesosActuales />
        <ImportedSectionSeguimosPresentesCuandoTu />
        <ImportedSectionUnaPlataformaConfiguradaPara />
        <section className="methodology-cta [background:linear-gradient(115deg,rgb(3,76,82),rgb(8,127,133))] text-white text-center">
          <div className="suite-container m-auto max-w-[840px]">
            <span className="eyebrow items-center text-[#a9eee8] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              Conversemos
            </span>
            <h2 className="text-white tracking-[-0.045em]">
              Implementar tecnología es el comienzo. Convertirla en parte del
              proceso es donde aparece el valor.
            </h2>
            <p className="text-[#d2efed] text-[1.02rem] leading-[1.65] max-w-[690px]">
              Conversemos sobre cómo implementar IMPULSA en tu empresa y
              acompañar a tu equipo durante la puesta en marcha.
            </p>
            <div>
              <a
                className="button button--white [@media(max-width:620px)]:w-full"
                href="/contacto"
              >
                Solicitar una conversación{" "}
                <svg>
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="methodology-cta__link underline-offset-4 [font:600_0.85rem_Poppins,Arial,sans-serif]"
                href="/#ecosistema"
              >
                Conocer IMPULSA Suite
              </a>
            </div>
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
        id="batBeacon788619436804"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon666886547649"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionLaTecnologAFunciona() {
  return (
    <section className="methodology-hero [background:linear-gradient(rgb(243,251,251)_0%,rgb(255,255,255)_81%)] isolate overflow-hidden relative">
      <div
        className="suite-hero-surface__glow inset-0 pointer-events-none absolute -z-1"
        aria-hidden="true"
      />
      <div className="suite-container methodology-hero__grid items-center grid m-auto">
        <div className="[@media(max-width:950px)]:max-w-[720px]">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Metodología IMPULSA
          </span>
          <h1 className="tracking-tighter">
            La tecnología funciona mejor cuando el equipo sabe cómo{" "}
            <em className="bg-clip-text text-transparent not-italic">
              incorporarla.
            </em>
          </h1>
          <p className="text-(--suite-muted) text-[1.04rem] leading-[1.7]">
            Planificamos, configuramos y ponemos en marcha IMPULSA junto a tu
            equipo. Después del lanzamiento, seguimos presentes para apoyar el
            uso, resolver dudas y detectar oportunidades de mejora.
          </p>
          <div className="methodology-hero__actions flex-wrap gap-[12px] mt-[27px] [@media(max-width:620px)]:grid-cols-[1fr]">
            <a
              className={
                "button button--ghost [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a57] [&:focus-visible]:outline-offset-4 [@media(max-width:620px)]:w-full"
              }
              href="#relacion-continua"
            >
              Conoce nuestra metodología
            </a>
          </div>
        </div>
        <div
          className="methodology-hero__visual relative [@media(max-width:950px)]:m-auto [@media(max-width:950px)]:max-w-[700px] [@media(max-width:950px)]:w-full"
          aria-label="Etapas de colaboración entre IMPULSA y el equipo del cliente"
        >
          <img
            className="border border-solid border-[#cfe2e2] rounded-[20px] [box-shadow:rgba(4,69,73,0.16)_0px_24px_45px] block h-auto w-full"
            src="/site-assets/3dcf23bf591f2d7c.webp"
            alt="Equipo planificando la implementación de IMPULSA"
            width="1310"
            height="1200"
          />
          <div className="methodology-journey-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-background border border-solid border-[#d5e7e6] rounded-[12px] [box-shadow:rgba(4,69,73,0.12)_0px_14px_26px] py-[15px] px-[18px] absolute [@media(max-width:620px)]:left-[8px] [@media(prefers-reduced-motion:reduce)]:transition-none">
            <span className="text-(--suite-teal) block tracking-widest mb-[4px] uppercase [font:700_0.62rem_Poppins,Arial,sans-serif]">
              Junto a tu equipo
            </span>
            <b className="text-(--suite-ink) block [font:600_0.76rem/1.55_Poppins,Arial,sans-serif]">
              Planificamos <i className="text-(--suite-teal) not-italic">→</i>{" "}
              configuramos <i className="text-(--suite-teal) not-italic">→</i>{" "}
              acompañamos
            </b>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaMetodologAQue() {
  return (
    <section className="methodology-overview" id="relacion-continua">
      <div className="suite-container m-auto">
        <header className="methodology-heading ml-auto mr-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Una relación continua
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.045em]">
            Una metodología que continúa después de la puesta en marcha.
          </h2>
          <p className="text-(--suite-muted) text-[1.04rem] leading-[1.7]">
            Implementar es el comienzo. El objetivo es que IMPULSA sea utilizado
            de forma consistente y aporte información para gestionar mejor.
          </p>
        </header>
        <div className="methodology-phases items-center grid">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[17px] [box-shadow:rgba(6,74,77,0.05)_0px_10px_24px]">
            <span className="text-(--suite-teal) tracking-widest uppercase [font:700_0.66rem_Poppins,Arial,sans-serif]">
              Fase 01
            </span>
            <h3 className="tracking-[-0.03em]">
              Implementación y puesta en marcha
            </h3>
            <p className="text-(--suite-muted) text-[0.88rem] leading-[1.6]">
              Definimos objetivos, configuramos la solución, trabajamos los
              datos y preparamos al equipo para comenzar a operar.
            </p>
          </article>
          <div
            className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#effafa] border border-solid border-[#bcdedd] rounded-[50%] text-(--suite-teal) grid h-[41px] m-auto place-items-center w-[41px] [font:700_1.15rem_Poppins,Arial,sans-serif] [@media(max-width:620px)]:[transform:rotate(90deg)] [@media(prefers-reduced-motion:reduce)]:transition-none"
            aria-hidden="true"
          >
            →
          </div>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[17px] [box-shadow:rgba(6,74,77,0.05)_0px_10px_24px]">
            <span className="text-(--suite-teal) tracking-widest uppercase [font:700_0.66rem_Poppins,Arial,sans-serif]">
              Fase 02
            </span>
            <h3 className="tracking-[-0.03em]">
              Adopción y evolución continua
            </h3>
            <p className="text-(--suite-muted) text-[0.88rem] leading-[1.6]">
              Una vez en funcionamiento, acompañamos consultas, uso, ajustes y
              oportunidades de mejora.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDeTusProcesosActuales() {
  return (
    <section
      className="methodology-process bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f5fafb]"
      id="proceso"
    >
      <div className="suite-container m-auto">
        <header className="methodology-heading max-w-[760px]">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Implementación inicial
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.045em]">
            De tus procesos actuales a una operación preparada para trabajar con
            IMPULSA.
          </h2>
        </header>
        <ol className="methodology-timeline grid list-none m-0 p-0 [counter-reset:steps_0]">
          <li className="methodology-step [@media(max-width:620px)]:grid [@media(max-width:620px)]:gap-[12px] [@media(max-width:620px)]:grid-cols-[35px_1fr]">
            <span className="methodology-step__number bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[9px] text-white grid h-[32px] place-items-center w-[32px] [font:700_0.7rem_Poppins,Arial,sans-serif]">
              01
            </span>
            <article>
              <h3 className="text-(--suite-ink) tracking-tight">
                Descubrimiento
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.58]">
                Conocemos la empresa, los equipos involucrados, los objetivos y
                el proceso que se busca mejorar.
              </p>
              <ul>
                <li>Objetivos</li>
                <li>Responsables</li>
                <li>Alcance inicial</li>
                <li>Procesos prioritarios</li>
              </ul>
            </article>
          </li>
          <li className="methodology-step [@media(max-width:620px)]:grid [@media(max-width:620px)]:gap-[12px] [@media(max-width:620px)]:grid-cols-[35px_1fr]">
            <span className="methodology-step__number bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[9px] text-white grid h-[32px] place-items-center w-[32px] [font:700_0.7rem_Poppins,Arial,sans-serif]">
              02
            </span>
            <article>
              <h3 className="text-(--suite-ink) tracking-tight">
                Diseño del proceso
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.58]">
                Traducimos la operación actual a una estructura clara de etapas,
                datos, usuarios y responsabilidades.
              </p>
              <ul>
                <li>Flujo comercial o de atención</li>
                <li>Estados y etapas</li>
                <li>Roles</li>
                <li>Información necesaria</li>
              </ul>
            </article>
          </li>
          <li className="methodology-step [@media(max-width:620px)]:grid [@media(max-width:620px)]:gap-[12px] [@media(max-width:620px)]:grid-cols-[35px_1fr]">
            <span className="methodology-step__number bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[9px] text-white grid h-[32px] place-items-center w-[32px] [font:700_0.7rem_Poppins,Arial,sans-serif]">
              03
            </span>
            <article>
              <h3 className="text-(--suite-ink) tracking-tight">
                Configuración
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.58]">
                Configuramos IMPULSA de acuerdo con el proceso definido y las
                capacidades contratadas.
              </p>
              <ul>
                <li>Usuarios y permisos</li>
                <li>Etapas y campos</li>
                <li>Automatizaciones</li>
                <li>Notificaciones</li>
              </ul>
            </article>
          </li>
          <li className="methodology-step [@media(max-width:620px)]:grid [@media(max-width:620px)]:gap-[12px] [@media(max-width:620px)]:grid-cols-[35px_1fr]">
            <span className="methodology-step__number bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[9px] text-white grid h-[32px] place-items-center w-[32px] [font:700_0.7rem_Poppins,Arial,sans-serif]">
              04
            </span>
            <article>
              <h3 className="text-(--suite-ink) tracking-tight">
                Datos e integraciones
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.58]">
                Preparamos la información inicial y evaluamos las conexiones
                necesarias con otros sistemas, según el alcance contratado.
              </p>
              <ul>
                <li>Clientes, productos e inventario</li>
                <li>ERP o SAP Business One</li>
                <li>Make y APIs</li>
                <li>WhatsApp API</li>
              </ul>
            </article>
          </li>
          <li className="methodology-step [@media(max-width:620px)]:grid [@media(max-width:620px)]:gap-[12px] [@media(max-width:620px)]:grid-cols-[35px_1fr]">
            <span className="methodology-step__number bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[9px] text-white grid h-[32px] place-items-center w-[32px] [font:700_0.7rem_Poppins,Arial,sans-serif]">
              05
            </span>
            <article>
              <h3 className="text-(--suite-ink) tracking-tight">
                Capacitación
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.58]">
                Entrenamos a administradores, líderes y usuarios para que
                comprendan cómo utilizar IMPULSA dentro de su trabajo diario.
              </p>
              <ul>
                <li>Capacitación por rol</li>
                <li>Casos reales</li>
                <li>Material de apoyo</li>
                <li>Resolución de dudas</li>
              </ul>
            </article>
          </li>
          <li className="methodology-step [@media(max-width:620px)]:grid [@media(max-width:620px)]:gap-[12px] [@media(max-width:620px)]:grid-cols-[35px_1fr]">
            <span className="methodology-step__number bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[9px] text-white grid h-[32px] place-items-center w-[32px] [font:700_0.7rem_Poppins,Arial,sans-serif]">
              06
            </span>
            <article>
              <h3 className="text-(--suite-ink) tracking-tight">
                Puesta en marcha
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.58]">
                Acompañamos el inicio de la operación, observamos el uso y
                realizamos ajustes iniciales cuando corresponde.
              </p>
              <ul>
                <li>Activación</li>
                <li>Validación</li>
                <li>Primeros usuarios</li>
                <li>Ajustes de inicio</li>
              </ul>
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionSeguimosPresentesCuandoTu() {
  return (
    <section className="methodology-ongoing bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white">
      <div className="suite-container m-auto">
        <header className="methodology-heading ml-auto mr-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Después de la implementación
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.045em]">
            Seguimos presentes cuando tu equipo comienza a operar.
          </h2>
          <p className="text-(--suite-muted) text-[1.04rem] leading-[1.7]">
            La puesta en marcha no termina la relación. Acompañamos el uso de la
            plataforma para resolver dudas, fortalecer la adopción y detectar
            oportunidades de mejora.
          </p>
        </header>
        <div className="methodology-service-cards grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[15px]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e5f7f5] rounded-[10px] text-(--suite-teal) grid h-[39px] place-items-center w-[39px] [font:700_1.05rem_Poppins,Arial,sans-serif]">
              ↗
            </span>
            <h3 className="tracking-[-0.03em]">Soporte operativo</h3>
            <p className="text-(--suite-muted) text-[0.85rem] leading-[1.6]">
              Atendemos consultas funcionales y ayudamos al equipo a continuar
              avanzando cuando aparecen dudas en el uso cotidiano.
            </p>
            <ul>
              <li>Consultas de uso</li>
              <li>Orientación funcional</li>
              <li>Escalamiento cuando corresponde</li>
            </ul>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[15px]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e5f7f5] rounded-[10px] text-(--suite-teal) grid h-[39px] place-items-center w-[39px] [font:700_1.05rem_Poppins,Arial,sans-serif]">
              ◎
            </span>
            <h3 className="tracking-[-0.03em]">Adopción</h3>
            <p className="text-(--suite-muted) text-[0.85rem] leading-[1.6]">
              Ayudamos a que líderes y usuarios incorporen IMPULSA en sus
              rutinas y procesos de trabajo.
            </p>
            <ul>
              <li>Seguimiento del uso</li>
              <li>Buenas prácticas</li>
              <li>Apoyo a nuevos usuarios</li>
            </ul>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[15px]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e5f7f5] rounded-[10px] text-(--suite-teal) grid h-[39px] place-items-center w-[39px] [font:700_1.05rem_Poppins,Arial,sans-serif]">
              ✦
            </span>
            <h3 className="tracking-[-0.03em]">Mejora continua</h3>
            <p className="text-(--suite-muted) text-[0.85rem] leading-[1.6]">
              Identificamos configuraciones, automatizaciones y ajustes que
              pueden mejorar la forma en que la empresa trabaja con IMPULSA.
            </p>
            <ul>
              <li>Recomendaciones</li>
              <li>Ajustes de proceso</li>
              <li>Nuevas capacidades</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaPlataformaConfiguradaPara() {
  return (
    <section className="methodology-results [background:linear-gradient(135deg,rgb(242,251,250),rgb(255,255,255))]">
      <div className="suite-container methodology-results__grid items-center grid m-auto">
        <div>
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            El resultado
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.045em]">
            Una plataforma configurada para la operación real de tu empresa.
          </h2>
          <div className="methodology-results__list grid gap-[13px] mt-[26px]">
            <article className="py-[14px] px-0 [border-top:1px_solid_rgb(214,231,230)]">
              <h3 className="tracking-[-0.02em]">Procesos más claros</h3>
              <p className="text-(--suite-muted) text-[0.78rem] leading-[1.52]">
                El equipo entiende qué debe hacer, qué información registrar y
                cómo avanzar en cada etapa.
              </p>
            </article>
            <article className="py-[14px] px-0 [border-top:1px_solid_rgb(214,231,230)]">
              <h3 className="tracking-[-0.02em]">Información disponible</h3>
              <p className="text-(--suite-muted) text-[0.78rem] leading-[1.52]">
                Clientes, conversaciones, oportunidades y actividades quedan
                disponibles para seguimiento y toma de decisiones.
              </p>
            </article>
            <article className="py-[14px] px-0 [border-top:1px_solid_rgb(214,231,230)]">
              <h3 className="tracking-[-0.02em]">Equipos preparados</h3>
              <p className="text-(--suite-muted) text-[0.78rem] leading-[1.52]">
                Los usuarios reciben capacitación y contexto para incorporar la
                plataforma a su trabajo.
              </p>
            </article>
            <article className="py-[14px] px-0 [border-top:1px_solid_rgb(214,231,230)]">
              <h3 className="tracking-[-0.02em]">Evolución acompañada</h3>
              <p className="text-(--suite-muted) text-[0.78rem] leading-[1.52]">
                IMPULSA puede ajustarse a medida que cambian los procesos,
                prioridades y necesidades del negocio.
              </p>
            </article>
          </div>
        </div>
        <div className="[@media(max-width:620px)]:-order-1">
          <img
            className="rounded-[20px] [box-shadow:rgba(4,69,73,0.13)_0px_20px_42px] block h-auto w-full"
            src="/site-assets/23a995ad2b7d861b.webp"
            alt="Equipo colaborando durante la adopción de IMPULSA"
            width="1331"
            height="1181"
            loading="lazy"
          />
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
            <h3 className="text-white text-[0.9rem] tracking-[0px]">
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
            <a className="block text-[0.85rem] my-[9px] mx-0" href="#">
              Metodología
            </a>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem] tracking-[0px]">Empresa</h3>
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
            <h3 className="text-white text-[0.9rem] tracking-[0px]">
              Recursos
            </h3>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e21-24bf-723c-ab37-201e86ded8b6"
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
              <svg aria-hidden="true" viewBox="0 0 24 24">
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
              <svg aria-hidden="true" viewBox="0 0 24 24">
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
              <svg aria-hidden="true" viewBox="0 0 24 24">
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
              <svg aria-hidden="true" viewBox="0 0 24 24">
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
