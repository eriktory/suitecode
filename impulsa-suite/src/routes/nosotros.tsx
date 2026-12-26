import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/nosotros.css?raw";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Quiénes somos | IMPULSA Suite" },
      { name: "description", content: "Quiénes somos | IMPULSA Suite" },
      { property: "og:title", content: "Quiénes somos | IMPULSA Suite" },
      { property: "og:description", content: "Quiénes somos | IMPULSA Suite" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-about" },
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
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="1"]{transform:none!important;}}}\n@layer imported-inline{[data-site-import-svg-default-fit="contain"]{object-fit:contain}}'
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
                data-site-import-responsive="407"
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
                data-site-import-responsive="493"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e37-fb41-7170-b02e-65c2f5e6882d"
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
                    className="resources-menu__item is-active"
                    href="#"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e37-fb41-7170-b02e-65c2f5e6882d"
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
      <main>
        <ImportedSectionTecnologAYAcompa />
        <ImportedSectionHacerQueLaTecnolog />
        <ImportedSectionSoftwareServicioYConocimiento />
        <ImportedSectionUnaEmpresaConstruidaJunto />
        <ImportedSectionUnaIdentidadVisibleEn />
        <ImportedSection500EmpresasEn12 />
        <section className="about-updates bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f5fafb]">
          <div className="suite-container about-updates__inner flex justify-between m-auto [@media(max-width:950px)]:flex-col">
            <div>
              <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
                Lo último en IMPULSA
              </span>
              <h2 className="text-(--suite-ink) tracking-[-0.048em]">
                Productos, integraciones y avances de la Suite.
              </h2>
              <p className="text-(--suite-muted) text-[0.96rem] leading-[1.65] max-w-[610px]">
                Conoce novedades y contenidos de la compañía en nuestro canal
                editorial.
              </p>
            </div>
            <a
              className="button button--ghost flex-none [@media(max-width:620px)]:w-full"
              href="https://www.sistemaimpulsa.com/blog/empresa/?ph_id=01a29e37-fb41-7170-b02e-65c2f5e6882d"
              rel="noopener"
              target="_blank"
            >
              Ver novedades de IMPULSA{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </section>
        <section className="about-cta [background:linear-gradient(115deg,rgb(3,76,82),rgb(8,127,133))] text-white text-center">
          <div className="suite-container m-auto max-w-[790px]">
            <span className="eyebrow items-center text-[#a9eee8] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              IMPULSA Suite
            </span>
            <h2 className="text-white tracking-tighter">
              Construyamos una operación más conectada.
            </h2>
            <p className="text-[#d1efee] text-[1.03rem] leading-[1.65] max-w-[680px]">
              Conversemos sobre cómo IMPULSA puede acompañar los procesos
              comerciales, de atención y gestión de tu empresa.
            </p>
            <div className="about-cta__actions flex-wrap gap-[12px] justify-center mt-[28px] [@media(max-width:620px)]:grid-cols-[1fr]">
              <a
                className="button button--white [@media(max-width:620px)]:w-full"
                href="/contacto"
              >
                Hablar con un especialista{" "}
                <svg>
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="about-cta__link self-center underline-offset-4 [font:600_0.85rem_Poppins,Arial,sans-serif] [@media(max-width:620px)]:block [@media(max-width:620px)]:text-center"
                href="/metodologia"
              >
                Conocer nuestra metodología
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
        id="batBeacon139434134247"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon363152833387"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionTecnologAYAcompa() {
  return (
    <section className="about-hero [background:radial-gradient(circle_at_8%_10%,rgba(57,119,187,0.13),transparent_28%),radial-gradient(circle_at_92%_23%,rgba(5,139,138,0.15),transparent_26%),linear-gradient(rgb(242,251,251),rgb(255,255,255)_84%)] overflow-hidden">
      <div className="suite-container about-hero__grid items-center grid m-auto">
        <div className="suite-reveal is-visible [@media(max-width:950px)]:max-w-[750px]">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Quiénes somos
          </span>
          <h1 className="tracking-[-0.055em] max-w-[700px]">
            Tecnología y acompañamiento para impulsar empresas en Latinoamérica.
          </h1>
          <p className="text-(--suite-muted) text-[1.04rem] leading-[1.7]">
            En IMPULSA Suite desarrollamos soluciones para conectar ventas,
            atención, clientes, equipos y procesos dentro de una misma
            operación.
          </p>
          <p className="about-hero__secondary text-(--suite-muted) text-[0.93rem]! leading-[1.7] max-w-[650px]">
            Combinamos software, implementación y acompañamiento para que la
            tecnología se convierta en una herramienta útil para las personas
            que la utilizan todos los días.
          </p>
          <div className="about-hero__actions flex-wrap gap-[12px] mt-[28px] [@media(max-width:620px)]:grid-cols-[1fr]">
            <a
              className="button [@media(max-width:620px)]:w-full"
              href="/#ecosistema"
            >
              Conocer IMPULSA Suite{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="button button--ghost [@media(max-width:620px)]:w-full"
              href="/contacto"
            >
              Conversemos
            </a>
          </div>
          <div className="about-hero__proof flex-wrap gap-0 list-none mt-[30px] mr-0 mb-0 ml-0 p-0 [border-top:1px_solid_rgb(217,233,232)] [@media(max-width:620px)]:grid-cols-[1fr]">
            <span className="text-[#48656b] [font:600_0.72rem_Poppins,Arial,sans-serif]">
              <strong className="text-(--suite-ink)">+500</strong> empresas
            </span>
            <span className="text-[#48656b] [font:600_0.72rem_Poppins,Arial,sans-serif]">
              <strong className="text-(--suite-ink)">12 países</strong> en LATAM
            </span>
            <span className="text-[#48656b] [font:600_0.72rem_Poppins,Arial,sans-serif]">
              <strong className="text-(--suite-ink)">+8 años</strong> de
              experiencia
            </span>
          </div>
        </div>
        <div className="about-hero__visual suite-reveal is-visible relative [@media(max-width:950px)]:m-auto [@media(max-width:950px)]:max-w-[650px] [@media(max-width:950px)]:w-full">
          <img
            className="block h-auto w-full"
            src="/site-assets/2bb30082d36172aa.png"
            width="880"
            height="652"
            alt="Equipo de IMPULSA reunido en una actividad de colaboración"
          />
          <div className="about-hero__note bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-background border border-solid border-[#d5e7e6] rounded-[12px] bottom-0 [box-shadow:rgba(4,69,73,0.12)_0px_14px_26px] py-[15px] px-[18px] absolute [@media(max-width:620px)]:left-[5px]">
            <span className="text-(--suite-teal) block tracking-widest mb-[4px] uppercase [font:700_0.62rem_Poppins,Arial,sans-serif]">
              IMPULSA Suite
            </span>
            <b className="block [font:600_0.76rem/1.55_Poppins,Arial,sans-serif]">
              Tecnología para operaciones que evolucionan.
            </b>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionHacerQueLaTecnolog() {
  return (
    <section className="about-purpose">
      <div className="suite-container m-auto">
        <div className="about-section-heading max-w-[770px]">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Nuestro propósito
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.048em]">
            Hacer que la tecnología ayude a trabajar mejor, no que agregue más
            complejidad.
          </h2>
        </div>
        <div className="about-purpose__grid items-center grid">
          <div>
            <p className="about-lead text-[#446168] max-w-[650px]">
              Las empresas necesitan vender, atender, coordinar equipos y tomar
              decisiones con información dispersa en múltiples canales y
              sistemas. IMPULSA nace para conectar esos procesos y
              transformarlos en una operación más clara y trazable.
            </p>
            <div className="about-principles grid gap-[15px]">
              <article className="items-start grid gap-[13px] grid-cols-[38px_1fr] pt-[15px] [border-top:1px_solid_rgb(219,234,234)]">
                <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e5f7f5] rounded-[9px] text-(--suite-teal) grid h-[31px] place-items-center w-[31px]">
                  <svg className="fill-none w-[17px]">
                    <use {...({ href: "#s-check" } as any)} />
                  </svg>
                </span>
                <div>
                  <h3 className="tracking-[-0.02em]">Tecnología útil</h3>
                  <p className="text-(--suite-muted) text-[0.87rem] leading-[1.58]">
                    Diseñamos soluciones pensadas para procesos reales de
                    trabajo.
                  </p>
                </div>
              </article>
              <article className="items-start grid gap-[13px] grid-cols-[38px_1fr] pt-[15px] [border-top:1px_solid_rgb(219,234,234)]">
                <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e5f7f5] rounded-[9px] text-(--suite-teal) grid h-[31px] place-items-center w-[31px]">
                  <svg className="fill-none w-[17px]">
                    <use {...({ href: "#s-check" } as any)} />
                  </svg>
                </span>
                <div>
                  <h3 className="tracking-[-0.02em]">
                    Cercanía con el cliente
                  </h3>
                  <p className="text-(--suite-muted) text-[0.87rem] leading-[1.58]">
                    Entendemos la operación antes de proponer configuraciones,
                    automatizaciones o integraciones.
                  </p>
                </div>
              </article>
              <article className="items-start grid gap-[13px] grid-cols-[38px_1fr] pt-[15px] [border-top:1px_solid_rgb(219,234,234)]">
                <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e5f7f5] rounded-[9px] text-(--suite-teal) grid h-[31px] place-items-center w-[31px]">
                  <svg className="fill-none w-[17px]">
                    <use {...({ href: "#s-check" } as any)} />
                  </svg>
                </span>
                <div>
                  <h3 className="tracking-[-0.02em]">Evolución continua</h3>
                  <p className="text-(--suite-muted) text-[0.87rem] leading-[1.58]">
                    Mejoramos la plataforma a partir de necesidades observadas
                    en empresas de distintos sectores.
                  </p>
                </div>
              </article>
            </div>
          </div>
          <figure className="about-purpose__image suite-reveal is-visible m-0 [@media(max-width:950px)]:max-w-[620px] [@media(max-width:950px)]:-order-1">
            <img
              className="block h-auto w-full"
              src="/site-assets/c9957a31a3800774.png"
              width="880"
              height="652"
              loading="lazy"
              alt="Representantes de IMPULSA participando en un evento empresarial"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSoftwareServicioYConocimiento() {
  return (
    <section className="about-difference bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f5fafb]">
      <div className="suite-container m-auto">
        <div className="about-section-heading ml-auto mr-auto max-w-[770px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Nuestra forma de trabajar
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.048em]">
            Software, servicio y conocimiento de negocio en una misma relación.
          </h2>
        </div>
        <div className="about-service-model grid gap-[17px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[16px] [box-shadow:rgba(6,74,77,0.04)_0px_8px_18px]">
            <span className="about-service-model__number text-(--suite-teal) block tracking-widest [font:700_0.68rem_Poppins,Arial,sans-serif]">
              01
            </span>
            <h3 className="tracking-[-0.03em]">Plataforma</h3>
            <p className="text-(--suite-muted) text-[0.88rem] leading-[1.62]">
              CRM, WhatsApp multiagente, marketing, colaboración y
              automatización.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[16px] [box-shadow:rgba(6,74,77,0.04)_0px_8px_18px]">
            <span className="about-service-model__number text-(--suite-teal) block tracking-widest [font:700_0.68rem_Poppins,Arial,sans-serif]">
              02
            </span>
            <h3 className="tracking-[-0.03em]">Implementación</h3>
            <p className="text-(--suite-muted) text-[0.88rem] leading-[1.62]">
              Configuración, datos, capacitación, puesta en marcha e
              integraciones según alcance.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[16px] [box-shadow:rgba(6,74,77,0.04)_0px_8px_18px]">
            <span className="about-service-model__number text-(--suite-teal) block tracking-widest [font:700_0.68rem_Poppins,Arial,sans-serif]">
              03
            </span>
            <h3 className="tracking-[-0.03em]">Acompañamiento</h3>
            <p className="text-(--suite-muted) text-[0.88rem] leading-[1.62]">
              Soporte, adopción, recomendaciones, evolución y atención humana.
            </p>
          </article>
        </div>
        <a
          className={
            "\x74ext-link about-methodology-link items-center inline-flex gap-[6px] mt-[28px] [font:600_0.85rem_Poppins,Arial,sans-serif]"
          }
          href="/metodologia"
        >
          Conoce nuestra metodología{" "}
          <svg>
            <use {...({ href: "#s-arrow" } as any)} />
          </svg>
        </a>
      </div>
    </section>
  );
}

