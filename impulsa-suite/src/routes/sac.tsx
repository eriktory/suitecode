import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/sac.css?raw";

export const Route = createFileRoute("/sac")({
  head: () => ({
    meta: [
      {
        title:
          "IMPULSA SAC · WhatsApp Multiagente con IA, Instagram y Facebook",
      },
      {
        name: "description",
        content:
          "IMPULSA SAC · WhatsApp Multiagente con IA, Instagram y Facebook",
      },
      {
        property: "og:title",
        content:
          "IMPULSA SAC · WhatsApp Multiagente con IA, Instagram y Facebook",
      },
      {
        property: "og:description",
        content:
          "IMPULSA SAC · WhatsApp Multiagente con IA, Instagram y Facebook",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "es-CL" }, body: {} } },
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
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        ![menuRoot0.current].some((root) =>
          root?.contains(event.target as Node),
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
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}\n@layer imported-inline{[data-site-import-svg-default-fit="contain"]{object-fit:contain}}'
        }
      </style>
      <svg
        style={{ position: "absolute" }}
        width="0"
        height="0"
        aria-hidden="true"
      >
        <defs>
          <symbol id="i-check" viewBox="0 0 24 24">
            <path d="M20 6 9 17l-5-5" />
          </symbol>
          <symbol id="i-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </symbol>
          <symbol id="i-arrow-l" viewBox="0 0 24 24">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </symbol>
          <symbol id="i-plus" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12h14" />
          </symbol>
          <symbol id="i-bolt" viewBox="0 0 24 24">
            <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
          </symbol>
          <symbol id="i-chat" viewBox="0 0 24 24">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" />
          </symbol>
          <symbol id="i-kanban" viewBox="0 0 24 24">
            <rect x="3.5" y="3" width="5" height="11" rx="1.5" />
            <rect x="9.5" y="3" width="5" height="7" rx="1.5" />
            <rect x="15.5" y="3" width="5" height="14" rx="1.5" />
          </symbol>
          <symbol id="i-mail" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </symbol>
          <symbol id="i-users" viewBox="0 0 24 24">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
          </symbol>
          <symbol id="i-sparkle" viewBox="0 0 24 24">
            <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
          </symbol>
          <symbol id="i-shield" viewBox="0 0 24 24">
            <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />
          </symbol>
          <symbol id="i-headset" viewBox="0 0 24 24">
            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
            <path d="M4 14a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1zM20 14a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2 1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" />
            <path d="M18 19a4 4 0 0 1-4 3h-2" />
          </symbol>
          <symbol id="i-phone" viewBox="0 0 24 24">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </symbol>
          <symbol id="i-pin" viewBox="0 0 24 24">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
            <circle cx="12" cy="10" r="3" />
          </symbol>
          <symbol id="i-globe" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
          </symbol>
          <symbol id="i-rocket" viewBox="0 0 24 24">
            <path d="M5 13c-2 1-3 5-3 5s4-1 5-3M12 15l-3-3a13 13 0 0 1 8-9 13 13 0 0 1-9 8z" />
            <circle cx="15" cy="9" r="1.5" />
          </symbol>
          <symbol id="i-cog" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 0 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.5 14H3a2 2 0 0 1 0-4h.1A1.6 1.6 0 0 0 4.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 10 3.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V10a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.2 1z" />
          </symbol>
          <symbol id="i-star" viewBox="0 0 24 24">
            <path d="M12 2l3 6.9 7.6.6-5.8 4.9 1.8 7.4L12 18l-6.4 3.8 1.8-7.4L1.6 9.5l7.6-.6z" />
          </symbol>
          <symbol id="i-target" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" />
            <circle cx="12" cy="12" r="1.4" />
          </symbol>
          <symbol id="i-chart" viewBox="0 0 24 24">
            <path d="M3 3v18h18" />
            <path d="M7 14l3-4 3 3 4-6" />
          </symbol>
          <symbol id="i-chev" viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" />
          </symbol>
          <symbol id="i-dollar" viewBox="0 0 24 24">
            <path d="M12 2v20" />
            <path d="M17 5.5H9.75a3.25 3.25 0 0 0 0 6.5h4.5a3.25 3.25 0 0 1 0 6.5H6" />
          </symbol>
          <symbol id="i-wa" viewBox="0 0 24 24">
            <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.004c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01zM12.04 20.15h-.004a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14-.01-.31-.01-.48-.01s-.43.06-.66.31c-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z" />
          </symbol>
          <symbol id="i-bot" viewBox="0 0 24 24">
            <rect x="4" y="8" width="16" height="11" rx="3" />
            <path d="M12 8V4.5" />
            <circle cx="12" cy="3" r="1.2" />
            <circle cx="9.5" cy="13" r="1.1" />
            <circle cx="14.5" cy="13" r="1.1" />
            <path d="M9.5 16.4h5" />
          </symbol>
        </defs>
      </svg>
      <nav
        className={mobileMenuOpen ? "nav menu-open" : "nav"}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileMenuOpen(false);
            setOpenMenu0(null);
            mobileMenuButton.current?.focus();
          }
        }}
        id="nav"
        data-site-import-scroll-header={
          '{"desktop":{"added":["scrolled"],"removed":[],"threshold":648},"mobile":{"added":["scrolled"],"removed":[],"threshold":676}}'
        }
      >
        <div className="nav-inner">
          <a aria-label="IMPULSA SAC" href="#">
            <img
              className="logo-img"
              style={{ height: "34px" }}
              width={200}
              height={45}
              src="/site-assets/1398d24835db656e.png"
              alt="IMPULSA SAC"
            />
          </a>
          <div className="nav-links" id="navLinks">
            <a href="/">Inicio</a>
            <a className="active" aria-current="page" href="#">
              SAC
            </a>
            <a href="/sac/producto">Producto</a>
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
                aria-controls="sacSolutionsMenu"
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
                  menuRoot0.current = node;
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
                id="sacSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="748"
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
                  <a
                    className="solutions-menu__item is-active"
                    aria-current="page"
                    href="#"
                  >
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
            <a href="/sac/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e21-262e-7392-a8a8-aa3dd0bd8c47"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
          </div>
          <div className="nav-right">
            <a className="nav-cta" href="/contacto?producto=sac">
              Agenda tu demo
            </a>
            <button
              className={mobileMenuOpen ? "nav-burger open" : "nav-burger"}
              id="navBurger"
              ref={mobileMenuButton}
              type="button"
              aria-label="Abrir menú"
              aria-controls="navLinks"
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                setMobileMenuOpen((open) => !open);
                setOpenMenu0(null);
              }}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <ImportedHeaderConversacionesInteligentesClientesSatisfechos />
      <ImportedSection500EmpresasEn12 />
      <ImportedSectionDigitalizaUnaOTodas />
      <ImportedSectionUnSoloNMero />
      <ImportedSectionNoSoloTienesAlta />
      <ImportedSectionMSVentasMejor />
      <ImportedSectionLosNMerosDel />
      <section className="section sac-contact-cta relative text-center [background:linear-gradient(135deg,rgb(231,244,255),rgb(249,252,255))] [border-block:1px_solid_rgba(19,112,196,0.1)] [color:rgb(26,46,45)]">
        <div className={"\x63ontainer max-w-[760px]"}>
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:rgb(53,120,170)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            Conversemos
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.1vw,3rem)]">
            Conoce cómo IMPULSA SAC puede adaptarse a tu operación.
          </h2>
          <p className="max-w-[700px] [color:rgb(77,77,77)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
            Agenda una demostración enfocada en los canales, equipos y procesos
            de atención de tu empresa.
          </p>
          <a
            className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-size:1.04rem] [font-weight:600]"
            href="/contacto?producto=sac"
          >
            Solicitar demostración{" "}
            <svg className="ico-sm" aria-hidden="true">
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </a>
        </div>
      </section>
      <ImportedFooter />
      <a
        className="wa-float place-items-center [z-index:200]"
        aria-label="Escríbenos por WhatsApp"
        href="https://wa.me/13022795523?text=Hola%2C%20me%20interesan%20las%20soluciones%20de%20IMPULSA%20Suite"
        rel="noopener"
        target="_blank"
      >
        <svg viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.748-.983zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon744293662187"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon143748338248"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedHeaderConversacionesInteligentesClientesSatisfechos() {
  return (
    <header className="hero sac-hero relative [overflow:hidden]">
      <div className="absolute [background:radial-gradient(ellipse_70%_60%_at_78%_12%,rgba(7,168,166,.16)_0%,transparent_55%),radial-gradient(ellipse_55%_50%_at_8%_30%,rgba(53,120,170,.12)_0%,transparent_55%),linear-gradient(180deg,var(--teal-soft)_0%,#fff_58%)] [inset:0] [z-index:-2]" />
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-hero-grid items-center grid relative [z-index:1]">
          <div className="reveal in">
            <span className="pill items-center rounded-[999px] inline-flex gap-[9px] [backdrop-filter:blur(8px)] [background:rgba(255,255,255,.75)] [border:1px_solid_var(--teal-light)] [color:var(--teal-dark)] [font-size:.84rem] [font-weight:600]">
              <span className="dot dot-globe rounded-[50%] grid h-[20px] place-items-center w-[20px] [background:none] [color:#fff] [font-size:.7rem]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 11.5a7.5 7.5 0 0 1-11.4 6.4L4 20l2.1-4.1A7.5 7.5 0 1 1 20 11.5ZM8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
                </svg>
              </span>{" "}
              CRM Conversacional · WhatsApp API
            </span>
            <h1 className="[font-size:clamp(2.2rem,4.6vw,3.4rem)]">
              Conversaciones{" "}
              <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
                inteligentes
              </span>
              , clientes satisfechos.
            </h1>
            <p className="lead max-w-[540px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Atiende WhatsApp, Instagram y Facebook con múltiples agentes y una
              Inteligencia Artificial que responde como tú a toda hora.
              Centraliza, automatiza y escala tu negocio. 🚀
            </p>
            <div className="hero-ctas items-stretch flex gap-[10px] [@media(max-width:560px)]:justify-center">
              <a
                className="btn btn-primary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-size:.98rem] [font-weight:600]"
                href="/sac/index.php#contacto"
              >
                Solicitar demo{" "}
                <svg className="ico-sm">
                  <use {...({ href: "#i-arrow" } as any)} />
                </svg>
              </a>
              <div className="greview items-center rounded-[14px] inline-flex flex-none gap-[10px] h-[54px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-200)]">
                <svg className="gg [flex-shrink:0]" viewBox="0 0 48 48">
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
                <span className="rv flex flex-col [line-height:1.18]">
                  <span className="items-center flex gap-[6px]">
                    <b className="[color:var(--text-dark)] [font-family:Poppins] [font-size:1.05rem] [font-weight:800]">
                      4.8
                    </b>{" "}
                    <span className="stars inline-flex [color:rgb(245,166,35)] [font-size:0.9rem] [gap:1px] [letter-spacing:1px]">
                      ★★★★★
                    </span>
                  </span>
                  <small className="[color:var(--muted)] [font-size:0.76rem]">
                    Google Reviews
                  </small>
                </span>
              </div>
              <div className="sac-meta-partner-badge items-center rounded-[14px] inline-flex flex-none gap-[8px] h-[54px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-200)] [font-family:Poppins,sans-serif] [line-height:1.08]">
                <img
                  className="h-[28px] w-[28px] [flex-shrink:0]"
                  width={150}
                  height={150}
                  src="/site-assets/9516a0e97978bd72.png"
                  alt="Meta"
                  data-site-import-svg-default-fit="contain"
                />
                <span className="flex flex-col">
                  <strong className="[color:rgb(53,120,170)] [font-size:0.92rem] [font-weight:800]">
                    Meta
                  </strong>
                  <small className="[color:var(--muted)] [font-size:0.72rem] [font-weight:500]">
                    Business Partner
                  </small>
                </span>
              </div>
            </div>
          </div>
          <div className="hero-visual reveal in relative">
            <div className="sac-illu2 relative [width:100%]">
              <div className="blob2 absolute [background:radial-gradient(120%_120%_at_60%_36%,rgb(228,238,246),rgb(214,232,243)_60%,transparent_74%)] [border-radius:46%_54%_54%_46%/52%_48%] [inset:-6%_-7%_-2%] [z-index:0]" />
              <div className="relative [z-index:2]">
                <div
                  className="feat-visual"
                  style={{ "--c": "var(--teal)" } as CSSProperties}
                >
                  <div className="fmock relative [background:#fff] [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1]">
                    <div className="fbar items-center flex gap-[10px] [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)]">
                      <div className="d flex gap-[6px]">
                        <i className="rounded-[50%] h-[10px] w-[10px] [background:#ff5f57]" />
                        <i className="rounded-[50%] h-[10px] w-[10px] [background:#febc2e]" />
                        <i className="rounded-[50%] h-[10px] w-[10px] [background:#28c840]" />
                      </div>
                      <div className="u items-center rounded-[8px] flex flex-1 gap-[7px] max-w-[250px] [background:#fff] [border:1px_solid_var(--gray-200)] [color:var(--muted)] [font-size:.72rem]">
                        <svg className="[flex-shrink:0]">
                          <use {...({ href: "#i-chat" } as any)} />
                        </svg>{" "}
                        Bandeja unificada · 3 agentes + IA
                      </div>
                    </div>
                    <div className="fbody h-[312px] relative [background:linear-gradient(180deg,#fff,var(--gray-50))] [overflow:hidden]">
                      <div className="sac-kpis flex gap-[8px]">
                        <div className="sac-kpi rounded-[8px] flex flex-1 flex-col [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                          <b className="[color:var(--teal)] [font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                            12
                          </b>
                          <span className="uppercase whitespace-nowrap [color:var(--muted)] [letter-spacing:0.04em]">
                            En curso
                          </span>
                        </div>
                        <div className="sac-kpi rounded-[8px] flex flex-1 flex-col [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                          <b className="[color:var(--text-dark)] [font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                            3
                          </b>
                          <span className="uppercase whitespace-nowrap [color:var(--muted)] [letter-spacing:0.04em]">
                            Sin asignar
                          </span>
                        </div>
                        <div className="sac-kpi rounded-[8px] flex flex-1 flex-col [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                          <b className="[color:var(--text-dark)] [font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                            28
                          </b>
                          <span className="uppercase whitespace-nowrap [color:var(--muted)] [letter-spacing:0.04em]">
                            Resueltos hoy
                          </span>
                        </div>
                        <div className="sac-kpi rounded-[8px] flex flex-1 flex-col [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                          <b className="[color:var(--teal)] [font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                            45 s
                          </b>
                          <span className="uppercase whitespace-nowrap [color:var(--muted)] [letter-spacing:0.04em]">
                            1ª respuesta
                          </span>
                        </div>
                      </div>
                      <div className="grid gap-[9px] grid-cols-[.82fr_1.18fr] h-[calc(100%_-_46px)]">
                        <div className="sac-list rounded-[9px] flex flex-col gap-[5px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                          <div className="sac-li on items-center flex gap-[8px]">
                            <span className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]">
                              JP
                            </span>
                            <div className="nm flex flex-1 flex-col [line-height:1.3] [min-width:0px]">
                              <strong className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-family:Poppins] [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                                Javiera Pérez
                              </strong>
                              <small className="text-ellipsis whitespace-nowrap [color:var(--muted)] [font-size:0.48rem] [overflow:hidden]">
                                ¿Tienen disponibilidad…?
                              </small>
                            </div>
                            <div className="mt items-end flex flex-col gap-[3px] [flex-shrink:0]">
                              <time className="[color:var(--muted)] [font-size:0.44rem]">
                                10:24
                              </time>
                              <span className="sac-badge rounded-[999px] grid h-[15px] min-w-[15px] place-items-center [background:#ff3b30] [color:#fff] [flex-shrink:0] [font-size:.46rem] [font-weight:700]">
                                2
                              </span>
                            </div>
                          </div>
                          <div className="sac-li items-center flex gap-[8px]">
                            <span
                              className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]"
                              style={{ background: "var(--blue)" }}
                            >
                              MR
                            </span>
                            <div className="nm flex flex-1 flex-col [line-height:1.3] [min-width:0px]">
                              <strong className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-family:Poppins] [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                                Marcos Ruiz
                              </strong>
                              <small className="text-ellipsis whitespace-nowrap [color:var(--muted)] [font-size:0.48rem] [overflow:hidden]">
                                Gracias por la cotización 🙌
                              </small>
                            </div>
                            <div className="mt items-end flex flex-col gap-[3px] [flex-shrink:0]">
                              <time className="[color:var(--muted)] [font-size:0.44rem]">
                                10:18
                              </time>
                              <img
                                className="h-[11px] w-[11px] [flex-shrink:0]"
                                width={150}
                                height={150}
                                src="/site-assets/47d981e7856f60ab.png"
                                alt="Instagram"
                                data-site-import-svg-default-fit="contain"
                              />
                            </div>
                          </div>
                          <div className="sac-li items-center flex gap-[8px]">
                            <span
                              className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]"
                              style={{ background: "var(--teal-dark)" }}
                            >
                              CL
                            </span>
                            <div className="nm flex flex-1 flex-col [line-height:1.3] [min-width:0px]">
                              <strong className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-family:Poppins] [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                                Carla León
                              </strong>
                              <small className="text-ellipsis whitespace-nowrap [color:var(--muted)] [font-size:0.48rem] [overflow:hidden]">
                                ¿Cuándo llega mi pedido?
                              </small>
                            </div>
                            <div className="mt items-end flex flex-col gap-[3px] [flex-shrink:0]">
                              <time className="[color:var(--muted)] [font-size:0.44rem]">
                                09:52
                              </time>
                              <span className="sac-badge rounded-[999px] grid h-[15px] min-w-[15px] place-items-center [background:#ff3b30] [color:#fff] [flex-shrink:0] [font-size:.46rem] [font-weight:700]">
                                1
                              </span>
                            </div>
                          </div>
                          <div className="sac-li items-center flex gap-[8px]">
                            <span
                              className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]"
                              style={{ background: "var(--blue)" }}
                            >
                              VS
                            </span>
                            <div className="nm flex flex-1 flex-col [line-height:1.3] [min-width:0px]">
                              <strong className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-family:Poppins] [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                                Víctor Soto
                              </strong>
                              <small className="text-ellipsis whitespace-nowrap [color:var(--muted)] [font-size:0.48rem] [overflow:hidden]">
                                Perfecto, quedo atento
                              </small>
                            </div>
                            <div className="mt items-end flex flex-col gap-[3px] [flex-shrink:0]">
                              <time className="[color:var(--muted)] [font-size:0.44rem]">
                                09:40
                              </time>
                              <img
                                className="h-[11px] w-[11px] [flex-shrink:0]"
                                width={150}
                                height={150}
                                src="/site-assets/59193c51fce7c2a1.png"
                                alt="Facebook"
                                data-site-import-svg-default-fit="contain"
                              />
                            </div>
                          </div>
                          <div className="sac-li items-center flex gap-[8px]">
                            <span className="sac-av rounded-[50%] grid h-[24px] place-items-center w-[24px] [color:#fff] [flex-shrink:0] [font-size:.52rem] [font-weight:700]">
                              AT
                            </span>
                            <div className="nm flex flex-1 flex-col [line-height:1.3] [min-width:0px]">
                              <strong className="text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-family:Poppins] [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                                Ana Torres
                              </strong>
                              <small className="text-ellipsis whitespace-nowrap [color:var(--muted)] [font-size:0.48rem] [overflow:hidden]">
                                Necesito 20 unidades más
                              </small>
                            </div>
                            <div className="mt items-end flex flex-col gap-[3px] [flex-shrink:0]">
                              <time className="[color:var(--muted)] [font-size:0.44rem]">
                                09:31
                              </time>
                              <img
                                className="h-[11px] w-[11px] [flex-shrink:0]"
                                width={150}
                                height={150}
                                src="/site-assets/52386ed6523124ad.png"
                                alt="WhatsApp"
                                data-site-import-svg-default-fit="contain"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="sac-chat rounded-[9px] flex flex-col gap-[6px] [background:#ECE5DD] [border:1px_solid_var(--gray-100)] [overflow:hidden]">
                          <div className="sac-head items-center rounded-[8px] flex gap-[7px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                            <span className="sac-hav rounded-[50%] grid h-[21px] place-items-center w-[21px] [background:var(--c)] [color:#fff] [flex-shrink:0] [font-size:.5rem] [font-weight:700]">
                              JP
                            </span>
                            <div className="sac-hn flex flex-col [line-height:1.12]">
                              <strong className="[color:var(--text-dark)] [font-size:.56rem] [font-weight:600]">
                                Javiera Pérez
                              </strong>
                              <small className="[color:#1faa55] [font-size:.46rem] [font-weight:600]">
                                WhatsApp · en línea
                              </small>
                            </div>
                            <span className="sac-tag rounded-[999px] whitespace-nowrap [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0] [font-family:Poppins] [font-size:0.44rem] [font-weight:700]">
                              Asignado a Iván
                            </span>
                          </div>
                          <div className="sac-bub in self-start rounded-[9px] max-w-[82%] [background:#fff] [border-top-left-radius:2px]! [color:#0d2624] [font-size:.55rem] [line-height:1.32]">
                            Hola, me interesan sus productos 👋
                          </div>
                          <div className="sac-bub out self-end rounded-[9px] max-w-[82%] [background:#DCF8C6] [border-top-right-radius:2px]! [color:#0d2624] [font-size:.55rem] [line-height:1.32]">
                            ¡Hola! Te habla Iván del equipo comercial 😊
                          </div>
                          <div className="sac-bub in self-start rounded-[9px] max-w-[82%] [background:#fff] [border-top-left-radius:2px]! [color:#0d2624] [font-size:.55rem] [line-height:1.32]">
                            ¿Tienen disponibilidad este mes?
                          </div>
                          <div className="sac-bub ia2 self-stretch rounded-[9px] [background:rgb(244,251,250)] [border:1px_dashed_color-mix(in_srgb,var(--teal)_45%,#fff)] [color:rgb(13,38,36)] [font-size:.55rem] [line-height:1.32] [max-width:100%]">
                            <b className="block [color:var(--teal)] [font-family:Poppins] [font-size:0.46rem] [letter-spacing:0.05em]">
                              ✦ ASESOR IA
                            </b>
                            Cliente nuevo con intención de compra. Sugerencia:
                            enviar catálogo y agendar llamada.
                          </div>
                          <div className="sac-typing items-center self-start inline-flex gap-[3px] [background:rgb(255,255,255)] [border-radius:2px_9px_9px]">
                            <i className="rounded-[50%] h-[4px] w-[4px] [background:var(--gray-300)] [@media(prefers-reduced-motion:no-preference)]:[animation:1.2s_ease_0s_infinite_normal_none_running_tdots2]" />
                            <i className="rounded-[50%] h-[4px] w-[4px] [background:var(--gray-300)] [@media(prefers-reduced-motion:no-preference)]:[animation:1.2s_ease_0s_infinite_normal_none_running_tdots2] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:0.18s]!" />
                            <i className="rounded-[50%] h-[4px] w-[4px] [background:var(--gray-300)] [@media(prefers-reduced-motion:no-preference)]:[animation:1.2s_ease_0s_infinite_normal_none_running_tdots2] [@media(prefers-reduced-motion:no-preference)]:[animation-delay:0.36s]!" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="illu-phone illu-phone2 rounded-[20px] min-w-[188px] absolute w-[33%] [animation:7s_ease-in-out_0s_infinite_normal_none_running_floaty2] [background:#25323d] [border:6px_solid_rgb(37,50,61)] [border-width:7px]! [bottom:0] [left:0] [z-index:3]">
                <span className="pnotch h-[10px] absolute w-[42%] [background:rgb(37,50,61)] [border-radius:0px_0px_8px_8px] [left:50%] [top:0px] [z-index:6]" />
                <div className="rounded-[14px] flex flex-col min-h-[188px] [background:#dfe9e6] [overflow:hidden]">
                  <div className="ptop items-center flex gap-[8px] h-[15px] [background:rgb(15,107,98)]">
                    <span className="pav ini rounded-[50%] grid h-[26px] place-items-center w-[26px] [background:rgb(42,143,134)] [color:rgb(255,255,255)] [flex-shrink:0] [font-family:Poppins] [font-size:10px] [font-weight:700]">
                      JP
                    </span>
                    <span className="flex-1 [color:rgb(255,255,255)] [font-family:Poppins] [font-size:9px] [font-weight:700] [line-height:1.12] [min-width:0px]">
                      Javiera Pérez
                      <small className="block text-ellipsis whitespace-nowrap [color:rgba(255,255,255,0.74)] [font-size:6.8px] [font-weight:400] [overflow:hidden]">
                        en línea · BOT + 3 agentes
                      </small>
                    </span>
                    <span className="rounded-[50%] h-[13px] w-[13px] [background:rgb(37,211,102)] [flex-shrink:0]" />
                  </div>
                  <div className="pbody flex flex-1 flex-col gap-[9px] [min-height:0px]">
                    <span className="pdate self-center rounded-[5px] [background:rgb(255,255,255)] [color:rgb(91,107,104)] [font-size:6.5px] [font-weight:700] [letter-spacing:0.06em]">
                      HOY
                    </span>
                    <div className="pwb in self-start rounded-[9px] max-w-[88%] [background:rgb(255,255,255)] [border-top-left-radius:2px]! [color:rgb(13,38,36)] [font-size:10px] [line-height:1.4]">
                      Hola, ¿tienen disponibilidad para 50 licencias?
                      <span className="tm block text-right [color:rgb(154,166,160)] [font-size:6px]">
                        10:24
                      </span>
                    </div>
                    <div className="pwb bot self-start rounded-[9px] max-w-[88%] [background:rgb(255,255,255)] [border:1px_solid_var(--teal)] [color:rgb(13,38,36)] [font-size:10px] [line-height:1.4]">
                      <b className="items-center flex gap-[3px] [color:var(--teal)] [font-family:Poppins] [font-size:6.5px] [font-weight:700]">
                        <svg viewBox="0 0 24 24">
                          <rect x="4" y="8" width="16" height="11" rx="3" />
                          <path d="M12 8V4.5" />
                          <circle cx="12" cy="3" r="1.2" />
                        </svg>{" "}
                        BOT
                      </b>
                      ¡Hola Javiera! 🤖 Te conecto con un ejecutivo ahora.
                      <span className="tm block text-right [color:rgb(154,166,160)] [font-size:6px]">
                        10:24
                      </span>
                    </div>
                    <div className="pwb ia self-start rounded-[9px] [background:rgb(231,243,241)] [border:1px_solid_var(--teal-light)] [color:rgb(13,59,58)] [font-size:10px] [line-height:1.4] [max-width:100%]">
                      <b className="items-center flex gap-[3px] [color:var(--teal-dark)] [font-family:Poppins] [font-size:6.5px] [font-weight:700]">
                        <svg viewBox="0 0 24 24">
                          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
                        </svg>{" "}
                        SUGERENCIA IA
                      </b>
                      Ofrecer Plan Empresa (50+ licencias) y agendar demo.
                    </div>
                    <div className="pwb out self-end rounded-[9px] max-w-[88%] [background:rgb(220,248,198)] [border-top-right-radius:2px]! [color:rgb(13,38,36)] [font-size:10px] [line-height:1.4]">
                      ¡Claro! Te agendo una demo para mañana a las 10:00 👌
                      <span className="tm block text-right [color:rgb(90,138,99)] [font-size:6px]">
                        10:25 ✓✓
                      </span>
                    </div>
                  </div>
                  <div className="pinp items-center flex gap-[5px]">
                    <span className="fld rounded-[999px] flex-1 [background:rgb(255,255,255)] [color:rgb(154,166,160)] [font-size:7.5px]">
                      Escribe un mensaje…
                    </span>
                    <span className="snd rounded-[50%] grid h-[19px] place-items-center w-[19px] [background:rgb(37,211,102)] [flex-shrink:0]">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="illu-badge rounded-[50%] place-items-center absolute [border:1px_solid_var(--gray-100)] [z-index:5]"
                style={{
                  width: "48px",
                  height: "48px",
                  top: "30%",
                  left: "-5%",
                }}
              >
                <img
                  className="h-[62%] object-contain w-[62%]"
                  width={150}
                  height={150}
                  src="/site-assets/52386ed6523124ad.png"
                  alt="WhatsApp"
                />
              </div>
              <div
                className="illu-badge rounded-[50%] place-items-center absolute [border:1px_solid_var(--gray-100)] [z-index:5]"
                style={
                  {
                    width: "42px",
                    height: "42px",
                    top: "8%",
                    left: "7%",
                    animationDelay: "-1s",
                  } as CSSProperties
                }
              >
                <img
                  className="h-[62%] object-contain w-[62%]"
                  width={150}
                  height={150}
                  src="/site-assets/096991ea129a784c.png"
                  alt="Messenger"
                />
              </div>
              <div
                className="illu-badge ag rounded-[50%] place-items-center absolute [border:1px_solid_var(--gray-100)] [z-index:5]"
                style={
                  {
                    width: "44px",
                    height: "44px",
                    top: "-5%",
                    left: "32%",
                    animationDelay: "-2s",
                  } as CSSProperties
                }
              >
                <svg viewBox="0 0 24 24">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </div>
              <div
                className="illu-badge ag rounded-[50%] place-items-center absolute [border:1px_solid_var(--gray-100)] [z-index:5]"
                style={
                  {
                    width: "50px",
                    height: "50px",
                    top: "-6%",
                    right: "20%",
                    background: "rgb(228, 238, 246)",
                    color: "rgb(31, 94, 133)",
                    animationDelay: "-3s",
                  } as CSSProperties
                }
              >
                <svg>
                  <use {...({ href: "#i-sparkle" } as any)} />
                </svg>
              </div>
              <div
                className="illu-badge rounded-[50%] place-items-center absolute [border:1px_solid_var(--gray-100)] [z-index:5]"
                style={
                  {
                    width: "44px",
                    height: "44px",
                    top: "12%",
                    right: "1%",
                    animationDelay: "-1.5s",
                  } as CSSProperties
                }
              >
                <img
                  className="h-[62%] object-contain w-[62%]"
                  width={150}
                  height={150}
                  src="/site-assets/47d981e7856f60ab.png"
                  alt="Instagram"
                />
              </div>
              <div
                className="illu-badge bot rounded-[50%] place-items-center absolute [border:1px_solid_var(--gray-100)] [color:#fff] [z-index:5]"
                style={
                  {
                    width: "54px",
                    height: "54px",
                    top: "42%",
                    right: "-5%",
                    animationDelay: "-2.5s",
                  } as CSSProperties
                }
              >
                <svg>
                  <use {...({ href: "#i-bot" } as any)} />
                </svg>
              </div>
              <div
                className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)]"
                style={
                  {
                    "--c": "var(--teal)",
                    bottom: "13%",
                    right: "-6%",
                    zIndex: "6",
                  } as CSSProperties
                }
              >
                <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                  <svg>
                    <use {...({ href: "#i-chart" } as any)} />
                  </svg>
                </div>
                <div>
                  <div className="k [color:var(--text-dark)] [font-size:1.05rem] [font-weight:800] [line-height:1]">
                    +38%
                  </div>
                  <div className="l [color:var(--muted)] [font-size:.64rem]">
                    conversión con IA
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImportedSection500EmpresasEn12() {
  return (
    <section
      className="section section-tight clients relative [background:linear-gradient(180deg,#fff_0%,var(--gray-50)_34%,var(--gray-50)_100%)] [overflow:hidden]"
      id="clientes"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              +500 empresas en 12 países
            </span>{" "}
            confían en IMPULSA Suite.
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Desde grandes corporaciones hasta pymes en crecimiento.
          </p>
        </div>
      </div>
      <div className="marquee reveal in relative [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-row items-center flex [gap:0] [width:max-content]">
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={565}
              height={140}
              src="/site-assets/abaf001f0b00acf0.png"
              alt="Emsesa"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1248}
              height={394}
              src="/site-assets/c71e92aedd4dd14a.png"
              alt="BC Bearing"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={534}
              height={96}
              src="/site-assets/9b2d34cd0def6465.png"
              alt="Eniax"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1400}
              height={583}
              src="/site-assets/9952eb60e89b3f42.png"
              alt="Decofrut"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={674}
              height={381}
              src="/site-assets/bdd6b6da03b1899b.png"
              alt="Hochschild"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1831}
              height={493}
              src="/site-assets/3a50d70a17d53667.png"
              alt="Clínica Santa Isabel"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={565}
              height={140}
              src="/site-assets/abaf001f0b00acf0.png"
              alt="Emsesa"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1248}
              height={394}
              src="/site-assets/c71e92aedd4dd14a.png"
              alt="BC Bearing"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={534}
              height={96}
              src="/site-assets/9b2d34cd0def6465.png"
              alt="Eniax"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1400}
              height={583}
              src="/site-assets/9952eb60e89b3f42.png"
              alt="Decofrut"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={674}
              height={381}
              src="/site-assets/bdd6b6da03b1899b.png"
              alt="Hochschild"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1831}
              height={493}
              src="/site-assets/3a50d70a17d53667.png"
              alt="Clínica Santa Isabel"
            />
          </div>
        </div>
        <div className="marquee-row r2 items-center flex [gap:0] [width:max-content]">
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={600}
              height={159}
              src="/site-assets/e70ebd5fe6b0d3a1.png"
              alt="FPC Tissue"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1600}
              height={600}
              src="/site-assets/0352a7bf98643489.png"
              alt="IRAM Chile"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1876}
              height={522}
              src="/site-assets/395a30f5a1758636.png"
              alt="Detacoop"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1024}
              height={334}
              src="/site-assets/9712d5c656fc9a89.png"
              alt="Novoplast"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={266}
              height={83}
              src="/site-assets/af4884c9de8f3abd.png"
              alt="Bluemedical"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={500}
              height={167}
              src="/site-assets/0e77101b37801d34.png"
              alt="Protego"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={732}
              height={356}
              src="/site-assets/74b6963ee2fdf42d.png"
              alt="Universidad Arturo Prat"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={600}
              height={159}
              src="/site-assets/e70ebd5fe6b0d3a1.png"
              alt="FPC Tissue"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1600}
              height={600}
              src="/site-assets/0352a7bf98643489.png"
              alt="IRAM Chile"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1876}
              height={522}
              src="/site-assets/395a30f5a1758636.png"
              alt="Detacoop"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={1024}
              height={334}
              src="/site-assets/9712d5c656fc9a89.png"
              alt="Novoplast"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={266}
              height={83}
              src="/site-assets/af4884c9de8f3abd.png"
              alt="Bluemedical"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={500}
              height={167}
              src="/site-assets/0e77101b37801d34.png"
              alt="Protego"
            />
          </div>
          <div className="cl-chip items-center flex h-[64px] justify-center relative [background:transparent] [border:none] [flex-shrink:0] [transition:transform_.25s]">
            <img
              className="max-h-[48px] object-contain [transition:filter_.25s,opacity_.25s] [width:auto]"
              width={732}
              height={356}
              src="/site-assets/74b6963ee2fdf42d.png"
              alt="Universidad Arturo Prat"
            />
          </div>
        </div>
      </div>
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-partners reveal in max-w-[760px] [border-top:1px_solid_var(--gray-200)]">
          <p className="partners-label text-center uppercase [color:var(--muted)] [font-size:0.78rem] [font-weight:600] [letter-spacing:0.12em]">
            Aliados estratégicos
          </p>
          <div className="partners-row items-center flex flex-wrap gap-[clamp(30px,6vw,70px)] justify-center">
            <img
              className="plogo h-[30px] mix-blend-multiply object-contain [transition:opacity_.25s,transform_.25s,filter_.25s] [width:auto]"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="plogo h-[30px] object-contain [transition:opacity_.25s,transform_.25s,filter_.25s] [width:auto]"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div className="pmeta items-center flex gap-[9px] [transition:opacity_.25s,transform_.25s]">
              <img
                className="h-[28px] [width:auto]"
                width={150}
                height={150}
                src="/site-assets/9516a0e97978bd72.png"
                alt="Meta"
                data-site-import-svg-default-fit="contain"
              />
              <div className="pm-tx flex flex-col [font-family:Poppins] [line-height:1.05]">
                <strong className="[color:var(--ink)] [font-size:0.98rem] [font-weight:800]">
                  Meta
                </strong>
                <small className="block [color:var(--muted)] [font-size:0.66rem] [font-weight:500]">
                  Business Partner
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDigitalizaUnaOTodas() {
  return (
    <section
      className="section section-tight qsol relative"
      style={{ background: "var(--gray-50)" }}
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            ¿Qué soluciona IMPULSA SAC?
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Digitaliza una o todas las partes de tu{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              ciclo comercial
            </span>
            .
          </h2>
        </div>
        <div className="qsol-grid items-stretch grid [@media(max-width:900px)]:items-stretch">
          <div className="qsol-video reveal in rounded-[18px] grid place-items-center [border:1px_solid_var(--gray-200)] [overflow:hidden] [@media(max-width:900px)]:aspect-[16/10]">
            <iframe
              sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups"
              className="absolute [border:0px] [height:100%] [inset:0px] [width:100%]"
              src={
                "https://www.youtube-nocookie.com/embed/ulVEuvBrhjs?rel=0&playsinline=1"
              }
              title="Presentación de IMPULSA SAC"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              {...({
                allow:
                  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
              } as any)}
            />
          </div>
          <div className="qsol-mods grid gap-[14px]">
            <div
              className={
                "mod-card reveal in flex flex-[0_1_300px] flex-col [cursor:default] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center"
              }
            >
              <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
                <svg className="fill relative [transition:transform_.35s] [z-index:1]">
                  <use {...({ href: "#i-wa" } as any)} />
                </svg>
              </div>
              <h3>Conversación</h3>
              <p className="[color:var(--text)] [font-size:.94rem]">
                Gestiona WhatsApp, Instagram y Facebook en un solo lugar.
              </p>
            </div>
            <div
              className={
                "mod-card reveal in flex flex-[0_1_300px] flex-col [cursor:default] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center"
              }
            >
              <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
                <svg className="relative [transition:transform_.35s] [z-index:1]">
                  <use {...({ href: "#i-headset" } as any)} />
                </svg>
              </div>
              <h3>Postventa</h3>
              <p className="[color:var(--text)] [font-size:.94rem]">
                El cliente no termina con la venta: logra su satisfacción.
              </p>
            </div>
            <div
              className={
                "mod-card reveal in flex flex-[0_1_300px] flex-col [cursor:default] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center"
              }
            >
              <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
                <svg className="relative [transition:transform_.35s] [z-index:1]">
                  <use {...({ href: "#i-mail" } as any)} />
                </svg>
              </div>
              <h3>Marketing</h3>
              <p className="[color:var(--text)] [font-size:.94rem]">
                Envía WhatsApp masivo y encuestas.
              </p>
            </div>
            <div
              className={
                "mod-card reveal in flex flex-[0_1_300px] flex-col [cursor:default] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center"
              }
            >
              <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
                <svg className="relative [transition:transform_.35s] [z-index:1]">
                  <use {...({ href: "#i-chart" } as any)} />
                </svg>
              </div>
              <h3>Analítica</h3>
              <p className="[color:var(--text)] [font-size:.94rem]">
                Mide tus conversaciones comerciales y crea estrategias.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnSoloNMero() {
  return (
    <section className="section section-tight relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            Principales soluciones
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Un solo número,{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              múltiples agentes
            </span>{" "}
            y todo el poder de la IA.
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Centraliza la información con funcionalidades potentes para mejorar
            tu gestión comercial y de atención.
          </p>
        </div>
        <div
          className="sf-grid [@media(max-width:560px)]:[overflow-x:auto] [@media(max-width:560px)]:[scroll-snap-type:x_mandatory] [@media(max-width:560px)]:[scrollbar-width:none]"
          id="sfGrid"
        >
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic fill rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-wa" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              WhatsApp, Instagram y Facebook para varios agentes a la vez
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-sparkle" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Inteligencia Artificial que responde como tú, 24/7
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-target" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Asignación inteligente según árbol de decisión
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-bolt" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Mensajes masivos con estadísticas y botones interactivos
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-users" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Derivaciones entre ejecutivos sin perder el contexto
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-chat" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Mensajes predeterminados y plantillas interactivas
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-kanban" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Visualización jerárquica de toda la información
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-phone" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Un solo número, en un solo lugar para todo el equipo
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-cog" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Mensajes programados y automatizados
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-star" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Encuestas para valorar la atención al cliente
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-rocket" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Embudos de prospectos y postventa
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [background:rgb(255,255,255)] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
              <svg>
                <use {...({ href: "#i-chart" } as any)} />
              </svg>
            </span>
            <p className="[color:var(--text-dark)] [font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Estadísticas avanzadas para decidir con datos
            </p>
          </div>
        </div>
        <div
          className="sf-dots [@media(max-width:560px)]:gap-[8px] [@media(max-width:560px)]:justify-center"
          id="sfDots"
          aria-hidden="true"
        />
        <div
          style={{
            textAlign: "center",
            marginTop: "34px",
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            className="btn btn-primary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-size:.98rem] [font-weight:600]"
            href="/sac/index.php#contacto"
          >
            Solicitar demo{" "}
            <svg className="ico-sm">
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </a>
          <a
            className="btn btn-secondary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-size:.98rem] [font-weight:600]"
            href="/sac/producto.php"
          >
            Ver más detalles
          </a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionNoSoloTienesAlta() {
  return (
    <section className="section section-tight relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            ¿Por qué IMPULSA Suite?
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            No solo tienes alta tecnología, además{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              excelente servicio
            </span>
            .
          </h2>
        </div>
        <div className="why-grid grid gap-[16px]">
          <div className="why-card reveal in rounded-[16px] text-center [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg>
                <use {...({ href: "#i-shield" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Experiencia</h3>
            <p className="[color:var(--muted)] [font-size:0.85rem]">
              +8 años en el mercado
            </p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg>
                <use {...({ href: "#i-dollar" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Precio</h3>
            <p className="[color:var(--muted)] [font-size:0.85rem]">
              Tecnología + servicio imbatible
            </p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg>
                <use {...({ href: "#i-headset" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Servicio</h3>
            <p className="[color:var(--muted)] [font-size:0.85rem]">
              Cercanía y personalización
            </p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg>
                <use {...({ href: "#i-rocket" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Escalable</h3>
            <p className="[color:var(--muted)] [font-size:0.85rem]">
              Todo en un solo lugar
            </p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px] [background:var(--grad-brand)] [color:rgb(255,255,255)]">
              <svg>
                <use {...({ href: "#i-globe" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Adaptación local</h3>
            <p className="[color:var(--muted)] [font-size:0.85rem]">
              De latinos, para latinos
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMSVentasMejor() {
  return (
    <section
      className="section section-tight relative"
      style={{ background: "var(--gray-50)" }}
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="benefit items-center grid">
          <div className="reveal in">
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
              Beneficios para empresas y ejecutivos
            </span>
            <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
              Más ventas, mejor atención y{" "}
              <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
                cero información perdida
              </span>
              .
            </h2>
            <ul className="grid gap-[13px] list-none">
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
                  <svg>
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Unifica todas tus conversaciones en un solo lugar
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
                  <svg>
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Automatiza conversaciones y tiempos con IA
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
                  <svg>
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Crea estrategias ganadoras en base a datos
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
                  <svg>
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Retienes y fidelizas a tus clientes
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
                  <svg>
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Conoce el comportamiento de tus clientes
              </li>
              <li className="items-start flex gap-[12px] [color:var(--text-dark)] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [background:var(--teal-soft)] [color:var(--teal-dark)] [flex-shrink:0]">
                  <svg>
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Envía mensajes masivos efectivos y medibles
              </li>
            </ul>
            <a
              className="feat-cta [font-size:.96rem]"
              style={{
                marginTop: "20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
                fontFamily: "Poppins",
                fontWeight: "600",
                color: "var(--teal-dark)",
              }}
              href="/sac/producto.php"
            >
              Conoce todo el producto{" "}
              <svg
                className="[transition:transform_.2s]"
                style={
                  {
                    width: "17px",
                    height: "17px",
                    stroke: "currentcolor",
                    strokeWidth: "2.2",
                    fill: "none",
                  } as CSSProperties
                }
                viewBox="0 0 24 24"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>
          </div>
          <div
            className="feat-visual reveal in"
            style={{ "--c": "var(--teal)" } as CSSProperties}
          >
            <div className="fmock relative [background:#fff] [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1]">
              <div className="fbar items-center flex gap-[10px] [background:var(--gray-50)] [border-bottom:1px_solid_var(--gray-100)]">
                <div className="d flex gap-[6px]">
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#ff5f57]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#febc2e]" />
                  <i className="rounded-[50%] h-[10px] w-[10px] [background:#28c840]" />
                </div>
                <div className="u items-center rounded-[8px] flex flex-1 gap-[7px] max-w-[250px] [background:#fff] [border:1px_solid_var(--gray-200)] [color:var(--muted)] [font-size:.72rem]">
                  <svg className="[flex-shrink:0]">
                    <use {...({ href: "#i-chart" } as any)} />
                  </svg>{" "}
                  Panel de conversaciones
                </div>
              </div>
              <div className="fbody h-[312px] relative [background:linear-gradient(180deg,#fff,var(--gray-50))] [overflow:hidden]">
                <div className="grid gap-[8px] grid-cols-[repeat(4,1fr)] [height:100%]">
                  <div className="crm-col rounded-[9px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.56rem] [font-weight:700] [letter-spacing:.02em]">
                      Nuevos{" "}
                      <b className="rounded-[999px] [background:var(--c)] [color:#fff] [font-size:.5rem]">
                        9
                      </b>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Consulta WhatsApp
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        Hoy
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i
                          className="block [background:var(--c)] [height:100%]"
                          style={{ width: "30%" }}
                        />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        DM Instagram
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        Hoy
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i
                          className="block [background:var(--c)] [height:100%]"
                          style={{ width: "25%" }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="crm-col rounded-[9px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.56rem] [font-weight:700] [letter-spacing:.02em]">
                      En gestión{" "}
                      <b className="rounded-[999px] [background:var(--c)] [color:#fff] [font-size:.5rem]">
                        6
                      </b>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Cotización enviada
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        IA
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i
                          className="block [background:var(--c)] [height:100%]"
                          style={{ width: "62%" }}
                        />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Seguimiento
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        Iván
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i
                          className="block [background:var(--c)] [height:100%]"
                          style={{ width: "55%" }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="crm-col rounded-[9px] [background:#fff] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [color:var(--text-dark)] [font-size:.56rem] [font-weight:700] [letter-spacing:.02em]">
                      Cerrados{" "}
                      <b className="rounded-[999px] [background:var(--c)] [color:#fff] [font-size:.5rem]">
                        14
                      </b>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Venta concretada
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        ✓
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i
                          className="block [background:var(--c)] [height:100%]"
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [background:var(--gray-50)] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis whitespace-nowrap [color:var(--text-dark)] [font-size:.55rem] [font-weight:600] [overflow:hidden]">
                        Postventa
                      </div>
                      <div className="v [color:var(--c)] [font-size:.54rem] [font-weight:700]">
                        ✓
                      </div>
                      <div className="b rounded-[2px] h-[3px] [background:var(--gray-200)] [overflow:hidden]">
                        <i
                          className="block [background:var(--c)] [height:100%]"
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="fchip items-center rounded-[14px] gap-[11px] absolute [background:#fff] [border:1px_solid_var(--gray-100)]"
              style={{ top: "16px", right: "-14px" }}
            >
              <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [background:color-mix(in_srgb,var(--c)_14%,#fff)] [color:var(--c)] [flex-shrink:0]">
                <svg>
                  <use {...({ href: "#i-bolt" } as any)} />
                </svg>
              </div>
              <div>
                <div className="k [color:var(--text-dark)] [font-size:1.05rem] [font-weight:800] [line-height:1]">
                  +27%
                </div>
                <div className="l [color:var(--muted)] [font-size:.64rem]">
                  ventas
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLosNMerosDel() {
  return (
    <section className="section section-tight relative [background:var(--gray-50)]">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:var(--teal)] [font-size:.78rem] [font-weight:700] [letter-spacing:.14em]">
            ¿Por qué IMPULSA SAC?
          </span>
          <h2 className="[font-size:clamp(1.8rem,3.6vw,2.7rem)]">
            Los números del canal que tus clientes{" "}
            <span className="bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)]">
              sí leen y responden
            </span>
            .
          </h2>
          <p className="lead max-w-[620px] [color:var(--text)] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            El WhatsApp Business API supera por lejos al email y al SMS en
            apertura, respuesta y conversión. Con IMPULSA SAC lo aprovechas al
            máximo.
          </p>
        </div>
        <div className="wapi-grid items-stretch grid gap-[26px]">
          <div className="cmp-card reveal in rounded-[20px] [background:#fff] [border:1px_solid_var(--gray-100)]">
            <h3>IMPULSA SAC vs. Email</h3>
            <p className="sub [color:var(--muted)] [font-size:.84rem]">
              Comparativa de desempeño por canal
            </p>
            <div className="cmp-item">
              <div className="cmp-line wa items-center flex justify-between [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]">
                <span>Tasa de apertura · IMPULSA SAC</span>
                <b className="[color:var(--blue)] [font-weight:800]">98%</b>
              </div>
              <div className="wa rounded-[8px] h-[16px] [background:var(--gray-100)] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [background:linear-gradient(90deg,#3578aa,#5fa0cf)] [height:100%] [transition:width_1.1s_cubic-bezier(.2,.7,.2,1)]"
                  style={{ width: "98%" }}
                />
              </div>
              <div
                className="cmp-line items-center flex justify-between [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]"
                style={{ marginTop: "10px" }}
              >
                <span>Tasa de apertura · Email</span>
                <b className="[font-weight:800]">20%</b>
              </div>
              <div className="rounded-[8px] h-[16px] [background:var(--gray-100)] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [background:var(--gray-300)] [height:100%] [transition:width_1.1s_cubic-bezier(.2,.7,.2,1)]"
                  style={{ width: "20%" }}
                />
              </div>
            </div>
            <div className="cmp-item">
              <div className="cmp-line wa items-center flex justify-between [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]">
                <span>Tasa de clics · IMPULSA SAC</span>
                <b className="[color:var(--blue)] [font-weight:800]">~50%</b>
              </div>
              <div className="wa rounded-[8px] h-[16px] [background:var(--gray-100)] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [background:linear-gradient(90deg,#3578aa,#5fa0cf)] [height:100%] [transition:width_1.1s_cubic-bezier(.2,.7,.2,1)]"
                  style={{ width: "50%" }}
                />
              </div>
              <div
                className="cmp-line items-center flex justify-between [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]"
                style={{ marginTop: "10px" }}
              >
                <span>Tasa de clics · Email</span>
                <b className="[font-weight:800]">~4%</b>
              </div>
              <div className="rounded-[8px] h-[16px] [background:var(--gray-100)] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [background:var(--gray-300)] [height:100%] [transition:width_1.1s_cubic-bezier(.2,.7,.2,1)]"
                  style={{ width: "8%" }}
                />
              </div>
            </div>
            <div className="cmp-item" style={{ marginBottom: "0px" }}>
              <div className="cmp-line items-center flex justify-between [color:var(--text-dark)] [font-size:.84rem] [font-weight:600]">
                <span>Tiempo de respuesta del cliente</span>
                <b className="[font-weight:800]">~45 seg</b>
              </div>
              <div className="rounded-[8px] h-[16px] [background:var(--gray-100)] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [background:var(--grad-brand)] [height:100%] [transition:width_1.1s_cubic-bezier(.2,.7,.2,1)]"
                  style={{ width: "92%" }}
                />
              </div>
              <div className="cmp-foot items-center flex gap-[6px] [color:var(--muted)] [font-size:.76rem]">
                <svg
                  style={
                    {
                      width: "13px",
                      height: "13px",
                      stroke: "var(--teal)",
                      strokeWidth: "2.4",
                      fill: "none",
                    } as CSSProperties
                  }
                  viewBox="0 0 24 24"
                >
                  <path d="M12 6v6l4 2" />
                  <circle cx="12" cy="12" r="9" />
                </svg>{" "}
                vs. más de 6 horas por correo electrónico
              </div>
            </div>
          </div>
          <div className="wstats grid gap-[16px]">
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg>
                  <use {...({ href: "#i-bolt" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                +27%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Aumento en ventas
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                reportado por empresas que adoptan WhatsApp Business.
              </div>
            </div>
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg>
                  <use {...({ href: "#i-rocket" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                225%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Respuesta más rápida
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                en atención al cliente frente a canales tradicionales.
              </div>
            </div>
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg>
                  <use {...({ href: "#i-target" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                28%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Conversión de leads
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                promedio con chatbots e IA sobre WhatsApp.
              </div>
            </div>
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [background:#fff] [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px] [background:var(--teal-soft)] [color:var(--teal-dark)]">
                <svg>
                  <use {...({ href: "#i-chat" } as any)} />
                </svg>
              </div>
              <div className="big bg-clip-text bg-clip-text! [-webkit-text-fill-color:transparent] [background:var(--grad-brand)] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                60%
              </div>
              <div className="lbl [color:var(--text-dark)] [font-size:.9rem] [font-weight:600]">
                Carritos recuperados
              </div>
              <div className="[color:var(--muted)] [font-size:.78rem] [line-height:1.4]">
                con recordatorios automatizados por WhatsApp.
              </div>
            </div>
          </div>
        </div>
        <p className="wsource text-center [color:var(--muted)] [font-size:.76rem]">
          Fuentes: benchmarks públicos de WhatsApp Business API (apertura
          95–98%, CTR 15–60%, +27% ventas, 225% más rápido). Resultados varían
          según industria y caso.
        </p>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer [background:rgb(6,55,61)] [color:rgb(209,229,229)] [font-family:Roboto,Arial,sans-serif]">
      <div className="suite-container">
        <div className="footer-grid grid">
          <div className="[@media(max-width:560px)]:[grid-column:1/-1] [@media(max-width:860px)]:[grid-column:1/-1]">
            <img
              className="footer-brand w-[180px] [height:auto]"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="[color:rgb(168,199,198)] [font-size:0.88rem] [line-height:1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex flex-wrap gap-[9px]">
              <img
                className="max-h-[30px] object-contain"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="[border-left:1px_solid_rgba(255,255,255,0.2)] [color:rgb(255,255,255)] [font:600_0.76rem_Poppins,Arial,sans-serif]">
                Meta
                <br />
                <small className="[color:rgb(168,199,198)] [font-weight:400]">
                  Business Partner
                </small>
              </span>
            </div>
          </div>
          <div>
            <h3>Productos</h3>
            <a className="[font-size:0.85rem]" href="/crm">
              IMPULSA CRM
            </a>
            <a className="[font-size:0.85rem]" href="#">
              IMPULSA SAC
            </a>
            <a className="[font-size:0.85rem]" href="/complementos">
              Complementos
            </a>
            <a className="[font-size:0.85rem]" href="/metodologia">
              Metodología
            </a>
          </div>
          <div>
            <h3>Empresa</h3>
            <a className="[font-size:0.85rem]" href="/nosotros">
              Nosotros
            </a>
            <a
              className="[font-size:0.85rem]"
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a className="[font-size:0.85rem]" href="/trabaja-con-nosotros">
              Trabaja con nosotros
            </a>
            <span className="footer-legal-links block [color:rgb(183,209,208)] [font-size:0.85rem]">
              <a
                className="[font-size:0.85rem]"
                href="/tos"
                rel="noopener noreferrer"
                target="_blank"
              >
                TOS
              </a>{" "}
              y{" "}
              <a
                className="[font-size:0.85rem]"
                href="/privacidad"
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacidad
              </a>
            </span>
          </div>
          <div>
            <h3>Recursos</h3>
            <a
              className="[font-size:0.85rem]"
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e21-262e-7392-a8a8-aa3dd0bd8c47"
              rel="noopener noreferrer"
              target="_blank"
            >
              Blog
            </a>
            <a
              className="[font-size:0.85rem]"
              href="https://tutoriales.impulsasac.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Academia
            </a>
            <a
              className="[font-size:0.85rem]"
              href="https://impulsagratis.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Herramientas
            </a>
            <a className="[font-size:0.85rem]" href="/lp/partner">
              Sé Partner
            </a>
          </div>
        </div>
        <div className="footer-bottom flex-wrap gap-[20px] justify-between [border-top:1px_solid_rgba(255,255,255,0.13)] [color:rgb(151,185,184)] [font-size:0.75rem] [@media(max-width:560px)]:[line-height:1.8]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials items-center gap-[12px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:flex-row! [@media(max-width:560px)]:flex-nowrap"
            aria-label="Redes sociales de IMPULSA"
          >
            {"\n        "}
            <a
              className="place-items-center"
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
              className="place-items-center"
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
              className="place-items-center"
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
              className="place-items-center"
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
