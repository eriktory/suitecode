import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/complementos.videollamada-crm.css?raw";

export const Route = createFileRoute("/complementos_/videollamada-crm")({
  head: () => ({
    meta: [
      {
        title: "Videollamada CRM con IA | Transcripción y minutas comerciales",
      },
      {
        name: "description",
        content:
          "Videollamada CRM con IA | Transcripción y minutas comerciales",
      },
      {
        property: "og:title",
        content:
          "Videollamada CRM con IA | Transcripción y minutas comerciales",
      },
      {
        property: "og:description",
        content:
          "Videollamada CRM con IA | Transcripción y minutas comerciales",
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
                data-site-import-responsive="450"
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
                data-site-import-responsive="536"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e36-32a2-796d-b080-8258897af2d5"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e36-32a2-796d-b080-8258897af2d5"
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
          <span aria-current="page">Videollamada CRM</span>
        </nav>
        <ImportedSectionConvierteCadaVideollamadaEn />
        <ImportedSectionUnaBuenaReuniN />
        <ImportedSectionDeLaVideollamadaA />
        <ImportedSectionInformaciNDeReuni />
        <ImportedSectionLaIAParticipaComo />
        <ImportedSectionNoTodasLasEmpresas />
        <ImportedSectionLaReuniNQueda />
        <ImportedSectionVideollamadasConInformaciN />
        <section className="complement-service bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f2faf9]">
          <div className="suite-container items-center grid m-auto">
            <div>
              <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
                Acompañamiento
              </span>
              <h2 className="text-(--cpi) tracking-tighter">
                Configuramos las minutas según la forma en que trabaja tu
                equipo.
              </h2>
              <p>
                Revisamos los tipos de reuniones, información requerida,
                usuarios, permisos y relación con el CRM para implementar un
                flujo alineado con tu operación.
              </p>
            </div>
            <ul className="grid gap-[10px] list-none m-0 p-0">
              <li className="py-[13px] px-[15px]">
                Revisión del proceso de reuniones
              </li>
              <li className="py-[13px] px-[15px]">
                Configuración de usuarios y permisos
              </li>
              <li className="py-[13px] px-[15px]">
                Definición del formato de minuta
              </li>
              <li className="py-[13px] px-[15px]">
                Configuración de asociación con CRM
              </li>
              <li className="py-[13px] px-[15px]">
                Capacitación y apoyo al lanzamiento
              </li>
            </ul>
            <p className="text-[#718786] col-start-1 col-end-[-1]">
              La configuración, procesamiento, almacenamiento, inteligencia
              artificial y acompañamiento se definen según la propuesta
              comercial.
            </p>
          </div>
        </section>
        <ImportedSectionReunionesProcesadasConConocimiento />
        <ImportedSectionReunionesLlamadasYConversaciones />
        <ImportedSectionInformaciNParaEvaluar />
        <section className="complement-final [background:radial-gradient(circle_at_50%_0px,rgba(22,170,165,0.25),transparent_55%),rgb(8,63,67)] text-[#dcefed] text-center">
          <div className="suite-container m-auto max-w-[780px]">
            <span className="eyebrow items-center text-[#a9eee8] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              Conversemos
            </span>
            <h2 className="text-white tracking-tighter">
              Convierte tus videollamadas en seguimiento comercial.
            </h2>
            <p>
              Revisamos cómo se reúne tu equipo, qué información necesita
              registrar y cómo conectar las minutas con clientes y oportunidades
              en IMPULSA CRM.
            </p>
            <a
              className="button button--white"
              href="/contacto?tags=IMPULSA%20CRM%20%7C%20Complemento%20Videollamada%20CRM"
            >
              Solicitar demostración{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <small className="text-[0.72rem] mt-[23px]">
              Complemento disponible para IMPULSA CRM · Cotización según uso,
              almacenamiento y configuración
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
        id="batBeacon67888361488"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon468805194020"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionConvierteCadaVideollamadaEn() {
  return (
    <section className="complement-hero [background:radial-gradient(circle_at_92%_10%,rgba(103,98,189,0.16),transparent_30%),radial-gradient(circle_at_68%_85%,rgba(22,170,165,0.18),transparent_34%),rgb(247,252,252)]">
      <div className="suite-container complement-hero__grid items-center grid m-auto">
        <div className="suite-reveal is-visible">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Complemento de IMPULSA CRM
          </span>
          <h1 className="text-(--cpi) tracking-[-0.06em]">
            Convierte cada videollamada en{" "}
            <em className="bg-clip-text text-transparent not-italic">
              información comercial
            </em>{" "}
            para tu equipo.
          </h1>
          <p>
            La inteligencia artificial participa en reuniones autorizadas,
            transcribe la conversación y genera minutas personalizadas asociadas
            con clientes, oportunidades y seguimiento dentro de IMPULSA CRM.
          </p>
          <ul className="complement-points text-(--cpi) grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Grabación y transcripción autorizada</li>
            <li>Minutas personalizadas con IA</li>
            <li>Seguimiento conectado con el CRM</li>
          </ul>
          <div className="items-center flex flex-wrap gap-[19px]">
            <a
              className="button"
              href="/contacto?tags=IMPULSA%20CRM%20%7C%20Complemento%20Videollamada%20CRM"
            >
              Solicitar demostración{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a className={"\x74ext-link"} href="#como-funciona">
              Ver cómo funciona{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </div>
        <div
          className="video-meeting-hero__mockup suite-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffbd] border border-solid border-[#c9e5e3] rounded-[22px] [box-shadow:rgba(5,105,103,0.14)_0px_24px_56px] text-[#183135] grid gap-[12px] relative"
          role="img"
          aria-label="Ilustración de una reunión comercial autorizada y una minuta asociada en IMPULSA CRM"
        >
          <section className="[background:linear-gradient(145deg,rgb(21,63,71),rgb(10,41,47))] border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(6,87,88,0.06)_0px_8px_20px] text-[#eefafa] p-[14px] [@media(max-width:600px)]:order-1">
            <header className="flex gap-[8px] justify-between [font:700_0.67rem_Poppins,Arial,sans-serif]">
              <span>Reunión comercial</span>
              <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7c76d] rounded-[99px] text-[#513908] text-[0.49rem] py-[3px] px-[5px]">
                ● Grabación autorizada
              </b>
            </header>
            <div className="video-meeting-call__company grid gap-[2px] grid-cols-[1fr_auto] mt-[14px] mr-0 mb-[9px] ml-0">
              <small className="text-[0.55rem] col-start-1 col-end-[-1]">
                Empresa
              </small>
              <strong className="[font:600_0.77rem_Poppins,Arial,sans-serif]">
                Industrial Andina
              </strong>
              <time className="text-[#b5dcdd] text-[0.58rem]">28:14</time>
            </div>
            <div className="grid gap-[6px] grid-cols-[repeat(3,1fr)]">
              <span className="[background:linear-gradient(145deg,rgb(80,129,139),rgb(41,75,86))] rounded-[8px] min-h-[62px] py-[8px] px-[5px] text-center [font:600_0.55rem/1.35_Poppins,Arial,sans-serif]">
                Carolina
                <br />
                Muñoz
              </span>
              <span className="[background:linear-gradient(145deg,rgb(80,129,139),rgb(41,75,86))] rounded-[8px] min-h-[62px] py-[8px] px-[5px] text-center [font:600_0.55rem/1.35_Poppins,Arial,sans-serif]">
                Felipe
                <br />
                Soto
              </span>
              <span className="[background:linear-gradient(145deg,rgb(107,97,188),rgb(61,67,141))] rounded-[8px] text-white min-h-[62px] py-[8px] px-[5px] text-center [font:600_0.55rem/1.35_Poppins,Arial,sans-serif]">
                IA
                <br />
                IMPULSA
              </span>
            </div>
            <p className="video-meeting-transcript bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffff1a] rounded-[7px] p-[8px]">
              <small className="font-bold">Transcripción en proceso</small>
              “Necesitamos centralizar el seguimiento comercial y revisar una
              propuesta actualizada…”
            </p>
          </section>
          <section className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(6,87,88,0.06)_0px_8px_20px] p-[13px] [@media(max-width:600px)]:order-2">
            <header className="flex gap-[8px] justify-between [font:700_0.67rem_Poppins,Arial,sans-serif]">
              <span>Minuta de reunión</span>
              <b className="text-[#635db0] text-[0.55rem]">Generada con IA</b>
            </header>
            <dl className="grid gap-[7px] my-[12px] mx-0">
              <div className="pb-[6px] [border-bottom:1px_solid_rgb(230,240,239)]">
                <dt className="text-[#6b8182] mb-[2px] uppercase [font:600_0.5rem_Poppins,Arial,sans-serif]">
                  Cliente
                </dt>
                <dd className="text-[#183135] m-0 [font:600_0.61rem/1.35_Poppins,Arial,sans-serif]">
                  Industrial Andina
                </dd>
              </div>
              <div className="pb-[6px] [border-bottom:1px_solid_rgb(230,240,239)]">
                <dt className="text-[#6b8182] mb-[2px] uppercase [font:600_0.5rem_Poppins,Arial,sans-serif]">
                  Oportunidad
                </dt>
                <dd className="text-[#183135] m-0 [font:600_0.61rem/1.35_Poppins,Arial,sans-serif]">
                  Renovación plataforma
                </dd>
              </div>
              <div className="pb-[6px] [border-bottom:1px_solid_rgb(230,240,239)]">
                <dt className="text-[#6b8182] mb-[2px] uppercase [font:600_0.5rem_Poppins,Arial,sans-serif]">
                  Necesidad principal
                </dt>
                <dd className="text-[#183135] m-0 [font:600_0.61rem/1.35_Poppins,Arial,sans-serif]">
                  Centralizar el seguimiento comercial
                </dd>
              </div>
              <div className="pb-[6px] [border-bottom:1px_solid_rgb(230,240,239)]">
                <dt className="text-[#6b8182] mb-[2px] uppercase [font:600_0.5rem_Poppins,Arial,sans-serif]">
                  Acuerdos
                </dt>
                <dd className="text-[#183135] m-0 [font:600_0.61rem/1.35_Poppins,Arial,sans-serif]">
                  Enviar propuesta actualizada
                </dd>
              </div>
              <div className="pb-[6px] [border-bottom:1px_solid_rgb(230,240,239)]">
                <dt className="text-[#6b8182] mb-[2px] uppercase [font:600_0.5rem_Poppins,Arial,sans-serif]">
                  Próximo paso
                </dt>
                <dd className="text-[#183135] m-0 [font:600_0.61rem/1.35_Poppins,Arial,sans-serif]">
                  Reunión técnica · 25 de julio
                </dd>
              </div>
            </dl>
            <footer className="text-[#056967] flex justify-between [font:700_0.51rem_Poppins,Arial,sans-serif]">
              <span>Minuta asociada</span>
              <span>CRM</span>
            </footer>
          </section>
          <span className="video-meeting-label bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[99px] [box-shadow:rgba(5,105,103,0.12)_0px_6px_15px] text-[#056967] left-1/5 py-[5px] px-[7px] top-[-10px] [font:700_0.51rem_Poppins,Arial,sans-serif] [@media(max-width:600px)]:inline-flex [@media(max-width:600px)]:mt-0 [@media(max-width:600px)]:mr-[4px] [@media(max-width:600px)]:mb-[4px] [@media(max-width:600px)]:ml-0 [@media(max-width:600px)]:w-max">
            Reunión transcrita
          </span>
          <span className="video-meeting-label bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[99px] [box-shadow:rgba(5,105,103,0.12)_0px_6px_15px] text-[#056967] py-[5px] px-[7px] right-[-15px] top-[42%] [font:700_0.51rem_Poppins,Arial,sans-serif] [@media(max-width:600px)]:inline-flex [@media(max-width:600px)]:mt-0 [@media(max-width:600px)]:mr-[4px] [@media(max-width:600px)]:mb-[4px] [@media(max-width:600px)]:ml-0 [@media(max-width:600px)]:w-max">
            Acuerdos identificados
          </span>
          <span className="video-meeting-label bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[99px] bottom-[-10px] [box-shadow:rgba(5,105,103,0.12)_0px_6px_15px] text-[#056967] py-[5px] px-[7px] right-[6%] [font:700_0.51rem_Poppins,Arial,sans-serif] [@media(max-width:600px)]:inline-flex [@media(max-width:600px)]:mt-0 [@media(max-width:600px)]:mr-[4px] [@media(max-width:600px)]:mb-[4px] [@media(max-width:600px)]:ml-0 [@media(max-width:600px)]:w-max">
            Seguimiento asociado
          </span>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaBuenaReuniN() {
  return (
    <section className="complement-value">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Reuniones con continuidad comercial
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Una buena reunión pierde valor cuando sus acuerdos no llegan al CRM.
          </h2>
          <p>
            Videollamada CRM convierte la conversación en una minuta
            estructurada para que el contexto, las necesidades y los próximos
            pasos permanezcan disponibles para el equipo.
          </p>
        </header>
        <div className="complement-card-grid video-meeting-outcomes grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Notas desiguales
            </h3>
            <p>
              Cada ejecutivo registra la reunión con distinto nivel de detalle.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La IA genera una minuta estructurada utilizando el formato
              definido para la operación.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Acuerdos dispersos
            </h3>
            <p>
              Compromisos y próximos pasos quedan repartidos entre correos,
              documentos y notas personales.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La información relevante puede mantenerse asociada con el cliente
              y su gestión comercial.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              CRM actualizado tarde
            </h3>
            <p>
              El ejecutivo debe reconstruir la conversación para actualizar la
              oportunidad.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              La minuta entrega una base organizada para registrar resultados y
              continuar el seguimiento.
            </strong>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Contexto incompleto
            </h3>
            <p>
              Jefaturas y otros integrantes conocen solo una parte de lo
              conversado.
            </p>
            <strong className="text-(--cpd) [font:600_0.8rem/1.5_Poppins,Arial,sans-serif]">
              Los usuarios autorizados pueden consultar el resumen y los
              acuerdos disponibles en el CRM.
            </strong>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDeLaVideollamadaA() {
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
            De la videollamada a la minuta y de la minuta al seguimiento.
          </h2>
        </header>
        <ol className="video-meeting-flow grid list-none m-0 p-0">
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              1
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Se programa o inicia la reunión
            </h3>
            <p>
              El equipo utiliza una plataforma compatible y entrega el acceso
              requerido al asistente.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              2
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              La IA participa de forma visible
            </h3>
            <p>
              El asistente ingresa como participante identificado de acuerdo con
              la configuración y autorización de la reunión.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              3
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              La conversación se procesa
            </h3>
            <p>
              El contenido autorizado se procesa para generar una transcripción
              de la conversación.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              4
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Se genera una minuta personalizada
            </h3>
            <p>
              La IA organiza temas, acuerdos, necesidades y próximos pasos
              utilizando la estructura definida para la empresa.
            </p>
          </li>
          <li>
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--cp) rounded-[50%] text-white grid h-[44px] mb-[15px] place-items-center w-[44px] [font:700_0.85rem_Poppins,Arial,sans-serif]">
              5
            </b>
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              La información continúa en el CRM
            </h3>
            <p>
              La minuta puede asociarse con el cliente, oportunidad o actividad
              correspondiente para apoyar el seguimiento comercial.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionInformaciNDeReuni() {
  return (
    <section className="complement-capabilities">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Capacidades
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Información de reunión preparada para el proceso comercial.
          </h2>
        </header>
        <div className="complement-card-grid complement-card-grid--four grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Asistente en videollamadas
            </h3>
            <p>
              Incorpora un participante de IA identificado en reuniones
              autorizadas.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Grabación autorizada
            </h3>
            <p>
              Registra la reunión de acuerdo con la configuración, permisos y
              consentimiento aplicables.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">Transcripción</h3>
            <p>
              Convierte la conversación en texto para facilitar su consulta y
              análisis.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Minutas personalizadas
            </h3>
            <p>
              Organiza resúmenes con las secciones e instrucciones alineadas con
              el proceso de la empresa.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Temas y necesidades
            </h3>
            <p>
              Identifica los puntos principales conversados para entregar
              contexto al equipo comercial.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Acuerdos y próximos pasos
            </h3>
            <p>
              Estructura compromisos, responsables y acciones cuando pueden
              determinarse desde la conversación.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Asociación con clientes
            </h3>
            <p>
              Mantiene la minuta relacionada con la información comercial
              correspondiente según la configuración implementada.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Historial de reuniones
            </h3>
            <p>
              Permite consultar resultados procesados dentro del contexto
              autorizado.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaIAParticipaComo() {
  return (
    <section className="complement-feature video-meeting-feature [background:linear-gradient(135deg,rgb(8,63,67),rgb(5,105,103))] text-[#ffffffd1]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Asistente de reuniones
          </span>
          <h2 className="text-white tracking-tighter">
            La IA participa como parte visible de la videollamada.
          </h2>
          <p>
            El asistente ingresa con una identidad reconocible y procesa la
            reunión de acuerdo con los permisos y condiciones definidos por la
            organización.
          </p>
          <ul className="complement-points text-white grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Participante identificado</li>
            <li>Acceso y admisión autorizados</li>
            <li>Estado visible de procesamiento</li>
          </ul>
        </div>
        <div
          className="video-meeting-privacy bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(6,87,88,0.06)_0px_8px_20px] p-[19px]"
          role="img"
          aria-label="Vista ilustrativa de controles visibles para una reunión autorizada"
        >
          <header className="flex gap-[8px] justify-between [font:700_0.67rem_Poppins,Arial,sans-serif]">
            <b>Reunión autorizada</b>
            <span className="text-[#056967] text-[0.58rem]">Participantes</span>
          </header>
          <p className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f3fbfa] rounded-[9px] gap-x-[9px] grid grid-cols-[34px_1fr] p-[11px]">
            <i className="grid row-span-2 place-items-center" />
            <strong className="[font:600_0.7rem_Poppins,Arial,sans-serif]">
              Asistente IA IMPULSA
            </strong>
            <small className="text-[0.58rem]">Participante identificado</small>
          </p>
          <ul className="grid gap-[8px] list-none m-0 p-0">
            <li className="justify-between pb-[8px]">
              <span>Acceso a reunión</span>
              <b className="text-[#056967]">Autorizado</b>
            </li>
            <li className="justify-between pb-[8px]">
              <span>Estado de registro</span>
              <b className="text-[#056967]">Visible</b>
            </li>
            <li className="justify-between pb-[8px]">
              <span>Procesamiento</span>
              <b className="text-[#056967]">En curso</b>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNoTodasLasEmpresas() {
  return (
    <section className="complement-feature bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f7fcfc] text-[#526b70]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div
          className="video-meeting-template bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(6,87,88,0.06)_0px_8px_20px] p-[18px]"
          role="img"
          aria-label="Vista ilustrativa de una plantilla de minuta comercial"
        >
          <header className="flex gap-[8px] justify-between [font:700_0.67rem_Poppins,Arial,sans-serif]">
            <b className="text-[#26343a] mt-[4px] [font:600_0.68rem_Poppins,Arial,sans-serif]">
              Minuta comercial
            </b>
            <span className="text-[#056967] text-[0.58rem]">
              Formato de empresa
            </span>
          </header>
          <div className="grid gap-[9px] mt-[15px]">
            <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8f7fd] rounded-tl-none rounded-tr-[7px] rounded-br-[7px] rounded-bl-none p-[10px] [border-left:3px_solid_rgb(107,97,188)]">
              <small className="uppercase [font:600_0.52rem_Poppins,Arial,sans-serif]">
                Necesidad
              </small>
              <b className="text-[#26343a] mt-[4px] [font:600_0.68rem_Poppins,Arial,sans-serif]">
                Visibilidad del proceso comercial
              </b>
            </p>
            <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8f7fd] rounded-tl-none rounded-tr-[7px] rounded-br-[7px] rounded-bl-none p-[10px] [border-left:3px_solid_rgb(107,97,188)]">
              <small className="uppercase [font:600_0.52rem_Poppins,Arial,sans-serif]">
                Acuerdo
              </small>
              <b className="text-[#26343a] mt-[4px] [font:600_0.68rem_Poppins,Arial,sans-serif]">
                Enviar propuesta actualizada
              </b>
            </p>
            <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8f7fd] rounded-tl-none rounded-tr-[7px] rounded-br-[7px] rounded-bl-none p-[10px] [border-left:3px_solid_rgb(107,97,188)]">
              <small className="uppercase [font:600_0.52rem_Poppins,Arial,sans-serif]">
                Próximo paso
              </small>
              <b className="text-[#26343a] mt-[4px] [font:600_0.68rem_Poppins,Arial,sans-serif]">
                Reunión técnica · 25 de julio
              </b>
            </p>
          </div>
        </div>
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Minutas personalizadas
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            No todas las empresas necesitan el mismo resumen.
          </h2>
          <p>
            Configura el tipo de información que debe contener cada minuta para
            adaptarla a reuniones comerciales, levantamientos, seguimientos,
            implementaciones u otros procesos.
          </p>
          <p className="video-meeting-note bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f6f5fc] p-[13px] [border-left:3px_solid_rgb(102,93,176)]">
            La IA organiza la reunión utilizando el formato que necesita tu
            operación. La información generada debe revisarse antes de
            utilizarse como registro definitivo.
          </p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaReuniNQueda() {
  return (
    <section className="complement-feature [background:linear-gradient(135deg,rgb(8,63,67),rgb(5,105,103))] text-[#ffffffd1]">
      <div className="suite-container complement-feature__grid items-center grid m-auto">
        <div>
          <span className="eyebrow items-center text-[#a9dfdc] inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Videollamada + CRM
          </span>
          <h2 className="text-white tracking-tighter">
            La reunión queda conectada con la relación comercial.
          </h2>
          <p>
            La minuta y los contenidos disponibles pueden asociarse con
            clientes, contactos, oportunidades o actividades para mantener la
            continuidad dentro de IMPULSA CRM.
          </p>
          <ul className="complement-points text-white grid gap-[10px] list-none my-[24px] mx-0 p-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
            <li>Contexto de cliente y oportunidad</li>
            <li>Acuerdos disponibles para el equipo</li>
            <li>Base organizada para el seguimiento</li>
          </ul>
        </div>
        <div
          className="video-meeting-crm bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(6,87,88,0.06)_0px_8px_20px] p-[18px]"
          role="img"
          aria-label="Vista ilustrativa de actividad de reunión asociada a una oportunidad CRM"
        >
          <header className="flex gap-[8px] justify-between [font:700_0.67rem_Poppins,Arial,sans-serif]">
            <b>Industrial Andina</b>
            <span className="text-[#056967] text-[0.58rem]">CRM</span>
          </header>
          <p className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f3fbfa] rounded-[8px] p-[10px]">
            <small className="text-[0.58rem] mt-[2px]">Oportunidad</small>
            <b className="mt-[3px] [font:600_0.74rem_Poppins,Arial,sans-serif]">
              Renovación plataforma
            </b>
          </p>
          <ol className="grid gap-[9px] list-none m-0 p-0">
            <li className="gap-[10px] p-[9px]">
              <time className="text-[#056967] font-bold">Hoy</time>
              <span>
                <b>Minuta de reunión</b>
                <small className="text-[0.58rem] mt-[2px]">
                  Acuerdos y necesidades disponibles
                </small>
              </span>
            </li>
            <li className="gap-[10px] p-[9px]">
              <time className="text-[#056967] font-bold">25 Jul</time>
              <span>
                <b>Próximo paso</b>
                <small className="text-[0.58rem] mt-[2px]">
                  Reunión técnica
                </small>
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionVideollamadasConInformaciN() {
  return (
    <section className="complement-value video-meeting-usecases">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Casos de uso
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Videollamadas con información útil para distintos procesos.
          </h2>
        </header>
        <div className="complement-card-grid grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Demostraciones comerciales
            </h3>
            <p>
              Registra necesidades, preguntas, acuerdos y próximos pasos con
              prospectos.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Levantamientos de requerimientos
            </h3>
            <p>
              Organiza procesos, necesidades técnicas y definiciones conversadas
              con el cliente.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Seguimiento de oportunidades
            </h3>
            <p>
              Conserva el contexto de negociaciones, propuestas y compromisos
              comerciales.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Implementación y onboarding
            </h3>
            <p>
              Documenta acuerdos, responsables y avances durante la puesta en
              marcha.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-site-import-card rounded-[14px] [box-shadow:rgba(5,105,103,0.04)_0px_6px_18px]">
            <h3 className="text-(--cpi) tracking-[-0.04em]">
              Customer Success y renovaciones
            </h3>
            <p>
              Mantiene el historial de necesidades, compromisos y evolución del
              cliente.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionReunionesProcesadasConConocimiento() {
  return (
    <section className="video-meeting-consent bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8f7fd]">
      <div className="suite-container m-auto">
        <header className="complement-heading mt-0 mr-auto mb-[48px] ml-auto max-w-[760px] text-center">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Privacidad y control
          </span>
          <h2 className="text-(--cpi) tracking-tighter">
            Reuniones procesadas con conocimiento y autorización.
          </h2>
          <p>
            La organización debe definir cómo informa a los participantes,
            obtiene las autorizaciones requeridas y administra el acceso,
            conservación y eliminación de grabaciones, transcripciones y
            minutas.
          </p>
        </header>
        <div className="grid gap-[16px]">
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#dfddef] rounded-[13px] p-[23px]">
            <h3 className="text-[#273a40] tracking-[-0.04em]">Uso visible</h3>
            <p>
              El asistente participa de forma identificable según la
              configuración y el proceso de autorización definido.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#dfddef] rounded-[13px] p-[23px]">
            <h3 className="text-[#273a40] tracking-[-0.04em]">
              Acceso definido
            </h3>
            <p>
              El acceso a los resultados depende de los permisos, roles y
              configuración establecidos por la empresa.
            </p>
          </article>
          <article className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#dfddef] rounded-[13px] p-[23px]">
            <h3 className="text-[#273a40] tracking-[-0.04em]">
              Revisión humana
            </h3>
            <p>
              La transcripción y los contenidos generados por IA pueden requerir
              revisión humana antes de tomar decisiones o utilizarlos como
              registro definitivo.
            </p>
          </article>
        </div>
        <p className="video-meeting-consent__note text-[#5d5989] text-center">
          La disponibilidad y configuración de estos controles depende del
          alcance contratado.
        </p>
      </div>
    </section>
  );
}

function ImportedSectionReunionesLlamadasYConversaciones() {
  return (
    <section className="complement-ecosystem bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf6fb] py-[84px] px-0 text-center">
      <div className="suite-container m-auto max-w-[810px]">
        <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
          Ecosistema IMPULSA
        </span>
        <h2 className="text-(--cpi) tracking-tighter">
          Reuniones, llamadas y conversaciones dentro del contexto del cliente.
        </h2>
        <div className="video-meeting-ecosystem grid gap-[12px] mt-[28px]">
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[18px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/crm"
          >
            <b className="text-[#056967] block mb-[7px] [font:600_0.8rem_Poppins,Arial,sans-serif]">
              IMPULSA CRM
            </b>
            <span className="block text-[0.76rem] leading-normal">
              Mantiene minutas y seguimiento vinculados con la gestión
              comercial.
            </span>
          </a>
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[18px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/complementos/agendamiento-de-citas"
          >
            <b className="text-[#056967] block mb-[7px] [font:600_0.8rem_Poppins,Arial,sans-serif]">
              Agendamiento de citas CRM
            </b>
            <span className="block text-[0.76rem] leading-normal">
              Coordina la reunión antes de procesar y registrar sus resultados.
            </span>
          </a>
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[18px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/complementos/telefonia-crm"
          >
            <b className="text-[#056967] block mb-[7px] [font:600_0.8rem_Poppins,Arial,sans-serif]">
              Telefonía CRM
            </b>
            <span className="block text-[0.76rem] leading-normal">
              Complementa el historial comercial con conversaciones telefónicas.
            </span>
          </a>
          <a
            className={
              "bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[18px] [&:hover]:[transform:translateY(-2px)]"
            }
            href="/sac"
          >
            <b className="text-[#056967] block mb-[7px] [font:600_0.8rem_Poppins,Arial,sans-serif]">
              IMPULSA SAC
            </b>
            <span className="block text-[0.76rem] leading-normal">
              Puede continuar la atención mediante WhatsApp según el alcance
              contratado.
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
          <h2 className="text-(--cpi) tracking-tighter">
            Información para evaluar Videollamada CRM.
          </h2>
        </header>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Qué es Videollamada CRM?
          </summary>
          <p>
            Es un complemento de IMPULSA CRM que utiliza inteligencia artificial
            para procesar reuniones autorizadas, generar transcripciones y crear
            minutas asociadas con el seguimiento comercial.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿La IA ingresa a la videollamada?
          </summary>
          <p>
            Puede participar mediante la modalidad disponible para la plataforma
            compatible y con el acceso autorizado para la reunión.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Los participantes ven al asistente?
          </summary>
          <p>
            El asistente debe participar de forma identificable de acuerdo con
            la configuración y el proceso de autorización definido.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿La reunión se graba?
          </summary>
          <p>
            El registro depende de la configuración, permisos, plataforma y
            autorizaciones aplicables a la reunión.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿La transcripción es exacta?
          </summary>
          <p>
            La calidad puede variar según el audio, idioma, conexión y forma de
            participación. Se recomienda revisar la información antes de
            utilizarla como registro definitivo.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Qué contiene la minuta?
          </summary>
          <p>
            La estructura puede configurarse para incluir temas, necesidades,
            acuerdos, responsables, fechas y próximos pasos según el proceso de
            la empresa.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿La minuta queda asociada con el cliente?
          </summary>
          <p>
            Puede mantenerse relacionada con contactos, empresas, oportunidades
            o actividades según la configuración implementada en IMPULSA CRM.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Con qué plataformas funciona?
          </summary>
          <p>
            La compatibilidad debe confirmarse según la plataforma, modalidad de
            acceso y configuración técnica disponible.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Quién puede ver las grabaciones y minutas?
          </summary>
          <p>
            El acceso depende de los permisos, roles y configuración definidos
            para la empresa.
          </p>
        </details>
        <details className="[border-bottom:1px_solid_rgb(217,233,232)]">
          <summary className="cursor-pointer list-none pt-[18px] pr-[30px] pb-[18px] pl-0">
            ¿Tiene un costo adicional?
          </summary>
          <p>
            Sí. Videollamada CRM es un complemento disponible para IMPULSA CRM y
            se cotiza según uso, almacenamiento, procesamiento con IA,
            configuración y nivel de servicio requerido.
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
            <p className="text-[#a8c7c6]">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e36-32a2-796d-b080-8258897af2d5"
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
