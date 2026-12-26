import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/complementos.integracion-erp-crm.css?raw";

export const Route = createFileRoute("/complementos_/integracion-erp-crm")({
  head: () => ({
    meta: [
      {
        title:
          "Integración ERP-CRM y SAP | Clientes, productos y ventas conectadas",
      },
      {
        name: "description",
        content:
          "Integración ERP-CRM y SAP | Clientes, productos y ventas conectadas",
      },
      {
        property: "og:title",
        content:
          "Integración ERP-CRM y SAP | Clientes, productos y ventas conectadas",
      },
      {
        property: "og:description",
        content:
          "Integración ERP-CRM y SAP | Clientes, productos y ventas conectadas",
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
                data-site-import-responsive="391"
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
                data-site-import-responsive="477"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e36-32b1-73c2-806d-c18e8aad45d7"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e36-32b1-73c2-806d-c18e8aad45d7"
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
          <span aria-current="page">Integración ERP-CRM</span>
        </nav>
        <ImportedSectionConectaTuERPCon />
        <ImportedSectionElCRMGestionaLa />
        <ImportedSectionLaDirecciNDe />
        <ImportedSectionCadaDatoNecesitaUn />
        <ImportedSectionNoTodaIntegraciN />
        <ImportedSectionConectaLaFuerzaDe />
        <section className="complement-capabilities">
          <div className="suite-container m-auto">
            <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
              <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
                Implementación y acompañamiento
              </span>
              <h2>
                Cada integración comienza con un levantamiento técnico y
                funcional.
              </h2>
            </header>
            <ol className="erp-integration-steps">
              <li className="p-[17px]">
                <b>01</b>
                <h3 className="text-[#183135]">Entendemos la operación</h3>
                <p className="text-[0.78rem] leading-[1.55]">
                  Revisamos procesos comerciales, administrativos y sistemas
                  involucrados.
                </p>
              </li>
              <li className="p-[17px]">
                <b>02</b>
                <h3 className="text-[#183135]">Definimos fuentes</h3>
                <p className="text-[0.78rem] leading-[1.55]">
                  Acordamos qué sistema crea, actualiza y controla cada dato.
                </p>
              </li>
              <li className="p-[17px]">
                <b>03</b>
                <h3 className="text-[#183135]">Diseñamos flujos</h3>
                <p className="text-[0.78rem] leading-[1.55]">
                  Documentamos reglas, validaciones, frecuencias y casos de
                  error.
                </p>
              </li>
              <li className="p-[17px]">
                <b>04</b>
                <h3 className="text-[#183135]">Configuramos y probamos</h3>
                <p className="text-[0.78rem] leading-[1.55]">
                  Validamos clientes, productos y documentos con datos
                  controlados.
                </p>
              </li>
              <li className="p-[17px]">
                <b>05</b>
                <h3 className="text-[#183135]">Acompañamos</h3>
                <p className="text-[0.78rem] leading-[1.55]">
                  Apoyamos la puesta en marcha y continuidad según el servicio
                  contratado.
                </p>
              </li>
            </ol>
          </div>
        </section>
        <section className="erp-integration-prerequisites bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f3fbfa]">
          <div className="suite-container items-start grid gap-[45px] m-auto">
            <header>
              <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
                Evaluación técnica
              </span>
              <h2 className="text-[#183135]">
                ¿Qué se necesita para evaluar una integración?
              </h2>
            </header>
            <ul className="grid gap-[10px] list-none m-0 p-0">
              <li className="p-[11px]">ERP, versión e infraestructura</li>
              <li className="p-[11px]">
                Interfaces o documentación disponible
              </li>
              <li className="p-[11px]">
                Contraparte técnica del ERP o equipo TI
              </li>
              <li className="p-[11px]">
                Clientes, productos y documentos de ejemplo
              </li>
              <li className="p-[11px]">
                Reglas comerciales y volumen esperado
              </li>
              <li className="p-[11px]">
                Frecuencia y proceso de soporte requerido
              </li>
            </ul>
            <p className="text-[0.82rem] leading-[1.6]">
              La empresa o proveedor del ERP debe habilitar los accesos e
              interfaces necesarios para el proyecto.
            </p>
          </div>
        </section>
        <ImportedSectionProductosEInventarioConectados />
        <section className="complement-value erp-integration-cases">
          <div className="suite-container m-auto">
            <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
              <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
                Experiencia en operaciones conectadas
              </span>
              <h2>Casos públicos de integración comercial.</h2>
            </header>
            <div className="complement-card-grid grid gap-[16px]">
              <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
                <h3 className="text-(--cpi)">BC Bearing · SAP</h3>
                <p className="text-[0.86rem] leading-[1.6]">
                  Operación comercial conectada con la información clave de su
                  ERP para reducir duplicación manual durante las ventas.
                </p>
                <a
                  className={"\x74ext-link items-center gap-[7px]"}
                  href="/casos/bc-bearing"
                >
                  Ver caso{" "}
                  <svg aria-hidden="true">
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </article>
              <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
                <h3 className="text-(--cpi)">Novoplast · Random ERP</h3>
                <p className="text-[0.86rem] leading-[1.6]">
                  Continuidad entre gestión comercial e información de clientes,
                  productos e inventario disponible en su ERP.
                </p>
                <a
                  className={"\x74ext-link items-center gap-[7px]"}
                  href="/casos/novoplast"
                >
                  Ver caso{" "}
                  <svg aria-hidden="true">
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </article>
            </div>
          </div>
        </section>
        <ImportedSectionInformaciNParaEvaluar />
        <section className="complement-final [background:radial-gradient(circle_at_50%_0px,rgba(22,170,165,0.25),transparent_55%),rgb(8,63,67)] text-[#dcefed] text-center">
          <div className="suite-container m-auto max-w-[780px]">
            <span className="eyebrow items-center text-[#a9eee8] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              Evaluemos tu proyecto
            </span>
            <h2>Conecta IMPULSA CRM con el ERP de tu empresa.</h2>
            <p className="max-w-[620px]">
              Revisamos tus sistemas, datos y documentos comerciales para
              definir una integración alineada con la forma en que vende y opera
              tu organización.
            </p>
            <a
              className="button button--white"
              href="/contacto?tags=IMPULSA%20CRM%20%7C%20Integraci%C3%B3n%20ERP-CRM"
            >
              Evaluar integración{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <small className="text-[0.72rem] mt-[23px]">
              Proyecto de integración para IMPULSA CRM · Cotización según ERP,
              flujos, campos y complejidad técnica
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
        id="batBeacon755156231160"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon938139731366"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionConectaTuERPCon() {
  return (
    <section className="complement-hero [background:radial-gradient(circle_at_88%_15%,rgba(57,119,187,0.17),transparent_32%),rgb(247,252,252)]">
      <div className="suite-container complement-hero__grid items-center grid m-auto">
        <div className="suite-reveal is-visible">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Integración de IMPULSA CRM
          </span>
          <h1 className="text-(--cpi)">
            Conecta tu ERP con el{" "}
            <em className="bg-clip-text text-transparent not-italic">
              proceso comercial.
            </em>
          </h1>
          <p>
            Sincroniza clientes, productos e información de venta entre IMPULSA
            CRM, SAP Business One y otros sistemas ERP para mantener la
            operación comercial conectada.
          </p>
          <ul className="complement-points grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Clientes sincronizados</li>
            <li>Productos e inventario disponibles</li>
            <li>Ventas conectadas con el ERP</li>
          </ul>
          <div className="items-center flex flex-wrap gap-[19px]">
            <a
              className="button"
              href="/contacto?tags=IMPULSA%20CRM%20%7C%20Integraci%C3%B3n%20ERP-CRM"
            >
              Evaluar mi integración{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a className={"\x74ext-link"} href="#flujos-integracion">
              Ver flujos de integración{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </div>
        <div
          className="erp-integration-flow suite-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#cde6e4] rounded-[22px] [box-shadow:rgba(5,105,103,0.12)_0px_22px_48px] text-[#183135] grid gap-[10px] p-[18px]"
          role="img"
          aria-label="Diagrama ilustrativo de flujos entre ERP o SAP Business One e IMPULSA CRM"
        >
          <section className="erp-integration-node bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf3fb] rounded-[12px] grid gap-[7px] p-[14px] [@media(max-width:600px)]:order-1">
            <header className="mb-[5px]">
              <b>ERP / SAP Business One</b>
              <small className="text-[0.57rem]">Sistema operativo</small>
            </header>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Clientes
            </span>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Productos
            </span>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Precios e inventario
            </span>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Facturación
            </span>
          </section>
          <div className="erp-integration-stream grid gap-[11px] text-center [@media(max-width:600px)]:order-2">
            <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8fbfb] rounded-[7px] text-[#056967] p-[8px]">
              Clientes · Productos · Precios · Inventario <b>→</b>
            </p>
            <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8fbfb] rounded-[7px] text-[#37669e] p-[8px]">
              <b>←</b> Cotización ganada · Nota de venta o pedido
            </p>
            <small className="text-[0.53rem]">
              Flujos ilustrativos según alcance
            </small>
          </div>
          <section className="erp-integration-node bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e9f7f6] rounded-[12px] grid gap-[7px] p-[14px] [@media(max-width:600px)]:order-3">
            <header className="mb-[5px]">
              <b>IMPULSA CRM</b>
              <small className="text-[0.57rem]">Gestión comercial</small>
            </header>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Prospectos
            </span>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Oportunidades
            </span>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Cotizaciones
            </span>
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[6px] p-[7px] [font:600_0.62rem_Poppins,Arial,sans-serif]">
              Seguimiento
            </span>
          </section>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionElCRMGestionaLa() {
  return (
    <section className="complement-value">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Un proceso, dos sistemas especializados
          </span>
          <h2>El CRM gestiona la venta. El ERP gestiona la operación.</h2>
          <p className="text-[1rem] leading-[1.65]">
            La integración permite que ambos sistemas compartan la información
            necesaria sin obligar al equipo comercial a duplicar registros ni
            trabajar directamente en el ERP para cada gestión.
          </p>
        </header>
        <p className="erp-integration-statement bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e8f7f6] text-[#056967] max-w-[820px] py-[15px] px-[18px] [border-left:3px_solid_rgb(5,139,138)] [font:600_0.9rem/1.55_Poppins,Arial,sans-serif]">
          IMPULSA CRM no reemplaza tu ERP: conecta la fuerza de ventas con la
          información operativa que necesita para cotizar y hacer seguimiento.
        </p>
        <div className="complement-card-grid grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi)">Clientes y datos comerciales</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Sincroniza o valida clientes entre el ERP y el CRM utilizando
              identificadores, reglas y fuentes de información definidas para la
              empresa.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La empresa define qué sistema es la fuente oficial de cada dato.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi)">Productos, precios e inventario</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Mantén disponible en CRM la información de productos que el equipo
              necesita para cotizar de acuerdo con la integración implementada.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La frecuencia y nivel de detalle dependen del ERP y alcance
              contratado.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi)">
              Notas de venta, pedidos y facturación
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Una cotización aprobada puede enviar información al ERP para crear
              el documento comercial acordado.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La facturación y documentos tributarios normalmente permanecen en
              el ERP.
            </strong>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaDirecciNDe() {
  return (
    <section
      className="complement-process bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f3fbfa]"
      id="flujos-integracion"
    >
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Flujos de integración
          </span>
          <h2>La dirección de cada dato se define según la operación.</h2>
        </header>
        <div className="erp-integration-flow-cards grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[13px] p-[22px]">
            <span className="text-[#056967] uppercase [font:700_0.64rem_Poppins,Arial,sans-serif]">
              ERP → CRM
            </span>
            <h3 className="text-[#183135]">
              Información operativa para vender
            </h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Clientes, productos, precios e inventario pueden llegar al CRM
              para que la fuerza de ventas cotice con contexto.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[13px] p-[22px]">
            <span className="text-[#056967] uppercase [font:700_0.64rem_Poppins,Arial,sans-serif]">
              CRM → ERP
            </span>
            <h3 className="text-[#183135]">La venta continúa en operación</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Una cotización ganada puede validar al cliente y enviar los datos
              acordados para crear una nota de venta o pedido.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[13px] p-[22px]">
            <span className="text-[#056967] uppercase [font:700_0.64rem_Poppins,Arial,sans-serif]">
              Opcional según proyecto
            </span>
            <h3 className="text-[#183135]">Estado de documento hacia CRM</h3>
            <p className="text-[0.86rem] leading-[1.6]">
              Referencias de documento, facturación o resultado comercial pueden
              volver al CRM cuando ese flujo se incluye en el alcance.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCadaDatoNecesitaUn() {
  return (
    <section className="erp-integration-governance">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Gobierno de datos
          </span>
          <h2>Cada dato necesita un sistema de origen definido.</h2>
          <p className="text-[1rem] leading-[1.65]">
            Antes de integrar, se determina dónde nace y se mantiene cada
            información, qué sistema puede modificarla y cómo se resuelven
            duplicados o inconsistencias.
          </p>
        </header>
        <div className="border border-solid border-site-import-card rounded-[14px] overflow-auto">
          <table className="border-collapse min-w-[600px] w-full">
            <caption className="text-[#657c7d] text-[0.79rem] p-[14px] text-left">
              Ejemplo de arquitectura. La definición final depende de cada
              proyecto.
            </caption>
            <thead>
              <tr>
                <th className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f0faf9] text-[#183135] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)] [font:700_0.74rem_Poppins,Arial,sans-serif]">
                  Información
                </th>
                <th className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f0faf9] text-[#183135] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)] [font:700_0.74rem_Poppins,Arial,sans-serif]">
                  Fuente habitual
                </th>
                <th className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f0faf9] text-[#183135] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)] [font:700_0.74rem_Poppins,Arial,sans-serif]">
                  Destino
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="text-[#183135] text-[0.84rem] font-semibold py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  Cliente formalizado
                </th>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  ERP
                </td>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  CRM
                </td>
              </tr>
              <tr>
                <th className="text-[#183135] text-[0.84rem] font-semibold py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  Prospecto
                </th>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  CRM
                </td>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  ERP al ganar
                </td>
              </tr>
              <tr>
                <th className="text-[#183135] text-[0.84rem] font-semibold py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  Producto activo y stock
                </th>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  ERP
                </td>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  CRM
                </td>
              </tr>
              <tr>
                <th className="text-[#183135] text-[0.84rem] font-semibold py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  Oportunidad y cotización
                </th>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  CRM
                </td>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  ERP según flujo
                </td>
              </tr>
              <tr>
                <th className="text-[#183135] text-[0.84rem] font-semibold py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  Nota de venta o pedido
                </th>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  ERP
                </td>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  CRM como referencia opcional
                </td>
              </tr>
              <tr>
                <th className="text-[#183135] text-[0.84rem] font-semibold py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  Factura
                </th>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  ERP
                </td>
                <td className="text-[0.84rem] py-[13px] px-[16px] text-left [border-top:1px_solid_rgb(225,238,238)]">
                  CRM según alcance
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNoTodaIntegraciN() {
  return (
    <section className="complement-feature [background:linear-gradient(135deg,rgb(8,63,67),rgb(5,105,103))] text-[#ffffffd1]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Frecuencia y procesamiento
          </span>
          <h2>No toda integración necesita operar en tiempo real.</h2>
          <p>
            La frecuencia se define según el volumen, criticidad del dato,
            capacidad del ERP y proceso de negocio. En muchos proyectos se
            utilizan sincronizaciones programadas para proteger la estabilidad
            de ambos sistemas.
          </p>
          <p className="erp-integration-note bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f2f6fb] p-[12px] [border-left:3px_solid_rgb(57,119,187)]">
            La frecuencia final queda documentada en el alcance técnico.
          </p>
        </div>
        <div
          className="erp-integration-control bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#cfe5e3] rounded-[16px] [box-shadow:rgba(5,105,103,0.08)_0px_14px_30px] p-[19px]"
          role="img"
          aria-label="Vista ilustrativa de modalidades de sincronización"
        >
          <header className="flex justify-between mb-[14px] [font:700_0.74rem_Poppins,Arial,sans-serif]">
            <b>Procesamiento de integración</b>
            <span className="text-[#3977bb] text-[0.58rem]">Ilustrativo</span>
          </header>
          <p className="flex flex-col gap-[3px] py-[11px] px-0 [border-top:1px_solid_rgb(228,239,238)]">
            <b>Programada</b>
            <span className="text-[0.7rem]">
              Actualización según frecuencia acordada
            </span>
          </p>
          <p className="flex flex-col gap-[3px] py-[11px] px-0 [border-top:1px_solid_rgb(228,239,238)]">
            <b>Por documento</b>
            <span className="text-[0.7rem]">
              Creación al cumplir una condición definida
            </span>
          </p>
          <p className="flex flex-col gap-[3px] py-[11px] px-0 [border-top:1px_solid_rgb(228,239,238)]">
            <b>Excepcional</b>
            <span className="text-[0.7rem]">
              Revisión o ejecución manual según flujo
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConectaLaFuerzaDe() {
  return (
    <section className="complement-feature complement-feature--soft bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7fcfc] text-[#526b70]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div
          className="erp-integration-sap bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#cfe5e3] rounded-[16px] [box-shadow:rgba(5,105,103,0.08)_0px_14px_30px] p-[19px]"
          role="img"
          aria-label="Vista ilustrativa de SAP Business One conectado con IMPULSA CRM"
        >
          <header className="flex justify-between mb-[14px] [font:700_0.74rem_Poppins,Arial,sans-serif]">
            <b>SAP Business One</b>
            <span className="text-[#3977bb] text-[0.58rem]">+ IMPULSA CRM</span>
          </header>
          <div className="flex flex-wrap gap-[7px]">
            <i className="text-[#34669b] p-[8px] [font:600_0.67rem_Poppins,Arial,sans-serif]">
              Clientes
            </i>
            <i className="text-[#34669b] p-[8px] [font:600_0.67rem_Poppins,Arial,sans-serif]">
              Productos
            </i>
            <i className="text-[#34669b] p-[8px] [font:600_0.67rem_Poppins,Arial,sans-serif]">
              Precios
            </i>
            <i className="text-[#34669b] p-[8px] [font:600_0.67rem_Poppins,Arial,sans-serif]">
              Inventario
            </i>
            <i className="text-[#34669b] p-[8px] [font:600_0.67rem_Poppins,Arial,sans-serif]">
              Documentos
            </i>
          </div>
          <footer className="text-[#687d7e] text-[0.68rem] leading-normal mt-[16px]">
            Arquitectura según versión, infraestructura y accesos disponibles.
          </footer>
        </div>
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            SAP Business One + IMPULSA CRM
          </span>
          <h2>
            Conecta la fuerza de ventas con la información administrada en SAP.
          </h2>
          <p>
            La integración puede sincronizar clientes, productos, precios e
            inventario hacia IMPULSA CRM y enviar cotizaciones ganadas para
            continuar la creación de pedidos o notas de venta en SAP Business
            One.
          </p>
          <p className="erp-integration-note bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f2f6fb] p-[12px] [border-left:3px_solid_rgb(57,119,187)]">
            La arquitectura depende de la versión, base de datos,
            infraestructura y accesos disponibles.
          </p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionProductosEInventarioConectados() {
  return (
    <section className="complement-ecosystem bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6fb] py-[84px] px-0 text-center">
      <div className="suite-container m-auto max-w-[810px]">
        <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
          ERP + CRM + E-Commerce B2B
        </span>
        <h2>Productos e inventario conectados con un nuevo canal comercial.</h2>
        <p className="text-[1rem] leading-[1.65] max-w-[680px]">
          La integración ERP-CRM puede complementar E-Commerce CRM para publicar
          productos y recibir solicitudes de cotización utilizando información
          operativa según el alcance definido.
        </p>
        <div className="erp-integration-related grid gap-[12px] mt-[27px]">
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[17px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/complementos/e-commerce-crm"
          >
            <b>E-Commerce CRM</b>
            <span className="text-[0.73rem] leading-normal">
              Solicitudes de cotización conectadas con productos, clientes e
              inventario.
            </span>
          </a>
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[17px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/complementos/telefonia-crm"
          >
            <b>Telefonía CRM</b>
            <span className="text-[0.73rem] leading-normal">
              Llamadas dentro del contexto comercial.
            </span>
          </a>
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[17px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/complementos/agendamiento-de-citas"
          >
            <b>Agendamiento de citas CRM</b>
            <span className="text-[0.73rem] leading-normal">
              Reuniones y seguimiento asociados a clientes.
            </span>
          </a>
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[17px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/crm"
          >
            <b>IMPULSA CRM</b>
            <span className="text-[0.73rem] leading-normal">
              Prospectos, oportunidades, cotizaciones y fuerza de ventas.
            </span>
          </a>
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
          <h2>Información para evaluar una Integración ERP-CRM.</h2>
        </header>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Qué información se puede integrar?
          </summary>
          <p className="text-[0.87rem]">
            Los flujos habituales incluyen clientes, productos, precios,
            inventario, cotizaciones ganadas, notas de venta, pedidos y
            referencias de facturación. El alcance final depende del ERP y del
            proyecto.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿IMPULSA reemplaza al ERP?
          </summary>
          <p className="text-[0.87rem]">
            No. IMPULSA CRM gestiona el proceso comercial y se conecta con el
            ERP para compartir la información necesaria con la operación
            administrativa.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Se integra con SAP Business One?
          </summary>
          <p className="text-[0.87rem]">
            IMPULSA cuenta con experiencia integrando SAP Business One. La
            arquitectura debe evaluarse según versión, base de datos,
            infraestructura y accesos disponibles.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Se integra con otros ERP?
          </summary>
          <p className="text-[0.87rem]">
            La factibilidad se evalúa de acuerdo con las APIs, servicios, bases
            de datos o interfaces disponibles en cada sistema.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Funciona en tiempo real?
          </summary>
          <p className="text-[0.87rem]">
            No necesariamente. La frecuencia se define según el proceso,
            criticidad, volumen y capacidad técnica de los sistemas. Muchos
            flujos operan mediante sincronizaciones programadas.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Qué ocurre cuando se gana una cotización?
          </summary>
          <p className="text-[0.87rem]">
            La integración puede validar el cliente y enviar los productos y
            condiciones comerciales al ERP para crear una nota de venta, pedido
            u otro documento acordado.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿IMPULSA emite la factura?
          </summary>
          <p className="text-[0.87rem]">
            Normalmente la facturación y los documentos tributarios permanecen
            en el ERP. El CRM puede recibir referencias o estados cuando ese
            flujo forma parte del proyecto.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Tiene un costo adicional?
          </summary>
          <p className="text-[0.87rem]">
            Sí. Es un proyecto de integración para IMPULSA CRM y se cotiza según
            ERP, flujos, campos, infraestructura y servicio requerido.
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
                <small className="font-normal">Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem]">Productos</h3>
            <a href="/crm">IMPULSA CRM</a>
            <a href="/sac">IMPULSA SAC</a>
            <a href="/complementos">Complementos</a>
            <a href="/metodologia">Metodología</a>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem]">Empresa</h3>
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
            <h3 className="text-white text-[0.9rem]">Recursos</h3>
            <a
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e36-32b1-73c2-806d-c18e8aad45d7"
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
