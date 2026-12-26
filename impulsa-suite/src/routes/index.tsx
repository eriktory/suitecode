import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Digitalización y Automatización Comercial en Latinoamérica - IMPULSA Suite",
      },
      {
        name: "description",
        content:
          "Digitalización y Automatización Comercial en Latinoamérica - IMPULSA Suite",
      },
      {
        property: "og:title",
        content:
          "Digitalización y Automatización Comercial en Latinoamérica - IMPULSA Suite",
      },
      {
        property: "og:description",
        content:
          "Digitalización y Automatización Comercial en Latinoamérica - IMPULSA Suite",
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
  const [testimonial, setTestimonial] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const testimonialDialog = useRef<HTMLDialogElement | null>(null);
  const testimonialTrigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const dialog = testimonialDialog.current;
    if (testimonial) {
      if (dialog && !dialog.open) dialog.showModal();
    } else if (dialog?.open) {
      dialog.close();
      testimonialTrigger.current?.focus();
    }
  }, [testimonial]);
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
      <svg className="suite-sprite h-0 absolute" aria-hidden="true">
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
              src="/site-assets/97bdc4f8d1ed7e94.png"
              alt="IMPULSA Suite"
              width={1848}
              height={537}
            />
          </a>
          <nav
            className="suite-nav__links"
            id="suiteMenu"
            aria-label="Navegación principal"
          >
            <a className="is-active" aria-current="page" href="/">
              Inicio
            </a>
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
                data-site-import-responsive="836"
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
                data-site-import-responsive="922"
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
                    href="https://www.sistemaimpulsa.com/blog/?ph_id=01a29e1f-8eaa-7af3-8889-9924b90edb3e"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e1f-8eaa-7af3-8889-9924b90edb3e"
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
      <main>
        <ImportedSectionDigitalizaYAutomatizaTus />
        <ImportedSection500EmpresasEn12 />
        <ImportedSectionPlataformaServicioYAgentes />
        <ImportedSectionLaMismaInformaciN />
        <ImportedSectionTecnologAGlobalCercan />
        <ImportedSectionEmpresasDeLatinoamRica
          onOpenVideo={(id, title, trigger) => {
            testimonialTrigger.current = trigger;
            setTestimonial({ id, title });
          }}
        />
        <dialog
          ref={testimonialDialog}
          onCancel={(event) => {
            event.preventDefault();
            setTestimonial(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setTestimonial(null);
          }}
          className="testimonial-dialog rounded-[15px] max-h-[calc(100%_-_32px)] [border:0px]"
          aria-labelledby="testimonial-dialog-title"
        >
          <div className="testimonial-dialog__content">
            <div className="testimonial-dialog__bar justify-between mb-[13px]">
              <p className="text-(--suite-ink)" id="testimonial-dialog-title">
                {testimonial?.title}
              </p>
              <button
                className={
                  "testimonial-dialog__close rounded-[50%] text-(--suite-ink) cursor-pointer h-[33px] [border:1px_solid_var(--suite-line)] [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a59] [&:focus-visible]:outline-offset-4"
                }
                type="button"
                aria-label="Cerrar video"
                onClick={() => setTestimonial(null)}
              >
                ×
              </button>
            </div>
            <div className="testimonial-dialog__video aspect-video">
              {testimonial && (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${testimonial.id}?rel=0`}
                  title={testimonial.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              )}
            </div>
          </div>
        </dialog>
        <ImportedSectionResultadosConstruidosJuntoA />
        <section className="suite-cta">
          <div className="suite-container suite-reveal is-visible text-white m-auto max-w-[760px]">
            <span className="eyebrow eyebrow--light">Conversemos</span>
            <h2>
              Digitaliza y Automatiza el Proceso Comercial de tu Empresa con
              IMPULSA.
            </h2>
            <p className="text-[#d3f1ef] leading-[1.65] max-w-[610px]">
              Te ayudamos a definir qué soluciones de IMPULSA necesita tu equipo
              y cómo integrarlas a tus procesos actuales.
            </p>
            <a className="button button--white" href="/contacto">
              Solicitar demostración{" "}
              <svg>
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
        id="batBeacon814382431633"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon757211541225"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionDigitalizaYAutomatizaTus() {
  return (
    <section className="suite-hero isolate overflow-hidden relative">
      <div className="suite-hero__glow absolute -z-1" aria-hidden="true" />
      <div className="suite-container suite-hero__grid m-auto">
        <div className="suite-hero__copy suite-reveal is-visible [@media(max-width:860px)]:max-w-[650px]">
          <h1 className="leading-[1.1] max-w-[650px]">
            Digitaliza y automatiza tus <em>procesos comerciales</em>.
          </h1>
          <p className="text-(--suite-muted) leading-[1.65] max-w-[585px]">
            IMPULSA Suite une ventas y atención en una sola plataforma. Nuestro
            equipo la implementa contigo y los agentes de IA trabajan junto a tu
            equipo comercial.
          </p>
          <div className="suite-hero__actions flex-wrap mt-[28px]">
            <a className="button" href="/contacto">
              Solicitar demostración{" "}
              <svg>
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <div
              className="suite-google-review border border-solid border-[#e0e8e8] rounded-[14px] h-[54px]"
              aria-label="Google Reviews: 4.8 de 5 estrellas"
            >
              <svg
                className="suite-google-review__logo shrink-0 h-[28px]"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"
                />
                <path
                  fill="#34A853"
                  d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"
                />
                <path
                  fill="#FBBC05"
                  d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34A21.99 21.99 0 0 0 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z"
                />
                <path
                  fill="#EA4335"
                  d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"
                />
              </svg>
              <span className="suite-google-review__copy leading-[1.18]">
                <span className="suite-google-review__rating">
                  <b>4.8</b>
                  <span
                    className="suite-google-review__stars text-[#f5a623] tracking-[1px] whitespace-nowrap"
                    aria-hidden="true"
                  >
                    ★★★★★
                  </span>
                </span>
                <small>Google Reviews</small>
              </span>
            </div>
          </div>
        </div>
        <div
          className="suite-hero-stack text-(--stack-ink) isolate max-w-[610px] min-w-0 [container-type:inline-size]"
          role="group"
          aria-label="Las tres capas de IMPULSA Suite"
        >
          <ol className="hero-stack__layers list-none m-0" role="list">
            <li className="hero-stack__layer content-start">
              <span
                className="hero-stack__icon text-white z-2"
                aria-hidden="true"
              >
                <svg className="fill-none h-[26px]">
                  <use {...({ href: "#s-layers" } as any)} />
                </svg>
              </span>
              <h2 className="hero-stack__title z-2">Plataforma </h2>
              <div className="hero-stack__chips z-2">
                <ul
                  className="hero-stack__chip-row list-none m-0 [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-enter_.4s_ease-out_calc(110ms_+_var(--layer-step)_*_130ms)_backwards]"
                  role="list"
                >
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-whatsapp" } as any)} />
                    </svg>
                    WhatsApp API
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-users" } as any)} />
                    </svg>
                    Prospectos
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-trend" } as any)} />
                    </svg>
                    Ventas
                  </li>
                </ul>
                <ul
                  className="hero-stack__chip-row list-none m-0 [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-enter_.4s_ease-out_calc(110ms_+_var(--layer-step)_*_130ms)_backwards] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:calc(160ms_+_var(--layer-step)_*_130ms)]!"
                  role="list"
                >
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-chat" } as any)} />
                    </svg>
                    Postventa
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-chart" } as any)} />
                    </svg>
                    Analítica
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-mail" } as any)} />
                    </svg>
                    Marketing
                  </li>
                </ul>
              </div>
            </li>
            <li className="hero-stack__layer content-start">
              <span
                className="hero-stack__icon text-white z-2"
                aria-hidden="true"
              >
                <svg className="fill-none h-[26px]">
                  <use {...({ href: "#s-person" } as any)} />
                </svg>
              </span>
              <h2 className="hero-stack__title z-2">Servicio </h2>
              <div className="hero-stack__chips z-2">
                <ul
                  className="hero-stack__chip-row list-none m-0 [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-enter_.4s_ease-out_calc(110ms_+_var(--layer-step)_*_130ms)_backwards]"
                  role="list"
                >
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-route" } as any)} />
                    </svg>
                    Metodología comercial
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-check" } as any)} />
                    </svg>
                    Implementación
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-chat" } as any)} />
                    </svg>
                    Consultoría
                  </li>
                </ul>
                <ul
                  className="hero-stack__chip-row list-none m-0 [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-enter_.4s_ease-out_calc(110ms_+_var(--layer-step)_*_130ms)_backwards] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:calc(160ms_+_var(--layer-step)_*_130ms)]!"
                  role="list"
                >
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-grid" } as any)} />
                    </svg>
                    Integraciones
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-person" } as any)} />
                    </svg>
                    Soporte dedicado
                  </li>
                </ul>
              </div>
            </li>
            <li className="hero-stack__layer hero-stack__layer--active content-start">
              <span
                className="hero-stack__icon text-white z-2"
                aria-hidden="true"
              >
                <svg className="fill-current h-[26px]">
                  <use {...({ href: "#s-spark" } as any)} />
                </svg>
              </span>
              <h2 className="hero-stack__title z-2">
                Agentes{" "}
                <span
                  className="hero-stack__activity h-[7px] [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-pulse_var(--stack-cycle)_ease-out_var(--stack-cycle-start)_infinite]"
                  role="img"
                  aria-label="Activo"
                />
              </h2>
              <div className="hero-stack__chips z-2">
                <ul
                  className="hero-stack__chip-row list-none m-0 [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-enter_.4s_ease-out_calc(110ms_+_var(--layer-step)_*_130ms)_backwards]"
                  role="list"
                >
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-chat" } as any)} />
                    </svg>
                    Conversacional
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-target" } as any)} />
                    </svg>
                    Prospección
                  </li>
                </ul>
                <ul
                  className="hero-stack__chip-row list-none m-0 [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-enter_.4s_ease-out_calc(110ms_+_var(--layer-step)_*_130ms)_backwards] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:calc(160ms_+_var(--layer-step)_*_130ms)]!"
                  role="list"
                >
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-trend" } as any)} />
                    </svg>
                    Oportunidades
                  </li>
                  <li className="font-medium leading-[1.2]">
                    <svg className="fill-none h-[14px]" aria-hidden="true">
                      <use {...({ href: "#s-check" } as any)} />
                    </svg>
                    Postventa
                  </li>
                </ul>
              </div>
            </li>
          </ol>
          <span
            className="hero-stack__axis pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}

function ImportedSection500EmpresasEn12() {
  return (
    <section
      className="clients-partners overflow-hidden"
      aria-labelledby="clients-partners-title"
    >
      <div className="clients-partners__container my-0 mx-auto max-w-[1180px]">
        <div className="clients-partners__heading max-w-[720px]">
          <h2
            className="text-[#1a2e2d] font-bold leading-[1.12]"
            id="clients-partners-title"
          >
            <span className="[-webkit-text-fill-color:transparent]">
              +500 empresas en 12 países
            </span>{" "}
            confían en IMPULSA Suite.
          </h2>
          <p className="text-[#4d4d4d] leading-[1.7] max-w-[620px]">
            Desde grandes corporaciones hasta pymes en crecimiento.
          </p>
          <p className="clients-partners__experience text-[var(--suite-primary,#058b8a)] font-semibold leading-normal max-w-[620px]">
            Más de 9 años acompañando a empresas en Latinoamérica.
          </p>
        </div>
      </div>
      <div
        className="clients-partners__marquee mt-[8px] relative [mask-image:linear-gradient(90deg,transparent,rgb(0,0,0)_8%,rgb(0,0,0)_92%,transparent)]"
        aria-label="Empresas que confían en IMPULSA Suite"
      >
        <div className="clients-partners__row">
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt="DICOM"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt="Satarem"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt="Tumi"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt="Kubos"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt="Fundación Educa"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt="DAFO Vehicle"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt="Ciprecon"
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt=""
            />
          </div>
        </div>
        <div className="clients-partners__row clients-partners__row--reverse mt-[16px]">
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt="Inovatec 3D"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt="Wefuel"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt="CES"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt="OsteoPerú"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt="Figarantías"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250">
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt="Alvic"
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo shrink-0 justify-center relative transition-transform duration-250"
            aria-hidden="true"
          >
            <span
              className="clients-partners__flag leading-none z-1"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="object-contain [transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="clients-partners__container my-0 mx-auto max-w-[1180px]">
        <div className="clients-partners__partners mt-[38px] [border-top:1px_solid_rgb(224,232,232)]">
          <p className="text-[#7a8a89] tracking-[0.12em] uppercase">
            Aliados estratégicos
          </p>
          <div className="clients-partners__partner-row flex-wrap justify-center">
            <img
              className="clients-partners__partner-logo mix-blend-multiply object-contain [transition:opacity_0.25s,transform_0.25s]"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="clients-partners__partner-logo object-contain [transition:opacity_0.25s,transform_0.25s]"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div className="clients-partners__meta [transition:opacity_0.25s,transform_0.25s]">
              <img
                width={150}
                height={150}
                src="/site-assets/9516a0e97978bd72.png"
                alt="Meta"
              />
              <span className="leading-[1.05]">
                <strong className="text-[#0d2624]">Meta</strong>
                <small>Business Partner</small>
              </span>
            </div>
            <img
              className="clients-partners__partner-logo object-contain [transition:opacity_0.25s,transform_0.25s]"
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

function ImportedSectionPlataformaServicioYAgentes() {
  return (
    <section
      className="suite-section suite-ecosystem"
      id="ecosistema"
      aria-labelledby="ecosistema-title"
    >
      <div className="suite-container m-auto">
        <header className="section-heading">
          <span className="eyebrow">Ecosistema IMPULSA</span>
          <h2 id="ecosistema-title">
            Plataforma, servicio y agentes de IA para{" "}
            <em>todo el ciclo del cliente</em>.
          </h2>
          <p>
            Tecnología para vender y atender, un equipo que la implementa
            contigo y agentes que trabajan junto a tu equipo comercial.
          </p>
        </header>
        <div className="suite-ecosystem-layers isolate">
          <section
            className="suite-ecosystem-layer suite-reveal is-visible rounded-[18px] min-w-0"
            aria-labelledby="ecosistema-plataforma-title"
          >
            <header className="suite-ecosystem-layer__header">
              <span
                className="suite-ecosystem-layer__icon text-white z-1"
                aria-hidden="true"
              >
                <svg className="fill-none">
                  <use {...({ href: "#s-layers" } as any)} />
                </svg>
              </span>
              <span className="suite-ecosystem-layer__eyebrow text-(--ecosystem-color) tracking-[0.09em] uppercase">
                Plataforma
              </span>
              <h3 className="leading-[1.14]" id="ecosistema-plataforma-title">
                Vende y atiende desde un solo lugar.
              </h3>
              <p className="text-[#456066] leading-[1.55]">
                Conecta la gestión de ventas y las conversaciones con tus
                clientes en IMPULSA CRM y SAC.
              </p>
            </header>
            <ol
              className="suite-ecosystem-lifecycle rounded-[14px] justify-between list-none mt-0 mr-0 mb-[14px] ml-0 [border:1px_solid_var(--suite-line)]"
              aria-label="Ciclo del cliente"
              role="list"
            >
              <li
                className="text-(--ecosystem-stage) min-w-0"
                data-platform="crm"
              >
                Captar
              </li>
              <li
                className="text-(--ecosystem-stage) min-w-0"
                data-platform="sac"
              >
                Conversar
              </li>
              <li
                className="text-(--ecosystem-stage) min-w-0"
                data-platform="crm"
              >
                Vender
              </li>
              <li
                className="text-(--ecosystem-stage) min-w-0"
                data-platform="sac"
              >
                Atender
              </li>
              <li
                className="text-(--ecosystem-stage) min-w-0"
                data-platform="sac"
              >
                Fidelizar
              </li>
              <li
                className="text-(--ecosystem-stage) min-w-0"
                data-platform="crm"
              >
                Volver a vender
              </li>
            </ol>
            <div className="suite-ecosystem-platforms">
              <article className="suite-ecosystem-platform suite-ecosystem-platform--crm min-w-0">
                <div className="suite-ecosystem-platform__top justify-between [@media(max-width:700px)]:flex-wrap">
                  <span className="text-(--ecosystem-platform) tracking-[0.09em]">
                    IMPULSA CRM
                  </span>
                  <small className="rounded-[999px]">Fuerza de ventas</small>
                </div>
                <h4 className="tracking-[-0.035em] mt-[17px] mr-0 mb-[9px] ml-0">
                  Convierte oportunidades en negocios.
                </h4>
                <p className="text-(--suite-muted) leading-[1.62]">
                  Organiza prospectos, clientes, oportunidades, cotizaciones y
                  actividades para que tu fuerza de ventas trabaje con
                  trazabilidad.
                </p>
                <div
                  className="suite-ecosystem-scene is-playing border border-solid border-[#cfe8e3] rounded-[14px]"
                  role="img"
                  aria-label="Ejemplo de una oportunidad que pasa a cotización y termina en una venta ganada."
                >
                  <ol
                    className="suite-ecosystem-pipeline list-none m-0"
                    aria-hidden="true"
                  >
                    <li className="content-center text-[#24565a] justify-items-center min-h-[100px]">
                      <span className="suite-ecosystem-pipeline__icon text-[#157770] h-[36px]">
                        <svg className="fill-none h-[20px]">
                          <use {...({ href: "#s-target" } as any)} />
                        </svg>
                      </span>
                      <span>Oportunidad</span>
                    </li>
                    <li className="content-center text-[#24565a] justify-items-center min-h-[100px]">
                      <span className="suite-ecosystem-pipeline__icon text-[#157770] h-[36px]">
                        <svg className="fill-none h-[20px]">
                          <use {...({ href: "#s-mail" } as any)} />
                        </svg>
                      </span>
                      <span>Cotización</span>
                    </li>
                    <li className="suite-ecosystem-pipeline__won content-center text-white justify-items-center min-h-[100px]">
                      <span className="suite-ecosystem-pipeline__icon text-[#08665e] h-[36px]">
                        <svg className="fill-none h-[20px]">
                          <use {...({ href: "#s-check" } as any)} />
                        </svg>
                      </span>
                      <span>Venta ganada</span>
                    </li>
                  </ol>
                </div>
                <a
                  className="suite-ecosystem-platform__link mt-auto [@media(max-width:700px)]:rounded-[9px] [@media(max-width:700px)]:justify-center [@media(max-width:700px)]:min-h-[44px]"
                  href="/crm"
                >
                  Conocer IMPULSA CRM{" "}
                  <svg className="fill-none h-[17px]" aria-hidden="true">
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </article>
              <article className="suite-ecosystem-platform suite-ecosystem-platform--sac min-w-0">
                <div className="suite-ecosystem-platform__top justify-between [@media(max-width:700px)]:flex-wrap">
                  <span className="text-(--ecosystem-platform) tracking-[0.09em]">
                    IMPULSA SAC
                  </span>
                  <small className="rounded-[999px]">
                    Conversaciones por WhatsApp
                  </small>
                </div>
                <h4 className="tracking-[-0.035em] mt-[17px] mr-0 mb-[9px] ml-0">
                  Convierte conversaciones en relaciones.
                </h4>
                <p className="text-(--suite-muted) leading-[1.62]">
                  Centraliza conversaciones de WhatsApp Business API, las
                  distribuye entre equipos y facilita la atención y el
                  seguimiento.
                </p>
                <div
                  className="suite-ecosystem-scene suite-ecosystem-scene--sac is-playing border border-solid border-[#cfe8e3] border-[#d7e6f7]! rounded-[14px]"
                  role="img"
                  aria-label="Ejemplo en WhatsApp. Cliente: Hola, ¿me cotizan? Agente: ¡Claro! Te ayudo. Conversación asignada a Ventas."
                >
                  <div
                    className="suite-ecosystem-conversation justify-self-center"
                    aria-hidden="true"
                  >
                    <p className="suite-ecosystem-conversation__incoming rounded-bl-[4px]! rounded-[14px] text-(--suite-ink) justify-self-start max-w-full">
                      <span className="text-[#15734a] h-[27px]">
                        <svg className="fill-none h-[20px]">
                          <use {...({ href: "#s-whatsapp" } as any)} />
                        </svg>
                      </span>
                      Hola, ¿me cotizan?
                    </p>
                    <p className="suite-ecosystem-conversation__reply rounded-br-[4px]! rounded-[14px] text-white justify-self-end max-w-full">
                      ¡Claro! Te ayudo
                    </p>
                    <span className="suite-ecosystem-conversation__team text-[#244e83] justify-self-end">
                      <svg className="fill-none h-[15px]">
                        <use {...({ href: "#s-users" } as any)} />
                      </svg>
                      Asignado a Ventas
                    </span>
                  </div>
                </div>
                <a
                  className="suite-ecosystem-platform__link mt-auto [@media(max-width:700px)]:rounded-[9px] [@media(max-width:700px)]:justify-center [@media(max-width:700px)]:min-h-[44px]"
                  href="/sac"
                >
                  Conocer IMPULSA SAC{" "}
                  <svg className="fill-none h-[17px]" aria-hidden="true">
                    <use {...({ href: "#s-arrow" } as any)} />
                  </svg>
                </a>
              </article>
            </div>
            <div className="suite-ecosystem-band suite-ecosystem-band--shared border border-solid border-site-import-card rounded-tl-none rounded-tr-none rounded-br-[12px] rounded-bl-[12px] -mt-px">
              <span className="text-(--suite-deep)" aria-hidden="true">
                360°
              </span>
              <p className="text-[#456066] leading-[1.55]">
                CRM y SAC comparten la misma ficha de cliente: ventas,
                conversaciones, cotizaciones y seguimiento en una vista 360°.
              </p>
            </div>
            <div className="suite-ecosystem-extensions flex-wrap mt-[20px]">
              <h4 className="m-0">Amplía tu plataforma</h4>
              <ul
                className="suite-ecosystem-chips flex-wrap list-none m-0"
                role="list"
                aria-label="Complementos de la plataforma"
              >
                <li>
                  <a
                    className="rounded-[999px]"
                    href="/complementos/agendamiento-de-citas"
                  >
                    Agendamiento de citas
                  </a>
                </li>
                <li>
                  <a
                    className="rounded-[999px]"
                    href="/complementos/e-commerce-crm"
                  >
                    E-Commerce CRM
                  </a>
                </li>
                <li>
                  <a
                    className="rounded-[999px]"
                    href="/complementos/telefonia-crm"
                  >
                    Telefonía
                  </a>
                </li>
                <li>
                  <a
                    className="rounded-[999px]"
                    href="/complementos/videollamada-crm"
                  >
                    Videollamada
                  </a>
                </li>
                <li>
                  <a className="rounded-[999px]" href="/complementos/pagos-crm">
                    Pagos
                  </a>
                </li>
              </ul>
              <a className="suite-ecosystem-link" href="/complementos">
                Explorar complementos{" "}
                <svg className="fill-none" aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
              </a>
            </div>
          </section>
          <section
            className="suite-ecosystem-layer suite-ecosystem-layer--service suite-reveal is-visible rounded-[18px] min-w-0"
            aria-labelledby="ecosistema-servicio-title"
          >
            <header className="suite-ecosystem-layer__header">
              <span
                className="suite-ecosystem-layer__icon text-white z-1"
                aria-hidden="true"
              >
                <svg className="fill-none">
                  <use {...({ href: "#s-person" } as any)} />
                </svg>
              </span>
              <span className="suite-ecosystem-layer__eyebrow text-(--ecosystem-color) tracking-[0.09em] uppercase">
                Servicio
              </span>
              <h3 className="leading-[1.14]" id="ecosistema-servicio-title">
                No solo entregamos software.
              </h3>
              <p className="text-[#456066] leading-[1.55]">
                Te acompañamos desde el diagnóstico de tu proceso comercial
                hasta la evolución continua.
              </p>
            </header>
            <ol
              className="suite-ecosystem-steps list-none m-0"
              role="list"
              aria-label="Etapas del servicio"
            >
              <li className="min-w-0">
                <span
                  className="suite-ecosystem-step__icon text-[#247785] h-[46px] mb-[10px]"
                  aria-hidden="true"
                >
                  <svg className="fill-none h-[32px]">
                    <use {...({ href: "#s-route" } as any)} />
                  </svg>
                </span>
                <h4 className="m-0 mb-[4px]!">Metodología comercial</h4>
                <p className="text-[#456066] leading-[1.55]">
                  Diagnóstico y diseño de tu proceso de venta y atención.
                </p>
              </li>
              <li className="min-w-0">
                <span
                  className="suite-ecosystem-step__icon text-[#247785] h-[46px] mb-[10px]"
                  aria-hidden="true"
                >
                  <svg className="fill-none h-[32px]">
                    <use {...({ href: "#s-grid" } as any)} />
                  </svg>
                </span>
                <h4 className="m-0 mb-[4px]!">Implementación</h4>
                <p className="text-[#456066] leading-[1.55]">
                  Puesta en marcha, configuración y capacitación.
                </p>
              </li>
              <li className="min-w-0">
                <span
                  className="suite-ecosystem-step__icon text-[#247785] h-[46px] mb-[10px]"
                  aria-hidden="true"
                >
                  <svg className="fill-none h-[32px]" viewBox="0 0 24 24">
                    <path d="m10 13 4-4m-5 7-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m2-1 2-2a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0" />
                  </svg>
                </span>
                <h4 className="m-0 mb-[4px]!">Integraciones</h4>
                <p className="text-[#456066] leading-[1.55]">
                  Conectamos IMPULSA con tus sistemas.
                </p>
              </li>
              <li className="min-w-0">
                <span
                  className="suite-ecosystem-step__icon text-[#247785] h-[46px] mb-[10px]"
                  aria-hidden="true"
                >
                  <svg className="fill-none h-[32px]">
                    <use {...({ href: "#s-chat" } as any)} />
                  </svg>
                </span>
                <h4 className="m-0 mb-[4px]!">Consultoría y soporte</h4>
                <p className="text-[#456066] leading-[1.55]">
                  Soporte humano y mejora continua de la operación.
                </p>
              </li>
            </ol>
            <ul
              className="suite-ecosystem-integrations list-none mt-[19px] mr-0 mb-0 ml-0 [border-top:1px_solid_rgb(220,234,234)]"
              role="list"
              aria-label="Sistemas e integraciones"
            >
              <li>
                <a href="/complementos/integracion-erp-crm">
                  <img
                    className="h-[34px] object-contain"
                    src="/site-assets/f5b084eb8597e08e-947c9c23f63298634c14495d8851ed41.png"
                    alt=""
                    width="56"
                    height="34"
                    loading="lazy"
                  />
                  <span>SAP</span>
                </a>
              </li>
              <li>
                <a href="/complementos/integracion-erp-crm">
                  <span className="suite-ecosystem-integrations__wordmark tracking-[-0.04em]">
                    ERP
                  </span>
                </a>
              </li>
              <li>
                <a href="/crm/integraciones">
                  <span className="suite-ecosystem-integrations__wordmark tracking-[-0.04em]">
                    API
                  </span>
                </a>
              </li>
              <li>
                <a href="/crm/integraciones">
                  <img
                    className="h-[34px] object-contain"
                    src="/site-assets/36b3666a180a948d-c4048a9826c949a3bc417fd1b49d2ccd.png"
                    alt=""
                    width="56"
                    height="34"
                    loading="lazy"
                    srcSet="/site-assets/36b3666a180a948d-c4048a9826c949a3bc417fd1b49d2ccd.png 56w"
                    sizes="23px"
                  />
                  <span>WhatsApp API</span>
                </a>
              </li>
              <li>
                <a href="/crm/integraciones">
                  <img
                    className="h-[34px] object-contain"
                    src="/site-assets/8ee813dd7e68ffeb.webp"
                    alt=""
                    width="56"
                    height="34"
                    loading="lazy"
                  />
                  <span>Zapier</span>
                </a>
              </li>
              <li>
                <a href="/crm/integraciones">
                  <img
                    className="h-[34px] object-contain"
                    src="/site-assets/4345da5cf79292c0-47b61ed5a4455031a79e89080de280a8.png"
                    alt=""
                    width="56"
                    height="34"
                    loading="lazy"
                  />
                  <span>Make</span>
                </a>
              </li>
              <li>
                <a href="/crm/integraciones">
                  <span
                    className="suite-ecosystem-integrations__wordpress h-[32px]"
                    aria-hidden="true"
                  />
                  <span>WordPress</span>
                </a>
              </li>
            </ul>
            <a className="suite-ecosystem-link mt-[18px]" href="/metodologia">
              Conocer nuestra metodología{" "}
              <svg className="fill-none" aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </section>
          <section
            className="suite-ecosystem-layer suite-ecosystem-layer--agents suite-reveal is-visible rounded-[18px] min-w-0"
            aria-labelledby="ecosistema-agentes-title"
          >
            <header className="suite-ecosystem-layer__header">
              <span
                className="suite-ecosystem-layer__icon text-white z-1"
                aria-hidden="true"
              >
                <svg className="fill-current">
                  <use {...({ href: "#s-spark" } as any)} />
                </svg>
              </span>
              <span className="suite-ecosystem-layer__eyebrow text-(--ecosystem-color) tracking-[0.09em] uppercase">
                Agentes{" "}
                <span
                  className="hero-stack__activity h-[7px] [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-pulse_var(--stack-cycle)_ease-out_var(--stack-cycle-start)_infinite]"
                  aria-hidden="true"
                />
              </span>
              <h3 className="leading-[1.14]" id="ecosistema-agentes-title">
                Agentes de IA que trabajan sobre tu operación.
              </h3>
              <p className="text-[#456066] leading-[1.55]">
                Usan la información de tu CRM y tus conversaciones para avanzar
                el trabajo que hoy queda pendiente.
              </p>
            </header>
            <div className="suite-ecosystem-agents-layout">
              <div className="suite-ecosystem-agents-demo min-w-0">
                <div
                  className="suite-ecosystem-agent-mockup border border-solid border-[#d3e4eb] rounded-tl-[14px] rounded-tr-[14px] rounded-br-none rounded-bl-none min-w-0 [container-type:inline-size] [@media(prefers-reduced-motion:no-preference)]:[animation:0.23s_ease-out_0s_1_normal_none_running_ecosystem-agent-appear]"
                  id="ecosistema-demo-conversation"
                  data-agent-sample="conversation"
                  role="group"
                  aria-labelledby="ecosistema-demo-title-conversation"
                >
                  <h4 className="m-0" id="ecosistema-demo-title-conversation">
                    Agente Conversacional{" "}
                    <span
                      className="hero-stack__activity h-[7px] [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-pulse_var(--stack-cycle)_ease-out_var(--stack-cycle-start)_infinite]"
                      aria-hidden="true"
                    />
                  </h4>
                  <div
                    className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative"
                    data-agent-theme="conversation"
                  >
                    <div
                      className="suite-agent-orb aspect-square rounded-[50%] absolute z-1"
                      aria-hidden="true"
                    >
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
                    </div>
                    <ul
                      className="suite-agent-orb-phrases list-none m-0"
                      role="list"
                    >
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-whatsapp" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Atiendo tus{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            WhatsApp
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-target" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Creo{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            Prospectos
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-users" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Tengo diferentes{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            agentes
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-route" } as any)} />
                          </svg>
                        </span>
                        <span>
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            Derivo
                          </strong>{" "}
                          cuando corresponde
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-chat" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Puedo hablar por{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            WhatsApp
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-grid" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Me conecto a{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            otros sistemas
                          </strong>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="suite-ecosystem-agent-mockup border border-solid border-[#d3e4eb] rounded-tl-[14px] rounded-tr-[14px] rounded-br-none rounded-bl-none min-w-0 [container-type:inline-size] [@media(prefers-reduced-motion:no-preference)]:[animation:0.23s_ease-out_0s_1_normal_none_running_ecosystem-agent-appear]"
                  id="ecosistema-demo-prospecting"
                  data-agent-sample="prospecting"
                  role="group"
                  aria-labelledby="ecosistema-demo-title-prospecting"
                >
                  <h4 className="m-0" id="ecosistema-demo-title-prospecting">
                    Agente de Prospección{" "}
                    <span
                      className="hero-stack__activity h-[7px] [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-pulse_var(--stack-cycle)_ease-out_var(--stack-cycle-start)_infinite]"
                      aria-hidden="true"
                    />
                  </h4>
                  <div
                    className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative"
                    data-agent-theme="prospecting"
                  >
                    <div
                      className="suite-agent-orb aspect-square rounded-[50%] absolute z-1"
                      aria-hidden="true"
                    >
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
                    </div>
                    <ul
                      className="suite-agent-orb-phrases list-none m-0"
                      role="list"
                    >
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-target" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Califico tus{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            prospectos
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-route" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Hago{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            seguimiento
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-chat" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Uso{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            WhatsApp, Mails o Llamadas
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-trend" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Puedo convertir a{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            Oportunidad
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-check" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Solicita{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            aprobaciones
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-users" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Soy uno más{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            de tu equipo
                          </strong>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="suite-ecosystem-agent-mockup border border-solid border-[#d3e4eb] rounded-tl-[14px] rounded-tr-[14px] rounded-br-none rounded-bl-none min-w-0 [container-type:inline-size] [@media(prefers-reduced-motion:no-preference)]:[animation:0.23s_ease-out_0s_1_normal_none_running_ecosystem-agent-appear]"
                  id="ecosistema-demo-opportunities"
                  data-agent-sample="opportunities"
                  role="group"
                  aria-labelledby="ecosistema-demo-title-opportunities"
                >
                  <h4 className="m-0" id="ecosistema-demo-title-opportunities">
                    Agente de Oportunidades{" "}
                    <span
                      className="hero-stack__activity h-[7px] [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-pulse_var(--stack-cycle)_ease-out_var(--stack-cycle-start)_infinite]"
                      aria-hidden="true"
                    />
                  </h4>
                  <div className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative">
                    <div
                      className="suite-agent-orb aspect-square rounded-[50%] absolute z-1"
                      aria-hidden="true"
                    >
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
                    </div>
                    <ul
                      className="suite-agent-orb-phrases list-none m-0"
                      role="list"
                    >
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-target" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Hago{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            seguimiento
                          </strong>{" "}
                          por ti
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-chat" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Respondo{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            Emails, Teléfono o WhatsApp
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-mail" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Creo{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            cotizaciones
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-check" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Puedes solicitar{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            aprobaciones
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-route" } as any)} />
                          </svg>
                        </span>
                        <span>
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            Derivo
                          </strong>{" "}
                          cuando corresponde
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-users" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Trabajo como uno más{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            de tu equipo
                          </strong>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div
                  className="suite-ecosystem-agent-mockup border border-solid border-[#d3e4eb] rounded-tl-[14px] rounded-tr-[14px] rounded-br-none rounded-bl-none min-w-0 [container-type:inline-size] [@media(prefers-reduced-motion:no-preference)]:[animation:0.23s_ease-out_0s_1_normal_none_running_ecosystem-agent-appear]"
                  id="ecosistema-demo-after-sales"
                  data-agent-sample="after-sales"
                  role="group"
                  aria-labelledby="ecosistema-demo-title-after-sales"
                >
                  <h4 className="m-0" id="ecosistema-demo-title-after-sales">
                    Agente de Postventa{" "}
                    <span
                      className="hero-stack__activity h-[7px] [@media(prefers-reduced-motion:no-preference)]:[animation:hero-stack-pulse_var(--stack-cycle)_ease-out_var(--stack-cycle-start)_infinite]"
                      aria-hidden="true"
                    />
                  </h4>
                  <div
                    className="suite-agent-orb-scene border border-solid border-[#d9e8ef] rounded-[12px] isolate mt-[12px] relative"
                    data-agent-theme="after-sales"
                  >
                    <div
                      className="suite-agent-orb aspect-square rounded-[50%] absolute z-1"
                      aria-hidden="true"
                    >
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit]" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-direction:reverse]! [@media(prefers-reduced-motion:no-preference)]:[animation-duration:14s]!" />
                      <span className="[@media(prefers-reduced-motion:no-preference)]:[animation:11s_linear_0s_infinite_normal_none_running_suite-agent-orbit] [@media(prefers-reduced-motion:no-preference)]:[animation-duration:17s]!" />
                    </div>
                    <ul
                      className="suite-agent-orb-phrases list-none m-0"
                      role="list"
                    >
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-chat" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Resuelvo{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            dudas
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-layers" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Levanto{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            tickets
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-whatsapp" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Uso{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            WhatsApp, Mails o Llamadas
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-check" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Solicita{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            aprobaciones
                          </strong>
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-route" } as any)} />
                          </svg>
                        </span>
                        <span>
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            Derivo
                          </strong>{" "}
                          cuando es necesario
                        </span>
                      </li>
                      <li className="text-[#e0efef] leading-[1.35] wrap-anywhere">
                        <span
                          className="suite-agent-orb-phrases__icon"
                          aria-hidden="true"
                        >
                          <svg className="text-[var(--orb-accent,#b2fff0)] fill-none h-[15px]">
                            <use {...({ href: "#s-users" } as any)} />
                          </svg>
                        </span>
                        <span>
                          Soy uno más{" "}
                          <strong className="text-[var(--orb-accent,#a4fff0)] font-bold">
                            de tu equipo
                          </strong>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="suite-ecosystem-band suite-ecosystem-band--autonomy border border-solid border-site-import-card border-[#cae3e5]! rounded-tl-none rounded-tr-none rounded-br-[12px] rounded-bl-[12px] -mt-px">
                  <p className="text-[#456066] leading-[1.55]">
                    <strong>Modo asistido o autónomo:</strong> empieza aprobando
                    cada acción del agente y, cuando tengas confianza, déjalo
                    avanzar solo.
                  </p>
                </div>
              </div>
              <fieldset
                className="suite-ecosystem-agents m-0 min-w-0 [border:0px]"
                aria-label="Elige qué agente ver en la demo"
              >
                <label className="suite-ecosystem-agent-choice relative">
                  {"\n                "}
                  <input
                    className="h-px absolute [clip-path:inset(50%)]"
                    type="radio"
                    name="ecosistema-agente"
                    defaultValue="conversation"
                    aria-controls="ecosistema-demo-conversation"
                  />
                  {"\n                "}
                  <span className="suite-ecosystem-agent-card cursor-pointer [@media(prefers-reduced-motion:no-preference)]:[transition:background-color_0.18s,border-color_0.18s]">
                    {"\n                  "}
                    <span
                      className="suite-ecosystem-agent__icon text-[#2e6da9] h-[34px]"
                      aria-hidden="true"
                    >
                      <svg className="fill-none">
                        <use {...({ href: "#s-chat" } as any)} />
                      </svg>
                    </span>
                    {"\n                  "}
                    <span>
                      <strong className="mb-[4px]">Conversacional</strong>
                      <span className="text-[#456066] leading-[1.55]">
                        Convierte conversaciones de WhatsApp en tareas y
                        acciones.
                      </span>
                    </span>
                    {"\n                "}
                  </span>
                  {"\n              "}
                </label>
                <label className="suite-ecosystem-agent-choice relative">
                  {"\n                "}
                  <input
                    className="h-px absolute [clip-path:inset(50%)]"
                    type="radio"
                    name="ecosistema-agente"
                    defaultValue="prospecting"
                    aria-controls="ecosistema-demo-prospecting"
                  />
                  {"\n                "}
                  <span className="suite-ecosystem-agent-card cursor-pointer [@media(prefers-reduced-motion:no-preference)]:[transition:background-color_0.18s,border-color_0.18s]">
                    {"\n                  "}
                    <span
                      className="suite-ecosystem-agent__icon text-[#2e6da9] h-[34px]"
                      aria-hidden="true"
                    >
                      <svg className="fill-none">
                        <use {...({ href: "#s-target" } as any)} />
                      </svg>
                    </span>
                    {"\n                  "}
                    <span>
                      <strong className="mb-[4px]">Prospección</strong>
                      <span className="text-[#456066] leading-[1.55]">
                        Revisa tus prospectos, los califica y hace el primer
                        contacto.
                      </span>
                    </span>
                    {"\n                "}
                  </span>
                  {"\n              "}
                </label>
                <label className="suite-ecosystem-agent-choice relative">
                  {"\n                "}
                  <input
                    className="h-px absolute [clip-path:inset(50%)]"
                    type="radio"
                    name="ecosistema-agente"
                    defaultValue="opportunities"
                    aria-controls="ecosistema-demo-opportunities"
                    defaultChecked
                  />
                  {"\n                "}
                  <span className="suite-ecosystem-agent-card cursor-pointer [@media(prefers-reduced-motion:no-preference)]:[transition:background-color_0.18s,border-color_0.18s]">
                    {"\n                  "}
                    <span
                      className="suite-ecosystem-agent__icon text-[#2e6da9] h-[34px]"
                      aria-hidden="true"
                    >
                      <svg className="fill-none">
                        <use {...({ href: "#s-trend" } as any)} />
                      </svg>
                    </span>
                    {"\n                  "}
                    <span>
                      <strong className="mb-[4px]">Oportunidades</strong>
                      <span className="text-[#456066] leading-[1.55]">
                        Prepara cotizaciones y hace seguimiento a oportunidades
                        estancadas.
                      </span>
                    </span>
                    {"\n                "}
                  </span>
                  {"\n              "}
                </label>
                <label className="suite-ecosystem-agent-choice relative">
                  {"\n                "}
                  <input
                    className="h-px absolute [clip-path:inset(50%)]"
                    type="radio"
                    name="ecosistema-agente"
                    defaultValue="after-sales"
                    aria-controls="ecosistema-demo-after-sales"
                  />
                  {"\n                "}
                  <span className="suite-ecosystem-agent-card cursor-pointer [@media(prefers-reduced-motion:no-preference)]:[transition:background-color_0.18s,border-color_0.18s]">
                    {"\n                  "}
                    <span
                      className="suite-ecosystem-agent__icon text-[#2e6da9] h-[34px]"
                      aria-hidden="true"
                    >
                      <svg className="fill-none">
                        <use {...({ href: "#s-check" } as any)} />
                      </svg>
                    </span>
                    {"\n                  "}
                    <span>
                      <strong className="mb-[4px]">Postventa</strong>
                      <span className="text-[#456066] leading-[1.55]">
                        Atiende clientes, gestiona tickets y procesos de
                        postventa.
                      </span>
                    </span>
                    {"\n                "}
                  </span>
                  {"\n              "}
                </label>
              </fieldset>
            </div>
            <a className="suite-ecosystem-link mt-[18px]" href="/arm">
              Conocer los agentes de IA{" "}
              <svg className="fill-none" aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </section>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaMismaInformaciN() {
  return (
    <section className="suite-section suite-section--soft" id="areas">
      <div className="suite-container m-auto">
        <div className="section-heading section-heading--center suite-reveal is-visible">
          <span className="eyebrow">Una plataforma, múltiples áreas</span>
          <h2>
            La misma información para <em>mejores decisiones.</em>
          </h2>
        </div>
        <div className="areas-grid">
          <article className="area-card suite-reveal is-visible rounded-[13px] [border:1px_solid_var(--suite-line)]">
            <svg className="fill-none h-[24px]">
              <use {...({ href: "#s-chart" } as any)} />
            </svg>
            <h3>Ventas</h3>
            <p className="text-(--suite-muted) leading-[1.55]">
              Ordena oportunidades, seguimientos, cotizaciones y proyecciones en
              un proceso que todos pueden seguir.
            </p>
          </article>
          <article className="area-card suite-reveal is-visible rounded-[13px] [border:1px_solid_var(--suite-line)]">
            <svg className="fill-none h-[24px]">
              <use {...({ href: "#s-chat" } as any)} />
            </svg>
            <h3>Atención al cliente</h3>
            <p className="text-(--suite-muted) leading-[1.55]">
              Responde con contexto en todos tus canales y mide la calidad de
              cada conversación.
            </p>
          </article>
          <article className="area-card suite-reveal is-visible rounded-[13px] [border:1px_solid_var(--suite-line)]">
            <svg className="fill-none h-[24px]">
              <use {...({ href: "#s-mail" } as any)} />
            </svg>
            <h3>Marketing</h3>
            <p className="text-(--suite-muted) leading-[1.55]">
              Convierte campañas en contactos accionables y activa
              comunicaciones relevantes.
            </p>
          </article>
          <article className="area-card suite-reveal is-visible rounded-[13px] [border:1px_solid_var(--suite-line)]">
            <svg className="fill-none h-[24px]">
              <use {...({ href: "#s-users" } as any)} />
            </svg>
            <h3>Equipos internos</h3>
            <p className="text-(--suite-muted) leading-[1.55]">
              Comparte noticias, procesos y conocimiento sin perder información
              entre áreas.
            </p>
          </article>
          <article className="area-card suite-reveal is-visible rounded-[13px] [border:1px_solid_var(--suite-line)]">
            <svg className="fill-none h-[24px]">
              <use {...({ href: "#s-bolt" } as any)} />
            </svg>
            <h3>Operación</h3>
            <p className="text-(--suite-muted) leading-[1.55]">
              Automatiza tareas y conecta los datos que hoy viven dispersos
              entre sistemas.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTecnologAGlobalCercan() {
  return (
    <section
      className="suite-section suite-reasons"
      aria-labelledby="suite-reasons-title"
    >
      <div className="suite-container m-auto">
        <header
          className="section-heading section-heading--center suite-reasons__heading suite-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":3888}}'
          }
        >
          <span className="eyebrow">6 razones para crecer con IMPULSA</span>
          <h2 id="suite-reasons-title">
            Tecnología global. <em>Cercanía latina.</em>
          </h2>
        </header>
        <div className="suite-reasons__map isolate">
          <article className="suite-reasons__card suite-reveal is-visible content-center">
            <span className="suite-reasons__icon text-(--suite-teal) h-[39px]">
              <svg className="fill-none h-[21px]" aria-hidden="true">
                <use {...({ href: "#s-users" } as any)} />
              </svg>
            </span>
            <div>
              <h3 className="leading-[1.35]">Humanos + agentes</h3>
              <p className="text-(--suite-muted) leading-normal">
                Tu equipo comercial, potenciado por agentes de IA 24/7.
              </p>
            </div>
          </article>
          <article className="suite-reasons__card suite-reveal is-visible content-center">
            <span className="suite-reasons__icon text-(--suite-teal) h-[39px]">
              <svg className="fill-none h-[21px]" aria-hidden="true">
                <use {...({ href: "#s-layers" } as any)} />
              </svg>
            </span>
            <div>
              <h3 className="leading-[1.35]">Software + consultoría</h3>
              <p className="text-(--suite-muted) leading-normal">
                Te acompañamos en la implementación con las metodologías IMPULSA
                y AVANZA.
              </p>
            </div>
          </article>
          <article className="suite-reasons__card suite-reveal is-visible content-center">
            <span className="suite-reasons__icon text-(--suite-teal) h-[39px]">
              <svg className="fill-none h-[21px]" aria-hidden="true">
                <use {...({ href: "#s-route" } as any)} />
              </svg>
            </span>
            <div>
              <h3 className="leading-[1.35]">De SAP a ERPs locales</h3>
              <p className="text-(--suite-muted) leading-normal">
                Integraciones probadas para ERP de tu país o globales.
              </p>
            </div>
          </article>
          <div
            className="suite-reasons__hub suite-reveal is-visible isolate"
            aria-hidden="true"
          >
            <svg
              className="suite-reasons__connectors fill-none h-full absolute"
              viewBox="0 0 300 300"
              preserveAspectRatio="none"
            >
              <path
                d="M0 50C60 50 55 110 120 110M0 150H300M0 250C60 250 55 190 120 190M300 50C240 50 245 110 180 110M300 250C240 250 245 190 180 190"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="suite-reasons__brand content-center aspect-square justify-items-center">
              <img
                className="h-auto"
                src="/site-assets/97bdc4f8d1ed7e94.png"
                alt=""
                width="1848"
                height="537"
                loading="lazy"
              />
              <span className="text-(--suite-deep) tracking-[0.18em]">
                SUITE
              </span>
            </div>
          </div>
          <article className="suite-reasons__card suite-reveal is-visible content-center">
            <span className="suite-reasons__icon text-(--suite-teal) h-[39px]">
              <svg className="fill-none h-[21px]" aria-hidden="true">
                <use {...({ href: "#s-target" } as any)} />
              </svg>
            </span>
            <div>
              <h3 className="leading-[1.35]">Hecho para LATAM</h3>
              <p className="text-(--suite-muted) leading-normal">
                Precio, idioma y cercanía a la medida de la región.
              </p>
            </div>
          </article>
          <article className="suite-reasons__card suite-reveal is-visible content-center">
            <span className="suite-reasons__icon text-(--suite-teal) h-[39px]">
              <svg className="fill-none h-[21px]" aria-hidden="true">
                <use {...({ href: "#s-globe" } as any)} />
              </svg>
            </span>
            <div>
              <h3 className="leading-[1.35]">En LATAM desde 2017</h3>
              <p className="text-(--suite-muted) leading-normal">
                Con operación en Latinoamérica
              </p>
            </div>
          </article>
          <article className="suite-reasons__card suite-reveal is-visible content-center">
            <span className="suite-reasons__icon text-(--suite-teal) h-[39px]">
              <svg className="fill-none h-[21px]" aria-hidden="true">
                <use {...({ href: "#s-whatsapp" } as any)} />
              </svg>
            </span>
            <div>
              <h3 className="leading-[1.35]">Meta Business Partner</h3>
              <p className="text-(--suite-muted) leading-normal">
                WhatsApp oficial para vender, atender con IA y humanos.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionEmpresasDeLatinoamRica({
  onOpenVideo,
}: {
  onOpenVideo: (id: string, title: string, trigger: HTMLButtonElement) => void;
}) {
  return (
    <section
      className="suite-section suite-testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="suite-container m-auto">
        <header
          className="suite-testimonials__header suite-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":4536}}'
          }
        >
          <span className="eyebrow">Experiencias de clientes</span>
          <h2 id="testimonials-title">
            Empresas de Latinoamérica cuentan su experiencia con IMPULSA.
          </h2>
          <p>
            Conoce cómo distintos equipos han incorporado IMPULSA a sus procesos
            comerciales, de atención y seguimiento.
          </p>
        </header>
        <div className="testimonials-grid">
          <article className="testimonial-card suite-reveal is-visible border border-solid border-site-import-card rounded-[16px] min-w-0">
            <blockquote className="testimonial-card__quote mt-0 mr-0 mb-[24px] ml-0">
              <p className="text-(--suite-ink) tracking-[-0.02em] relative">
                50.000 leads gestionados por IMPULSA, que nos facilitó mucho el
                proceso.
              </p>
            </blockquote>
            <div className="testimonial-card__person [border-top:1px_solid_rgb(232,239,239)]">
              <img
                className="testimonial-card__photo border-2 border-solid border-site-import-muted rounded-[50%] h-[49px] object-cover"
                width={582}
                height={582}
                src="/site-assets/582a46333f56bb11.jpg"
                alt="Danna González de Revive"
                loading="lazy"
              />
              <div>
                <h3>Danna González</h3>
                <p className="text-(--suite-muted) leading-[1.35]">
                  Directora de Marketing, Revive
                </p>
                <span
                  className="testimonial-card__country text-[#4b686e] mt-[5px]"
                  aria-label="Colombia"
                >
                  <i className="not-italic" aria-hidden="true">
                    🇨🇴
                  </i>
                  Colombia
                </span>
              </div>
              <img
                className="testimonial-card__company justify-self-end max-h-[29px] max-w-[57px] object-contain"
                width={200}
                height={45}
                src="/site-assets/d6c8053f3fd9a534.png"
                alt="Revive"
                loading="lazy"
              />
            </div>
            <button
              className={
                "testimonial-card__video [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a59] [&:focus-visible]:outline-offset-4"
              }
              type="button"
              onClick={(event) =>
                onOpenVideo(
                  "Js580jeVr68",
                  "Experiencia Revive con IMPULSA CRM (Colombia)",
                  event.currentTarget,
                )
              }
            >
              Ver testimonio{" "}
              <svg
                className="rounded-[50%] fill-white h-[19px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="m9 7 8 5-8 5z" />
              </svg>
            </button>
          </article>
          <article className="testimonial-card suite-reveal is-visible border border-solid border-site-import-card rounded-[16px] min-w-0">
            <blockquote className="testimonial-card__quote mt-0 mr-0 mb-[24px] ml-0">
              <p className="text-(--suite-ink) tracking-[-0.02em] relative">
                Nos ha dado mayor rendimiento en ventas, porque ahora tenemos
                mejor control.
              </p>
            </blockquote>
            <div className="testimonial-card__person [border-top:1px_solid_rgb(232,239,239)]">
              <img
                className="testimonial-card__photo border-2 border-solid border-site-import-muted rounded-[50%] h-[49px] object-cover"
                width={500}
                height={500}
                src="/site-assets/bbe7eab4472d80c0.jpg"
                alt="Lissian Cedillo de Dicom"
                loading="lazy"
              />
              <div>
                <h3>Lissian Cedillo</h3>
                <p className="text-(--suite-muted) leading-[1.35]">
                  Directora General, Dicom
                </p>
                <span
                  className="testimonial-card__country text-[#4b686e] mt-[5px]"
                  aria-label="México"
                >
                  <i className="not-italic" aria-hidden="true">
                    🇲🇽
                  </i>
                  México
                </span>
              </div>
              <img
                className="testimonial-card__company justify-self-end max-h-[29px] max-w-[57px] object-contain"
                width={200}
                height={45}
                src="/site-assets/118083162fac99b0.png"
                alt="Dicom"
                loading="lazy"
              />
            </div>
            <button
              className={
                "testimonial-card__video [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a59] [&:focus-visible]:outline-offset-4"
              }
              type="button"
              onClick={(event) =>
                onOpenVideo(
                  "KfbDSJg2Tds",
                  "Experiencia Dicom con IMPULSA CRM (México)",
                  event.currentTarget,
                )
              }
            >
              Ver testimonio{" "}
              <svg
                className="rounded-[50%] fill-white h-[19px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="m9 7 8 5-8 5z" />
              </svg>
            </button>
          </article>
          <article className="testimonial-card suite-reveal is-visible border border-solid border-site-import-card rounded-[16px] min-w-0">
            <blockquote className="testimonial-card__quote mt-0 mr-0 mb-[24px] ml-0">
              <p className="text-(--suite-ink) tracking-[-0.02em] relative">
                2 años trabajando con IMPULSA. Hemos visto mejoras en ventas y
                postventa.
              </p>
            </blockquote>
            <div className="testimonial-card__person [border-top:1px_solid_rgb(232,239,239)]">
              <img
                className="testimonial-card__photo border-2 border-solid border-site-import-muted rounded-[50%] h-[49px] object-cover"
                width={412}
                height={434}
                src="/site-assets/e6a02cb88dbe306f.png"
                alt="Alejandro Bolivar de Huguito Import"
                loading="lazy"
              />
              <div>
                <h3>Alejandro Bolivar</h3>
                <p className="text-(--suite-muted) leading-[1.35]">
                  Jefe de Marketing, Huguito Import
                </p>
                <span
                  className="testimonial-card__country text-[#4b686e] mt-[5px]"
                  aria-label="Perú"
                >
                  <i className="not-italic" aria-hidden="true">
                    🇵🇪
                  </i>
                  Perú
                </span>
              </div>
              <img
                className="testimonial-card__company justify-self-end max-h-[29px] max-w-[57px] object-contain"
                width={200}
                height={45}
                src="/site-assets/f64b7f741089ac9a.png"
                alt="Huguito Import"
                loading="lazy"
              />
            </div>
            <button
              className={
                "testimonial-card__video [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a59] [&:focus-visible]:outline-offset-4"
              }
              type="button"
              onClick={(event) =>
                onOpenVideo(
                  "NtVBE7YTx0M",
                  "Experiencia Huguito Import (Perú)",
                  event.currentTarget,
                )
              }
            >
              Ver testimonio{" "}
              <svg
                className="rounded-[50%] fill-white h-[19px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="m9 7 8 5-8 5z" />
              </svg>
            </button>
          </article>
          <article className="testimonial-card suite-reveal is-visible border border-solid border-site-import-card rounded-[16px] min-w-0">
            <blockquote className="testimonial-card__quote mt-0 mr-0 mb-[24px] ml-0">
              <p className="text-(--suite-ink) tracking-[-0.02em] relative">
                La plataforma es amigable e iban ayudándonos en todo lo que se
                fue presentando.
              </p>
            </blockquote>
            <div className="testimonial-card__person [border-top:1px_solid_rgb(232,239,239)]">
              <img
                className="testimonial-card__photo border-2 border-solid border-site-import-muted rounded-[50%] h-[49px] object-cover"
                width={623}
                height={633}
                src="/site-assets/311e54ea854a5721.png"
                alt="Ámbar Staff de GS1"
                loading="lazy"
              />
              <div>
                <h3>Ámbar Staff</h3>
                <p className="text-(--suite-muted) leading-[1.35]">
                  Asistente Gerencia, GS1
                </p>
                <span
                  className="testimonial-card__country text-[#4b686e] mt-[5px]"
                  aria-label="Panamá"
                >
                  <i className="not-italic" aria-hidden="true">
                    🇵🇦
                  </i>
                  Panamá
                </span>
              </div>
              <img
                className="testimonial-card__company justify-self-end max-h-[29px] max-w-[57px] object-contain"
                width={139}
                height={31}
                src="/site-assets/842e1d692e206dbc.png"
                alt="GS1"
                loading="lazy"
              />
            </div>
            <button
              className={
                "testimonial-card__video [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a59] [&:focus-visible]:outline-offset-4"
              }
              type="button"
              onClick={(event) =>
                onOpenVideo(
                  "b-VNQWZ7a84",
                  "Experiencia GS1 con IMPULSA CRM (Panamá)",
                  event.currentTarget,
                )
              }
            >
              Ver testimonio{" "}
              <svg
                className="rounded-[50%] fill-white h-[19px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="m9 7 8 5-8 5z" />
              </svg>
            </button>
          </article>
          <article className="testimonial-card suite-reveal is-visible border border-solid border-site-import-card rounded-[16px] min-w-0">
            <blockquote className="testimonial-card__quote mt-0 mr-0 mb-[24px] ml-0">
              <p className="text-(--suite-ink) tracking-[-0.02em] relative">
                Es económico, incluye asesoría personalizada y fácil de
                implementar.
              </p>
            </blockquote>
            <div className="testimonial-card__person [border-top:1px_solid_rgb(232,239,239)]">
              <img
                className="testimonial-card__photo border-2 border-solid border-site-import-muted rounded-[50%] h-[49px] object-cover"
                width={800}
                height={800}
                src="/site-assets/3ee5e9830f50cc2b.jpg"
                alt="Axel Acosta de Grupo Mustella"
                loading="lazy"
              />
              <div>
                <h3>Axel Acosta</h3>
                <p className="text-(--suite-muted) leading-[1.35]">
                  Gerente Comercial, Grupo Mustella
                </p>
                <span
                  className="testimonial-card__country text-[#4b686e] mt-[5px]"
                  aria-label="Guatemala"
                >
                  <i className="not-italic" aria-hidden="true">
                    🇬🇹
                  </i>
                  Guatemala
                </span>
              </div>
              <img
                className="testimonial-card__company justify-self-end max-h-[29px] max-w-[57px] object-contain"
                width={200}
                height={45}
                src="/site-assets/4bf6195f2a3d29f5.png"
                alt="Grupo Mustella"
                loading="lazy"
              />
            </div>
            <button
              className={
                "testimonial-card__video [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a59] [&:focus-visible]:outline-offset-4"
              }
              type="button"
              onClick={(event) =>
                onOpenVideo(
                  "Xt30qbqmkfQ",
                  "Experiencia Asivisa / Grupo Mustella con IMPULSA CRM (Guatemala)",
                  event.currentTarget,
                )
              }
            >
              Ver testimonio{" "}
              <svg
                className="rounded-[50%] fill-white h-[19px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="m9 7 8 5-8 5z" />
              </svg>
            </button>
          </article>
          <article className="testimonial-card suite-reveal is-visible border border-solid border-site-import-card rounded-[16px] min-w-0">
            <blockquote className="testimonial-card__quote mt-0 mr-0 mb-[24px] ml-0">
              <p className="text-(--suite-ink) tracking-[-0.02em] relative">
                Tuvo una adopción rapidísima, del equipo de marketing como
                ejecutivos, un acierto.
              </p>
            </blockquote>
            <div className="testimonial-card__person [border-top:1px_solid_rgb(232,239,239)]">
              <img
                className="testimonial-card__photo border-2 border-solid border-site-import-muted rounded-[50%] h-[49px] object-cover"
                width={500}
                height={500}
                src="/site-assets/a3a26962ed936311.jpg"
                alt="Jorgelina Milesi de Atika"
                loading="lazy"
              />
              <div>
                <h3>Jorgelina Milesi</h3>
                <p className="text-(--suite-muted) leading-[1.35]">
                  Gerente de Marketing, Atika
                </p>
                <span
                  className="testimonial-card__country text-[#4b686e] mt-[5px]"
                  aria-label="Chile"
                >
                  <i className="not-italic" aria-hidden="true">
                    🇨🇱
                  </i>
                  Chile
                </span>
              </div>
              <img
                className="testimonial-card__company justify-self-end max-h-[29px] max-w-[57px] object-contain"
                width={139}
                height={31}
                src="/site-assets/6326e87cb5f0bae0.png"
                alt="Atika"
                loading="lazy"
              />
            </div>
            <button
              className={
                "testimonial-card__video [&:focus-visible]:outline-[3px] [&:focus-visible]:outline-solid [&:focus-visible]:outline-[#058b8a59] [&:focus-visible]:outline-offset-4"
              }
              type="button"
              onClick={(event) =>
                onOpenVideo(
                  "2igj2AKY4kI",
                  "Experiencia Atika con IMPULSA CRM (Chile)",
                  event.currentTarget,
                )
              }
            >
              Ver testimonio{" "}
              <svg
                className="rounded-[50%] fill-white h-[19px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="m9 7 8 5-8 5z" />
              </svg>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionResultadosConstruidosJuntoA() {
  return (
    <section className="case-home-preview suite-section">
      <div className="suite-container m-auto">
        <header className="section-heading ml-auto mr-auto">
          <span className="eyebrow">Casos de éxito</span>
          <h2>
            Resultados construidos junto a <em>nuestros clientes</em>
          </h2>
          <p>
            Acompañamos a empresas que necesitan conectar su gestión comercial
            con procesos, equipos e integraciones reales.
          </p>
        </header>
        <div className="case-grid">
          <article className="case-card min-w-0 duration-200">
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
            <h3>BC Bearing</h3>
            <p className="case-card__summary text-(--suite-muted) leading-[1.58]">
              Una operación comercial conectada con la información clave de su
              ERP.
            </p>
            <div className="case-chips flex-wrap mt-[18px]">
              <span className="text-(--suite-deep)">IMPULSA CRM</span>
              <span className="case-chips__integration text-[#336ba9]">
                SAP
              </span>
            </div>
            <a className="case-card__link mt-auto" href="/casos/bc-bearing">
              Ver caso{" "}
              <span className="text-(--suite-teal)" aria-hidden="true">
                →
              </span>
            </a>
          </article>
          <article className="case-card min-w-0 duration-200">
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
            <h3>Novoplast</h3>
            <p className="case-card__summary text-(--suite-muted) leading-[1.58]">
              Continuidad entre la gestión comercial y la información disponible
              en su ERP.
            </p>
            <div className="case-chips flex-wrap mt-[18px]">
              <span className="text-(--suite-deep)">IMPULSA CRM</span>
              <span className="case-chips__integration text-[#336ba9]">
                Random ERP
              </span>
            </div>
            <a className="case-card__link mt-auto" href="/casos/novoplast">
              Ver caso{" "}
              <span className="text-(--suite-teal)" aria-hidden="true">
                →
              </span>
            </a>
          </article>
          <article className="case-card min-w-0 duration-200">
            <div className="case-card__logo">
              <img
                width={1876}
                height={522}
                src="/site-assets/395a30f5a1758636.png"
                alt="Detacoop"
              />
            </div>
            <p className="case-card__meta">Chile · Cooperativa financiera</p>
            <h3>Detacoop</h3>
            <p className="case-card__summary text-(--suite-muted) leading-[1.58]">
              Procesos personalizados, integraciones y acompañamiento continuo
              para una operación multiusuario.
            </p>
            <div className="case-chips flex-wrap mt-[18px]">
              <span className="text-(--suite-deep)">IMPULSA CRM</span>
              <span className="text-(--suite-deep)">Integraciones</span>
            </div>
            <a className="case-card__link mt-auto" href="/casos/detacoop">
              Ver caso{" "}
              <span className="text-(--suite-teal)" aria-hidden="true">
                →
              </span>
            </a>
          </article>
        </div>
        <p>
          <a className={"\x74ext-link"} href="/casos">
            Ver todos los casos{" "}
            <svg aria-hidden="true">
              <use {...({ href: "#s-arrow" } as any)} />
            </svg>
          </a>
        </p>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer text-[#d1e5e5]">
      <div className="suite-container m-auto">
        <div className="footer-grid">
          <div>
            <img
              className="footer-brand"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="text-[#a8c7c6] leading-[1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners">
              <img
                className="max-h-[30px] max-w-[52px] object-contain"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="text-white">
                Meta
                <br />
                <small className="font-normal">Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white">Productos</h3>
            <a className="my-[9px] mx-0" href="/crm">
              IMPULSA CRM
            </a>
            <a className="my-[9px] mx-0" href="/sac">
              IMPULSA SAC
            </a>
            <a className="my-[9px] mx-0" href="/complementos">
              Complementos
            </a>
            <a className="my-[9px] mx-0" href="/metodologia">
              Metodología
            </a>
          </div>
          <div>
            <h3 className="text-white">Empresa</h3>
            <a className="my-[9px] mx-0" href="/nosotros">
              Nosotros
            </a>
            <a
              className="my-[9px] mx-0"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a className="my-[9px] mx-0" href="/trabaja-con-nosotros">
              Trabaja con nosotros
            </a>
            <span className="footer-legal-links text-[#b7d1d0] my-[9px] mx-0">
              <a
                className="m-0"
                href="/tos"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="m-0"
                href="/privacidad"
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3 className="text-white">Recursos</h3>
            <a
              className="my-[9px] mx-0"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e1f-8eaa-7af3-8889-9924b90edb3e"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="my-[9px] mx-0"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="my-[9px] mx-0"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a className="my-[9px] mx-0" href="/lp/partner">
              Sé Partner
            </a>
          </div>
        </div>
        <div className="footer-bottom text-[#97b9b8] justify-between mt-[45px] [border-top:1px_solid_rgba(255,255,255,0.13)] [@media(max-width:560px)]:leading-[1.8]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials [@media(max-width:560px)]:flex-nowrap [@media(max-width:560px)]:mt-[14px]"
            aria-label="Redes sociales de IMPULSA"
          >
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="LinkedIn de IMPULSA"
              href="https://www.linkedin.com/company/impulsasuite/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M5.3 3.5A1.8 1.8 0 1 1 5.3 7a1.8 1.8 0 0 1 0-3.5ZM3.8 8.5h3V20h-3V8.5ZM8.8 8.5h2.9v1.6h.1c.4-.8 1.4-1.9 3.3-1.9 3.5 0 4.1 2.3 4.1 5.3V20h-3v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V20h-3V8.5Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="Instagram de IMPULSA"
              href="https://www.instagram.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M7.5 2.8h9a4.7 4.7 0 0 1 4.7 4.7v9a4.7 4.7 0 0 1-4.7 4.7h-9a4.7 4.7 0 0 1-4.7-4.7v-9a4.7 4.7 0 0 1 4.7-4.7Zm0 2A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm4.7-3.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="TikTok de IMPULSA"
              href="https://www.tiktok.com/@impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
                <path d="M15.3 3c.3 2.2 1.5 3.6 3.7 3.8v3.1a7 7 0 0 1-3.6-1.1v6.7a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.1a2.5 2.5 0 1 0 1.5 2.3V3h3Z" />
              </svg>
            </a>
            {"\n        "}
            <a
              className="h-[32px] m-0 [transition:color_0.2s,background_0.2s,border-color_0.2s]"
              aria-label="Facebook de IMPULSA"
              href="https://www.facebook.com/impulsasuite"
              rel="noopener noreferrer"
              target="_blank"
            >
              <svg
                className="fill-current h-[16px]"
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
