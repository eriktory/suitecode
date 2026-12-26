import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/privacidad.css?raw";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de Privacidad | IMPULSA Suite" },
      {
        name: "description",
        content: "Política de Privacidad | IMPULSA Suite",
      },
      {
        property: "og:title",
        content: "Política de Privacidad | IMPULSA Suite",
      },
      {
        property: "og:description",
        content: "Política de Privacidad | IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-legal-page" },
    },
  },
  component: Index,
});

function Index() {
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
  useEffect(() => {
    document.body.setAttribute(
      "data-import-hydrated",
      window.location.pathname,
    );
    return () => document.body.removeAttribute("data-import-hydrated");
  }, []);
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
                data-site-import-responsive="302"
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
                data-site-import-responsive="388"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a2a09e-7f4e-77fc-98db-995a9dfb1820"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a2a09e-7f4e-77fc-98db-995a9dfb1820"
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
              aria-expanded={mobileMenuOpen}
              aria-controls="suiteMenu"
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
        <section className="suite-legal-hero">
          <div className="suite-container m-auto max-w-[920px]">
            <p>Marco legal</p>
            <h1 className="tracking-[-0.055em] max-w-[700px]">
              Política de Privacidad
            </h1>
            <p className="text-(--suite-muted) leading-[1.7] max-w-[670px]">
              Información sobre el tratamiento y protección de datos en IMPULSA
              Suite.
            </p>
          </div>
        </section>
        <ImportedSection1IntroducciN />
        <section
          className="suite-legal-related"
          aria-label="Documento relacionado"
        >
          <p>
            También puedes revisar nuestros{" "}
            <a className="font-bold underline-offset-3" href="/tos">
              Términos de Servicio
            </a>
            .
          </p>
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
        id="batBeacon469651744876"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon981949831693"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSection1IntroducciN() {
  return (
    <section className="suite-legal-content">
      <div className="suite-container m-auto">
        <div className="suite-legal-layout items-start gap-[clamp(36px,6vw,88px)] grid-cols-[250px_minmax(0px,820px)]">
          <aside
            className="suite-legal-toc py-[18px] px-0 sticky top-[102px]"
            aria-label="Contenido de privacidad"
          >
            <p className="text-(--suite-teal) tracking-[0.12em] uppercase [font:700_0.67rem_Poppins,Arial,sans-serif]">
              Contenido
            </p>
            <nav className="grid gap-[2px]">
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#introduccion"
              >
                1. Introducción
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#informacion"
              >
                2. Información que Recopilamos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#uso-informacion"
              >
                3. Cómo Utilizamos Su Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#compartir"
              >
                4. Compartir Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#seguridad"
              >
                5. Seguridad de la Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#retencion"
              >
                6. Retención de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#derechos"
              >
                7. Derechos del Usuario
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#transferencias"
              >
                8. Transferencias Internacionales
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#cambios"
              >
                9. Cambios a esta Política de Privacidad
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#contacto"
              >
                10. Contacto
              </a>
            </nav>
          </aside>
          <details className="suite-legal-mobile-toc [@media(max-width:900px)]:bg-none [@media(max-width:900px)]:[background-position:0%_0%] [@media(max-width:900px)]:[background-size:auto_auto] [@media(max-width:900px)]:[background-repeat:repeat] [@media(max-width:900px)]:[background-origin:padding-box] [@media(max-width:900px)]:[background-clip:border-box] [@media(max-width:900px)]:[background-attachment:scroll] [@media(max-width:900px)]:bg-white [@media(max-width:900px)]:border [@media(max-width:900px)]:border-solid [@media(max-width:900px)]:border-[#d5e8e7] [@media(max-width:900px)]:rounded-[10px] [@media(max-width:900px)]:mt-[25px]">
            <summary className="[@media(max-width:900px)]:text-(--suite-ink) [@media(max-width:900px)]:cursor-pointer [@media(max-width:900px)]:py-[15px] [@media(max-width:900px)]:px-[17px] [@media(max-width:900px)]:[font:600_0.83rem_Poppins,Arial,sans-serif]">
              Ver contenido
            </summary>
            <nav className="grid gap-[2px] [@media(max-width:900px)]:pt-0 [@media(max-width:900px)]:pr-[10px] [@media(max-width:900px)]:pb-[13px] [@media(max-width:900px)]:pl-[10px]">
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#introduccion"
              >
                1. Introducción
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#informacion"
              >
                2. Información que Recopilamos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#uso-informacion"
              >
                3. Cómo Utilizamos Su Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#compartir"
              >
                4. Compartir Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#seguridad"
              >
                5. Seguridad de la Información
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#retencion"
              >
                6. Retención de Datos
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#derechos"
              >
                7. Derechos del Usuario
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#transferencias"
              >
                8. Transferencias Internacionales
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#cambios"
              >
                9. Cambios a esta Política de Privacidad
              </a>
              <a
                className={
                  "rounded-[6px] py-[7px] px-[9px] [font:500_0.71rem/1.35_Poppins,Arial,sans-serif] [&:focus-visible]:bg-none [&:focus-visible]:[background-position:0%_0%] [&:focus-visible]:[background-size:auto_auto] [&:focus-visible]:[background-repeat:repeat] [&:focus-visible]:[background-origin:padding-box] [&:focus-visible]:[background-clip:border-box] [&:focus-visible]:[background-attachment:scroll] [&:focus-visible]:bg-[#edf8f7] [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#edf8f7]"
                }
                href="#contacto"
              >
                10. Contacto
              </a>
            </nav>
          </details>
          <article className="suite-legal-article min-w-0">
            <section className="m-0 max-w-none p-0 text-left! w-auto">
              <div className="m-0 max-w-none p-0 text-left! w-auto">
                <div className="m-0 mb-[30px]! max-w-none p-0 pb-[26px]! text-left! w-auto [border-bottom:1px_solid_rgb(217,233,232)]">
                  <p className="suite-legal-document-title tracking-[0.12em] uppercase">
                    TÉRMINOS DE PRIVACIDAD
                  </p>
                  <p>
                    Esta Política de Privacidad está diseñada para proporcionar
                    una descripción clara y detallada de cómo manejamos su
                    información personal y los derechos que tiene con respecto a
                    la misma. Apreciamos su confianza en nosotros y estamos
                    comprometidos a proteger su privacidad en todo momento.
                  </p>
                  <br className="hidden" />
                  <br className="hidden" />
                  <hr className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-card h-px m-0 [border:0px]" />
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="introduccion"
                  >
                    1. Introducción
                  </h2>
                  <p>
                    En IMPULSA Suite, entendemos la importancia de su privacidad
                    y nos comprometemos a proteger la información personal que
                    recopilamos cuando utiliza nuestros servicios. Esta Política
                    de Privacidad describe en detalle cómo recopilamos, usamos,
                    almacenamos y compartimos su información personal, así como
                    los derechos que usted tiene en relación con su información.
                  </p>
                  <p>
                    Nos esforzamos por ser transparentes en nuestras prácticas
                    de manejo de datos y esta política está diseñada para
                    ayudarle a comprender mejor los tipos de datos que
                    recopilamos, las razones por las que lo hacemos, cómo
                    protegemos su información y con quién la compartimos. Al
                    utilizar nuestros servicios, sitios web, aplicaciones y
                    otros productos de IMPULSA Suite, usted acepta los términos
                    y condiciones establecidos en esta Política de Privacidad.
                  </p>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="informacion"
                  >
                    2. Información que Recopilamos
                  </h2>
                  <p>
                    Recopilamos una variedad de información de diferentes
                    fuentes y de diversas maneras para garantizar que podamos
                    brindarle los mejores servicios posibles. La información que
                    recopilamos incluye, pero no se limita a:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    2.1 Información Personal
                  </h3>
                  <p>
                    La información personal se refiere a cualquier dato que
                    pueda usarse para identificarlo directa o indirectamente
                    como individuo. Ejemplos de esta información incluyen:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Datos de contacto: nombre, dirección de correo
                      electrónico, número de teléfono.
                    </li>
                    <li className="my-[7px] mx-0">
                      Información de la cuenta: detalles de inicio de sesión,
                      preferencias de cuenta.
                    </li>
                    <li className="my-[7px] mx-0">
                      Información de pago: detalles de la tarjeta de
                      crédito/débito, datos bancarios.
                    </li>
                    <li className="my-[7px] mx-0">
                      Información demográfica: fecha de nacimiento, género,
                      profesión.
                    </li>
                    <li className="my-[7px] mx-0">
                      Identificadores únicos: número de identificación
                      gubernamental, direcciones IP.
                    </li>
                  </ul>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    2.2 Datos de Uso
                  </h3>
                  <p>
                    Los datos de uso son información recopilada automáticamente
                    cuando interactúa con nuestros servicios. Esto incluye:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Información sobre dispositivos: tipo de dispositivo,
                      sistema operativo, configuración del dispositivo.
                    </li>
                    <li className="my-[7px] mx-0">
                      Datos de navegación: páginas visitadas, tiempo de
                      permanencia, acciones realizadas en el sitio.
                    </li>
                    <li className="my-[7px] mx-0">
                      Ubicación: datos de geolocalización, siempre y cuando haya
                      otorgado su consentimiento.
                    </li>
                    <li className="my-[7px] mx-0">
                      Interacciones: respuestas a encuestas, comentarios,
                      valoraciones.
                    </li>
                  </ul>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    2.3 Cookies y Tecnologías Similares
                  </h3>
                  <p>
                    Utilizamos cookies y otras tecnologías de seguimiento para
                    mejorar su experiencia en nuestro sitio web y sistemas. Las
                    cookies nos permiten:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Personalización: adaptamos el contenido y los anuncios a
                      sus intereses y preferencias.
                    </li>
                    <li className="my-[7px] mx-0">
                      Análisis: analizamos el comportamiento del usuario para
                      mejorar nuestros servicios.
                    </li>
                    <li className="my-[7px] mx-0">
                      Seguridad: verificamos su identidad y prevenimos el
                      fraude.
                    </li>
                  </ul>
                  <p>
                    Usted puede administrar sus preferencias de cookies a través
                    de la configuración de su navegador, aunque esto puede
                    afectar la funcionalidad de nuestro sitio web.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    2.4 Información Recopilada de Terceros
                  </h3>
                  <p>
                    A veces, obtenemos información sobre usted de fuentes
                    externas, como:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Socios comerciales: quienes nos proporcionan datos sobre
                      su uso de servicios afiliados.
                    </li>
                    <li className="my-[7px] mx-0">
                      Proveedores de servicios: quienes nos ofrecen análisis o
                      datos de marketing.
                    </li>
                    <li className="my-[7px] mx-0">
                      Plataformas de redes sociales: si elige conectar su cuenta
                      de IMPULSA Suite con su cuenta en redes sociales, podemos
                      recibir ciertos datos.
                    </li>
                  </ul>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="uso-informacion"
                  >
                    3. Cómo Utilizamos Su Información
                  </h2>
                  <p>
                    La información recopilada se utiliza para diferentes
                    propósitos relacionados con la prestación y mejora de
                    nuestros servicios. Estos propósitos incluyen, pero no se
                    limitan a:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    3.1 Provisión de Servicios
                  </h3>
                  <p>Usamos su información para:</p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Gestionar su cuenta: crear y mantener su cuenta de
                      usuario, autenticar su identidad.
                    </li>
                    <li className="my-[7px] mx-0">
                      Procesar transacciones: gestionar pagos, emitir facturas,
                      procesar reembolsos.
                    </li>
                    <li className="my-[7px] mx-0">
                      Brindar soporte: responder a sus solicitudes, solucionar
                      problemas técnicos.
                    </li>
                  </ul>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    3.2 Mejora de Servicios
                  </h3>
                  <p>Su información nos ayuda a:</p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Personalización: ofrecerle contenidos y servicios que se
                      adapten a sus intereses.
                    </li>
                    <li className="my-[7px] mx-0">
                      Desarrollo de productos: analizar el uso de nuestros
                      servicios para mejorar o desarrollar nuevos productos.
                    </li>
                    <li className="my-[7px] mx-0">
                      Optimización: mejorar la eficiencia y funcionalidad de
                      nuestro sitio web y aplicaciones.
                    </li>
                  </ul>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    3.3 Marketing y Comunicaciones
                  </h3>
                  <p>Podemos utilizar su información para:</p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Envío de ofertas: enviarle correos electrónicos o mensajes
                      sobre productos, servicios y promociones que puedan
                      interesarle.
                    </li>
                    <li className="my-[7px] mx-0">
                      Campañas de marketing: personalizar nuestras campañas de
                      marketing basadas en su comportamiento y preferencias.
                    </li>
                    <li className="my-[7px] mx-0">
                      Encuestas y comentarios: solicitar su opinión para mejorar
                      nuestros servicios.
                    </li>
                  </ul>
                  <p>
                    Siempre tendrá la opción de optar por no recibir
                    comunicaciones de marketing a través de un enlace de
                    cancelación de suscripción en los correos electrónicos.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    3.4 Cumplimiento Legal
                  </h3>
                  <p>
                    Estamos obligados a cumplir con diversas leyes y
                    regulaciones, y utilizamos su información para:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Cumplir con las obligaciones legales: cumplir con las
                      leyes aplicables, incluidas las regulaciones fiscales y de
                      protección de datos.
                    </li>
                    <li className="my-[7px] mx-0">
                      Prevención de fraude: detectar y prevenir fraudes, abusos
                      de nuestros servicios y actividades ilegales.
                    </li>
                    <li className="my-[7px] mx-0">
                      Cumplir con solicitudes gubernamentales: responder a
                      órdenes judiciales, citaciones y otros procesos legales.
                    </li>
                  </ul>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="compartir"
                  >
                    4. Compartir Información
                  </h2>
                  <p>
                    Compartimos su información personal únicamente en las
                    siguientes circunstancias y con las debidas protecciones:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    4.1 Proveedores de Servicios
                  </h3>
                  <p>
                    Colaboramos con proveedores externos para realizar diversas
                    funciones en nuestro nombre, como:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Procesamiento de pagos: empresas que gestionan el
                      procesamiento de tarjetas de crédito y otros métodos de
                      pago.
                    </li>
                    <li className="my-[7px] mx-0">
                      Servicios en la nube: empresas que nos brindan
                      almacenamiento y procesamiento de datos.
                    </li>
                    <li className="my-[7px] mx-0">
                      Marketing: agencias que nos ayudan con campañas
                      publicitarias y análisis de datos.
                    </li>
                  </ul>
                  <p>
                    A estos proveedores solo se les permite acceder a la
                    información necesaria para realizar sus funciones y están
                    obligados a proteger su información personal de acuerdo con
                    esta Política de Privacidad.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    4.2 Socios Comerciales
                  </h3>
                  <p>
                    Podemos compartir información con nuestros socios
                    comerciales para ofrecerle servicios adicionales o
                    mejorados, por ejemplo:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Integraciones de terceros: cuando utiliza servicios de
                      terceros integrados con los nuestros, compartimos datos
                      necesarios para la operación de esos servicios.
                    </li>
                    <li className="my-[7px] mx-0">
                      Colaboraciones y promociones: si participa en promociones
                      conjuntas, compartimos la información necesaria para la
                      gestión de la promoción.
                    </li>
                  </ul>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    4.3 Cumplimiento Legal y Seguridad
                  </h3>
                  <p>
                    Podemos divulgar su información personal cuando sea
                    necesario:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Para cumplir con la ley: cuando creemos de buena fe que la
                      divulgación es necesaria para cumplir con una obligación
                      legal.
                    </li>
                    <li className="my-[7px] mx-0">
                      Para proteger derechos y seguridad: para proteger los
                      derechos, propiedad o seguridad de IMPULSA Suite, nuestros
                      usuarios o el público.
                    </li>
                  </ul>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    4.4 En Caso de Transacciones Comerciales
                  </h3>
                  <p>
                    En el caso de que IMPULSA Suite esté involucrado en una
                    fusión, adquisición, reestructuración, o venta de activos,
                    su información personal puede ser transferida a la entidad
                    resultante o adquirente.
                  </p>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="seguridad"
                  >
                    5. Seguridad de la Información
                  </h2>
                  <p>
                    Nos comprometemos a proteger la seguridad de su información
                    personal mediante:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    5.1 Medidas Técnicas
                  </h3>
                  <p>
                    Utilizamos una serie de medidas de seguridad técnicas, tales
                    como:
                  </p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Cifrado: ciframos sus datos durante la transmisión
                      utilizando tecnologías como SSL/TLS.
                    </li>
                    <li className="my-[7px] mx-0">
                      Control de acceso: restringimos el acceso a su información
                      personal a empleados, contratistas y agentes que necesitan
                      saber esa información para procesarla en nuestro nombre.
                    </li>
                  </ul>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    5.2 Medidas Organizativas
                  </h3>
                  <p>Estas incluyen:</p>
                  <ul className="text-[#526b70] mt-0 mr-0 mb-[17px] ml-0 pl-[22px]">
                    <li className="my-[7px] mx-0">
                      Capacitación: formamos a nuestro personal en la protección
                      de datos y la importancia de la privacidad.
                    </li>
                    <li className="my-[7px] mx-0">
                      Políticas internas: tenemos políticas y procedimientos que
                      aseguran que la información se maneje de manera adecuada.
                    </li>
                  </ul>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="retencion"
                  >
                    6. Retención de Datos
                  </h2>
                  <p>
                    Retenemos su información personal solo durante el tiempo que
                    sea necesario para cumplir con los propósitos para los
                    cuales fue recopilada, incluyendo:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    6.1 Períodos de Retención
                  </h3>
                  <p>
                    Postulaciones laborales: conservamos los datos durante 12
                    meses desde el envío para gestionar la selección y
                    considerar futuras oportunidades afines.
                  </p>
                  <p>
                    Información de cuenta: conservamos sus datos mientras su
                    cuenta esté activa o según sea necesario para proporcionar
                    nuestros servicios.
                  </p>
                  <p>
                    Información de facturación: retenemos la información
                    financiera y de transacciones durante el período necesario
                    para cumplir con nuestras obligaciones legales (por ejemplo,
                    para fines fiscales).
                  </p>
                  <p>
                    Marketing: mantenemos su información mientras no se dé de
                    baja de nuestras comunicaciones de marketing.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    6.2 Eliminación de Datos
                  </h3>
                  <p>
                    Una vez que su información ya no sea necesaria, la
                    eliminamos de manera segura. Si solicita la eliminación de
                    su información, la eliminaremos conforme a nuestros
                    procedimientos internos y requisitos legales, salvo en los
                    casos en que la retención sea necesaria por ley.
                  </p>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="derechos"
                  >
                    7. Derechos del Usuario
                  </h2>
                  <p>
                    Usted tiene derechos específicos en relación con su
                    información personal, los cuales puede ejercer en cualquier
                    momento. Estos incluyen:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    7.1 Acceso
                  </h3>
                  <p>
                    Puede solicitar acceso a la información personal que tenemos
                    sobre usted y obtener una copia de la misma.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    7.2 Corrección
                  </h3>
                  <p>
                    Si cree que su información personal es inexacta o
                    incompleta, tiene derecho a solicitar su corrección.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    7.3 Eliminación
                  </h3>
                  <p>
                    Puede solicitar que eliminemos su información personal
                    cuando ya no sea necesaria para los fines para los cuales
                    fue recopilada, o cuando haya retirado su consentimiento,
                    sujeto a ciertas excepciones legales.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    7.4 Objeción
                  </h3>
                  <p>
                    Usted puede oponerse al procesamiento de su información
                    personal cuando dicho procesamiento se base en intereses
                    legítimos, marketing directo o decisiones automatizadas.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    7.5 Restricción del Procesamiento
                  </h3>
                  <p>
                    Puede solicitar que restrinjamos el procesamiento de su
                    información personal en ciertas circunstancias, por ejemplo,
                    mientras resolvemos una disputa sobre la precisión de sus
                    datos.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    7.6 Portabilidad de Datos
                  </h3>
                  <p>
                    Tiene derecho a solicitar que le proporcionemos una copia de
                    su información personal en un formato estructurado, de uso
                    común y legible por máquina, o que la transmitamos
                    directamente a otro controlador de datos cuando sea
                    técnicamente viable.
                  </p>
                  <p>
                    Para ejercer cualquiera de estos derechos, por favor
                    contáctenos utilizando los datos de contacto proporcionados
                    en la sección 10 de esta política.
                  </p>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="transferencias"
                  >
                    8. Transferencias Internacionales
                  </h2>
                  <p>
                    IMPULSA Suite opera a nivel global y, como tal, puede
                    transferir su información personal a países fuera de su país
                    de residencia. Nos aseguramos de que cualquier transferencia
                    de datos personales se realice de acuerdo con las leyes de
                    protección de datos aplicables, incluyendo:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    8.1 Adecuación de Protección
                  </h3>
                  <p>
                    Solo transferimos su información a países que se consideran
                    que tienen un nivel de protección adecuado según las leyes
                    de protección de datos.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    8.2 Cláusulas Contractuales
                  </h3>
                  <p>
                    En el caso de que transferamos su información a países que
                    no cuenten con leyes de protección de datos adecuadas,
                    implementamos cláusulas contractuales estándar aprobadas por
                    las autoridades competentes para garantizar que sus datos
                    estén protegidos.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    8.3 Medidas Adicionales
                  </h3>
                  <p>
                    Además de las cláusulas contractuales, podemos implementar
                    otras medidas para garantizar la seguridad de sus datos,
                    como cifrado, control de acceso y políticas internas
                    estrictas.
                  </p>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="cambios"
                  >
                    9. Cambios a esta Política de Privacidad
                  </h2>
                  <p>
                    Podemos actualizar esta Política de Privacidad de vez en
                    cuando para reflejar cambios en nuestras prácticas o por
                    razones legales, técnicas u operativas. Cuando realizamos
                    cambios materiales en esta política, le notificaremos de las
                    siguientes maneras:
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    9.1 Notificación a los Usuarios
                  </h3>
                  <p>
                    Publicaremos una notificación destacada en nuestro sitio web
                    para informarle sobre los cambios importantes. También
                    podemos enviarle un aviso a través de correo electrónico u
                    otros medios de comunicación disponibles.
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    9.2 Revisión de la Política
                  </h3>
                  <p>
                    Le recomendamos que revise periódicamente esta Política de
                    Privacidad para mantenerse informado sobre nuestras
                    prácticas de privacidad.{" "}
                  </p>
                  <h3 className="text-(--suite-ink) tracking-[-0.02em]">
                    9.3 Consentimiento
                  </h3>
                  <p>
                    Si los cambios afectan significativamente la manera en que
                    manejamos su información personal, le solicitaremos su
                    consentimiento, a menos que dichos cambios sean requeridos
                    por la ley.
                  </p>
                </div>
                <div className="m-0 max-w-none p-0 text-left! w-auto">
                  <br className="hidden" />
                  <br className="hidden" />
                  <h2
                    className="text-(--suite-ink) tracking-[-0.035em] [@media_print]:[break-after:avoid]"
                    id="contacto"
                  >
                    10. Contacto
                  </h2>
                  <p>
                    Si tiene preguntas, inquietudes o desea ejercer alguno de
                    sus derechos relacionados con esta Política de Privacidad,
                    puede contactarnos a través de nuestra página de contacto
                  </p>
                </div>
                <p>
                  Nos comprometemos a responder a su solicitud dentro de un
                  plazo razonable y a brindarle toda la asistencia que necesite
                  en relación con la protección de su privacidad.
                </p>
                <hr className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-card h-px m-0 [border:0px]" />
              </div>
            </section>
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
                href="#"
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a2a09e-7f4e-77fc-98db-995a9dfb1820"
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
