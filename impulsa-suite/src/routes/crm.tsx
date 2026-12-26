import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/crm.css?raw";

export const Route = createFileRoute("/crm")({
  head: () => ({
    meta: [
      {
        title:
          "IMPULSA CRM · Optimiza tu gestión comercial y potencia tus ventas",
      },
      {
        name: "description",
        content:
          "IMPULSA CRM · Optimiza tu gestión comercial y potencia tus ventas",
      },
      {
        property: "og:title",
        content:
          "IMPULSA CRM · Optimiza tu gestión comercial y potencia tus ventas",
      },
      {
        property: "og:description",
        content:
          "IMPULSA CRM · Optimiza tu gestión comercial y potencia tus ventas",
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
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileMenuOpen(false);
            setOpenMenu0(null);
            mobileMenuButton.current?.focus();
          }
        }}
        id="nav"
        data-site-import-scroll-header={
          '{"desktop":{"added":["scrolled"],"removed":[],"threshold":648},"mobile":{"added":["scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="nav-inner">
          <a aria-label="IMPULSA CRM" href="#">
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
            <a className="active" aria-current="page" href="#">
              CRM
            </a>
            <a href="/crm/producto">Producto</a>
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
                data-site-import-responsive="741"
              >
                <div className="solutions-menu__column">
                  <p>Plataforma</p>
                  <a
                    className="solutions-menu__item is-active"
                    aria-current="page"
                    href="#"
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
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e21-2716-7d2c-8da6-b26b2a778e17"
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
      <ImportedHeaderOptimizaTuGestiN />
      <ImportedSection500EmpresasEn12 />
      <ImportedSectionDigitalizaUnaOTodas />
      <ImportedSectionTodoElCicloComercial />
      <ImportedSectionNoSoloTienesAlta />
      <ImportedSectionMSVentasMejor />
      <ImportedSectionMSControlComercial />
      <section className="section crm-contact-cta relative text-center">
        <div className={"\x63ontainer max-w-[760px]"}>
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Conversemos
          </span>
          <h2>Conoce cómo IMPULSA CRM puede adaptarse a tu operación.</h2>
          <p className="max-w-[620px] [line-height:1.65]">
            Agenda una demostración enfocada en los procesos de tu equipo
            comercial.
          </p>
          <a
            className="btn btn-primary btn-lg items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:1.04rem] [font-weight:600]"
            href="/contacto?producto=crm"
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
        id="batBeacon846089047735"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon323884194312"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedHeaderOptimizaTuGestiN() {
  return (
    <header className="hero sac-hero relative [overflow:hidden]">
      <div className="hero-bg absolute [inset:0px] [z-index:-2]" />
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="sac-hero-grid items-center grid relative [z-index:1]">
          <div className="reveal in">
            <span className="pill items-center rounded-[999px] inline-flex gap-[9px] [backdrop-filter:blur(8px)] [border:1px_solid_var(--teal-light)] [font-size:0.84rem] [font-weight:600]">
              <span className="dot dot-globe rounded-[50%] grid h-[20px] place-items-center w-[20px] [font-size:0.7rem]">
                <svg
                  className="[stroke:var(--teal)] [stroke-width:2]"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 16l6-6 4 3 6-7M16 6h4v4" />
                </svg>
              </span>{" "}
              CRM Comercial · Fuerza de Venta
            </span>
            <h1 className="[font-size:clamp(2.2rem,4.6vw,3.4rem)]">
              Optimiza tu gestión comercial y{" "}
              <span
                className={
                  "\x67radient-text [-webkit-text-fill-color:transparent]"
                }
              >
                potencia tus ventas
              </span>
              .
            </h1>
            <p className="lead max-w-[540px] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
              Gestiona tus ventas con embudos intuitivos, lleva un registro
              detallado de clientes, organiza tu inventario y accede a reportes
              personalizados. Y lo mejor: te asesoramos en todo el proceso.{" "}
              <svg className="mic [flex-shrink:0] [stroke:var(--c)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2] [vertical-align:-2px]">
                <use {...({ href: "#i-rocket" } as any)} />
              </svg>
            </p>
            <div className="hero-ctas items-stretch flex flex-wrap gap-[14px]">
              <a
                className="btn btn-primary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600]"
                href="/contacto?producto=crm"
              >
                Solicitar demo{" "}
                <svg className="ico-sm">
                  <use {...({ href: "#i-arrow" } as any)} />
                </svg>
              </a>
              <div className="greview items-center rounded-[14px] inline-flex gap-[12px] h-[54px] [border:1px_solid_var(--gray-200)]">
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
                    <b className="[font-family:Poppins] [font-size:1.05rem] [font-weight:800]">
                      4.8
                    </b>{" "}
                    <span className="stars inline-flex [font-size:0.9rem] [gap:1px] [letter-spacing:1px]">
                      ★★★★★
                    </span>
                  </span>
                  <small className="[font-size:0.76rem]">Google Reviews</small>
                </span>
              </div>
            </div>
          </div>
          <div className="hero-visual reveal in relative">
            <div
              className="feat-visual"
              style={{ "--c": "var(--teal)" } as CSSProperties}
              data-site-import-responsive="145"
            >
              <div
                className="fmock fmock--ops relative [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1] [@media(max-width:767px)]:block! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:[width:440px]! [@media(max-width:767px)]:[zoom:0.813636]!"
                data-crm-pipeline-demo=""
                data-site-import-responsive="146"
              >
                <div className="fbar items-center flex gap-[10px] [border-bottom:1px_solid_var(--gray-100)]">
                  <div className="d flex gap-[6px]">
                    <i className="rounded-[50%] h-[10px] w-[10px]" />
                    <i className="rounded-[50%] h-[10px] w-[10px]" />
                    <i className="rounded-[50%] h-[10px] w-[10px]" />
                  </div>
                  <div className="u items-center rounded-[8px] flex flex-1 gap-[7px] max-w-[250px] [border:1px_solid_var(--gray-200)] [font-family:Roboto] [font-size:0.72rem]">
                    <img
                      className="cfav [vertical-align:-3px]"
                      width={200}
                      height={46}
                      src="/site-assets/faac205b258e3e76.png"
                      alt="IMPULSA CRM"
                    />{" "}
                    IMPULSA CRM · Operación comercial
                  </div>
                </div>
                <div className="fbody relative [height:auto] [min-width:0px] [overflow:hidden]">
                  <div className="sac-kpis flex gap-[8px]">
                    <div className="sac-kpi hl rounded-[8px] flex flex-1 flex-col [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                      <b className="[font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                        $48,2M
                      </b>
                      <span className="uppercase whitespace-nowrap [letter-spacing:0.04em]">
                        Pipeline
                      </span>
                    </div>
                    <div className="sac-kpi rounded-[8px] flex flex-1 flex-col [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                      <b className="[font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                        +38%
                      </b>
                      <span className="uppercase whitespace-nowrap [letter-spacing:0.04em]">
                        Leads mes
                      </span>
                    </div>
                    <div className="sac-kpi rounded-[8px] flex flex-1 flex-col [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                      <b className="[font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                        24
                      </b>
                      <span className="uppercase whitespace-nowrap [letter-spacing:0.04em]">
                        Por cerrar
                      </span>
                    </div>
                    <div className="sac-kpi hl rounded-[8px] flex flex-1 flex-col [border:1px_solid_var(--gray-100)] [line-height:1.25]">
                      <b className="[font-family:Poppins] [font-size:0.8rem] [font-weight:800]">
                        32%
                      </b>
                      <span className="uppercase whitespace-nowrap [letter-spacing:0.04em]">
                        Cierre
                      </span>
                    </div>
                  </div>
                  <div className="grid gap-[8px] grid-cols-[repeat(4,1fr)] [height:100%] [min-width:0px]">
                    <div className="crm-col rounded-[9px] [border:1px_solid_var(--gray-100)] [min-width:0px]">
                      <div className="h items-center flex justify-between uppercase [font-family:Poppins] [font-size:0.56rem] [font-weight:700] [letter-spacing:0.02em]">
                        Prospecto{" "}
                        <b className="rounded-[999px] [font-size:0.5rem]">8</b>
                      </div>
                      <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                        <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                          Constructora Andes
                        </div>
                        <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                          $4,2M
                        </div>
                        <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                          <i
                            className="block [height:100%]"
                            style={{ width: "30%" }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="crm-col rounded-[9px] [border:1px_solid_var(--gray-100)] [min-width:0px]">
                      <div className="h items-center flex justify-between uppercase [font-family:Poppins] [font-size:0.56rem] [font-weight:700] [letter-spacing:0.02em]">
                        Cotización{" "}
                        <b className="rounded-[999px] [font-size:0.5rem]">5</b>
                      </div>
                    </div>
                    <div className="crm-col rounded-[9px] [border:1px_solid_var(--gray-100)] [min-width:0px]">
                      <div className="h items-center flex justify-between uppercase [font-family:Poppins] [font-size:0.56rem] [font-weight:700] [letter-spacing:0.02em]">
                        Negociación{" "}
                        <b className="rounded-[999px] [font-size:0.5rem]">6</b>
                      </div>
                      <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                        <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                          Clínica Norte
                        </div>
                        <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                          $6,8M
                        </div>
                        <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                          <i
                            className="block [height:100%]"
                            style={{ width: "78%" }}
                          />
                        </div>
                      </div>
                      <div className="crm-card hl crm-demo-card rounded-[7px] relative [border:1px_solid_var(--gray-100)] [border-color:color-mix(in_srgb,var(--c)_35%,var(--gray-100))]! [z-index:2]">
                        <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                          Minera Atacama
                        </div>
                        <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                          $12,5M
                        </div>
                        <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                          <i
                            className="block [height:100%]"
                            style={{ width: "64%" }}
                          />
                        </div>
                        <div className="crm-next text-ellipsis whitespace-nowrap [border-top:1px_dashed_var(--gray-200)] [font-size:0.48rem] [overflow:hidden]">
                          Próx.: llamada 10:00
                        </div>
                      </div>
                    </div>
                    <div className="crm-col rounded-[9px] [border:1px_solid_var(--gray-100)] [min-width:0px]">
                      <div className="h items-center flex justify-between uppercase [font-family:Poppins] [font-size:0.56rem] [font-weight:700] [letter-spacing:0.02em]">
                        Ganado{" "}
                        <b className="rounded-[999px] [font-size:0.5rem]">11</b>
                      </div>
                      <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                        <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                          AgroExport
                        </div>
                        <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                          ✓ $9,1M
                        </div>
                        <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                          <i
                            className="block [height:100%]"
                            style={{ width: "100%" }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hero-ops-row grid gap-[8px] [min-width:0px]">
                    <div className="hero-quote rounded-[9px] [border:1px_solid_var(--gray-100)] [min-width:0px]">
                      <div className="hero-quote-h items-center flex gap-[6px] justify-between [font-family:Poppins] [font-size:0.56rem] [font-weight:700]">
                        <span>Cotización #1048</span>
                        <span className="hero-quote-tag rounded-[999px] uppercase whitespace-nowrap [font-size:0.44rem] [font-weight:700] [letter-spacing:0.03em]">
                          Enviada
                        </span>
                      </div>
                      <ul className="hero-quote-list flex flex-col gap-[4px] list-none">
                        <li className="items-center flex gap-[5px] [font-size:0.48rem] [line-height:1.3]">
                          <svg className="[flex-shrink:0] [stroke:var(--teal)] [stroke-width:2.2]">
                            <use {...({ href: "#i-box" } as any)} />
                          </svg>
                          12 productos · Stock disponible
                        </li>
                        <li className="items-center flex gap-[5px] [font-size:0.48rem] [line-height:1.3]">
                          <svg className="[flex-shrink:0] [stroke:var(--teal)] [stroke-width:2.2]">
                            <use {...({ href: "#i-tag" } as any)} />
                          </svg>
                          Lista de precio B2B
                        </li>
                        <li className="items-center flex gap-[5px] [font-size:0.48rem] [line-height:1.3]">
                          <svg className="[flex-shrink:0] [stroke:var(--teal)] [stroke-width:2.2]">
                            <use {...({ href: "#i-check" } as any)} />
                          </svg>
                          Vista por cliente
                        </li>
                      </ul>
                      <div className="hero-quote-total items-baseline flex justify-between [border-top:1px_solid_var(--gray-100)] [font-family:Poppins]">
                        <span className="uppercase [font-size:0.46rem] [letter-spacing:0.03em]">
                          Total
                        </span>
                        <b className="[font-size:0.66rem] [font-weight:800]">
                          $8.450.000
                        </b>
                      </div>
                    </div>
                    <div className="hero-ai rounded-[9px] [border:1px_solid_var(--gray-100)] [min-width:0px]">
                      <div className="hero-ai-h items-center flex gap-[5px] [font-family:Poppins] [font-size:0.56rem] [font-weight:700]">
                        <svg className="[flex-shrink:0] [stroke:var(--teal)] [stroke-width:2]">
                          <use {...({ href: "#i-sparkle" } as any)} />
                        </svg>
                        Automatización + IA
                      </div>
                      <ul className="hero-ai-list flex flex-col gap-[5px] list-none">
                        <li className="[font-size:0.48rem] [line-height:1.35]">
                          IA resumió llamada
                        </li>
                        <li
                          className="[font-size:0.48rem] [line-height:1.35] [@media(prefers-reduced-motion:no-preference)]:[animation:360ms_ease-out_160ms_1_normal_backwards_running_crm-follow-up-highlight]"
                          data-crm-follow-up=""
                        >
                          Seguimiento creado automáticamente
                        </li>
                        <li className="[font-size:0.48rem] [line-height:1.35]">
                          Alerta a jefatura: 30 días sin actividad
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="fchip items-center rounded-[14px] flex gap-[11px] absolute [border:1px_solid_var(--gray-100)]"
                style={{ top: "-9%", right: "6%", zIndex: "6" }}
              >
                <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [flex-shrink:0]">
                  <svg className="[stroke:currentcolor] [stroke-width:2.2]">
                    <use {...({ href: "#i-chart" } as any)} />
                  </svg>
                </div>
                <div>
                  <div className="k [font-family:Poppins] [font-size:1.05rem] [font-weight:800] [line-height:1]">
                    +27%
                  </div>
                  <div className="l [font-size:0.64rem]">ventas con CRM</div>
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
      className="clients-partners [overflow:hidden]"
      aria-labelledby="clients-partners-title"
    >
      <div className="clients-partners__container max-w-[1180px]">
        <div className="clients-partners__heading max-w-[720px] text-center">
          <h2 id="clients-partners-title">
            <span className="[-webkit-text-fill-color:transparent]">
              +500 empresas en 12 países
            </span>{" "}
            confían en IMPULSA Suite.
          </h2>
          <p className="max-w-[620px] [line-height:1.7]">
            Desde grandes corporaciones hasta pymes en crecimiento.
          </p>
          <p className="clients-partners__experience max-w-[620px] [font-weight:600] [line-height:1.5]">
            Más de 9 años acompañando a empresas en Latinoamérica.
          </p>
        </div>
      </div>
      <div
        className="clients-partners__marquee relative [mask-image:linear-gradient(90deg,transparent,rgb(0,0,0)_8%,rgb(0,0,0)_92%,transparent)]"
        aria-label="Empresas que confían en IMPULSA Suite"
      >
        <div className="clients-partners__row items-center flex [gap:0px] [width:max-content]">
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt="DICOM"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt="Satarem"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt="Tumi"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt="Kubos"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt="Fundación Educa"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt="DAFO Vehicle"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt="Ciprecon"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt=""
            />
          </div>
        </div>
        <div className="clients-partners__row clients-partners__row--reverse items-center flex [gap:0px] [width:max-content]">
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt="Inovatec 3D"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt="Wefuel"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt="CES"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt="OsteoPerú"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt="Figarantías"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]">
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt="Alvic"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex justify-center relative [flex-shrink:0] [transition:transform_0.25s]"
            aria-hidden="true"
          >
            <span
              className="left-[2px] absolute [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)] [font-size:1.05rem] [line-height:1] [top:0px] [z-index:1]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="[transition:filter_0.25s,opacity_0.25s]"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="clients-partners__container max-w-[1180px]">
        <div className="clients-partners__partners [border-top:1px_solid_rgb(224,232,232)]">
          <p className="text-center uppercase [font:600_0.78rem_Poppins,sans-serif] [letter-spacing:0.12em]">
            Aliados estratégicos
          </p>
          <div className="clients-partners__partner-row items-center flex flex-wrap justify-center">
            <img
              className="clients-partners__partner-logo mix-blend-multiply [transition:opacity_0.25s,transform_0.25s]"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="clients-partners__partner-logo [transition:opacity_0.25s,transform_0.25s]"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div className="clients-partners__meta items-center flex gap-[9px] [transition:opacity_0.25s,transform_0.25s]">
              <img
                width={150}
                height={150}
                src="/site-assets/9516a0e97978bd72.png"
                alt="Meta"
                data-site-import-svg-default-fit="contain"
              />
              <span className="flex flex-col [line-height:1.05]">
                <strong className="[font:800_0.98rem_Poppins,sans-serif]">
                  Meta
                </strong>
                <small className="block [font-size:0.66rem]">
                  Business Partner
                </small>
              </span>
            </div>
            <img
              className="clients-partners__partner-logo [transition:opacity_0.25s,transform_0.25s]"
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

function ImportedSectionDigitalizaUnaOTodas() {
  return (
    <section
      className="section section-tight qsol relative"
      style={{ background: "var(--gray-50)" }}
    >
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            ¿Qué soluciona IMPULSA CRM?
          </span>
          <h2>
            Digitaliza una o todas las partes de tu{" "}
            <span
              className={
                "\x67radient-text [-webkit-text-fill-color:transparent]"
              }
            >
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
                "https://www.youtube-nocookie.com/embed/evuK8sXN4Jc?rel=0&playsinline=1"
              }
              title="Presentación de IMPULSA CRM"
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
                <svg className="relative [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_0.35s] [z-index:1]">
                  <use {...({ href: "#i-target" } as any)} />
                </svg>
              </div>
              <h3>Prospección</h3>
              <p className="[font-size:0.94rem]">
                Centraliza todos tus leads y conviértelos en negocios.
              </p>
            </div>
            <div
              className={
                "mod-card reveal in flex flex-[0_1_300px] flex-col [cursor:default] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center"
              }
            >
              <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
                <svg className="relative [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_0.35s] [z-index:1]">
                  <use {...({ href: "#i-dollar" } as any)} />
                </svg>
              </div>
              <h3>Ventas</h3>
              <p className="[font-size:0.94rem]">
                Crea cotizaciones y propuestas, con previsión de tus ventas.
              </p>
            </div>
            <div
              className={
                "mod-card reveal in flex flex-[0_1_300px] flex-col [cursor:default] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center"
              }
            >
              <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
                <svg className="relative [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_0.35s] [z-index:1]">
                  <use {...({ href: "#i-headset" } as any)} />
                </svg>
              </div>
              <h3>Postventa</h3>
              <p className="[font-size:0.94rem]">
                No todo termina con la venta: logra la satisfacción del cliente.
              </p>
            </div>
            <div
              className={
                "mod-card reveal in flex flex-[0_1_300px] flex-col [cursor:default] [overflow:hidden] [&:focus-visible]:[outline:2px_solid_var(--teal)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center"
              }
            >
              <div className="mod-img rounded-[16px] grid h-[58px] place-items-center w-[58px] [overflow:hidden]">
                <svg className="relative [stroke:rgb(255,255,255)] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.7] [transition:transform_0.35s] [z-index:1]">
                  <use {...({ href: "#i-chart" } as any)} />
                </svg>
              </div>
              <h3>Analítica</h3>
              <p className="[font-size:0.94rem]">
                Mide tus acciones comerciales y crea estrategias para crecer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTodoElCicloComercial() {
  return (
    <section className="section section-tight relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            Principales soluciones
          </span>
          <h2>
            Todo el{" "}
            <span
              className={
                "\x67radient-text [-webkit-text-fill-color:transparent]"
              }
            >
              ciclo comercial
            </span>{" "}
            digitalizado en un solo CRM.
          </h2>
          <p className="lead max-w-[620px] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Te ayudamos con tecnología y servicio a digitalizar una o todas las
            partes de tu ciclo comercial.
          </p>
        </div>
        <div
          className="sf-grid [@media(max-width:560px)]:[overflow-x:auto] [@media(max-width:560px)]:[scroll-snap-type:x_mandatory] [@media(max-width:560px)]:[scrollbar-width:none]"
          id="sfGrid"
        >
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-rocket" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Embudos de prospección, venta y postventa
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-dollar" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Cotizaciones y propuestas profesionales en PDF
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-bolt" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Calendario de tareas con notificaciones
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-kanban" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Visualización jerárquica y colaborativa
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-users" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Clientes y contactos en modalidad carteras
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-target" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Control de productos, stock y precios
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-globe" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Integraciones con +2.000 aplicaciones
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-cog" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Automatizaciones que ahorran tiempo
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-chart" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Reportes y estadísticas avanzadas
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-phone" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Llamadas con grabación y análisis con IA
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-sparkle" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Personaliza módulos, embudos y procesos
            </p>
          </div>
          <div className="sf-item reveal in items-start flex gap-[13px] [@media(max-width:560px)]:[scroll-snap-align:start]">
            <span className="sf-ic rounded-[11px] grid h-[42px] place-items-center w-[42px] [flex-shrink:0]">
              <svg className="[stroke:currentcolor] [stroke-width:2]">
                <use {...({ href: "#i-headset" } as any)} />
              </svg>
            </span>
            <p className="[font-size:0.93rem] [font-weight:500] [line-height:1.4]">
              Programa de acompañamiento incluido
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
            className="btn btn-primary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600]"
            href="/contacto?producto=crm"
          >
            Solicitar demo{" "}
            <svg className="ico-sm">
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </a>
          <a
            className="btn btn-secondary items-center gap-[9px] whitespace-nowrap [cursor:pointer] [font-family:Poppins,sans-serif] [font-size:0.98rem] [font-weight:600]"
            href="/crm/producto"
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
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            ¿Por qué IMPULSA Suite?
          </span>
          <h2>
            No solo tienes alta tecnología, además{" "}
            <span
              className={
                "\x67radient-text [-webkit-text-fill-color:transparent]"
              }
            >
              excelente servicio
            </span>
            .
          </h2>
        </div>
        <div className="why-grid grid gap-[16px]">
          <div className="why-card reveal in rounded-[16px] text-center [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px]">
              <svg className="[stroke:rgb(255,255,255)] [stroke-width:1.9]">
                <use {...({ href: "#i-shield" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Experiencia</h3>
            <p className="[font-size:0.85rem]">+8 años en el mercado</p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px]">
              <svg className="[stroke:rgb(255,255,255)] [stroke-width:1.9]">
                <use {...({ href: "#i-dollar" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Precio</h3>
            <p className="[font-size:0.85rem]">
              Tecnología + servicio imbatible
            </p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px]">
              <svg className="[stroke:rgb(255,255,255)] [stroke-width:1.9]">
                <use {...({ href: "#i-headset" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Servicio</h3>
            <p className="[font-size:0.85rem]">Cercanía y personalización</p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px]">
              <svg className="[stroke:rgb(255,255,255)] [stroke-width:1.9]">
                <use {...({ href: "#i-rocket" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Escalable</h3>
            <p className="[font-size:0.85rem]">Todo en un solo lugar</p>
          </div>
          <div className="why-card reveal in rounded-[16px] text-center [border:1px_solid_var(--gray-100)]">
            <div className="why-ic rounded-[15px] grid h-[54px] place-items-center w-[54px]">
              <svg className="[stroke:rgb(255,255,255)] [stroke-width:1.9]">
                <use {...({ href: "#i-globe" } as any)} />
              </svg>
            </div>
            <h3 className="uppercase">Adaptación local</h3>
            <p className="[font-size:0.85rem]">De latinos, para latinos</p>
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
            <span className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
              Beneficios para empresas y ejecutivos
            </span>
            <h2>
              Más ventas, mejor atención y{" "}
              <span
                className={
                  "\x67radient-text [-webkit-text-fill-color:transparent]"
                }
              >
                cero información perdida
              </span>
              .
            </h2>
            <ul className="grid gap-[13px] list-none">
              <li className="items-start flex gap-[12px] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [flex-shrink:0]">
                  <svg className="[stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Genera más y mejores ventas
              </li>
              <li className="items-start flex gap-[12px] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [flex-shrink:0]">
                  <svg className="[stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                No pierdes ninguna tarea: el sistema te avisa
              </li>
              <li className="items-start flex gap-[12px] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [flex-shrink:0]">
                  <svg className="[stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Crea estrategias ganadoras en base a datos
              </li>
              <li className="items-start flex gap-[12px] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [flex-shrink:0]">
                  <svg className="[stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Retienes y fidelizas a tus clientes
              </li>
              <li className="items-start flex gap-[12px] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [flex-shrink:0]">
                  <svg className="[stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Conoce el comportamiento de tus clientes
              </li>
              <li className="items-start flex gap-[12px] [font-size:1rem]">
                <span className="ck rounded-[8px] grid h-[25px] place-items-center w-[25px] [flex-shrink:0]">
                  <svg className="[stroke:currentcolor] [stroke-width:2.8]">
                    <use {...({ href: "#i-check" } as any)} />
                  </svg>
                </span>{" "}
                Gestiona desde cualquier lugar y dispositivo
              </li>
            </ul>
            <a
              className="feat-cta [font-size:0.96rem]"
              style={{
                marginTop: "20px",
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
                fontFamily: "Poppins",
                fontWeight: "600",
                color: "var(--teal-dark)",
              }}
              href="/crm/producto"
            >
              Conoce todo el producto{" "}
              <svg
                className="[transition:transform_0.2s]"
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
            data-site-import-responsive="550"
          >
            <div
              className="fmock relative [border:1px_solid_var(--gray-200)] [border-radius:var(--r-lg)] [overflow:hidden] [z-index:1] [@media(max-width:767px)]:block! [@media(max-width:767px)]:max-w-none! [@media(max-width:767px)]:[width:440px]! [@media(max-width:767px)]:[zoom:1]!"
              data-site-import-responsive="551"
            >
              <div className="fbar items-center flex gap-[10px] [border-bottom:1px_solid_var(--gray-100)]">
                <div className="d flex gap-[6px]">
                  <i className="rounded-[50%] h-[10px] w-[10px]" />
                  <i className="rounded-[50%] h-[10px] w-[10px]" />
                  <i className="rounded-[50%] h-[10px] w-[10px]" />
                </div>
                <div className="u items-center rounded-[8px] flex flex-1 gap-[7px] max-w-[250px] [border:1px_solid_var(--gray-200)] [font-family:Roboto] [font-size:0.72rem]">
                  <svg className="[flex-shrink:0] [stroke:var(--c)] [stroke-width:2]">
                    <use {...({ href: "#i-chart" } as any)} />
                  </svg>{" "}
                  Panel comercial
                </div>
              </div>
              <div className="fbody h-[312px] relative [overflow:hidden]">
                <div className="grid gap-[8px] grid-cols-[repeat(4,1fr)] [height:100%]">
                  <div className="crm-col rounded-[9px] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [font-family:Poppins] [font-size:0.56rem] [font-weight:700] [letter-spacing:0.02em]">
                      Nuevos{" "}
                      <b className="rounded-[999px] [font-size:0.5rem]">9</b>
                    </div>
                    <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                        Consulta WhatsApp
                      </div>
                      <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                        Hoy
                      </div>
                      <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                        <i
                          className="block [height:100%]"
                          style={{ width: "30%" }}
                        />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                        DM Instagram
                      </div>
                      <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                        Hoy
                      </div>
                      <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                        <i
                          className="block [height:100%]"
                          style={{ width: "25%" }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="crm-col rounded-[9px] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [font-family:Poppins] [font-size:0.56rem] [font-weight:700] [letter-spacing:0.02em]">
                      En gestión{" "}
                      <b className="rounded-[999px] [font-size:0.5rem]">6</b>
                    </div>
                    <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                        Cotización enviada
                      </div>
                      <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                        IA
                      </div>
                      <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                        <i
                          className="block [height:100%]"
                          style={{ width: "62%" }}
                        />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                        Seguimiento
                      </div>
                      <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                        Iván
                      </div>
                      <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                        <i
                          className="block [height:100%]"
                          style={{ width: "55%" }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="crm-col rounded-[9px] [border:1px_solid_var(--gray-100)]">
                    <div className="h items-center flex justify-between uppercase [font-family:Poppins] [font-size:0.56rem] [font-weight:700] [letter-spacing:0.02em]">
                      Cerrados{" "}
                      <b className="rounded-[999px] [font-size:0.5rem]">14</b>
                    </div>
                    <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                        Venta concretada
                      </div>
                      <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                        ✓
                      </div>
                      <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                        <i
                          className="block [height:100%]"
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>
                    <div className="crm-card rounded-[7px] [border:1px_solid_var(--gray-100)]">
                      <div className="t text-ellipsis [font-size:0.55rem] [font-weight:600] [overflow:hidden]">
                        Postventa
                      </div>
                      <div className="v [font-family:Poppins] [font-size:0.54rem] [font-weight:700]">
                        ✓
                      </div>
                      <div className="b rounded-[2px] h-[3px] [overflow:hidden]">
                        <i
                          className="block [height:100%]"
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="fchip items-center rounded-[14px] flex gap-[11px] absolute [border:1px_solid_var(--gray-100)]"
              style={{ top: "16px", right: "-14px" }}
            >
              <div className="ic rounded-[11px] grid h-[36px] place-items-center w-[36px] [flex-shrink:0]">
                <svg className="[stroke:currentcolor] [stroke-width:2.2]">
                  <use {...({ href: "#i-bolt" } as any)} />
                </svg>
              </div>
              <div>
                <div className="k [font-family:Poppins] [font-size:1.05rem] [font-weight:800] [line-height:1]">
                  +27%
                </div>
                <div className="l [font-size:0.64rem]">ventas</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMSControlComercial() {
  return (
    <section className="section section-tight wapi relative">
      <div className={"\x63ontainer [max-width:var(--max)]"}>
        <div className="section-head reveal in max-w-[720px] text-center">
          <span className="eyebrow items-center inline-flex gap-[8px] uppercase [font-family:Poppins,sans-serif] [font-size:0.78rem] [font-weight:700] [letter-spacing:0.14em]">
            ¿Por qué IMPULSA CRM?
          </span>
          <h2>
            Más control comercial se traduce en{" "}
            <span
              className={
                "\x67radient-text [-webkit-text-fill-color:transparent]"
              }
            >
              más y mejores ventas
            </span>
            .
          </h2>
          <p className="lead max-w-[620px] [font-size:clamp(1.02rem,1.5vw,1.18rem)] [line-height:1.7]">
            Centralizar tu proceso en un CRM ordena al equipo, acelera el
            seguimiento y convierte tus datos en decisiones. Esto es lo que
            logran las empresas que lo adoptan.
          </p>
        </div>
        <div className="wapi-grid items-stretch grid gap-[26px]">
          <div className="cmp-card reveal in rounded-[20px] [border:1px_solid_var(--gray-100)]">
            <h3>Con IMPULSA CRM vs sin IMPULSA CRM</h3>
            <p className="sub [font-size:0.84rem]">
              Gestión comercial ordenada vs. planillas dispersas
            </p>
            <div className="cmp-item">
              <div className="cmp-line wa items-center flex justify-between [font-family:Poppins] [font-size:0.84rem] [font-weight:600]">
                <span>Seguimiento de oportunidades · con CRM</span>
                <b className="[font-weight:800]">100%</b>
              </div>
              <div className="cmp-bar wa rounded-[8px] h-[16px] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [height:100%] [transition:width_1.1s_cubic-bezier(0.2,0.7,0.2,1)]"
                  style={{ width: "100%" }}
                />
              </div>
              <div
                className="cmp-line items-center flex justify-between [font-family:Poppins] [font-size:0.84rem] [font-weight:600]"
                style={{ marginTop: "10px" }}
              >
                <span>Seguimiento · con planillas</span>
                <b className="[font-weight:800]">~40%</b>
              </div>
              <div className="cmp-bar mail rounded-[8px] h-[16px] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [height:100%] [transition:width_1.1s_cubic-bezier(0.2,0.7,0.2,1)]"
                  style={{ width: "40%" }}
                />
              </div>
            </div>
            <div className="cmp-item">
              <div className="cmp-line wa items-center flex justify-between [font-family:Poppins] [font-size:0.84rem] [font-weight:600]">
                <span>Información del cliente centralizada</span>
                <b className="[font-weight:800]">360°</b>
              </div>
              <div className="cmp-bar wa rounded-[8px] h-[16px] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [height:100%] [transition:width_1.1s_cubic-bezier(0.2,0.7,0.2,1)]"
                  style={{ width: "96%" }}
                />
              </div>
              <div
                className="cmp-line items-center flex justify-between [font-family:Poppins] [font-size:0.84rem] [font-weight:600]"
                style={{ marginTop: "10px" }}
              >
                <span>Información dispersa en correos/Excel</span>
                <b className="[font-weight:800]">parcial</b>
              </div>
              <div className="cmp-bar mail rounded-[8px] h-[16px] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [height:100%] [transition:width_1.1s_cubic-bezier(0.2,0.7,0.2,1)]"
                  style={{ width: "30%" }}
                />
              </div>
            </div>
            <div className="cmp-item" style={{ marginBottom: "0px" }}>
              <div className="cmp-line items-center flex justify-between [font-family:Poppins] [font-size:0.84rem] [font-weight:600]">
                <span>Tiempo buscando información</span>
                <b className="[font-weight:800]">−70%</b>
              </div>
              <div className="cmp-bar alt rounded-[8px] h-[16px] [overflow:hidden]">
                <i
                  className="rounded-[8px] block [height:100%] [transition:width_1.1s_cubic-bezier(0.2,0.7,0.2,1)]"
                  style={{ width: "88%" }}
                />
              </div>
              <div className="cmp-foot items-center flex gap-[6px] [font-size:0.76rem]">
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
                todo en un solo lugar, accesible para el equipo
              </div>
            </div>
          </div>
          <div className="wstats grid gap-[16px]">
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px]">
                <svg className="[stroke:currentcolor] [stroke-width:2]">
                  <use {...({ href: "#i-bolt" } as any)} />
                </svg>
              </div>
              <div className="big [-webkit-text-fill-color:transparent] [font-family:Poppins] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                +27%
              </div>
              <div className="lbl [font-family:Poppins] [font-size:0.9rem] [font-weight:600]">
                Aumento en ventas
              </div>
              <div className="dsc [font-size:0.78rem] [line-height:1.4]">
                al ordenar y dar seguimiento a todo el pipeline comercial.
              </div>
            </div>
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px]">
                <svg className="[stroke:currentcolor] [stroke-width:2]">
                  <use {...({ href: "#i-target" } as any)} />
                </svg>
              </div>
              <div className="big [-webkit-text-fill-color:transparent] [font-family:Poppins] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                +32%
              </div>
              <div className="lbl [font-family:Poppins] [font-size:0.9rem] [font-weight:600]">
                Tasa de cierre
              </div>
              <div className="dsc [font-size:0.78rem] [line-height:1.4]">
                con seguimiento oportuno y previsión de ventas.
              </div>
            </div>
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px]">
                <svg className="[stroke:currentcolor] [stroke-width:2]">
                  <use {...({ href: "#i-rocket" } as any)} />
                </svg>
              </div>
              <div className="big [-webkit-text-fill-color:transparent] [font-family:Poppins] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                −70%
              </div>
              <div className="lbl [font-family:Poppins] [font-size:0.9rem] [font-weight:600]">
                Menos tiempo perdido
              </div>
              <div className="dsc [font-size:0.78rem] [line-height:1.4]">
                buscando información de clientes y oportunidades.
              </div>
            </div>
            <div className="wstat reveal in rounded-[18px] flex flex-col gap-[7px] justify-center [border:1px_solid_var(--gray-100)] [@media(max-width:560px)]:items-center [@media(max-width:560px)]:text-center">
              <div className="ic rounded-[11px] grid h-[38px] place-items-center w-[38px]">
                <svg className="[stroke:currentcolor] [stroke-width:2]">
                  <use {...({ href: "#i-headset" } as any)} />
                </svg>
              </div>
              <div className="big [-webkit-text-fill-color:transparent] [font-family:Poppins] [font-size:2.3rem] [font-weight:800] [line-height:1]">
                90%
              </div>
              <div className="lbl [font-family:Poppins] [font-size:0.9rem] [font-weight:600]">
                Adopción del equipo
              </div>
              <div className="dsc [font-size:0.78rem] [line-height:1.4]">
                con una plataforma simple y acompañamiento incluido desde el
                primer día.
              </div>
            </div>
          </div>
        </div>
        <p className="wsource text-center [font-size:0.76rem]">
          Cifras referenciales de digitalización comercial con CRM. Los
          resultados varían según industria, adopción y caso de uso.
        </p>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer [font-family:Roboto,Arial,sans-serif]">
      <div className="suite-container">
        <div className="footer-grid grid">
          <div className="[@media(max-width:560px)]:[grid-column:1/-1] [@media(max-width:860px)]:[grid-column:1/-1]">
            <img
              className="footer-brand"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="[font-size:0.88rem] [line-height:1.6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex flex-wrap gap-[9px]">
              <img
                className="max-h-[30px]"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="[border-left:1px_solid_rgba(255,255,255,0.2)] [font:600_0.76rem_Poppins,Arial,sans-serif]">
                Meta
                <br />
                <small className="[font-weight:400]">Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3>Productos</h3>
            <a className="[font-size:0.85rem]" href="#">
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
            <span className="footer-legal-links block [font-size:0.85rem]">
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
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e21-2716-7d2c-8da6-b26b2a778e17"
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
        <div className="footer-bottom flex-wrap gap-[20px] justify-between [border-top:1px_solid_rgba(255,255,255,0.13)] [font-size:0.75rem] [@media(max-width:560px)]:[line-height:1.8]">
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
