import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/complementos.css?raw";

export const Route = createFileRoute("/complementos")({
  head: () => ({
    meta: [
      { title: "Complementos e integraciones | IMPULSA Suite" },
      {
        name: "description",
        content: "Complementos e integraciones | IMPULSA Suite",
      },
      {
        property: "og:title",
        content: "Complementos e integraciones | IMPULSA Suite",
      },
      {
        property: "og:description",
        content: "Complementos e integraciones | IMPULSA Suite",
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
                data-site-import-responsive="426"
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
                  <a className="solutions-menu__item" href="#">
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
                data-site-import-responsive="512"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e21-247a-79a3-b5a9-bbe09f1d6e91"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e21-247a-79a3-b5a9-bbe09f1d6e91"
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
      <main className="suite-complements">
        <ImportedSectionPotenciaTusVentasConecta />
        <ImportedSectionCatLogoDeComplementos />
        <ImportedSectionCMoAmpliarTu />
        <section className="complements-cta [background:linear-gradient(130deg,rgb(3,76,82),rgb(8,127,128))] text-white py-[clamp(40px,6vw,68px)] px-0 text-center">
          <div className="suite-container m-auto">
            <h2 className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.65rem,3vw,2.5rem)] tracking-[-0.04em] leading-[1.17]">
              Construye una Suite que responda a tu operación.
            </h2>
            <p className="text-[#d8eaea] leading-[1.6] max-w-[68ch]">
              Conversemos sobre los complementos e integraciones que pueden
              ampliar IMPULSA CRM y SAC dentro de tu empresa.
            </p>
            <p className="complements-cta__proof text-[#d8eaea] flex flex-wrap gap-y-[7px] gap-x-[20px] justify-center max-w-[68ch] [font:600_0.8rem/1.5_Poppins,sans-serif]">
              <b>+500 empresas</b>
              <b>12 países</b>
              <b>Implementación y soporte</b>
            </p>
            <div className="complements-cta__actions items-center flex flex-wrap gap-y-[14px] gap-x-[20px] justify-center mt-[24px]">
              <a className="button button--white" href="/contacto">
                Hablar con un especialista{" "}
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="underline-offset-4 [font:600_0.88rem_Poppins,sans-serif]"
                href="/#ecosistema"
                rel="noopener"
                target="_blank"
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
        id="batBeacon1477982665"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon118786014976"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionPotenciaTusVentasConecta() {
  return (
    <section className="complements-hero [background:linear-gradient(rgb(243,251,251)_0%,rgb(255,255,255)_81%)] isolate overflow-hidden py-[clamp(34px,5vw,68px)] px-0 relative">
      <div
        className="suite-hero-surface__glow inset-0 pointer-events-none absolute -z-1"
        aria-hidden="true"
      />
      <div className="suite-container complements-hero__grid items-center grid gap-[clamp(26px,4vw,50px)] m-auto">
        <div>
          <span className="eyebrow items-center text-(--suite-teal) inline-flex gap-[8px] tracking-widest uppercase [font:700_0.72rem_Poppins,Arial]">
            Complementos e integraciones
          </span>
          <h1 className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(2.3rem,4.3vw,3.9rem)] tracking-[-0.04em] leading-[1.08] text-balance [@media(max-width:900px)]:max-w-[19ch]">
            Potencia tus ventas.{" "}
            <em className="bg-clip-text text-(--suite-teal) not-italic">
              Conecta tu operación.
            </em>
          </h1>
          <p className="text-(--suite-muted) text-[1.08rem] leading-[1.6] max-w-[51ch]">
            Amplía IMPULSA CRM y SAC para agendar citas, vender en línea,
            gestionar cobros, conectar tus canales de atención e integrar los
            sistemas que ya usas.
          </p>
          <div className="items-center flex flex-wrap gap-[12px] mt-[24px]">
            <a
              className="button [@media(max-width:640px)]:w-full"
              href="#complementos"
            >
              Explorar complementos{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="button button--ghost [@media(max-width:640px)]:w-full"
              href="/contacto"
            >
              Hablar con un especialista
            </a>
          </div>
        </div>
        <svg
          className="pointer-events-none absolute"
          aria-hidden="true"
          width="0"
          height="0"
        >
          <defs>
            <symbol id="complement-icon-e-commerce" viewBox="0 0 24 24">
              <path d="M2 3h2l2.5 12h12L21 7H5" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="17" cy="20" r="1" />
            </symbol>
            <symbol id="complement-icon-telefonia" viewBox="0 0 24 24">
              <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z" />
            </symbol>
            <symbol id="complement-icon-pagos" viewBox="0 0 24 24">
              <rect x="2.5" y="5" width="19" height="14" rx="2" />
              <path d="M3 10h18M6.5 15h4" />
            </symbol>
            <symbol id="complement-icon-llamadas-ia" viewBox="0 0 24 24">
              <path d="M3 10v4m3-7v10m3-7v4m3-6v8m3-5v3M19 2v6m-3-3h6" />
            </symbol>
            <symbol id="complement-icon-videollamadas" viewBox="0 0 24 24">
              <rect x="2.5" y="6" width="13" height="12" rx="2" />
              <path d="m15.5 10 5.5-3v10l-5.5-3" />
            </symbol>
            <symbol id="complement-icon-emails-ia" viewBox="0 0 24 24">
              <path d="M13 6H4a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 4 19h16a1.5 1.5 0 0 0 1.5-1.5V11M3 8l9 6 3-2m4-10v6m-3-3h6" />
            </symbol>
            <symbol id="complement-icon-consultor" viewBox="0 0 24 24">
              <circle cx="8" cy="8" r="3" />
              <path d="M2.5 20v-2a5 5 0 0 1 5-5h1a5 5 0 0 1 5 5v2m2-14h6v6h-2l-3 2v-2h-1Z" />
            </symbol>
            <symbol id="complement-icon-citas" viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M7.5 3v4m9-4v4M3 10h18m-12 5 2 2 4-4" />
            </symbol>
            <symbol id="complement-icon-whatsapp" viewBox="0 0 24 24">
              <path d="M20.5 11.5a8.5 8.5 0 0 1-12 7.7l-5 1.3 1.4-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
              <path d="M9 8c.5 3.6 3.4 6.5 7 7m-7-7 1.5 1.5m5.5 5.5-1.5-1.5" />
            </symbol>
            <symbol id="complement-icon-click" viewBox="0 0 24 24">
              <path d="m3 10 16-6v14L3 14v-4Zm4 5 2 5h3l-1.5-4m11-7v4" />
            </symbol>
            <symbol id="complement-icon-unidos" viewBox="0 0 24 24">
              <circle cx="12" cy="5.5" r="2.5" />
              <circle cx="5" cy="18.5" r="2.5" />
              <circle cx="19" cy="18.5" r="2.5" />
              <path d="m10.8 7.7-4.6 8.6m7-8.6 4.6 8.6M7.5 18.5h9" />
            </symbol>
            <symbol id="complement-icon-erp" viewBox="0 0 24 24">
              <path d="M10 8V3H4v6h5m6 6h5v6h-6v-5M8 15l7-7m-4 0h4v4" />
            </symbol>
            <symbol id="complement-icon-api" viewBox="0 0 24 24">
              <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
            </symbol>
          </defs>
        </svg>
        <nav
          className="complement-network [background:radial-gradient(rgba(106,200,189,0.267),transparent_46%)] justify-self-center max-w-[640px] min-h-[360px] relative w-full"
          aria-label="Explorar los complementos de IMPULSA"
        >
          <svg
            className="complement-network__connections fill-none h-full inset-0 pointer-events-none absolute w-full"
            viewBox="0 0 640 480"
            preserveAspectRatio="none"
            aria-hidden="true"
            {...({ focusable: "false" } as any)}
          >
            {"\n              "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q238 137 111 100"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q248 164 233 60"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q365 154 352 57"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q363 135 459 74"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q459 226 565 134"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q449 193 581 229"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q421 323 552 332"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q426 303 476 416"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q304 342 350 434"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q304 346 229 423"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q194 277 112 380"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q195 304 55 284"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n          "}
            <g>
              <path
                className="[vector-effect:non-scaling-stroke]"
                d="M320 240 Q200 174 63 190"
                {...({ pathLength: "1" } as any)}
              />
            </g>
            {"\n        "}
            <circle
              className="opacity-60 [vector-effect:non-scaling-stroke]"
              cx="320"
              cy="240"
              r="72"
            />
            {"\n    "}
            <circle
              className="opacity-60 [vector-effect:non-scaling-stroke]"
              cx="320"
              cy="240"
              r="85"
            />
            {"\n  "}
          </svg>
          <div className="content-center aspect-square bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#c5e6e2] rounded-[22%] [box-shadow:rgba(5,97,97,0.16)_0px_9px_26px] grid gap-[5px] justify-items-center left-1/2 absolute top-1/2 [transform:translate(-50%,-50%)] w-[clamp(76px,20%,120px)]">
            <img
              className="block h-auto w-[83%]"
              width={1848}
              height={537}
              src="/site-assets/97bdc4f8d1ed7e94.png"
              alt="IMPULSA"
            />
            <span className="text-(--suite-deep) tracking-[0.11em] [font:700_clamp(0.5rem,0.9vw,0.68rem)/1_Poppins,sans-serif]">
              CRM + SAC
            </span>
          </div>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "111", "--y": "100" } as CSSProperties}
            href="#complemento-e-commerce"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-e-commerce" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              E-commerce
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "233", "--y": "60" } as CSSProperties}
            href="#complemento-citas"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-citas" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Citas
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "352", "--y": "57" } as CSSProperties}
            href="#complemento-emails-ia"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-emails-ia" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Emails IA
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "459", "--y": "74" } as CSSProperties}
            href="#complemento-pagos"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-pagos" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Pagos
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "565", "--y": "134" } as CSSProperties}
            href="#complemento-whatsapp"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-whatsapp" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              WhatsApp
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "581", "--y": "229" } as CSSProperties}
            href="#complemento-telefonia"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-telefonia" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Telefonía
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "552", "--y": "332" } as CSSProperties}
            href="#complemento-llamadas-ia"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-llamadas-ia" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Llamadas IA
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "476", "--y": "416" } as CSSProperties}
            href="#complemento-videollamadas"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-videollamadas" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Reuniones
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "350", "--y": "434" } as CSSProperties}
            href="#complemento-consultor"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-consultor" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Consultoría
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "229", "--y": "423" } as CSSProperties}
            href="#complemento-unidos"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-unidos" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Intranet
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "112", "--y": "380" } as CSSProperties}
            href="#complemento-click"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-click" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              Marketing
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "55", "--y": "284" } as CSSProperties}
            href="#complemento-erp"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-erp" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              ERP
            </span>
            {"\n    "}
          </a>
          <a
            className={
              "complement-network__node grid gap-[4px] justify-items-center left-[calc(var(--x)_*_100%/640)] absolute top-[calc(var(--y)_*_100%/480)] [transform:translate(-50%,calc(var(--tile-size)/-2))] [&:focus-visible]:rounded-[5px] [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-3"
            }
            style={{ "--x": "63", "--y": "190" } as CSSProperties}
            href="#complemento-api"
          >
            {"\n      "}
            <span className="complement-network__tile [box-shadow:rgba(17,78,82,0.125)_0px_5px_15px] grid h-(--tile-size) place-items-center w-(--tile-size)">
              {"\n        "}
              <svg
                className="fill-none h-[48%] w-[48%]"
                aria-hidden="true"
                {...({ focusable: "false" } as any)}
              >
                <use {...({ href: "#complement-icon-api" } as any)} />
              </svg>
              {"\n      "}
            </span>
            {"\n      "}
            <span className="whitespace-nowrap [font:600_clamp(0.58rem,0.83vw,0.73rem)/1.2_Poppins,sans-serif]">
              API y MCP
            </span>
            {"\n    "}
          </a>
        </nav>
      </div>
    </section>
  );
}

