import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/crm.producto.css?raw";

export const Route = createFileRoute("/crm_/producto")({
  head: () => ({
    meta: [
      { title: "Funcionalidades y módulos | IMPULSA CRM" },
      {
        name: "description",
        content: "Funcionalidades y módulos | IMPULSA CRM",
      },
      {
        property: "og:title",
        content: "Funcionalidades y módulos | IMPULSA CRM",
      },
      {
        property: "og:description",
        content: "Funcionalidades y módulos | IMPULSA CRM",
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
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileMenuOpen(false);
            mobileMenuButton.current?.focus();
          }
        }}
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
            <a className="active" aria-current="page" href="#">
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
                data-site-import-responsive="514"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e32-cc50-7b5f-acbd-c8c141e372cf"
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
              aria-controls="navLinks"
              aria-expanded={mobileMenuOpen}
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
      <main className="[overflow:hidden]">
        <section className="section crm-product-overview-hero isolate relative">
          <div
            className="pointer-events-none absolute [background:radial-gradient(ellipse_70%_60%_at_78%_12%,rgba(7,168,166,.16)_0%,transparent_55%),radial-gradient(ellipse_55%_50%_at_8%_30%,rgba(53,120,170,.12)_0%,transparent_55%),linear-gradient(180deg,var(--teal-soft)_0%,#fff_58%)] [inset:0px] [z-index:-1]"
            aria-hidden="true"
          />
          <div className={"\x63ontainer [max-width:var(--max)]"}>
            <div className="crm-product-overview-hero__content max-w-[800px] text-center">
              <span className="feat-tag items-center inline-flex gap-[8px] justify-center uppercase [color:var(--c)] [cursor:default] [font-family:Poppins] [font-size:0.76rem] [font-weight:700] [letter-spacing:0.12em]">
                Producto · IMPULSA CRM
              </span>
              <h1 className="[font-size:clamp(2.25rem,5vw,4.25rem)]">
                Todas las herramientas para{" "}
                <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
                  vender más y mejor
                </span>
                .
              </h1>
              <p className="lead max-w-[700px] [color:var(--text)] [font-size:clamp(1rem,1.35vw,1.18rem)] [line-height:1.7]">
                Embudos, cotizaciones, clientes, automatización y reportería
                para organizar todo el ciclo comercial en un solo CRM, con
                acompañamiento incluido.
              </p>
              <div className="crm-product-overview-hero__actions flex flex-wrap gap-[12px] justify-center">
                <a
                  className="btn btn-primary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600] [@media(max-width:820px)]:justify-center"
                  href="/contacto?producto=crm"
                >
                  Solicita una demo{" "}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
                <a
                  className="btn btn-secondary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600] [@media(max-width:820px)]:justify-center"
                  href="/crm"
                >
                  Volver a IMPULSA CRM
                </a>
              </div>
            </div>
          </div>
        </section>
        <ImportedSectionVisualizaCadaOportunidadDesde />
        <section className="section crm-contact-cta relative text-center [background:var(--grad-dark)] [color:rgb(255,255,255)]">
          <div className={"\x63ontainer max-w-[760px]"}>
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [color:rgb(191,232,227)] [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Conversemos
            </span>
            <h2 className="[font-size:clamp(2rem,4vw,3.4rem)]">
              Descubre cómo IMPULSA CRM puede ordenar tu proceso comercial.
            </h2>
            <p className="max-w-[620px] [color:rgb(214,236,233)] [line-height:1.65]">
              Agenda una demostración enfocada en los desafíos y objetivos de tu
              equipo.
            </p>
            <a
              className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600]"
              href="/contacto?producto=crm"
            >
              Solicitar demostración{" "}
              <svg className="h-[18px] w-[18px]" aria-hidden="true">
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
        id="batBeacon481907846940"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon971099973536"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionVisualizaCadaOportunidadDesde() {
  return (
    <section className="section crm-product-overview-list relative">
      <div
        className={
          "\x63ontainer grid gap-[clamp(56px,9vw,130px)] [max-width:var(--max)]"
        }
      >
        <article className="crm-product-module reveal in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Ciclo comercial
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Visualiza cada oportunidad desde la prospección hasta la
              postventa.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Organiza distintos procesos comerciales, etapas, responsables y
              próximos pasos desde una vista clara del pipeline.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/embudos"
            >
              Conocer Embudos{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de pipeline"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-pipeline items-stretch grid flex-1 grid-cols-[repeat(3,1fr)]">
                <div className="rounded-[14px] flex flex-col gap-[10px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.14)]">
                  <b className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(0.76rem,0.9vw,0.88rem)]">
                    Prospección
                  </b>
                  <span className="rounded-[9px] [background:var(--teal-soft)] [font-size:clamp(0.68rem,0.78vw,0.78rem)] [font-weight:600] [line-height:1.35]">
                    Empresa Andina
                  </span>
                  <span className="rounded-[9px] [background:var(--teal-soft)] [font-size:clamp(0.68rem,0.78vw,0.78rem)] [font-weight:600] [line-height:1.35]">
                    Distribuidora Central
                  </span>
                </div>
                <div className="rounded-[14px] flex flex-col gap-[10px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.14)]">
                  <b className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(0.76rem,0.9vw,0.88rem)]">
                    Propuesta
                  </b>
                  <span className="rounded-[9px] [background:var(--teal-soft)] [font-size:clamp(0.68rem,0.78vw,0.78rem)] [font-weight:600] [line-height:1.35]">
                    Reunión agendada
                  </span>
                </div>
                <div className="rounded-[14px] flex flex-col gap-[10px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.14)]">
                  <b className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(0.76rem,0.9vw,0.88rem)]">
                    Postventa
                  </b>
                  <span className="rounded-[9px] [background:var(--teal-soft)] [font-size:clamp(0.68rem,0.78vw,0.78rem)] [font-weight:600] [line-height:1.35]">
                    Próximo paso: seguimiento
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal crm-product-module--reverse in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Cotizaciones
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Crea propuestas profesionales conectadas con cada oportunidad.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Utiliza productos, precios, descuentos y condiciones comerciales
              dentro del seguimiento completo de la venta.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/cotizaciones"
            >
              Conocer Cotizaciones{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de quote"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-quote rounded-[14px] max-w-[390px] [background:rgb(255,255,255)] [width:100%]">
                <header className="items-center flex gap-[12px] justify-between [border-bottom:1px_solid_var(--gray-100)] [font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.9vw,0.9rem)]">
                  <b>Propuesta comercial</b>
                  <span className="rounded-[999px] [background:var(--teal-soft)] [color:var(--teal-dark)] [font-size:0.72rem] [font-weight:700]">
                    En revisión
                  </span>
                </header>
                <p className="[color:var(--text)] [font-size:clamp(0.72rem,0.82vw,0.8rem)] [line-height:1.7]">
                  Cliente asociado
                </p>
                <div className="items-center flex gap-[12px] justify-between [font-size:clamp(0.7rem,0.84vw,0.8rem)]">
                  <span>Licencias comerciales</span>
                  <strong>USD 2.400</strong>
                </div>
                <div className="items-center flex gap-[12px] justify-between [font-size:clamp(0.7rem,0.84vw,0.8rem)]">
                  <span>Implementación</span>
                  <strong>USD 800</strong>
                </div>
                <footer className="items-center flex gap-[12px] justify-between [border-top:1px_solid_var(--gray-100)] [color:var(--teal-dark)] [font-size:clamp(0.7rem,0.84vw,0.8rem)]">
                  <span>Condición: 10% descuento</span>
                  <b>Total USD 2.880</b>
                </footer>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Clientes y contactos
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Toda la relación con el cliente en una sola vista.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Consulta contactos, oportunidades, tareas, conversaciones,
              llamadas, registros y analítica desde una ficha 360°.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/clientes"
            >
              Conocer Clientes{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de customer"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-customer rounded-[16px] max-w-[400px] [background:rgb(255,255,255)] [width:100%]">
                <header className="items-center flex gap-[12px]">
                  <span className="rounded-[50%] grid h-[46px] place-items-center w-[46px] [background:var(--teal-dark)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-weight:800]">
                    EA
                  </span>
                  <div className="grid gap-[3px]">
                    <b className="[font-family:Poppins,sans-serif] [font-size:clamp(0.86rem,1vw,1rem)]">
                      Empresa Andina
                    </b>
                    <span className="[color:var(--muted)] [font-size:0.75rem]">
                      Ficha 360°
                    </span>
                  </div>
                </header>
                <div className="crm-product-customer__stats grid gap-[8px] grid-cols-[repeat(3,1fr)]">
                  <span className="rounded-[9px] text-center [background:var(--teal-soft)] [font-size:clamp(0.65rem,0.76vw,0.72rem)] [line-height:1.4]">
                    <b className="block [color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:1.05rem]">
                      3
                    </b>{" "}
                    contactos
                  </span>
                  <span className="rounded-[9px] text-center [background:var(--teal-soft)] [font-size:clamp(0.65rem,0.76vw,0.72rem)] [line-height:1.4]">
                    <b className="block [color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:1.05rem]">
                      2
                    </b>{" "}
                    oportunidades
                  </span>
                  <span className="rounded-[9px] text-center [background:var(--teal-soft)] [font-size:clamp(0.65rem,0.76vw,0.72rem)] [line-height:1.4]">
                    <b className="block [color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:1.05rem]">
                      1
                    </b>{" "}
                    actividad
                  </span>
                </div>
                <p className="rounded-[9px] [background:var(--gray-50)] [color:var(--text)] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [line-height:1.5]">
                  <b>Interacción reciente</b>
                  <br />
                  Revisión de propuesta comercial
                </p>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal crm-product-module--reverse in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Productos, precios e inventario
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Una ficha viva para cada producto.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Centraliza precios, listas por cliente, stock por sucursal y
              bodega, archivos, cotizaciones y comportamiento comercial.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/productos"
            >
              Conocer Productos{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de products"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-item rounded-[16px] max-w-[430px] [background:rgb(255,255,255)] [width:100%]">
                <header className="flex gap-[12px] justify-between">
                  <b className="[font-family:Poppins,sans-serif] [font-size:clamp(0.84rem,1vw,0.96rem)]">
                    Equipo industrial X1
                  </b>
                  <span className="[color:var(--muted)] [font-size:0.72rem]">
                    SKU X1-200
                  </span>
                </header>
                <div className="crm-product-item__price rounded-[10px] flex gap-[12px] justify-between [background:var(--teal-soft)] [font-size:clamp(0.76rem,0.88vw,0.84rem)]">
                  <span>Precio general</span>
                  <b className="[color:var(--teal-dark)]">USD 1.250</b>
                </div>
                <div className="crm-product-item__grid grid gap-[8px]">
                  <span className="rounded-[9px] [border:1px_solid_var(--gray-100)] [font-size:clamp(0.63rem,0.76vw,0.7rem)] [line-height:1.4]">
                    Lista cliente
                    <br />
                    <b className="[font-size:clamp(0.7rem,0.82vw,0.78rem)]">
                      USD 1.150
                    </b>
                  </span>
                  <span className="rounded-[9px] [border:1px_solid_var(--gray-100)] [font-size:clamp(0.63rem,0.76vw,0.7rem)] [line-height:1.4]">
                    Sucursal Norte
                    <br />
                    <b className="[font-size:clamp(0.7rem,0.82vw,0.78rem)]">
                      18 unidades
                    </b>
                  </span>
                  <span className="rounded-[9px] [border:1px_solid_var(--gray-100)] [font-size:clamp(0.63rem,0.76vw,0.7rem)] [line-height:1.4]">
                    Bodega Central
                    <br />
                    <b className="[font-size:clamp(0.7rem,0.82vw,0.78rem)]">
                      42 unidades
                    </b>
                  </span>
                </div>
                <footer className="[color:var(--muted)] [font-size:0.73rem]">
                  Cotización reciente asociada
                </footer>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Actividades
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Organiza tareas, reuniones y próximos pasos comerciales.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Mantén cada actividad relacionada con el cliente, la oportunidad y
              el responsable correspondiente.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/actividades"
            >
              Conocer Actividades{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de activities"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-activities content-center grid flex-1 gap-[10px]">
                <div className="items-center rounded-[12px] flex gap-[14px] [background:rgb(255,255,255)] [border-left:4px_solid_var(--teal)]">
                  <time className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.9vw,0.9rem)] [font-weight:800]">
                    09:30
                  </time>
                  <p className="grid gap-[3px] [color:var(--text)] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [line-height:1.3]">
                    <b className="[font-size:clamp(0.78rem,0.9vw,0.9rem)]">
                      Reunión comercial
                    </b>
                    <span>Empresa Andina · Ejecutivo comercial</span>
                  </p>
                </div>
                <div className="items-center rounded-[12px] flex gap-[14px] [background:rgb(255,255,255)] [border-left:4px_solid_var(--teal)]">
                  <time className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.9vw,0.9rem)] [font-weight:800]">
                    12:00
                  </time>
                  <p className="grid gap-[3px] [color:var(--text)] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [line-height:1.3]">
                    <b className="[font-size:clamp(0.78rem,0.9vw,0.9rem)]">
                      Enviar cotización
                    </b>
                    <span>Oportunidad: Proyecto Norte</span>
                  </p>
                </div>
                <div className="items-center rounded-[12px] flex gap-[14px] [background:rgb(255,255,255)] [border-left:4px_solid_var(--teal)]">
                  <time className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.9vw,0.9rem)] [font-weight:800]">
                    16:30
                  </time>
                  <p className="grid gap-[3px] [color:var(--text)] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [line-height:1.3]">
                    <b className="[font-size:clamp(0.78rem,0.9vw,0.9rem)]">
                      Seguimiento
                    </b>
                    <span>Cliente asociado</span>
                  </p>
                </div>
                <aside className="rounded-[10px] [background:var(--teal-dark)] [color:rgb(255,255,255)] [font-size:clamp(0.72rem,0.84vw,0.82rem)] [font-weight:700]">
                  Próximo paso: confirmar propuesta
                </aside>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal crm-product-module--reverse in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Minutas y terreno
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Registra reuniones y visitas desde el lugar donde ocurren.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Conserva acuerdos, formularios, ubicación y próximos pasos
              relacionados con cada cliente y oportunidad.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/minutas-visita-terreno"
            >
              Conocer Minutas y visitas{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de minutes-field-visits"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-minutes-field content-center grid flex-1 gap-[12px]">
                <article className="items-center rounded-[12px] grid gap-[8px] grid-cols-[1.2fr_0.8fr] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.16)]">
                  <b className="[font-family:Poppins,sans-serif] [font-size:clamp(0.82rem,1vw,0.96rem)]">
                    Minuta de reunión
                  </b>
                  <span className="[color:var(--teal-dark)] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [font-weight:700]">
                    3 acuerdos
                  </span>
                  <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [grid-column:1/-1]">
                    Próxima acción definida
                  </small>
                </article>
                <article className="items-center rounded-[12px] grid gap-[8px] grid-cols-[1.2fr_0.8fr] [background:var(--teal-soft)] [border:1px_solid_rgba(5,139,138,0.16)]">
                  <b className="[font-family:Poppins,sans-serif] [font-size:clamp(0.82rem,1vw,0.96rem)]">
                    Visita a terreno
                  </b>
                  <span className="[color:var(--teal-dark)] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [font-weight:700]">
                    Formulario completado
                  </span>
                  <small className="[color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [grid-column:1/-1]">
                    Ubicación registrada
                  </small>
                </article>
                <footer className="text-center [color:var(--muted)] [font-size:0.7rem]">
                  Datos ilustrativos
                </footer>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Roles y visibilidad
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Entrega a cada persona la información que necesita.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Configura vistas, carteras, módulos y acciones para gerencias,
              jefaturas y ejecutivos según su responsabilidad.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/jerarquia"
            >
              Conocer Roles y jerarquías{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de roles"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-roles content-center grid flex-1 gap-[12px]">
                <div className="items-center rounded-[13px] flex gap-[14px] justify-between [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)]">
                  <b className="[font-family:Poppins,sans-serif] [font-size:clamp(0.84rem,1vw,0.98rem)]">
                    Gerencia
                  </b>
                  <span className="[color:var(--muted)] [font-size:clamp(0.7rem,0.82vw,0.8rem)]">
                    Visión consolidada
                  </span>
                </div>
                <div className="items-center rounded-[13px] flex gap-[14px] justify-between [background:var(--teal-soft)] [border:1px_solid_rgba(5,139,138,0.15)]">
                  <b className="[font-family:Poppins,sans-serif] [font-size:clamp(0.84rem,1vw,0.98rem)]">
                    Jefatura
                  </b>
                  <span className="[color:var(--muted)] [font-size:clamp(0.7rem,0.82vw,0.8rem)]">
                    Equipo y carteras
                  </span>
                </div>
                <div className="items-center rounded-[13px] flex gap-[14px] justify-between [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)]">
                  <b className="[font-family:Poppins,sans-serif] [font-size:clamp(0.84rem,1vw,0.98rem)]">
                    Ejecutivo
                  </b>
                  <span className="[color:var(--muted)] [font-size:clamp(0.7rem,0.82vw,0.8rem)]">
                    Oportunidades asignadas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal crm-product-module--reverse in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Automatizaciones
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Reduce tareas repetitivas y mantén el proceso en movimiento.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Crea recordatorios, tareas, comunicaciones y movimientos
              comerciales mediante reglas configuradas para tu operación.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/automatizaciones"
            >
              Conocer Automatizaciones{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de automation"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-flow grid flex-1 gap-[12px] place-content-center">
                <div className="rounded-[14px] grid gap-[8px] min-w-[min(100%,370px)] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)]">
                  <span className="uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.72rem] [font-weight:800] [letter-spacing:0.08em]">
                    Cuando
                  </span>
                  <b className="[font-size:clamp(0.8rem,0.98vw,0.94rem)]">
                    Cotización vence en 3 días
                  </b>
                </div>
                <i className="not-italic text-center [color:var(--teal)] [font-size:1.4rem]">
                  ↓
                </i>
                <div className="rounded-[14px] grid gap-[8px] min-w-[min(100%,370px)] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)]">
                  <span className="uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.72rem] [font-weight:800] [letter-spacing:0.08em]">
                    Entonces
                  </span>
                  <b className="[font-size:clamp(0.8rem,0.98vw,0.94rem)]">
                    Avisar al ejecutivo
                  </b>
                  <b className="[font-size:clamp(0.8rem,0.98vw,0.94rem)]">
                    Crear tarea
                  </b>
                </div>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Integraciones
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Conéctate a más de 2.000 aplicaciones.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Conecta IMPULSA CRM con aplicaciones y procesos externos mediante
              Zapier, Make, API e integraciones desarrolladas según alcance.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/integraciones"
            >
              Conocer Integraciones{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de integrations"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-integrations content-center grid flex-1 gap-[16px] justify-items-center text-center">
                <b className="rounded-[50%] grid h-[90px] place-items-center w-[90px] [background:var(--teal-dark)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:0.95rem] [line-height:1.25]">
                  IMPULSA
                  <br />
                  CRM
                </b>
                <div className="flex flex-wrap gap-[9px] justify-center">
                  <span className="rounded-[999px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [font-weight:700]">
                    Zapier
                  </span>
                  <span className="rounded-[999px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [font-weight:700]">
                    Make
                  </span>
                  <span className="rounded-[999px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [font-weight:700]">
                    Google
                  </span>
                  <span className="rounded-[999px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [font-weight:700]">
                    Microsoft
                  </span>
                  <span className="rounded-[999px] [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.7rem,0.82vw,0.8rem)] [font-weight:700]">
                    API
                  </span>
                </div>
                <small className="max-w-[400px] [color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [line-height:1.45]">
                  La disponibilidad de conectores, acciones y plataformas
                  depende de las capacidades y planes utilizados.
                </small>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal crm-product-module--reverse in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Reportería
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Comprende todo el ciclo comercial mediante datos centralizados.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Analiza prospectos, oportunidades, cotizaciones, actividades,
              clientes y resultados desde indicadores segmentados.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/reportes"
            >
              Conocer Reportería{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de reports"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="grid flex-1 gap-[16px] grid-rows-[auto_auto_1fr]">
                <div className="crm-product-filters flex flex-wrap gap-[8px]">
                  <span className="rounded-[8px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [font-size:0.72rem]">
                    Periodo
                  </span>
                  <span className="rounded-[8px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [font-size:0.72rem]">
                    Equipo comercial
                  </span>
                  <span className="rounded-[8px] [background:rgb(255,255,255)] [border:1px_solid_var(--gray-100)] [font-size:0.72rem]">
                    Embudo
                  </span>
                </div>
                <div className="crm-product-indicators grid grid-cols-[repeat(3,1fr)]">
                  <span className="rounded-[10px] text-center [background:rgb(255,255,255)] [font-size:clamp(0.64rem,0.76vw,0.7rem)] [line-height:1.4]">
                    <b className="block [color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(1rem,1.5vw,1.35rem)]">
                      48
                    </b>{" "}
                    oportunidades
                  </span>
                  <span className="rounded-[10px] text-center [background:rgb(255,255,255)] [font-size:clamp(0.64rem,0.76vw,0.7rem)] [line-height:1.4]">
                    <b className="block [color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(1rem,1.5vw,1.35rem)]">
                      16
                    </b>{" "}
                    cotizaciones
                  </span>
                  <span className="rounded-[10px] text-center [background:rgb(255,255,255)] [font-size:clamp(0.64rem,0.76vw,0.7rem)] [line-height:1.4]">
                    <b className="block [color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:clamp(1rem,1.5vw,1.35rem)]">
                      9
                    </b>{" "}
                    cierres
                  </span>
                </div>
                <div className="crm-product-chart items-end rounded-[12px] flex gap-[12px] [background:rgb(255,255,255)]">
                  <i className="flex-1 [background:linear-gradient(to_top,var(--teal-dark),var(--teal-bright))] [border-radius:6px_6px_0px_0px] [height:40%]" />
                  <i className="flex-1 h-[63%] [background:linear-gradient(to_top,var(--teal-dark),var(--teal-bright))] [border-radius:6px_6px_0px_0px]" />
                  <i className="flex-1 h-[53%] [background:linear-gradient(to_top,var(--teal-dark),var(--teal-bright))] [border-radius:6px_6px_0px_0px]" />
                  <i className="flex-1 h-[82%] [background:linear-gradient(to_top,var(--teal-dark),var(--teal-bright))] [border-radius:6px_6px_0px_0px]" />
                  <i className="flex-1 h-[70%] [background:linear-gradient(to_top,var(--teal-dark),var(--teal-bright))] [border-radius:6px_6px_0px_0px]" />
                </div>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Personalización
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Configura el CRM alrededor de la forma en que trabaja tu empresa.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Adapta campos, módulos, embudos, datos obligatorios y documentos
              comerciales al flujo real de tu equipo.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/crm/personalizacion"
            >
              Conocer Personalización{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de customization"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-settings content-center grid flex-1 gap-[10px]">
                <label className="rounded-[10px] flex gap-[12px] justify-between [background:rgb(255,255,255)] [font-size:clamp(0.7rem,0.82vw,0.8rem)]">
                  Módulo visible{" "}
                  <b className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:inherit]">
                    Oportunidades
                  </b>
                </label>
                <label className="rounded-[10px] flex gap-[12px] justify-between [background:rgb(255,255,255)] [font-size:clamp(0.7rem,0.82vw,0.8rem)]">
                  Campo personalizado{" "}
                  <b className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:inherit]">
                    Tipo de proyecto
                  </b>
                </label>
                <label className="rounded-[10px] flex gap-[12px] justify-between [background:rgb(255,255,255)] [font-size:clamp(0.7rem,0.82vw,0.8rem)]">
                  Dato obligatorio{" "}
                  <b className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:inherit]">
                    Presupuesto estimado
                  </b>
                </label>
                <label className="rounded-[10px] flex gap-[12px] justify-between [background:rgb(255,255,255)] [font-size:clamp(0.7rem,0.82vw,0.8rem)]">
                  Vista para jefatura{" "}
                  <b className="[color:var(--teal-dark)] [font-family:Poppins,sans-serif] [font-size:inherit]">
                    Activa
                  </b>
                </label>
              </div>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal crm-product-module--reverse in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Servicio y acompañamiento
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Implementamos el CRM junto con tu equipo.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Levantamos el proceso, configuramos la plataforma, apoyamos la
              migración, capacitamos y acompañamos la adopción.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/metodologia"
            >
              Conocer nuestra metodología{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de service"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <ol className="crm-product-service content-center grid list-none">
                <li className="grid gap-[9px] justify-items-center text-center [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:700] [line-height:1.35]">
                  <b className="rounded-[50%] grid place-items-center [background:var(--teal-dark)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem]">
                    1
                  </b>
                  <span>Levantamiento</span>
                </li>
                <li className="grid gap-[9px] justify-items-center text-center [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:700] [line-height:1.35]">
                  <b className="rounded-[50%] grid place-items-center [background:var(--teal-dark)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem]">
                    2
                  </b>
                  <span>Configuración</span>
                </li>
                <li className="grid gap-[9px] justify-items-center text-center [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:700] [line-height:1.35]">
                  <b className="rounded-[50%] grid place-items-center [background:var(--teal-dark)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem]">
                    3
                  </b>
                  <span>Capacitación</span>
                </li>
                <li className="grid gap-[9px] justify-items-center text-center [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:700] [line-height:1.35]">
                  <b className="rounded-[50%] grid place-items-center [background:var(--teal-dark)] [color:rgb(255,255,255)] [font-family:Poppins,sans-serif] [font-size:1rem]">
                    4
                  </b>
                  <span>Acompañamiento</span>
                </li>
              </ol>
            </div>
          </div>
        </article>
        <article className="crm-product-module reveal in items-center grid">
          <div className="crm-product-module__content">
            <span className="crm-product-module__eyebrow block uppercase [color:var(--teal)] [font-family:Poppins,sans-serif] [font-size:0.76rem] [font-weight:800] [letter-spacing:0.11em]">
              Complementos
            </span>
            <h2 className="[font-size:clamp(1.7rem,2.65vw,2.7rem)]">
              Amplía IMPULSA CRM con capacidades para procesos específicos.
            </h2>
            <p className="[color:var(--text)] [font-size:clamp(1rem,1.2vw,1.12rem)] [line-height:1.7]">
              Incorpora soluciones complementarias para agendamiento, E-Commerce
              CRM, telefonía, videollamadas e integración con ERP.
            </p>
            <a
              className={
                "crm-product-module__link items-center gap-[8px] [font-family:Poppins,sans-serif] [font-size:0.92rem] [font-weight:700] [&:focus-visible]:[outline:3px_solid_var(--teal)] [&:focus-visible]:[outline-offset:5px]"
              }
              href="/complementos"
            >
              Explorar Complementos{" "}
              <span className="[font-size:1.2em]" aria-hidden="true">
                →
              </span>
            </a>
          </div>
          <div className="crm-product-module__visual">
            <div
              className="crm-product-visual rounded-[24px] flex flex-col gap-[18px] [background:linear-gradient(145deg,rgb(248,255,254),rgb(232,246,243))] [border:1px_solid_color-mix(in_srgb,var(--teal)_18%,#fff)] [color:var(--text-dark)] [overflow:hidden]"
              role="img"
              aria-label="Representación ilustrativa de complements"
            >
              <div className="crm-product-visual__top items-center flex gap-[12px] justify-between [border-bottom:1px_solid_rgba(5,139,138,0.16)] [font-family:Poppins,sans-serif] [font-size:clamp(0.72rem,0.9vw,0.86rem)] [font-weight:800]">
                <span>IMPULSA CRM</span>
                <small className="[color:var(--muted)] [font-family:inherit] [font-size:clamp(0.65rem,0.75vw,0.72rem)] [font-weight:600]">
                  Datos ilustrativos
                </small>
              </div>
              <div className="crm-product-complements content-center grid flex-1 gap-[18px]">
                <header className="items-center flex gap-[12px] justify-center text-center [font-family:Poppins,sans-serif] [font-size:clamp(0.78rem,0.98vw,0.98rem)]">
                  <b>IMPULSA CRM</b>
                  <span className="[color:var(--teal)] [font-size:1.4rem]">
                    +
                  </span>
                  <b>Complementos especializados</b>
                </header>
                <div className="grid gap-[10px]">
                  <span className="rounded-[11px] grid min-h-[68px] place-items-center text-center [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)] [font-size:clamp(0.68rem,0.82vw,0.8rem)] [font-weight:700] [line-height:1.35]">
                    Agendamiento de citas
                  </span>
                  <span className="rounded-[11px] grid min-h-[68px] place-items-center text-center [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)] [font-size:clamp(0.68rem,0.82vw,0.8rem)] [font-weight:700] [line-height:1.35]">
                    E-Commerce CRM
                  </span>
                  <span className="rounded-[11px] grid min-h-[68px] place-items-center text-center [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)] [font-size:clamp(0.68rem,0.82vw,0.8rem)] [font-weight:700] [line-height:1.35]">
                    Telefonía CRM
                  </span>
                  <span className="rounded-[11px] grid min-h-[68px] place-items-center text-center [background:rgb(255,255,255)] [border:1px_solid_rgba(5,139,138,0.15)] [font-size:clamp(0.68rem,0.82vw,0.8rem)] [font-weight:700] [line-height:1.35]">
                    Videollamada CRM
                  </span>
                  <span className="rounded-[11px] grid min-h-[68px] place-items-center text-center [background:var(--teal-soft)] [border:1px_solid_rgba(5,139,138,0.15)] [font-size:clamp(0.68rem,0.82vw,0.8rem)] [font-weight:700] [line-height:1.35]">
                    Integración ERP-CRM
                  </span>
                </div>
                <small className="text-center [color:var(--muted)] [font-size:clamp(0.65rem,0.75vw,0.72rem)]">
                  Disponibles según configuración y alcance contratado.
                </small>
              </div>
            </div>
          </div>
        </article>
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e32-cc50-7b5f-acbd-c8c141e372cf"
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
