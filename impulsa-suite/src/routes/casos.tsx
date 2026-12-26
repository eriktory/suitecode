import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/casos.css?raw";

export const Route = createFileRoute("/casos")({
  head: () => ({
    meta: [
      { title: "Casos de éxito | IMPULSA Suite" },
      { name: "description", content: "Casos de éxito | IMPULSA Suite" },
      { property: "og:title", content: "Casos de éxito | IMPULSA Suite" },
      { property: "og:description", content: "Casos de éxito | IMPULSA Suite" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-cases-page" },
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
                data-site-import-responsive="246"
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
            <a className="is-active" aria-current="page" href="#">
              Casos
            </a>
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
                data-site-import-responsive="332"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e37-fce3-793e-9873-2b97921b8c40"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e37-fce3-793e-9873-2b97921b8c40"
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
        <section className="case-hero">
          <div className="suite-container m-auto">
            <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
              Casos de éxito
            </span>
            <h1>
              Empresas que transforman su operación con{" "}
              <em className="bg-clip-text text-transparent not-italic">
                IMPULSA
              </em>
            </h1>
            <p className="text-(--suite-muted) text-[1.08rem] leading-[1.7] max-w-[690px]">
              Conoce cómo organizaciones de distintos países centralizan sus
              clientes, conectan sus sistemas y mejoran la trazabilidad de sus
              procesos comerciales y de atención.
            </p>
            <div className="flex flex-wrap gap-[12px] mt-[28px]">
              <a className="button" href="/contacto">
                Solicitar demostración
              </a>
              <a className="button button--ghost" href="/">
                Conocer las soluciones
              </a>
            </div>
          </div>
        </section>
        <ImportedSectionProcesosConectadosALa />
      </main>
      <ImportedFooter />
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon723580367182"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon94921348305"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionProcesosConectadosALa() {
  return (
    <section className="suite-section">
      <div className="suite-container m-auto">
        <header className="section-heading max-w-[720px]">
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Historias de clientes
          </span>
          <h2>
            Procesos conectados a la operación{" "}
            <em className="bg-clip-text text-transparent not-italic">real.</em>
          </h2>
          <p>
            Casos construidos junto a equipos que buscan más continuidad entre
            personas, datos y sistemas.
          </p>
        </header>
        <div className="case-grid grid gap-[18px]">
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo">
              <img
                width={1248}
                height={394}
                src="/site-assets/c71e92aedd4dd14a.png"
                alt="BC Bearing"
              />
            </div>
            <p className="case-card__meta">
              Chile · Perú · Suministros industriales
            </p>
            <h3 className="text-[1.3rem]">BC Bearing</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Una operación comercial conectada con la información clave de su
              ERP.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e9f0fb] rounded-[20px] text-[#336ba9] py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                SAP
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/bc-bearing"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo">
              <img
                width={1024}
                height={334}
                src="/site-assets/9712d5c656fc9a89.png"
                alt="Novoplast"
              />
            </div>
            <p className="case-card__meta">
              Chile · Industria de tuberías y productos plásticos
            </p>
            <h3 className="text-[1.3rem]">Novoplast</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Continuidad entre la gestión comercial y la información disponible
              en su ERP.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e9f0fb] rounded-[20px] text-[#336ba9] py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                Random ERP
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/novoplast"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo">
              <img
                width={1876}
                height={522}
                src="/site-assets/395a30f5a1758636.png"
                alt="Detacoop"
              />
            </div>
            <p className="case-card__meta">Chile · Cooperativa financiera</p>
            <h3 className="text-[1.3rem]">Detacoop</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Procesos personalizados, integraciones y acompañamiento continuo
              para una operación multiusuario.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                Integraciones
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/detacoop"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo">
              <img
                width={960}
                height={235}
                src="/site-assets/037cbfe805f5d244.webp"
                alt="Entel"
              />
            </div>
            <p className="case-card__meta">Chile · Telecomunicaciones</p>
            <h3 className="text-[1.3rem]">Entel</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Una alianza de cinco años para acompañar a clientes con procesos
              comerciales, atención y capacidades complementarias.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA SAC
              </span>
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                Complementos
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/entel"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo case-card__logo--text">
              <span>Enertem</span>
            </div>
            <p className="case-card__meta">Colombia · Servicios energéticos</p>
            <h3 className="text-[1.3rem]">Enertem</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Dos años centralizando la gestión comercial y el seguimiento de
              oportunidades en Colombia.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/enertem"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo">
              <img
                width={1724}
                height={1258}
                src="/site-assets/2feade6c70af9f88.png"
                alt="Dicom"
              />
            </div>
            <p className="case-card__meta">México · Servicios empresariales</p>
            <h3 className="text-[1.3rem]">Dicom</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Más de cuatro años utilizando IMPULSA CRM para dar continuidad al
              proceso comercial en México.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/dicom-mexico"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo case-card__logo--text">
              <span>Cerema</span>
            </div>
            <p className="case-card__meta">Perú · Servicios</p>
            <h3 className="text-[1.3rem]">Cerema</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Una operación de atención más ordenada para centralizar
              conversaciones y seguimientos en Perú.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA SAC
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/cerema-peru"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo case-card__logo--text">
              <span>Intesista</span>
            </div>
            <p className="case-card__meta">México · Servicios empresariales</p>
            <h3 className="text-[1.3rem]">Intesista</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Gestión comercial centralizada para ordenar oportunidades,
              actividades y relaciones con clientes en México.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/intesista-mexico"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo case-card__logo--text">
              <span>Humanitas</span>
            </div>
            <p className="case-card__meta">Venezuela · Servicios</p>
            <h3 className="text-[1.3rem]">Humanitas</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              Capacidades complementarias para apoyar procesos específicos de la
              operación en Venezuela.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                Complementos
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/humanitas-venezuela"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </article>
          <article
            className={
              "case-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white flex flex-col min-w-0 p-[24px] duration-200 [&:hover]:[transform:translateY(-4px)]"
            }
          >
            <div className="case-card__logo case-card__logo--text">
              <span>GS1 Panamá</span>
            </div>
            <p className="case-card__meta">
              Panamá · Estándares y servicios empresariales
            </p>
            <h3 className="text-[1.3rem]">GS1 Panamá</h3>
            <p className="case-card__summary text-(--suite-muted) text-[0.89rem] leading-[1.58]">
              72 meses utilizando IMPULSA CRM para centralizar la relación
              comercial y el seguimiento de clientes en Panamá.
            </p>
            <div className="flex flex-wrap gap-[6px] mt-[18px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[20px] text-(--suite-deep) py-[5px] px-[8px] [font:600_0.67rem_Poppins]">
                IMPULSA CRM
              </span>
            </div>
            <a
              className="case-card__link items-center inline-flex gap-[7px] mt-auto pt-[19px] [font:600_0.82rem_Poppins]"
              href="/casos/gs1-panama"
            >
              Ver caso{" "}
              <span
                className="text-(--suite-teal) text-[1.1rem]"
                aria-hidden="true"
              >
                →
              </span>
            </a>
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
                <small className="font-normal">Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white text-[0.9rem]">Productos</h3>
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
            <h3 className="text-white text-[0.9rem]">Empresa</h3>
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
            <h3 className="text-white text-[0.9rem]">Recursos</h3>
            <a
              className="block text-[0.85rem] my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e37-fce3-793e-9873-2b97921b8c40"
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
