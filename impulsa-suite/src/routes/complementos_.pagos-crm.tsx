import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/complementos.pagos-crm.css?raw";

export const Route = createFileRoute("/complementos_/pagos-crm")({
  head: () => ({
    meta: [
      {
        title: "Pagos CRM | Links de pago y cotizaciones conectadas con ventas",
      },
      {
        name: "description",
        content:
          "Pagos CRM | Links de pago y cotizaciones conectadas con ventas",
      },
      {
        property: "og:title",
        content:
          "Pagos CRM | Links de pago y cotizaciones conectadas con ventas",
      },
      {
        property: "og:description",
        content:
          "Pagos CRM | Links de pago y cotizaciones conectadas con ventas",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home complement-payments-page" },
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e34-a0bb-7142-934f-b29a2baf492d"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e34-a0bb-7142-934f-b29a2baf492d"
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
          <span aria-current="page">Pagos CRM</span>
        </nav>
        <ImportedSectionDeLaCotizaciN />
        <ImportedSectionElPagoTambiN />
        <ImportedSectionDeLaCotizaciN2 />
        <ImportedSectionUnaFormaMS />
        <ImportedSectionFacilitaElSiguientePaso />
        <ImportedSectionElEquipoVeEl />
        <section className="complement-ecosystem bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6fb] py-[84px] px-0 text-center">
          <div className="suite-container m-auto max-w-[810px]">
            <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              Ecosistema IMPULSA
            </span>
            <h2 className="text-(--cpi) tracking-tighter">
              Cotizaciones, pagos y seguimiento en una misma operación.
            </h2>
            <p className="text-[1rem] leading-[1.65] max-w-[680px]">
              Pagos CRM complementa las cotizaciones y la gestión de
              oportunidades de IMPULSA CRM. También puede integrarse con los
              canales y procesos definidos para tu empresa.
            </p>
            <small className="text-[#718786] block mb-[19px]">
              Los medios de pago, proveedores, disponibilidad, costos y flujos
              de confirmación dependen de la configuración y del alcance
              contratado.
            </small>
            <a className={"\x74ext-link"} href="/crm">
              Conocer IMPULSA CRM{" "}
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
                Implementación
              </span>
              <h2 className="text-(--cpi) tracking-tighter">
                Configuramos el cobro de acuerdo con tu proceso.
              </h2>
              <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
                Revisamos tus cotizaciones, los proveedores de pago, los
                responsables y los pasos posteriores a la confirmación para
                definir una experiencia alineada con tu operación.
              </p>
            </div>
            <ul className="grid gap-[10px] list-none m-0 p-0">
              <li className="py-[13px] px-[15px]">
                Revisión del proceso de cobro
              </li>
              <li className="py-[13px] px-[15px]">
                Configuración de proveedor y permisos
              </li>
              <li className="py-[13px] px-[15px]">
                Vinculación con cotizaciones y CRM
              </li>
              <li className="py-[13px] px-[15px]">
                Capacitación y apoyo al lanzamiento
              </li>
            </ul>
            <p className="text-[#718786] text-[0.76rem] col-start-1 col-end-[-1] leading-[1.72] max-w-[650px]">
              La disponibilidad de medios de pago, integración, costos por
              transacción y acompañamiento se definen según la propuesta
              comercial y los proveedores involucrados.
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
              Conecta tus cotizaciones con el momento del pago.
            </h2>
            <p className="max-w-[620px]">
              Revisamos tu proceso comercial y de cobro para proponerte una
              configuración de Pagos CRM acorde con tu empresa.
            </p>
            <a className="button button--white" href="/contacto">
              Solicitar demostración{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <small className="text-[#a8c6c4] block text-[0.72rem] mt-[23px]">
              Complemento disponible para IMPULSA CRM · Cotización según
              proveedor, configuración y alcance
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
        id="batBeacon75205662394"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon863174094102"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionDeLaCotizaciN() {
  return (
    <section className="complement-hero [background:radial-gradient(circle_at_85%_15%,rgba(22,170,165,0.2),transparent_28%),rgb(247,252,252)]">
      <div className="suite-container complement-hero__grid items-center grid m-auto">
        <div>
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Complemento de IMPULSA CRM
          </span>
          <h1 className="text-(--cpi) tracking-[-0.06em]">
            De la cotización aceptada al{" "}
            <em className="bg-clip-text text-transparent not-italic">
              pago con contexto.
            </em>
          </h1>
          <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
            Recibe pagos de tus cotizaciones o genera links de pago vinculados a
            clientes, oportunidades y acciones de IMPULSA CRM.
          </p>
          <ul className="complement-points text-(--cpi) grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Links de pago desde el CRM</li>
            <li>Cotizaciones conectadas con el cobro</li>
            <li>Seguimiento comercial y de pago en un solo lugar</li>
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
          className="payments-checkout bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c8e5e2] rounded-[18px] [box-shadow:rgba(5,105,103,0.14)_0px_20px_44px] text-(--cpi) overflow-hidden p-[22px]"
          role="img"
          aria-label="Vista ilustrativa de cotización con link de pago"
        >
          <header className="items-center flex justify-between mb-[21px] [font:700_0.84rem_Poppins,Arial,sans-serif]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e2f6f3] rounded-[99px] text-(--cpd) text-[0.65rem] py-[5px] px-[9px]">
              IMPULSA CRM
            </span>
            <b>Pago pendiente</b>
          </header>
          <div className="payments-checkout__customer items-center flex gap-[12px] pb-[18px] [border-bottom:1px_solid_rgb(226,239,238)]">
            <i className="text-(--cpd) grid place-items-center [font:700_0.75rem_Poppins,Arial,sans-serif]">
              AC
            </i>
            <div>
              <b className="block">Andina Comercial</b>
              <small className="text-[#718786] block text-[0.7rem] mt-[3px]">
                Cotización #COT-1028
              </small>
            </div>
          </div>
          <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
            <small className="text-[#718786] block text-[0.72rem]">
              Total a pagar
            </small>
            <strong className="[font:700_1.55rem_Poppins,Arial,sans-serif]">
              $1.248.000
            </strong>
          </p>
          <div className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#effaf8] rounded-[10px] flex text-[0.72rem] justify-between p-[13px]">
            <span>Link de pago generado</span>
            <b className="text-(--cpd)">Listo para enviar</b>
          </div>
          <footer className="flex gap-[9px] mt-[16px]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cpd) rounded-[8px] text-white flex-1 p-[10px] text-center [font:600_0.69rem_Poppins,Arial,sans-serif]">
              Enviar link
            </span>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f4f3] rounded-[8px] text-(--cpd) flex-1 p-[10px] text-center [font:600_0.69rem_Poppins,Arial,sans-serif]">
              Ver cotización
            </span>
          </footer>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionElPagoTambiN() {
  return (
    <section className="complement-value">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Cobros conectados con ventas
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            El pago también es parte de la relación comercial.
          </h2>
          <p className="text-[1rem] leading-[1.65]">
            Pagos CRM permite que el equipo continúe el proceso después de
            enviar una cotización, sin perder el vínculo entre el cliente, la
            oportunidad, el cobro y las acciones de seguimiento.
          </p>
        </header>
        <div className="complement-card-grid complement-card-grid--four grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Pago fuera de contexto
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              El cobro se gestiona en canales separados de la cotización.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              El link de pago nace desde el contexto comercial.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Seguimiento manual
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              El equipo debe consultar por separado si el cliente ya pagó.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              El estado de pago acompaña el seguimiento de la oportunidad.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">Links dispersos</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Los links se crean sin una referencia clara al cliente o la venta.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              Los pagos pueden quedar vinculados con acciones del CRM.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Menos continuidad
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              El proceso se corta entre la aceptación y el cierre comercial.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              El equipo puede activar el siguiente paso con más contexto.
            </strong>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDeLaCotizaciN2() {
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
            De la cotización al pago y al seguimiento.
          </h2>
        </header>
        <ol className="grid list-none m-0 p-0">
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              1
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Preparas la cotización
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              El equipo trabaja la propuesta dentro de su proceso comercial en
              IMPULSA CRM.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              2
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Generas un link de pago
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              Cuando corresponde, se crea un link vinculado a la cotización,
              cliente u oportunidad.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              3
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Lo compartes con el cliente
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              Envía el link mediante los canales definidos por tu operación.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              4
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              El cliente realiza el pago
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              El pago se procesa mediante el proveedor y configuración
              contratados.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              5
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Continúas la gestión
            </h3>
            <p className="text-[0.84rem] leading-[1.55]">
              El equipo consulta el estado y activa las acciones comerciales u
              operativas necesarias.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionUnaFormaMS() {
  return (
    <section className="complement-capabilities">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Capacidades
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Una forma más conectada de gestionar pagos.
          </h2>
        </header>
        <div className="complement-card-grid complement-card-grid--four grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">Links de pago</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Genera links para compartir con clientes de acuerdo con la
              configuración disponible.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Cotizaciones asociadas
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Vincula el cobro con la propuesta comercial que dio origen al
              pago.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Cliente y oportunidad
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Conserva el contexto del contacto, empresa y oportunidad
              comercial.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">Estado de pago</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Consulta la información disponible para continuar el seguimiento.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">Acciones de CRM</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Usa el pago como parte de flujos y actividades definidos por el
              equipo.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Historial comercial
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Mantén las gestiones de cobro junto a otras interacciones con el
              cliente.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Recordatorios y seguimiento
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Coordina las acciones posteriores según el proceso de tu empresa.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Configuración por alcance
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Define proveedores, permisos y flujos según la solución
              contratada.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFacilitaElSiguientePaso() {
  return (
    <section className="complement-feature [background:linear-gradient(135deg,rgb(8,63,67),rgb(5,105,103))] text-[#ffffffd1]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Cotización + link de pago
          </span>
          <h2 className="text-white tracking-tighter">
            Facilita el siguiente paso después de aprobar una propuesta.
          </h2>
          <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
            Desde el contexto de una cotización o una oportunidad, el equipo
            puede generar y compartir un link de pago para que el cliente
            continúe sin fricciones innecesarias.
          </p>
          <ul className="complement-points text-white grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Monto y referencia de la cotización</li>
            <li>Cliente y oportunidad asociados</li>
            <li>Link listo para compartir</li>
            <li>Seguimiento posterior al pago</li>
          </ul>
        </div>
        <div
          className="payments-link-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c8e5e2] rounded-[18px] [box-shadow:rgba(5,105,103,0.14)_0px_20px_44px] text-(--cpi) overflow-hidden p-[22px]"
          role="img"
          aria-label="Link de pago ilustrativo asociado a una cotización"
        >
          <header className="items-center flex justify-between mb-[21px] [font:700_0.84rem_Poppins,Arial,sans-serif]">
            <b>Link de pago</b>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e2f6f3] rounded-[99px] text-(--cpd) text-[0.65rem] py-[5px] px-[9px]">
              Activo
            </span>
          </header>
          <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f3faf9] rounded-[9px] text-[0.76rem] leading-[1.72] max-w-[650px] p-[11px]">
            <small className="text-[#718786] block mb-[3px]">Referencia</small>
            <b>COT-1028 · Servicio anual</b>
          </p>
          <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f3faf9] rounded-[9px] text-[0.76rem] leading-[1.72] max-w-[650px] p-[11px]">
            <small className="text-[#718786] block mb-[3px]">Cliente</small>
            <b>Andina Comercial</b>
          </p>
          <div className="items-center border border-dashed border-[#8bc8c3] rounded-[9px] text-(--cpd) flex gap-[8px] justify-between p-[10px] [font:600_0.69rem_Poppins,Arial,sans-serif]">
            impulsa.pagos/p/COT-1028{" "}
            <button
              className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cpd) rounded-[6px] text-white py-[6px] px-[8px] [border:0px] [font:600_0.62rem_Poppins,Arial,sans-serif]"
              type="button"
            >
              Copiar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionElEquipoVeEl() {
  return (
    <section className="complement-feature bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7fcfc] text-[#526b70]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div
          className="payments-timeline bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c8e5e2] rounded-[18px] [box-shadow:rgba(5,105,103,0.14)_0px_20px_44px] text-(--cpi) overflow-hidden p-[22px]"
          role="img"
          aria-label="Historial ilustrativo de pago asociado a una oportunidad"
        >
          <header className="items-center flex justify-between mb-[21px] [font:700_0.84rem_Poppins,Arial,sans-serif]">
            <b>Oportunidad comercial</b>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e2f6f3] rounded-[99px] text-(--cpd) text-[0.65rem] py-[5px] px-[9px]">
              En gestión
            </span>
          </header>
          <ol className="grid gap-[15px] list-none m-0 p-0">
            <li className="gap-[10px]">
              <i className="mt-[4px]" />
              <span className="grid gap-[2px]">
                <b>Cotización enviada</b>
                <small className="text-[#718786]">Hoy · 10:15</small>
              </span>
            </li>
            <li className="gap-[10px]">
              <i className="mt-[4px]" />
              <span className="grid gap-[2px]">
                <b>Link de pago compartido</b>
                <small className="text-[#718786]">Hoy · 10:20</small>
              </span>
            </li>
            <li className="gap-[10px]">
              <i className="mt-[4px]" />
              <span className="grid gap-[2px]">
                <b>Pago confirmado</b>
                <small className="text-[#718786]">Hoy · 11:04</small>
              </span>
            </li>
          </ol>
        </div>
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Pagos con trazabilidad
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            El equipo ve el avance sin salir del proceso comercial.
          </h2>
          <p className="text-[1.03rem] leading-[1.72] max-w-[650px]">
            La información de pago disponible se suma al historial de la
            oportunidad para facilitar la coordinación entre quienes venden,
            cobran y continúan la atención.
          </p>
          <ul className="complement-points text-white grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Estado disponible para el equipo</li>
            <li>Actividad asociada a la oportunidad</li>
            <li>Próximos pasos definidos por tu flujo</li>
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
            Información para evaluar Pagos CRM.
          </h2>
        </header>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Qué es Pagos CRM?
          </summary>
          <p className="text-[0.87rem]">
            Es un complemento que permite recibir pagos de cotizaciones o
            generar links de pago vinculados con clientes, oportunidades y
            acciones de IMPULSA CRM.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Puedo crear links de pago desde una cotización?
          </summary>
          <p className="text-[0.87rem]">
            El flujo puede configurarse para generar links de pago asociados a
            cotizaciones y oportunidades de acuerdo con el alcance contratado.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Qué medios de pago están disponibles?
          </summary>
          <p className="text-[0.87rem]">
            Los medios de pago dependen del proveedor, el país, la configuración
            y la propuesta comercial definida.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿El pago queda vinculado con el cliente?
          </summary>
          <p className="text-[0.87rem]">
            La información disponible puede mantenerse asociada con el cliente,
            la cotización y la oportunidad dentro de IMPULSA CRM según la
            configuración implementada.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Puedo enviar el link por WhatsApp o email?
          </summary>
          <p className="text-[0.87rem]">
            El equipo puede compartir el link por los canales habilitados en su
            operación. Las integraciones y automatizaciones dependen del alcance
            contratado.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Tiene un costo adicional?
          </summary>
          <p className="text-[0.87rem]">
            Sí. El complemento, la integración y los costos de procesamiento se
            cotizan según la configuración, proveedor y volumen requerido.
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e34-a0bb-7142-934f-b29a2baf492d"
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
