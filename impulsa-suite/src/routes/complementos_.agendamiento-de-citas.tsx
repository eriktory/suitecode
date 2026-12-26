import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/complementos.agendamiento-de-citas.css?raw";

export const Route = createFileRoute("/complementos_/agendamiento-de-citas")({
  head: () => ({
    meta: [
      {
        title:
          "Agendamiento de citas CRM | Agenda comercial conectada con clientes",
      },
      {
        name: "description",
        content:
          "Agendamiento de citas CRM | Agenda comercial conectada con clientes",
      },
      {
        property: "og:title",
        content:
          "Agendamiento de citas CRM | Agenda comercial conectada con clientes",
      },
      {
        property: "og:description",
        content:
          "Agendamiento de citas CRM | Agenda comercial conectada con clientes",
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
                data-site-import-responsive="345"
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
                data-site-import-responsive="431"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e34-a05c-7081-8d38-404edaf0ed91"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e34-a05c-7081-8d38-404edaf0ed91"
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
      <main className="complement-product text-[#526b70]">
        <nav
          className="complement-breadcrumb suite-container text-[#718786] flex flex-wrap text-[0.78rem] gap-[8px] m-auto"
          aria-label="Breadcrumb"
        >
          <a href="/">Inicio</a>
          <span>/</span>
          <a href="/complementos">Complementos</a>
          <span>/</span>
          <span aria-current="page">Agendamiento de citas CRM</span>
        </nav>
        <ImportedSectionConvierteLaCoordinaciN />
        <ImportedSectionNoSeTrataSolo />
        <ImportedSectionDesdeLaDisponibilidadHasta />
        <ImportedSectionUnaAgendaPreparadaPara />
        <ImportedSectionLaAgendaConectadaCon />
        <ImportedSectionOrganizaLaAtenciN />
        <section className="complement-ecosystem bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6fb] py-[84px] px-0 text-center">
          <div className="suite-container m-auto max-w-[810px]">
            <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              Ecosistema IMPULSA
            </span>
            <h2 className="text-(--cpi) tracking-tighter">
              De la conversación a la cita y de la cita al seguimiento.
            </h2>
            <p className="text-[1rem] leading-[1.65] max-w-[680px]">
              IMPULSA SAC puede complementar el proceso permitiendo que una
              conversación de WhatsApp se transforme en una cita asociada con la
              gestión del cliente.
            </p>
            <small className="text-[#718786] block mb-[19px]">
              IMPULSA SAC se contrata por separado. Integración según alcance
              funcional y técnico.
            </small>
            <a className={"\x74ext-link"} href="/sac">
              Conocer IMPULSA SAC{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </section>
        <section className="complement-service bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white">
          <div className="suite-container items-center grid m-auto">
            <div>
              <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
                Acompañamiento
              </span>
              <h2 className="text-(--cpi) tracking-tighter">
                Configuramos la agenda de acuerdo con tu operación.
              </h2>
              <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
                Revisamos cómo coordina citas tu equipo, definimos responsables,
                disponibilidad y datos requeridos, y acompañamos la puesta en
                marcha para que el proceso sea adoptado.
              </p>
            </div>
            <ul className="grid gap-[10px] list-none m-0 p-0">
              <li className="py-[13px] px-[15px]">Revisión del proceso</li>
              <li className="py-[13px] px-[15px]">Configuración y roles</li>
              <li className="py-[13px] px-[15px]">Capacitación del equipo</li>
              <li className="py-[13px] px-[15px]">Apoyo al lanzamiento</li>
            </ul>
            <p className="text-[#718786] text-[0.76rem] col-start-1 col-end-[-1] leading-[1.72] max-w-[650px]">
              La configuración y el acompañamiento se definen según el plan y
              alcance contratado.
            </p>
          </div>
        </section>
        <ImportedSectionInformaciNParaEvaluar />
        <section className="complement-final [background:radial-gradient(circle_at_50%_0px,rgba(22,170,165,0.25),transparent_55%),rgb(8,63,67)] text-[#dcefed] text-center">
          <div className="suite-container m-auto max-w-[780px]">
            <span className="eyebrow items-center text-[#a9eee8] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              Conversemos
            </span>
            <h2 className="text-white tracking-tighter">
              Conecta tu agenda con el proceso comercial.
            </h2>
            <p className="max-w-[620px]">
              Revisamos cómo coordina citas tu equipo y te mostramos una
              configuración alineada con tus clientes, responsables y
              seguimiento.
            </p>
            <a className="button button--white" href="/contacto">
              Solicitar demostración{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <small className="text-[#a8c6c4] block text-[0.72rem] mt-[23px]">
              Complemento disponible para IMPULSA CRM · Cotización según alcance
              y configuración
            </small>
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
        id="batBeacon588367693066"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon770647903764"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionConvierteLaCoordinaciN() {
  return (
    <section className="complement-hero [background:radial-gradient(circle_at_85%_15%,rgba(22,170,165,0.2),transparent_28%),rgb(247,252,252)]">
      <div className="suite-container complement-hero__grid items-center grid m-auto">
        <div className="suite-reveal is-visible">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Complemento de IMPULSA CRM
          </span>
          <h1 className="text-(--cpi) tracking-[-0.06em]">
            Convierte la coordinación de citas en{" "}
            <em className="bg-clip-text text-transparent not-italic">
              parte de tu proceso comercial.
            </em>
          </h1>
          <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
            Organiza la disponibilidad de tu equipo, facilita la reserva de
            reuniones y conserva cada cita asociada con el cliente y su
            seguimiento comercial.
          </p>
          <ul className="complement-points text-(--cpi) grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Disponibilidad organizada</li>
            <li>Citas conectadas con clientes</li>
            <li>Seguimiento comercial centralizado</li>
          </ul>
          <div className="items-center flex flex-wrap gap-[19px]">
            <a className="button" href="/contacto">
              Solicitar demostración{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a className={"\x74ext-link"} href="#como-funciona">
              Ver cómo funciona{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </div>
        <div
          className="appointments-calendar suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#cfe6e4] rounded-[18px] [box-shadow:rgba(5,105,103,0.12)_0px_20px_44px] text-(--cpi) overflow-hidden p-[20px]"
          role="img"
          aria-label="Vista ilustrativa de agenda comercial con cita confirmada"
        >
          <header className="flex justify-between mb-[17px] [font:700_0.86rem_Poppins,Arial,sans-serif]">
            <b>Agenda comercial</b>
            <span className="text-(--cpd) text-[0.68rem]">Martes 21</span>
          </header>
          <div className="appointments-calendar__body grid gap-[15px]">
            <ol className="grid gap-[8px] list-none m-0 p-0">
              <li className="gap-[9px] p-[10px]">
                <time className="text-(--cpd) font-bold">09:30</time>
                <span>Disponible</span>
              </li>
              <li className="is-confirmed gap-[9px] p-[10px]">
                <time className="text-(--cpd) font-bold">11:00</time>
                <span>
                  <b>Demostración · Empresa Industrial</b>
                  <small className="text-[#718786] block">
                    Camila Torres · Confirmada
                  </small>
                </span>
              </li>
              <li className="gap-[9px] p-[10px]">
                <time className="text-(--cpd) font-bold">15:30</time>
                <span>
                  <b>Seguimiento comercial</b>
                  <small className="text-[#718786] block">
                    Cliente asociado
                  </small>
                </span>
              </li>
            </ol>
            <aside className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7fbff] rounded-[10px] flex flex-col text-[0.7rem] gap-[4px] p-[12px]">
              <small className="text-[#718786] block mt-[7px]">Cliente</small>
              <b>Empresa ABC</b>
              <small className="text-[#718786] block mt-[7px]">
                Responsable
              </small>
              <b>Camila Torres</b>
              <i className="text-(--cpd) text-[0.59rem] not-italic mt-[7px] py-[4px] px-[6px]">
                Cita confirmada
              </i>
              <i className="text-(--cpd) text-[0.59rem] not-italic mt-[7px] py-[4px] px-[6px]">
                Seguimiento creado
              </i>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNoSeTrataSolo() {
  return (
    <section className="complement-value">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Una agenda con contexto comercial
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            No se trata solo de reservar una hora.
          </h2>
          <p className="text-[1rem] leading-[1.65]">
            Cada cita forma parte de una relación con un prospecto o cliente.
            IMPULSA conecta la coordinación de reuniones con la información, las
            actividades y el seguimiento de tu equipo comercial.
          </p>
        </header>
        <div className="complement-card-grid grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Coordinación manual
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              El equipo coordina horarios mediante correos, mensajes y llamadas.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La disponibilidad y las citas se organizan desde un mismo proceso.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Reuniones sin contexto
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              La reunión queda separada de la información del cliente y la
              oportunidad.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La cita puede mantenerse asociada al contacto y al seguimiento
              comercial.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Seguimiento inconsistente
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Después de la reunión, los próximos pasos dependen de
              recordatorios personales.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              El equipo conserva la trazabilidad y continuidad de cada atención.
            </strong>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDesdeLaDisponibilidadHasta() {
  return (
    <section
      className="complement-process bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f3fbfa]"
      id="como-funciona"
    >
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Cómo funciona
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Desde la disponibilidad hasta el seguimiento.
          </h2>
        </header>
        <ol className="grid list-none m-0 p-0">
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              1
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Configura la agenda
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              Define responsables, disponibilidad, horarios y atenciones según
              la operación del equipo.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              2
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              El cliente o el equipo agenda
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              La cita se registra utilizando los canales y mecanismos
              disponibles en la configuración contratada.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              3
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              La cita queda centralizada
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              La reunión se organiza con responsable, fecha, estado e
              información asociada.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              4
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Continúa el proceso comercial
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              El equipo registra resultados, actividades y próximos pasos dentro
              del contexto del cliente.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionUnaAgendaPreparadaPara() {
  return (
    <section className="complement-capabilities">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Capacidades
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Una agenda preparada para la operación comercial.
          </h2>
        </header>
        <div className="complement-card-grid complement-card-grid--four grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Disponibilidad y reservas
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Organiza disponibilidad y registra reuniones de acuerdo con la
              configuración definida.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">Responsables</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Asigna cada atención al integrante correspondiente del equipo.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Confirmación y reprogramación
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Gestiona la programación de citas según las capacidades
              contratadas.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Relación con clientes
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Mantiene la atención vinculada con el contexto comercial.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Seguimiento de atenciones
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Conserva el historial y continuidad de las actividades realizadas.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Configuración según alcance
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Define el flujo de agenda de acuerdo con procesos y necesidades de
              la empresa.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaAgendaConectadaCon() {
  return (
    <section className="complement-feature [background:linear-gradient(135deg,rgb(8,63,67),rgb(5,105,103))] text-[#ffffffd1]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Citas + CRM
          </span>
          <h2 className="text-white tracking-tighter">
            La agenda conectada con la información del cliente.
          </h2>
          <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
            Consulta antecedentes, actividades y oportunidades antes de cada
            reunión, y conserva los resultados dentro del proceso comercial.
          </p>
          <ul className="complement-points text-white grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Información de contacto y empresa</li>
            <li>Responsable asignado</li>
            <li>Contexto de la oportunidad</li>
            <li>Actividades y próximos pasos</li>
          </ul>
        </div>
        <div
          className="appointments-crm bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#cfe6e4] rounded-[18px] [box-shadow:rgba(5,105,103,0.12)_0px_20px_44px] text-(--cpi) overflow-hidden p-[20px]"
          role="img"
          aria-label="Vista ilustrativa de contacto CRM y actividad de cita"
        >
          <header className="flex justify-between mb-[17px] [font:700_0.86rem_Poppins,Arial,sans-serif]">
            <b>Empresa ABC</b>
            <span className="text-(--cpd) text-[0.68rem]">Contacto CRM</span>
          </header>
          <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f4faf9] rounded-[9px] text-[0.75rem] leading-[1.72] max-w-[650px] p-[11px]">
            <small className="text-[#718786] block">Oportunidad</small>
            <b>Implementación comercial</b>
          </p>
          <ol className="grid gap-[8px] list-none m-0 p-0">
            <li className="gap-[9px] p-[10px]">
              <time className="text-(--cpd) font-bold">11:00</time>
              <span>
                <b>Cita confirmada</b>
                <small className="text-[#718786] block">
                  Demostración con Camila
                </small>
              </span>
            </li>
            <li className="gap-[9px] p-[10px]">
              <time className="text-(--cpd) font-bold">12:00</time>
              <span>
                <b>Próximo paso</b>
                <small className="text-[#718786] block">
                  Registrar resultados y seguimiento
                </small>
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionOrganizaLaAtenciN() {
  return (
    <section className="complement-feature bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7fcfc] text-[#526b70]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div
          className="appointments-availability bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#cfe6e4] rounded-[18px] [box-shadow:rgba(5,105,103,0.12)_0px_20px_44px] text-(--cpi) overflow-hidden p-[20px] [@media(max-width:560px)]:order-2"
          role="img"
          aria-label="Vista ilustrativa de disponibilidad del equipo"
        >
          <header className="flex justify-between mb-[17px] [font:700_0.86rem_Poppins,Arial,sans-serif]">
            <b>Disponibilidad del equipo</b>
            <span className="text-(--cpd) text-[0.68rem]">Semana</span>
          </header>
          <div className="grid gap-[8px] grid-cols-[repeat(3,1fr)]">
            <i />
            <i className="busy" />
            <i />
            <i />
            <i className="busy" />
            <i />
            <i />
            <i />
            <i className="busy" />
          </div>
          <p className="flex text-[0.68rem] justify-between leading-[1.72] max-w-[650px]">
            <span>Camila</span>
            <span>Martín</span>
            <span>Andrea</span>
          </p>
        </div>
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Disponibilidad del equipo
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Organiza la atención según responsables y horarios.
          </h2>
          <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
            Centraliza la disponibilidad comercial para coordinar reuniones sin
            depender de múltiples conversaciones entre clientes y ejecutivos.
          </p>
          <ul className="complement-points text-white grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Agenda por responsable</li>
            <li>Horarios y bloques disponibles</li>
            <li>Duración definida según atención</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionInformaciNParaEvaluar() {
  return (
    <section className="complement-faq bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f4fbfa]">
      <div className="suite-container m-auto max-w-[820px]">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Preguntas frecuentes
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Información para evaluar el complemento.
          </h2>
        </header>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Agendamiento de citas es parte de IMPULSA CRM?
          </summary>
          <p className="text-[0.87rem]">
            Es un complemento que puede incorporarse a una configuración de
            IMPULSA CRM de acuerdo con el alcance comercial definido.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Los clientes pueden reservar una hora?
          </summary>
          <p className="text-[0.87rem]">
            La modalidad de reserva depende de la configuración y de las
            capacidades disponibles en la solución contratada.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Puedo asignar citas a distintos ejecutivos?
          </summary>
          <p className="text-[0.87rem]">
            La agenda puede configurarse con responsables y disponibilidad de
            acuerdo con la operación del equipo.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿La cita queda vinculada con el cliente?
          </summary>
          <p className="text-[0.87rem]">
            Puede mantenerse asociada con la información comercial del contacto
            o empresa dentro del CRM, según la configuración implementada.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Se pueden enviar recordatorios?
          </summary>
          <p className="text-[0.87rem]">
            Los recordatorios y canales utilizados dependen de las capacidades y
            alcance contratado.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Se integra con WhatsApp?
          </summary>
          <p className="text-[0.87rem]">
            IMPULSA SAC puede complementar el proceso de conversación y
            agendamiento según el alcance funcional y técnico definido.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Tiene un costo adicional?
          </summary>
          <p className="text-[0.87rem]">
            Sí. El complemento se cotiza según las capacidades, configuración y
            nivel de servicio requerido.
          </p>
        </details>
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
            <a href="/crm">IMPULSA CRM</a>
            <a href="/sac">IMPULSA SAC</a>
            <a href="/complementos">Complementos</a>
            <a href="/metodologia">Metodología</a>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem] tracking-[0px]">Empresa</h3>
            <a href="/nosotros">Nosotros</a>
            <a
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a href="/trabaja-con-nosotros">Trabaja con nosotros</a>
            <span className="footer-legal-links text-[#b7d1d0] block text-[0.85rem] my-[9px] mx-0">
              <a href="/tos" rel="noopener noreferrer" target="_blank">
                TOS
              </a>{" "}
              y{" "}
              <a href="/privacidad" rel="noopener noreferrer" target="_blank">
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem] tracking-[0px]">
              Recursos
            </h3>
            <a
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e34-a05c-7081-8d38-404edaf0ed91"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a href="/lp/partner">Sé Partner</a>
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
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
                "h-[32px] place-items-center w-[32px] [transition:color_0.2s,background_0.2s,border-color_0.2s] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#ffffff1f]"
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
