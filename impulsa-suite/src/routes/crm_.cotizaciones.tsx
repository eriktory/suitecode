import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/crm.cotizaciones.css?raw";

export const Route = createFileRoute("/crm_/cotizaciones")({
  head: () => ({
    meta: [
      { title: "Cotizaciones y propuestas comerciales | IMPULSA CRM" },
      {
        name: "description",
        content: "Cotizaciones y propuestas comerciales | IMPULSA CRM",
      },
      {
        property: "og:title",
        content: "Cotizaciones y propuestas comerciales | IMPULSA CRM",
      },
      {
        property: "og:description",
        content: "Cotizaciones y propuestas comerciales | IMPULSA CRM",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "crm-page" },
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
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}'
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
          <symbol id="i-cal" viewBox="0 0 24 24">
            <rect x="3" y="4.5" width="18" height="17" rx="2.5" />
            <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
          </symbol>
          <symbol id="i-doc" viewBox="0 0 24 24">
            <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
            <path d="M14 3v5h5M9 13h6M9 17h5" />
          </symbol>
          <symbol id="i-box" viewBox="0 0 24 24">
            <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
            <path d="M3 8l9 5 9-5M12 13v8" />
          </symbol>
          <symbol id="i-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </symbol>
          <symbol id="i-image" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="16" rx="2.5" />
            <circle cx="8.5" cy="9.5" r="1.8" />
            <path d="M21 16l-5-5L4 20" />
          </symbol>
          <symbol id="i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.5 2" />
          </symbol>
          <symbol id="i-tag" viewBox="0 0 24 24">
            <path d="M3.5 12.5 11 5h7.5V12.5L11 20z" />
            <circle cx="15.5" cy="9" r="1.3" />
          </symbol>
          <symbol id="i-refresh" viewBox="0 0 24 24">
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16M3 12a9 9 0 0 1 15-6.7L21 8M21 4v4h-4M3 20v-4h4" />
          </symbol>
          <symbol id="i-case" viewBox="0 0 24 24">
            <rect x="3" y="7" width="18" height="13" rx="2.5" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12.5h18" />
          </symbol>
        </defs>
      </svg>
      <nav
        className={mobileMenuOpen ? "nav menu-open" : "nav"}
        id="nav"
        data-site-import-scroll-header={
          '{"desktop":{"added":["scrolled"],"removed":[],"threshold":648},"mobile":{"added":["scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="nav-inner">
          <a aria-label="IMPULSA CRM" href="/crm">
            <img
              className="logo-img"
              style={{ height: "30px" }}
              width={200}
              height={46}
              src="/site-assets/faac205b258e3e76.png"
              alt="IMPULSA CRM"
            />
          </a>
          <div className="nav-links" id="navLinks">
            <a href="/">Inicio</a>
            <a href="/crm">CRM</a>
            <a className="active" aria-current="page" href="/crm/producto">
              Producto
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
                aria-controls="crmSolutionsMenu"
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
                id="crmSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="498"
              >
                <div className="solutions-menu__column">
                  <p>Plataforma</p>
                  <a
                    className="solutions-menu__item is-active"
                    aria-current="page"
                    href="/crm"
                  >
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
            <a href="/crm/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a2a0a0-67fc-7685-a0ee-4878260e5d53"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
          </div>
          <div className="nav-right">
            <a className="nav-cta" href="/contacto?producto=crm">
              Agenda tu demo
            </a>
            <button
              className="nav-burger"
              id="navBurger"
              aria-label="Abrir menú"
              aria-expanded={mobileMenuOpen}
              aria-controls="navLinks"
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
      <main className="crm-quotes-page">
        <ImportedSectionCreaPropuestasComercialesConectadas />
        <ImportedSectionUnaCotizaciNDebe />
        <ImportedSectionDesdeLaOportunidadHasta />
        <ImportedSectionCotizaUtilizandoLaInformaci />
        <ImportedSectionAplicaPreciosDescuentosY />
        <ImportedSectionPresentaCadaPropuestaCon />
        <section className="section crm-quotes-context relative [background:var(--grad-dark)] [color:rgb(255,255,255)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <div className="crm-quotes-context__grid items-center grid gap-[clamp(34px,7vw,90px)]">
              <div>
                <span className="eyebrow">Cotización + CRM</span>
                <h2>
                  La propuesta forma parte de la oportunidad, no de una carpeta
                  aislada.
                </h2>
                <p className="[color:rgb(204,227,225)] [line-height:1.65]">
                  Mantén cada cotización asociada con el cliente, el
                  responsable, la negociación y las actividades comerciales
                  necesarias para avanzar.
                </p>
              </div>
              <div
                className="crm-quotes-opportunity rounded-[16px] [background:rgb(255,255,255)] [border:1px_solid_rgb(207,229,226)] [color:var(--text-dark)]"
                role="img"
                aria-label="Contexto ilustrativo de oportunidad y cotización relacionada"
              >
                <header className="flex gap-[12px] justify-between [font:700_0.72rem_Poppins,sans-serif]">
                  <b>Renovación comercial</b>
                  <span className="rounded-[20px] [background:rgb(237,248,246)] [color:var(--cq)] [font-size:0.55rem]">
                    Negociación
                  </span>
                </header>
                <p className="grid gap-[3px] [color:var(--text)] [line-height:1.65]">
                  <small className="[color:var(--muted)] [font-size:0.58rem]">
                    Cliente
                  </small>
                  <b className="[font-size:0.7rem]">Distribuidora Andina</b>
                </p>
                <p className="grid gap-[3px] [color:var(--text)] [line-height:1.65]">
                  <small className="[color:var(--muted)] [font-size:0.58rem]">
                    Responsable
                  </small>
                  <b className="[font-size:0.7rem]">Camila R.</b>
                </p>
                <p className="grid gap-[3px] [color:var(--text)] [line-height:1.65]">
                  <small className="[color:var(--muted)] [font-size:0.58rem]">
                    Cotización relacionada
                  </small>
                  <b className="[font-size:0.7rem]">N.º 4821 · Borrador</b>
                </p>
                <footer className="[border-top:1px_solid_rgb(225,236,234)] [color:var(--cq)] [font:600_0.62rem_Poppins,sans-serif]">
                  Próxima actividad: revisar propuesta
                </footer>
              </div>
            </div>
          </div>
        </section>
        <section className="section crm-quotes-continuity relative [background:rgb(244,251,250)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <div className="crm-quotes-split items-center grid gap-[clamp(34px,7vw,90px)]">
              <div>
                <span className="eyebrow">Continuidad operativa</span>
                <h2>
                  La cotización ganada puede continuar hacia la operación.
                </h2>
                <p className="lead">
                  Cuando una propuesta es aprobada, la información comercial
                  puede utilizarse para continuar el proceso de venta, nota de
                  venta, pedido o integración con ERP según el alcance
                  implementado.
                </p>
                <p className="crm-quotes-note [background:var(--gray-50)] [border-left:3px_solid_var(--cq)] [color:var(--text)] [font-size:0.82rem] [line-height:1.58]">
                  La emisión de facturas y documentos tributarios normalmente
                  permanece en el ERP o sistema administrativo correspondiente.
                </p>
                <a
                  className={
                    "crm-quotes-text-link items-center gap-[7px] [font:700_0.8rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                  }
                  href="/complementos/integracion-erp-crm"
                >
                  Conocer Integración ERP-CRM{" "}
                  <svg className="h-[18px] w-[18px]">
                    <use {...({ href: "#i-arrow" } as any)} />
                  </svg>
                </a>
              </div>
              <div
                className="crm-quotes-continuity__flow items-center rounded-[16px] flex justify-center min-h-[185px] [background:rgb(255,255,255)] [border:1px_solid_rgb(204,229,225)] [color:var(--cqd)]"
                aria-label="Flujo ilustrativo desde cotización a ERP"
              >
                <span className="rounded-[8px] max-w-[105px] text-center [background:rgb(239,249,248)]">
                  Cotización
                </span>
                <i className="not-italic [color:var(--cq)]">→</i>
                <span className="rounded-[8px] max-w-[105px] text-center [background:rgb(239,249,248)]">
                  Venta
                </span>
                <i className="not-italic [color:var(--cq)]">→</i>
                <span className="rounded-[8px] max-w-[105px] text-center [background:rgb(239,249,248)]">
                  ERP según alcance
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="section crm-quotes-ecommerce relative text-center">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head">
              <span className="eyebrow">Catálogo y cotización online</span>
              <h2>
                Recibe solicitudes digitales y continúa la propuesta dentro del
                CRM.
              </h2>
              <p className="lead">
                E-Commerce CRM puede permitir que clientes y prospectos
                seleccionen productos y envíen una solicitud que continúa como
                oportunidad y cotización según el flujo implementado.
              </p>
              <a
                className={
                  "crm-quotes-text-link items-center gap-[7px] justify-center [font:700_0.8rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/complementos/e-commerce-crm"
              >
                Conocer E-Commerce CRM{" "}
                <svg className="h-[18px] w-[18px]">
                  <use {...({ href: "#i-arrow" } as any)} />
                </svg>
              </a>
            </header>
          </div>
        </section>
        <section className="section crm-quotes-use-cases relative">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header
              className="section-head reveal in"
              data-site-import-scroll-header={
                '{"desktop":{"added":["in"],"removed":[],"threshold":6480}}'
              }
            >
              <span className="eyebrow">Casos de uso</span>
              <h2>Cotizaciones para distintos modelos de venta.</h2>
            </header>
            <div className="crm-quotes-value-grid grid gap-[14px]">
              <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
                <h3>Industria y distribución</h3>
                <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
                  Cotiza productos, cantidades y condiciones utilizando la
                  información comercial disponible.
                </p>
              </article>
              <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
                <h3>Venta consultiva B2B</h3>
                <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
                  Presenta propuestas que combinan productos, servicios,
                  implementación y condiciones negociadas.
                </p>
              </article>
              <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
                <h3>Servicios profesionales</h3>
                <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
                  Estructura alcances, valores, vigencias y condiciones para
                  proyectos o servicios.
                </p>
              </article>
              <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
                <h3>Renovaciones y ampliaciones</h3>
                <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
                  Genera nuevas propuestas para continuidad, recompra o
                  incorporación de capacidades adicionales.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section crm-quotes-ecosystem relative [background:rgb(244,251,250)]">
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <header className="section-head">
              <span className="eyebrow">Un proceso conectado</span>
              <h2>
                Clientes, oportunidades, productos y documentos dentro de la
                misma gestión.
              </h2>
            </header>
            <div className="crm-quotes-links flex flex-wrap gap-[9px] justify-center">
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/crm/embudos"
              >
                Embudos comerciales
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/crm/clientes"
              >
                Clientes y contactos
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/crm/productos"
              >
                Productos e inventario
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/complementos/e-commerce-crm"
              >
                E-Commerce CRM
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/complementos/integracion-erp-crm"
              >
                Integración ERP-CRM
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/complementos/telefonia-crm"
              >
                Telefonía CRM
              </a>
              <a
                className={
                  "[font:600_0.76rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="/complementos/videollamada-crm"
              >
                Videollamada CRM
              </a>
            </div>
          </div>
        </section>
        <ImportedSectionConfiguramosLasCotizacionesSeg />
        <section className="section crm-quotes-cta relative text-center [background:var(--teal-soft)]">
          <div className={"\x63ontainer max-w-[760px]"}>
            <span className="eyebrow">Conversemos</span>
            <h2>Crea cotizaciones alineadas con tu proceso comercial.</h2>
            <p className="max-w-[650px] [line-height:1.65]">
              Revisamos cómo construye propuestas tu equipo y te mostramos una
              configuración aplicable a tus productos, precios y condiciones.
            </p>
            <a
              className={
                "btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/contacto?producto=crm"
            >
              Solicitar demostración{" "}
              <svg className="h-[18px] w-[18px]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </section>
      </main>
      <ImportedFooter />
      <a
        className="wa-float place-items-center [z-index:200]"
        aria-label="Escríbenos por WhatsApp"
        href="https://wa.me/13022795523?text=Hola%2C%20me%20interesan%20las%20soluciones%20de%20IMPULSA%20Suite"
        rel="noopener"
        target="_blank"
      >
        <svg className="[fill:rgb(255,255,255)]" viewBox="0 0 24 24">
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
        id="batBeacon746093296709"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon252335183944"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionCreaPropuestasComercialesConectadas() {
  return (
    <section className="section crm-atmospheric-hero--product crm-quotes-hero isolate relative [overflow:hidden]">
      <div
        className="pointer-events-none absolute [background:radial-gradient(ellipse_70%_60%_at_78%_12%,rgba(7,168,166,.16)_0%,transparent_55%),radial-gradient(ellipse_55%_50%_at_8%_30%,rgba(53,120,170,.12)_0%,transparent_55%),linear-gradient(180deg,var(--teal-soft)_0%,#fff_58%)] [inset:0px] [z-index:0]"
        aria-hidden="true"
      />
      <div
        className={"\x63ontainer relative [max-width:var(--max)] [z-index:1]"}
      >
        <a
          className={
            "crm-quotes-back [font:600_0.8rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
          }
          href="/crm/producto"
        >
          ← Volver a funcionalidades de CRM
        </a>
        <div className="crm-quotes-hero__grid items-center grid gap-[clamp(34px,7vw,90px)]">
          <div className="reveal in">
            <span className="feat-tag items-center inline-flex gap-[8px] uppercase [color:var(--c)] [font-family:Poppins] [font-size:0.76rem] [font-weight:700] [letter-spacing:0.12em]">
              Gestión de cotizaciones
            </span>
            <h1 className="[font-size:clamp(2.4rem,5vw,4.25rem)]">
              Crea propuestas comerciales{" "}
              <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
                conectadas con cada oportunidad
              </span>
              .
            </h1>
            <p className="lead">
              Construye cotizaciones con clientes, productos, cantidades,
              precios y condiciones comerciales, y mantén cada documento dentro
              del seguimiento de IMPULSA CRM.
            </p>
            <div className="crm-quotes-actions flex">
              <a
                className={
                  "btn btn-secondary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
                }
                href="#mas-que-un-pdf"
              >
                Ver cómo funciona{" "}
                <svg className="h-[18px] w-[18px]">
                  <use {...({ href: "#i-arrow" } as any)} />
                </svg>
              </a>
            </div>
          </div>
          <div
            className="crm-quotes-editor reveal in rounded-[18px] [background:rgb(255,255,255)] [border:1px_solid_rgb(204,229,225)]"
            role="img"
            aria-label="Editor ilustrativo de cotización con productos, valores y total"
          >
            <header className="flex gap-[12px] justify-between [font:700_0.72rem_Poppins,sans-serif]">
              <b>Cotización N.º 4821</b>
              <span className="[color:var(--muted)] [font-size:0.58rem]">
                Datos ilustrativos
              </span>
            </header>
            <div className="crm-quotes-editor__meta items-end rounded-[10px] grid gap-[10px] [background:rgb(243,250,249)]">
              <p className="grid gap-[3px]">
                <small className="[color:var(--muted)] [font-size:0.58rem]">
                  Cliente
                </small>
                <b className="[color:var(--text-dark)] [font-size:0.68rem]">
                  Distribuidora Andina
                </b>
              </p>
              <p className="grid gap-[3px]">
                <small className="[color:var(--muted)] [font-size:0.58rem]">
                  Oportunidad
                </small>
                <b className="[color:var(--text-dark)] [font-size:0.68rem]">
                  Renovación comercial
                </b>
              </p>
              <span className="rounded-[20px] [background:rgb(255,241,217)] [color:rgb(140,97,18)] [font:600_0.58rem_Poppins,sans-serif] [@media(max-width:600px)]:justify-self-start">
                Borrador
              </span>
            </div>
            <div className="grid gap-[8px]">
              <div className="flex gap-[12px] justify-between [font-size:0.7rem]">
                <span>Productos</span>
                <b className="[color:var(--text-dark)]">3 ítems</b>
              </div>
              <div className="flex gap-[12px] justify-between [font-size:0.7rem]">
                <span>Subtotal</span>
                <b className="[color:var(--text-dark)]">USD 8.400</b>
              </div>
              <div className="flex gap-[12px] justify-between [font-size:0.7rem]">
                <span>Descuento</span>
                <b className="[color:var(--text-dark)]">USD 420</b>
              </div>
              <div className="flex gap-[12px] justify-between [font-size:0.7rem]">
                <span>Impuestos</span>
                <b className="[color:var(--text-dark)]">Según configuración</b>
              </div>
            </div>
            <footer className="flex gap-[12px] justify-between [border-top:1px_solid_rgb(219,233,231)] [font:700_0.84rem_Poppins,sans-serif]">
              <b>Total</b>
              <strong className="[color:var(--cq)]">USD 7.980</strong>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaCotizaciNDebe() {
  return (
    <section
      className="section crm-quotes-intro relative [scroll-margin-top:110px]"
      id="mas-que-un-pdf"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header
          className="section-head reveal in"
          data-site-import-scroll-header={
            '{"desktop":{"added":["in"],"removed":[],"threshold":648}}'
          }
        >
          <span className="eyebrow">Más que un documento PDF</span>
          <h2>
            Una cotización debe conservar el contexto comercial desde que se
            crea hasta que se convierte en venta.
          </h2>
          <p className="lead">
            IMPULSA CRM vincula la propuesta con el cliente, la oportunidad, los
            productos y las actividades del equipo para mantener una gestión
            ordenada antes y después de enviarla.
          </p>
        </header>
        <div className="crm-quotes-value-grid grid gap-[14px]">
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Información centralizada</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Cliente, oportunidad, responsable y documento permanecen
              relacionados dentro del proceso comercial.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Criterios consistentes</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              El equipo utiliza listas de precios, descuentos y condiciones
              definidas para cada tipo de operación.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Presentación profesional</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              Las propuestas mantienen la identidad y estructura comercial
              configurada para la empresa.
            </p>
          </article>
          <article className="rounded-[13px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)]">
            <h3>Seguimiento conectado</h3>
            <p className="[color:var(--text)] [font-size:0.86rem] [line-height:1.6]">
              El estado de la cotización y las próximas actividades permanecen
              dentro del contexto de la oportunidad.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDesdeLaOportunidadHasta() {
  return (
    <section
      className="section crm-quotes-how relative [background:var(--gray-50)]"
      id="como-funciona"
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header
          className="section-head reveal in"
          data-site-import-scroll-header={
            '{"desktop":{"added":["in"],"removed":[],"threshold":1296}}'
          }
        >
          <span className="eyebrow">Cómo funciona</span>
          <h2>Desde la oportunidad hasta la propuesta comercial.</h2>
        </header>
        <ol className="crm-quotes-steps grid gap-[14px] list-none">
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--cq)]">
            <b className="[color:var(--cq)] [font:700_0.68rem_Poppins,sans-serif]">
              01
            </b>
            <h3>Selecciona el cliente y la oportunidad</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Inicia desde el contexto comercial para conservar la relación con
              empresa, contacto y responsable.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--cq)]">
            <b className="[color:var(--cq)] [font:700_0.68rem_Poppins,sans-serif]">
              02
            </b>
            <h3>Incorpora productos o servicios</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Agrega los ítems requeridos desde el catálogo disponible o la
              modalidad configurada para la operación.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--cq)]">
            <b className="[color:var(--cq)] [font:700_0.68rem_Poppins,sans-serif]">
              03
            </b>
            <h3>Define precios y condiciones</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Aplica la lista de precios, descuentos, impuestos y condiciones
              comerciales correspondientes según la configuración disponible.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--cq)]">
            <b className="[color:var(--cq)] [font:700_0.68rem_Poppins,sans-serif]">
              04
            </b>
            <h3>Revisa y aprueba</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Cuando una regla comercial lo requiere, la cotización pasa por el
              proceso de aprobación definido antes de continuar.
            </p>
          </li>
          <li className="[background:rgb(255,255,255)] [border-radius:0px_0px_11px_11px] [border-top:3px_solid_var(--cq)]">
            <b className="[color:var(--cq)] [font:700_0.68rem_Poppins,sans-serif]">
              05
            </b>
            <h3>Genera y continúa el seguimiento</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Crea el documento comercial y registra el resultado y próximos
              pasos dentro de la oportunidad.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionCotizaUtilizandoLaInformaci() {
  return (
    <section className="section crm-quotes-products relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="crm-quotes-split items-center grid gap-[clamp(34px,7vw,90px)]">
          <div>
            <span className="eyebrow">Productos y condiciones</span>
            <h2>Cotiza utilizando la información comercial de tu operación.</h2>
            <p className="lead">
              Incorpora productos o servicios, cantidades, listas de precios,
              descuentos y valores para construir una propuesta coherente con
              las reglas configuradas.
            </p>
            <p className="crm-quotes-note [background:var(--gray-50)] [border-left:3px_solid_var(--cq)] [color:var(--text)] [font-size:0.82rem] [line-height:1.58]">
              La disponibilidad de listas, descuentos, monedas, impuestos e
              inventario depende de la configuración e integraciones
              contratadas.
            </p>
          </div>
          <div
            className="crm-quotes-lines rounded-[16px] [background:rgb(255,255,255)] [border:1px_solid_rgb(207,229,226)]"
            role="img"
            aria-label="Detalle ilustrativo de líneas de productos en una cotización"
          >
            <header className="flex gap-[12px] justify-between [font:700_0.72rem_Poppins,sans-serif]">
              <b>Ítems de la cotización</b>
              <span className="[color:var(--muted)] [font-size:0.58rem]">
                Datos ilustrativos
              </span>
            </header>
            <div className="crm-quotes-lines__heading items-center grid gap-[10px] [border-bottom:1px_solid_rgb(226,238,236)] [color:var(--muted)] [font-size:0.57rem]">
              <span>Producto</span>
              <span>Cantidad</span>
              <span>Valor</span>
            </div>
            <div className="items-center grid gap-[10px] [border-bottom:1px_solid_rgb(226,238,236)] [font-size:0.7rem]">
              <b className="[color:var(--text-dark)]">
                Servicio de implementación
              </b>
              <span>1</span>
              <strong className="text-right [color:var(--cqd)]">
                USD 1.200
              </strong>
            </div>
            <div className="items-center grid gap-[10px] [border-bottom:1px_solid_rgb(226,238,236)] [font-size:0.7rem]">
              <b className="[color:var(--text-dark)]">Licencias comerciales</b>
              <span>6</span>
              <strong className="text-right [color:var(--cqd)]">
                USD 6.000
              </strong>
            </div>
            <div className="items-center grid gap-[10px] [border-bottom:1px_solid_rgb(226,238,236)] [font-size:0.7rem]">
              <b className="[color:var(--text-dark)]">Soporte especializado</b>
              <span>1</span>
              <strong className="text-right [color:var(--cqd)]">
                USD 1.200
              </strong>
            </div>
            <footer className="items-center grid gap-[10px] [border-bottom:0px] [color:var(--text)] [font-size:0.62rem]">
              <span>Condiciones comerciales según configuración</span>
              <b className="[color:var(--cq)] [font:700_0.84rem_Poppins,sans-serif]">
                USD 8.400
              </b>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionAplicaPreciosDescuentosY() {
  return (
    <section className="section crm-quotes-advanced relative [background:rgb(244,251,250)]">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <header
          className="section-head reveal in"
          data-site-import-scroll-header={
            '{"desktop":{"added":["in"],"removed":[],"threshold":2592}}'
          }
        >
          <span className="eyebrow">Cotizaciones de mayor complejidad</span>
          <h2>
            Aplica precios, descuentos y aprobaciones según las reglas de tu
            negocio.
          </h2>
          <p className="lead">
            IMPULSA CRM permite estructurar propuestas comerciales con
            condiciones diferenciadas por cliente y controles internos antes de
            presentar una oferta definitiva.
          </p>
          <p className="crm-quotes-advanced__note">
            La disponibilidad de cada regla, nivel de aprobación y condición
            comercial depende de la configuración y alcance implementado.
          </p>
        </header>
        <div className="crm-quotes-advanced__grid items-start grid gap-[clamp(24px,5vw,64px)]">
          <div className="crm-quotes-advanced__capabilities grid gap-[12px]">
            <article className="rounded-[12px] [background:rgb(255,255,255)] [border:1px_solid_rgb(205,229,226)]">
              <h3>Listas de precios diferenciadas</h3>
              <p className="[color:var(--text)] [font-size:0.84rem] [line-height:1.58]">
                Utiliza la lista comercial asignada al cliente, segmento o tipo
                de operación para incorporar los valores correspondientes dentro
                de la cotización.
              </p>
              <small className="block [color:var(--muted)] [font-size:0.7rem] [line-height:1.45]">
                La asignación y prioridad entre listas depende de la
                configuración o integración disponible.
              </small>
            </article>
            <article className="rounded-[12px] [background:rgb(255,255,255)] [border:1px_solid_rgb(205,229,226)]">
              <h3>Descuentos según la negociación</h3>
              <p className="[color:var(--text)] [font-size:0.84rem] [line-height:1.58]">
                Aplica descuentos de acuerdo con los permisos, productos y
                condiciones comerciales definidas para la operación.
              </p>
              <small className="block [color:var(--muted)] [font-size:0.7rem] [line-height:1.45]">
                Los tipos de descuento, límites y permisos dependen de las
                reglas configuradas.
              </small>
            </article>
            <article className="rounded-[12px] [background:rgb(255,255,255)] [border:1px_solid_rgb(205,229,226)]">
              <h3>Aprobaciones según reglas de negocio</h3>
              <p className="[color:var(--text)] [font-size:0.84rem] [line-height:1.58]">
                Cuando una cotización supera las condiciones definidas, puede
                ingresar a un proceso de revisión antes de continuar con su
                envío o resultado comercial.
              </p>
            </article>
          </div>
          <div
            className="crm-quotes-approval rounded-[16px] [background:rgb(255,255,255)] [border:1px_solid_rgb(204,229,225)]"
            role="img"
            aria-label="Proceso ilustrativo de aprobación comercial"
          >
            <header className="flex gap-[12px] justify-between [font:700_0.72rem_Poppins,sans-serif]">
              <b>Cotización N.º 4821</b>
              <span className="[color:var(--muted)] [font-size:0.58rem]">
                Datos ilustrativos
              </span>
            </header>
            <p className="grid gap-[3px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <small className="[color:var(--muted)] [font-size:0.56rem]">
                Cliente
              </small>
              <b className="[font-size:0.67rem]">Distribuidora Andina</b>
            </p>
            <p className="grid gap-[3px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <small className="[color:var(--muted)] [font-size:0.56rem]">
                Lista aplicada
              </small>
              <b className="[font-size:0.67rem]">Distribuidores</b>
            </p>
            <p className="grid gap-[3px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <small className="[color:var(--muted)] [font-size:0.56rem]">
                Precio lista
              </small>
              <b className="[font-size:0.67rem]">USD 10.000</b>
            </p>
            <p className="grid gap-[3px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <small className="[color:var(--muted)] [font-size:0.56rem]">
                Descuento solicitado
              </small>
              <b className="[font-size:0.67rem]">18%</b>
            </p>
            <p className="grid gap-[3px] [border-bottom:1px_solid_rgb(225,236,234)]">
              <small className="[color:var(--muted)] [font-size:0.56rem]">
                Regla comercial
              </small>
              <b className="[font-size:0.67rem]">
                Descuento superior al autorizado
              </b>
            </p>
            <footer className="items-center flex flex-wrap gap-[6px] [color:var(--cqd)] [font:600_0.57rem_Poppins,sans-serif]">
              <span>Ejecutivo solicita</span>
              <i className="not-italic [color:var(--cq)]">→</i>
              <span>Jefatura revisa</span>
              <i className="not-italic [color:var(--cq)]">→</i>
              <span>Cotización aprobada</span>
            </footer>
          </div>
        </div>
        <div className="crm-quotes-advanced__rules grid gap-[18px] [background:rgb(255,255,255)] [border-left:3px_solid_var(--cq)]">
          <div>
            <h3>¿Qué puede activar una aprobación?</h3>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Una regla puede considerar el descuento, monto, cliente, producto,
              condición comercial u otro dato disponible antes de permitir que
              la propuesta continúe.
            </p>
            <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
              Las reglas exactas se definen durante la configuración del proceso
              comercial.
            </p>
          </div>
          <div>
            <a
              className={
                "items-center gap-[6px] [font:700_0.72rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/crm/productos"
            >
              Conocer Productos y precios{" "}
              <svg className="h-[18px] w-[18px]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
            <a
              className={
                "items-center gap-[6px] [font:700_0.72rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/crm/jerarquia"
            >
              Conocer Roles y jerarquías{" "}
              <svg className="h-[18px] w-[18px]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
            <a
              className={
                "items-center gap-[6px] [font:700_0.72rem_Poppins,sans-serif] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px]"
              }
              href="/complementos/integracion-erp-crm"
            >
              Conocer Integración ERP-CRM{" "}
              <svg className="h-[18px] w-[18px]">
                <use {...({ href: "#i-arrow" } as any)} />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPresentaCadaPropuestaCon() {
  return (
    <section className="section crm-quotes-document relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="crm-quotes-split crm-quotes-split--reverse items-center grid gap-[clamp(34px,7vw,90px)]">
          <div
            className="crm-quotes-document-preview rounded-[8px] [background:rgb(255,255,255)] [border:1px_solid_rgb(215,231,229)]"
            role="img"
            aria-label="Vista previa ilustrativa de un documento comercial"
          >
            <header className="flex gap-[12px] justify-between [font:700_0.72rem_Poppins,sans-serif]">
              <div className="grid gap-[3px]">
                <b>IMPULSA CRM</b>
                <small className="[color:var(--muted)] [font-size:0.57rem]">
                  Propuesta comercial
                </small>
              </div>
              <span className="[color:var(--muted)] [font-size:0.58rem]">
                Datos ilustrativos
              </span>
            </header>
            <div className="crm-quotes-document-preview__customer justify-between [border-bottom:1px_solid_rgb(224,237,235)] [border-top:1px_solid_rgb(224,237,235)] [color:var(--text)] [font-size:0.62rem]">
              <span>Para: Distribuidora Andina</span>
              <span>Cotización N.º 4821</span>
            </div>
            <div className="crm-quotes-document-preview__table grid gap-[8px] [font-size:0.62rem]">
              <div className="grid gap-[12px] grid-cols-[1fr_auto] [color:var(--muted)] [font-size:0.57rem]">
                <b>Detalle</b>
                <b>Valor</b>
              </div>
              <div className="grid gap-[12px] grid-cols-[1fr_auto]">
                <span>Licencias comerciales</span>
                <span>USD 6.000</span>
              </div>
              <div className="grid gap-[12px] grid-cols-[1fr_auto]">
                <span>Implementación</span>
                <span>USD 1.200</span>
              </div>
              <div className="grid gap-[12px] grid-cols-[1fr_auto]">
                <span>Soporte especializado</span>
                <span>USD 1.200</span>
              </div>
            </div>
            <footer className="items-end flex gap-[15px] justify-between [border-top:1px_solid_rgb(224,237,235)]">
              <p className="max-w-[190px] [color:var(--muted)] [font-size:0.56rem] [line-height:1.45]">
                Condiciones y vigencia según configuración comercial.
              </p>
              <strong className="[color:var(--cq)] [font:700_0.76rem_Poppins,sans-serif]">
                Total USD 8.400
              </strong>
            </footer>
          </div>
          <div>
            <span className="eyebrow">Documento comercial</span>
            <h2>
              Presenta cada propuesta con una estructura clara y profesional.
            </h2>
            <p className="lead">
              Genera documentos que reúnen la información del cliente, los
              productos, valores y condiciones necesarias para presentar la
              propuesta.
            </p>
            <ul className="crm-quotes-list grid gap-[9px] list-none">
              <li>Información de cliente y empresa</li>
              <li>Productos o servicios cotizados</li>
              <li>Valores y condiciones comerciales</li>
              <li>Presentación definida para la operación</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionConfiguramosLasCotizacionesSeg() {
  return (
    <section className="section crm-quotes-implementation relative [background:linear-gradient(rgb(244,251,250)_0%,rgb(255,255,255)_100%)]">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="crm-quotes-implementation__panel grid gap-[clamp(28px,5vw,70px)] [background:linear-gradient(135deg,rgba(234,249,247,0.92),rgb(255,255,255)_62%)]">
          <div className="crm-quotes-implementation__intro">
            <span className="eyebrow">Implementación y acompañamiento</span>
            <h2>
              Configuramos las cotizaciones según la forma en que vende tu
              empresa.
            </h2>
            <p className="lead">
              Revisamos productos, precios, impuestos, documentos y condiciones
              comerciales para representar el proceso real de tu equipo.
            </p>
            <p className="crm-quotes-implementation__note [background:rgba(255,255,255,0.78)] [border-left:3px_solid_var(--cq)] [border-radius:0px_8px_8px_0px] [color:var(--text)] [font-size:0.8rem] [line-height:1.58]">
              La configuración, carga de información, integraciones y
              desarrollos especiales se definen según el plan y alcance
              contratado.
            </p>
          </div>
          <ol className="crm-quotes-implementation__steps grid gap-[12px] list-none">
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--cq)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                01
              </span>
              <div>
                <h3>Entendemos el proceso</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Revisamos cómo crea, presenta, aprueba y transforma
                  cotizaciones tu equipo.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--cq)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                02
              </span>
              <div>
                <h3>Definimos la información</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Acordamos productos, precios, descuentos, impuestos, monedas y
                  condiciones necesarias.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--cq)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                03
              </span>
              <div>
                <h3>Configuramos el documento</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Preparamos la estructura y presentación comercial de las
                  cotizaciones.
                </p>
              </div>
            </li>
            <li className="rounded-[12px] grid gap-[12px] grid-cols-[34px_1fr] [background:rgba(255,255,255,0.9)] [border:1px_solid_rgb(212,231,228)]">
              <span className="self-start rounded-[50%] grid h-[31px] place-items-center w-[31px] [background:var(--cq)] [color:rgb(255,255,255)] [font:700_0.64rem_Poppins,sans-serif]">
                04
              </span>
              <div>
                <h3>Capacitamos y acompañamos</h3>
                <p className="[color:var(--text)] [font-size:0.78rem] [line-height:1.55]">
                  Formamos a los usuarios y apoyamos la adopción dentro del
                  proceso diario.
                </p>
              </div>
            </li>
          </ol>
        </div>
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
                className="max-h-[30px] object-contain [filter:brightness(0)_invert(1)]"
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
            <a className="[font-size:0.85rem]" href="/sac">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a2a0a0-67fc-7685-a0ee-4878260e5d53"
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
              <svg
                className="h-[16px] w-[16px] [fill:currentcolor]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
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
              <svg
                className="h-[16px] w-[16px] [fill:currentcolor]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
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
              <svg
                className="h-[16px] w-[16px] [fill:currentcolor]"
                aria-hidden="true"
                viewBox="0 0 24 24"
              >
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
              <svg
                className="h-[16px] w-[16px] [fill:currentcolor]"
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