function ImportedSectionUnaEmpresaConstruidaJunto() {
  return (
    <section className="about-story [background:linear-gradient(135deg,rgb(255,255,255),rgb(241,250,249))]">
      <div className="suite-container m-auto">
        <div className="about-section-heading max-w-[770px]">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Nuestro camino
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.048em]">
            Una empresa construida junto a sus clientes.
          </h2>
          <p className="text-(--suite-muted) text-[1.04rem] leading-[1.7]">
            La evolución de IMPULSA ha seguido las necesidades de empresas que
            buscan conectar sus conversaciones, equipos y procesos sin perder
            cercanía en el camino.
          </p>
        </div>
        <ol className="about-timeline grid list-none m-0 p-0">
          <li>
            <span className="text-(--suite-teal) block tracking-[0.11em] mb-[20px] [font:700_0.66rem_Poppins,Arial,sans-serif]">
              01
            </span>
            <div>
              <h3 className="tracking-tight">
                Comenzamos digitalizando la gestión comercial.
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.6]">
                Con foco en ordenar información y acompañar a los equipos de
                venta.
              </p>
            </div>
          </li>
          <li>
            <span className="text-(--suite-teal) block tracking-[0.11em] mb-[20px] [font:700_0.66rem_Poppins,Arial,sans-serif]">
              02
            </span>
            <div>
              <h3 className="tracking-tight">
                Conectamos nuevos canales y procesos.
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.6]">
                La operación fue sumando atención, marketing, colaboración e
                integraciones.
              </p>
            </div>
          </li>
          <li>
            <span className="text-(--suite-teal) block tracking-[0.11em] mb-[20px] [font:700_0.66rem_Poppins,Arial,sans-serif]">
              03
            </span>
            <div>
              <h3 className="tracking-tight">
                Expandimos la plataforma hacia una Suite.
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.6]">
                Una base tecnológica para coordinar una operación más conectada.
              </p>
            </div>
          </li>
          <li>
            <span className="text-(--suite-teal) block tracking-[0.11em] mb-[20px] [font:700_0.66rem_Poppins,Arial,sans-serif]">
              04
            </span>
            <div>
              <h3 className="tracking-tight">
                Seguimos evolucionando junto a empresas de Latinoamérica.
              </h3>
              <p className="text-(--suite-muted) text-[0.82rem] leading-[1.6]">
                Aprendemos de cada implementación para mejorar producto y
                acompañamiento.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionUnaIdentidadVisibleEn() {
  return (
    <section className="about-identity bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white">
      <div className="suite-container m-auto">
        <div className="about-section-heading ml-auto mr-auto max-w-[770px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Lo que nos guía
          </span>
          <h2 className="text-(--suite-ink) tracking-[-0.048em]">
            Una identidad visible en cada relación.
          </h2>
        </div>
        <div className="about-values grid gap-[17px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[16px]">
            <p className="about-values__label text-(--suite-teal) tracking-[0.11em] uppercase [font:700_0.67rem_Poppins,Arial,sans-serif]">
              Misión
            </p>
            <h3 className="tracking-[-0.027em]">
              Facilitar la gestión de los negocios y las personas.
            </h3>
            <p className="text-(--suite-muted) text-[0.87rem] leading-[1.62]">
              Digitalizamos procesos para que clientes, equipos y operaciones
              puedan trabajar con mayor claridad.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[16px]">
            <p className="about-values__label text-(--suite-teal) tracking-[0.11em] uppercase [font:700_0.67rem_Poppins,Arial,sans-serif]">
              Visión
            </p>
            <h3 className="tracking-[-0.027em]">
              Ser una empresa líder en digitalización empresarial en
              Latinoamérica.
            </h3>
            <p className="text-(--suite-muted) text-[0.87rem] leading-[1.62]">
              Construimos tecnología cercana a la realidad de las organizaciones
              de la región.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[16px]">
            <p className="about-values__label text-(--suite-teal) tracking-[0.11em] uppercase [font:700_0.67rem_Poppins,Arial,sans-serif]">
              Valores
            </p>
            <h3 className="tracking-[-0.027em]">
              Esfuerzo, compromiso y ética profesional.
            </h3>
            <p className="text-(--suite-muted) text-[0.87rem] leading-[1.62]">
              Principios que orientan cómo desarrollamos, acompañamos y cuidamos
              cada relación.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSection500EmpresasEn12() {
  return (
    <section
      className="clients-partners [background:linear-gradient(rgb(255,255,255)_0%,rgb(246,249,249)_34%,rgb(246,249,249)_100%)] overflow-hidden pb-[clamp(30px,3.8vw,48px)] pt-[clamp(26px,3.4vw,42px)] [border-top:1px_solid_rgb(224,238,238)]"
      aria-labelledby="clients-partners-title"
    >
      <div className="clients-partners__container my-0 mx-auto max-w-[1180px]">
        <div className="clients-partners__heading max-w-[720px] text-center">
          <h2
            className="text-[#1a2e2d] font-bold tracking-[-0.02em] leading-[1.12]"
            id="clients-partners-title"
          >
            <span className="[background:linear-gradient(120deg,rgb(5,139,138)_0%,rgb(7,168,166)_45%,rgb(53,120,170)_100%)_padding-box_text] [-webkit-text-fill-color:transparent]">
              +500 empresas en 12 países
            </span>{" "}
            confían en IMPULSA Suite.
          </h2>
          <p className="text-[#4d4d4d] leading-[1.7] max-w-[620px]">
            Relaciones de largo plazo, construidas desde la operación real de
            cada negocio.
          </p>
          <p className="clients-partners__experience text-[var(--suite-primary,#058b8a)] font-semibold leading-normal max-w-[620px]">
            Más de 9 años acompañando a empresas en Latinoamérica.
          </p>
        </div>
      </div>
      <div
        className="clients-partners__marquee mt-[8px] pt-[14px] relative [mask-image:linear-gradient(90deg,transparent,rgb(0,0,0)_8%,rgb(0,0,0)_92%,transparent)]"
        aria-label="Empresas que confían en IMPULSA Suite"
      >
        <div className="clients-partners__row items-center flex gap-0 w-max">
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt="DICOM"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt="Satarem"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt="Tumi"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt="Kubos"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt="Fundación Educa"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt="DAFO Vehicle"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt="Ciprecon"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt=""
            />
          </div>
        </div>
        <div className="clients-partners__row clients-partners__row--reverse items-center flex gap-0 mt-[16px] w-max">
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt="Inovatec 3D"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt="Wefuel"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt="CES"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt="OsteoPerú"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt="Figarantías"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250">
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt="Alvic"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag text-[1.05rem] left-[2px] leading-none absolute top-0 z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto [transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="clients-partners__container my-0 mx-auto max-w-[1180px]">
        <div className="clients-partners__partners mt-[38px] pt-[30px] [border-top:1px_solid_rgb(224,232,232)]">
          <p className="text-[#7a8a89] tracking-[0.12em] text-center uppercase [font:600_0.78rem_Poppins,sans-serif]">
            Aliados estratégicos
          </p>
          <div className="clients-partners__partner-row items-center flex flex-wrap justify-center">
            <img
              className="clients-partners__partner-logo mix-blend-multiply object-contain w-auto [transition:opacity_0.25s,transform_0.25s]"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="clients-partners__partner-logo object-contain w-auto [transition:opacity_0.25s,transform_0.25s]"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div className="clients-partners__meta items-center flex gap-[9px] [transition:opacity_0.25s,transform_0.25s]">
              <img
                className="block w-auto"
                width={150}
                height={150}
                src="/site-assets/9516a0e97978bd72.png"
                alt="Meta"
                data-site-import-svg-default-fit="contain"
              />
              <span className="flex flex-col leading-[1.05]">
                <strong className="text-[#0d2624] [font:800_0.98rem_Poppins,sans-serif]">
                  Meta
                </strong>
                <small className="block text-[0.66rem]">Business Partner</small>
              </span>
            </div>
            <img
              className="clients-partners__partner-logo object-contain w-auto [transition:opacity_0.25s,transform_0.25s]"
              width={960}
              height={235}
              src="/site-assets/037cbfe805f5d244.webp"
              alt="Entel"
            />
          </div>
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
                <small className="font-normal">Business Partner</small>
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
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="/metodologia"
            >
              Metodología
            </a>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem] tracking-[0px]">Empresa</h3>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="#">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e37-fb41-7170-b02e-65c2f5e6882d"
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