function ImportedSectionCatLogoDeComplementos() {
  return (
    <section
      className="complements-catalogue pt-[40px] pr-0 pb-[56px] pl-0"
      id="complementos"
      aria-labelledby="complements-catalogue-title"
    >
      <div className="suite-container m-auto">
        <header className="complements-heading mb-[28px]">
          <h2
            className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.65rem,3vw,2.5rem)] tracking-[-0.04em] leading-[1.17]"
            id="complements-catalogue-title"
          >
            Catálogo de complementos
          </h2>
          <p className="text-(--suite-muted) leading-[1.6]">
            Cada capacidad puede combinarse con CRM, SAC o ambos, según el
            alcance y la configuración contratada.
          </p>
        </header>
        <section className="complements-group">
          <h3 className="text-(--suite-deep) font-[family-name:Poppins,Arial,sans-serif] text-[1.04rem] tracking-[-0.04em]">
            Vender y cotizar
          </h3>
          <div className="complement-card-grid items-start grid gap-y-[10px] gap-x-[14px]">
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-e-commerce"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-e-commerce" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    E-Commerce CRM
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Convierte tu catálogo en un canal conectado con ventas.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM · Catálogo B2B
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Permite que clientes y prospectos revisen productos, armen
                  solicitudes y pidan cotizaciones que llegan directamente al
                  proceso comercial.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Catálogo público y carro de productos
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Solicitud de cotización
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Productos y precios conectados
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Creación de oportunidades y seguimiento
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/complementos/e-commerce-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer E-Commerce CRM{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-telefonia"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-telefonia" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Telefonía CRM
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Registra llamadas dentro del proceso comercial.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM · Telefonía
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Conecta las llamadas de tu equipo con clientes, oportunidades,
                  actividades y seguimiento.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Llamadas desde el CRM
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Grabación y registro de actividad
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Historial asociado al cliente
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Llamadas entrantes y reportería
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/complementos/telefonia-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer Telefonía CRM{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-pagos"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-pagos" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Pagos CRM
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Convierte cotizaciones aprobadas en pagos más simples.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM · Cobros
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Recibe el pago de tus cotizaciones o genera links de pago
                  vinculados a clientes, oportunidades y acciones de IMPULSA
                  CRM.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Links de pago desde el CRM
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Pagos asociados a cotizaciones
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Estado de pago en el proceso comercial
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Seguimiento de cobros y acciones
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/complementos/pagos-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer Pagos CRM{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-llamadas-ia"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-llamadas-ia" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Llamadas CRM con IA
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Convierte las conversaciones telefónicas en información
                    accionable.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM · Telefonía + IA
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Aplica inteligencia artificial para apoyar el análisis,
                  resumen y seguimiento de llamadas comerciales.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Transcripción de llamadas
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Resúmenes de conversación
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Identificación de temas
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Apoyo a próximos pasos
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/contacto"
                >
                  Conversar con un especialista{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-videollamadas"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use
                    {...({ href: "#complement-icon-videollamadas" } as any)}
                  />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Videollamada CRM
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Convierte reuniones en información comercial.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM · Inteligencia artificial
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  La IA participa en videollamadas autorizadas, transcribe la
                  conversación y genera minutas personalizadas conectadas con
                  clientes y oportunidades.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Grabación y transcripción autorizada
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Minutas personalizadas
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Acuerdos y próximos pasos
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Asociación con IMPULSA CRM
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/complementos/videollamada-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer Videollamada CRM{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-emails-ia"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-emails-ia" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Emails con IA
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Apoya la redacción y el seguimiento comercial.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM · Inteligencia artificial
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Utiliza el contexto comercial para preparar comunicaciones y
                  facilitar el seguimiento de oportunidades.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Apoyo a la redacción
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Contexto de clientes y oportunidades
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Seguimiento comercial
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Comunicación más consistente
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/contacto"
                >
                  Conversar con un especialista{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-consultor"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-consultor" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Consultor CRM
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Un especialista dedicado que trabaja junto a tu empresa.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Acompañamiento especializado · IMPULSA CRM
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Cuenta con un consultor de IMPULSA para ayudarte a gestionar
                  estrategias, tácticas y mejores prácticas comerciales dentro
                  de tu operación.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Diagnóstico y priorización comercial
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Estrategias y tácticas para el equipo
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Mejores prácticas de uso del CRM
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Revisión continua y recomendaciones
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/complementos/consultor-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer Consultor CRM{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
          </div>
        </section>
        <section className="complements-group mt-[28px]">
          <h3 className="text-(--suite-deep) font-[family-name:Poppins,Arial,sans-serif] text-[1.04rem] tracking-[-0.04em]">
            Atender y coordinar
          </h3>
          <div className="complement-card-grid items-start grid gap-y-[10px] gap-x-[14px]">
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-citas"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-citas" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Agendamiento de citas CRM
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Coordina reuniones y atenciones con contexto comercial.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complemento de IMPULSA CRM · Agendamiento
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Gestiona disponibilidad, reservas, confirmaciones y
                  programación vinculada con clientes y procesos de atención.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Disponibilidad y reservas
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Confirmaciones y reprogramación
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Relación con clientes
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Seguimiento de atenciones
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/complementos/agendamiento-de-citas"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer Agendamiento de citas{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-whatsapp"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-whatsapp" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    WhatsApp API oficial
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Conecta WhatsApp con una operación empresarial.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-[#315d95] text-[0.75rem] font-bold leading-[1.6]">
                  Complementa SAC · Canal oficial
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Utiliza la infraestructura oficial de Meta para atención
                  multiagente, automatización y comunicaciones autorizadas
                  dentro de IMPULSA SAC.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Atención multiagente
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Plantillas autorizadas
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Automatización y trazabilidad
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Integración con clientes
                  </li>
                </ul>
                <small className="text-(--suite-muted) block leading-normal mb-[12px]">
                  La operación está sujeta a las políticas y costos definidos
                  por Meta.
                </small>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/sac"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer IMPULSA SAC{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
          </div>
        </section>
        <section className="complements-group mt-[28px]">
          <h3 className="text-(--suite-deep) font-[family-name:Poppins,Arial,sans-serif] text-[1.04rem] tracking-[-0.04em]">
            Comunicar y activar
          </h3>
          <div className="complement-card-grid items-start grid gap-y-[10px] gap-x-[14px]">
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-click"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-click" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    IMPULSA Click
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Activa campañas y acompaña a tus contactos.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM · Marketing
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Crea campañas, segmentaciones, landing pages y comunicaciones
                  vinculadas con la información comercial.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Campañas y segmentación
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Landing pages y email marketing
                  </li>
                  <li className="marker:text-(--suite-teal)">Pruebas A/B</li>
                  <li className="marker:text-(--suite-teal)">
                    Historial por contacto
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/click"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer IMPULSA Click{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-unidos"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-unidos" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Intranet Unidos
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Conecta la comunicación y colaboración interna.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complementa CRM y SAC · Comunicación interna
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Centraliza noticias, canales, aprobaciones y conocimiento para
                  que los equipos trabajen con más contexto.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    Canales y comunicaciones internas
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Aprobaciones y firmas
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Conocimiento compartido
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Colaboración entre áreas
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/unidos"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer Unidos{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
          </div>
        </section>
        <section className="complements-group mt-[28px]">
          <h3 className="text-(--suite-deep) font-[family-name:Poppins,Arial,sans-serif] text-[1.04rem] tracking-[-0.04em]">
            Integraciones
          </h3>
          <div className="complement-card-grid items-start grid gap-y-[10px] gap-x-[14px]">
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-erp"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-erp" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    Integración ERP-CRM
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Conecta ventas con la operación administrativa.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="complement-card__relation text-(--suite-deep) text-[0.75rem] font-bold leading-[1.6]">
                  Complemento e integración de IMPULSA CRM
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Sincroniza clientes, productos e información comercial entre
                  IMPULSA CRM, SAP Business One y otros ERP según las reglas de
                  tu operación.
                </p>
                <ul className="complement-features text-(--suite-ink) grid text-[0.88rem] gap-y-[6px] gap-x-[20px] leading-[1.45] mt-0 mr-0 mb-[14px] ml-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">Clientes</li>
                  <li className="marker:text-(--suite-teal)">
                    Productos, precios e inventario
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Notas de venta o pedidos
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Facturación según alcance
                  </li>
                </ul>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/complementos/integracion-erp-crm"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer Integración ERP-CRM{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
            <details
              className="complement-card bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
              id="complemento-api"
            >
              <summary
                className={
                  "complement-card__summary items-center rounded-[11px] cursor-pointer grid-cols-[auto_minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
                }
              >
                <svg
                  className="complement-card__icon bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf5fa] rounded-[10px] text-[#315d79] fill-none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  {...({ focusable: "false" } as any)}
                >
                  {"\n                "}
                  <use {...({ href: "#complement-icon-api" } as any)} />
                  {"\n              "}
                </svg>
                <span>
                  {"\n                "}
                  <span className="text-(--suite-ink) block font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold">
                    API, Webhook y MCP
                  </span>
                  {"\n                "}
                  <span className="text-(--suite-muted) block text-[0.89rem] leading-[1.4] mt-[3px]">
                    Conecta aplicaciones y automatiza flujos con IMPULSA.
                  </span>
                  {"\n              "}
                </span>
                <span
                  className="complements-toggle text-(--suite-deep) grid place-items-center"
                  aria-hidden="true"
                />
              </summary>
              <div className="complement-card__body">
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  <strong>API.</strong> Consulta datos o ejecuta operaciones
                  mediante los endpoints y permisos disponibles.
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  <strong>Webhook.</strong> Envía una notificación a otro
                  sistema cuando ocurre un evento configurado.
                </p>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  <strong>MCP (Model Context Protocol).</strong> Permite
                  conectar herramientas aprobadas con asistentes de IA
                  compatibles cuando se habilita para el proyecto.
                </p>
                <small className="text-(--suite-muted) block leading-normal mb-[12px]">
                  La disponibilidad depende de la evaluación técnica y del
                  alcance de la integración.
                </small>
                <a
                  className="items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
                  href="/crm/integraciones"
                  rel="noopener"
                  target="_blank"
                >
                  Conocer las integraciones de CRM{" "}
                  <svg
                    className="fill-none flex-none h-[17px] w-[17px]"
                    aria-hidden="true"
                  >
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </div>
            </details>
          </div>
        </section>
      </div>
    </section>
  );
}

function ImportedSectionCMoAmpliarTu() {
  return (
    <section
      className="complements-context bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f5faf9] pt-[40px] pr-0 pb-[54px] pl-0"
      aria-labelledby="complements-context-title"
    >
      <div className="suite-container m-auto">
        <h2
          className="font-[family-name:Poppins,Arial,sans-serif] text-[clamp(1.65rem,3vw,2.5rem)] tracking-[-0.04em] leading-[1.17]"
          id="complements-context-title"
        >
          Cómo ampliar tu Suite
        </h2>
        <details className="complements-context__item bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white">
          <summary
            className={
              "items-center rounded-[11px] text-(--suite-ink) cursor-pointer font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold grid-cols-[minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
            }
          >
            <span>Plataformas de IMPULSA Suite</span>
            <span
              className="complements-toggle text-(--suite-deep) grid place-items-center"
              aria-hidden="true"
            />
          </summary>
          <div className="complements-context__body">
            <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
              Configura una Suite que responda a tus procesos actuales y pueda
              evolucionar a medida que crece tu negocio.
            </p>
            <div className="complements-context__grid grid gap-[10px] grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
              <a href="/crm" rel="noopener" target="_blank">
                <b className="block mb-[5px]">IMPULSA CRM</b>
                <strong className="block mb-[5px]">Fuerza de ventas</strong>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Clientes, oportunidades, actividades, cotizaciones y gestión
                  del equipo comercial.
                </p>
                <small className="block mb-[5px]">Conocer CRM →</small>
              </a>
              <a href="/sac" rel="noopener" target="_blank">
                <b className="block mb-[5px]">IMPULSA SAC</b>
                <strong className="block mb-[5px]">
                  Conversaciones por WhatsApp
                </strong>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Atención multiagente, canales, inteligencia artificial,
                  historial y seguimiento.
                </p>
                <small className="block mb-[5px]">Conocer SAC →</small>
              </a>
            </div>
          </div>
        </details>
        <details className="complements-context__item bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white mt-[8px]">
          <summary
            className={
              "items-center rounded-[11px] text-(--suite-ink) cursor-pointer font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold grid-cols-[minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
            }
          >
            <span>Sistemas, canales y automatización</span>
            <span
              className="complements-toggle text-(--suite-deep) grid place-items-center"
              aria-hidden="true"
            />
          </summary>
          <div className="complements-context__body">
            <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
              Integra datos y procesos para reducir la duplicación de
              información y entregar contexto a los equipos comerciales y de
              atención.
            </p>
            <div className="complements-context__grid grid gap-[10px] grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
              <article>
                <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[0.93rem] tracking-[-0.04em]">
                  Sistemas de negocio
                </h3>
                <ul className="text-[0.88rem] leading-[1.6] m-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">
                    SAP Business One
                  </li>
                  <li className="marker:text-(--suite-teal)">ERP</li>
                  <li className="marker:text-(--suite-teal)">
                    Productos e inventario
                  </li>
                  <li className="marker:text-(--suite-teal)">E-commerce</li>
                </ul>
              </article>
              <article>
                <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[0.93rem] tracking-[-0.04em]">
                  Canales de comunicación
                </h3>
                <ul className="text-[0.88rem] leading-[1.6] m-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">WhatsApp API</li>
                  <li className="marker:text-(--suite-teal)">Email</li>
                  <li className="marker:text-(--suite-teal)">Telefonía</li>
                  <li className="marker:text-(--suite-teal)">
                    Web y canales sociales
                  </li>
                </ul>
              </article>
              <article>
                <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[0.93rem] tracking-[-0.04em]">
                  Automatización
                </h3>
                <ul className="text-[0.88rem] leading-[1.6] m-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">Make</li>
                  <li className="marker:text-(--suite-teal)">
                    Flujos a medida
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Integraciones según alcance
                  </li>
                </ul>
              </article>
            </div>
            <p className="complements-context__note text-(--suite-muted) text-[0.85rem] leading-[1.6]">
              La disponibilidad, alcance y costo de cada integración dependen de
              los sistemas involucrados y del proyecto contratado.
            </p>
          </div>
        </details>
        <details className="complements-context__item bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white mt-[8px]">
          <summary
            className={
              "items-center rounded-[11px] text-(--suite-ink) cursor-pointer font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold grid-cols-[minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
            }
          >
            <span>Combinaciones según tu operación</span>
            <span
              className="complements-toggle text-(--suite-deep) grid place-items-center"
              aria-hidden="true"
            />
          </summary>
          <div className="complements-context__body">
            <div className="complements-context__grid grid gap-[10px] grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]">
              <article>
                <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[0.93rem] tracking-[-0.04em]">
                  Equipo comercial
                </h3>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Más contexto para prospectar, cotizar y hacer seguimiento.
                </p>
                <ul className="text-[0.88rem] leading-[1.6] m-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">CRM</li>
                  <li className="marker:text-(--suite-teal)">Telefonía CRM</li>
                  <li className="marker:text-(--suite-teal)">
                    Llamadas con IA
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Email marketing
                  </li>
                  <li className="marker:text-(--suite-teal)">
                    Integración ERP
                  </li>
                </ul>
              </article>
              <article>
                <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[0.93rem] tracking-[-0.04em]">
                  Atención WhatsApp de alto volumen
                </h3>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Conversaciones organizadas y vinculadas con oportunidades y
                  clientes.
                </p>
                <ul className="text-[0.88rem] leading-[1.6] m-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">SAC</li>
                  <li className="marker:text-(--suite-teal)">WhatsApp API</li>
                  <li className="marker:text-(--suite-teal)">
                    Inteligencia artificial
                  </li>
                  <li className="marker:text-(--suite-teal)">Agendamiento</li>
                  <li className="marker:text-(--suite-teal)">
                    Conexión con CRM
                  </li>
                </ul>
              </article>
              <article>
                <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[0.93rem] tracking-[-0.04em]">
                  Industria o distribución
                </h3>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Productos, cotizaciones, conversaciones e inventario dentro de
                  un proceso conectado.
                </p>
                <ul className="text-[0.88rem] leading-[1.6] m-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">CRM</li>
                  <li className="marker:text-(--suite-teal)">E-Commerce CRM</li>
                  <li className="marker:text-(--suite-teal)">SAP o ERP</li>
                  <li className="marker:text-(--suite-teal)">
                    Productos e inventario
                  </li>
                  <li className="marker:text-(--suite-teal)">SAC</li>
                </ul>
              </article>
              <article>
                <h3 className="font-[family-name:Poppins,Arial,sans-serif] text-[0.93rem] tracking-[-0.04em]">
                  Coordinación interna
                </h3>
                <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
                  Más coordinación entre áreas comerciales, operativas y de
                  soporte.
                </p>
                <ul className="text-[0.88rem] leading-[1.6] m-0 pl-[18px]">
                  <li className="marker:text-(--suite-teal)">Unidos</li>
                  <li className="marker:text-(--suite-teal)">Aprobaciones</li>
                  <li className="marker:text-(--suite-teal)">
                    Canales internos
                  </li>
                  <li className="marker:text-(--suite-teal)">Conocimiento</li>
                  <li className="marker:text-(--suite-teal)">
                    Notificaciones CRM o SAC
                  </li>
                </ul>
              </article>
            </div>
            <p className="complements-context__note text-(--suite-muted) text-[0.85rem] leading-[1.6]">
              Cada configuración se define según los procesos, usuarios e
              integraciones de la empresa.
            </p>
          </div>
        </details>
        <details className="complements-context__item bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white mt-[8px]">
          <summary
            className={
              "items-center rounded-[11px] text-(--suite-ink) cursor-pointer font-[family-name:Poppins,sans-serif] text-[0.98rem] font-bold grid-cols-[minmax(0px,1fr)_auto] list-none [&:focus-visible]:outline-2 [&:focus-visible]:outline-solid [&:focus-visible]:outline-(--suite-deep) [&:focus-visible]:outline-offset-2"
            }
          >
            <span>Implementación y acompañamiento</span>
            <span
              className="complements-toggle text-(--suite-deep) grid place-items-center"
              aria-hidden="true"
            />
          </summary>
          <div className="complements-context__body">
            <p className="text-(--suite-muted) text-[0.93rem] leading-[1.6]">
              Nuestro equipo evalúa el objetivo, las plataformas involucradas,
              los datos y las integraciones necesarias antes de definir la
              puesta en marcha.
            </p>
            <ol className="text-[0.88rem] leading-[1.6] m-0 mb-[10px]! pl-[18px]">
              <li>Evaluamos la necesidad</li>
              <li>Definimos el alcance</li>
              <li>Configuramos e integramos</li>
              <li>Capacitamos y acompañamos</li>
            </ol>
            <a
              className="complements-context__link items-center inline-flex gap-[5px] underline-offset-3 [font:700_0.84rem/1.5_Poppins,sans-serif]"
              href="/metodologia"
            >
              Conoce nuestra metodología{" "}
              <svg
                className="fill-none flex-none h-[17px] w-[17px]"
                aria-hidden="true"
              >
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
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
            <h3 className="text-white font-[family-name:Poppins] text-[0.9rem] tracking-[0px]">
              Productos
            </h3>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/crm">
              IMPULSA CRM
            </a>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="/sac">
              IMPULSA SAC
            </a>
            <a className="block text-[0.85rem] my-[9px] mx-0" href="#">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e21-247a-79a3-b5a9-bbe09f1d6e91"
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
