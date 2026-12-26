import { usePortalForm } from "@/hooks/use-portal-form";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/click.css?raw";

export const Route = createFileRoute("/click")({
  head: () => ({
    meta: [
      { title: "IMPULSA Click | Email marketing, landing pages y pruebas A/B" },
      {
        name: "description",
        content: "IMPULSA Click | Email marketing, landing pages y pruebas A/B",
      },
      {
        property: "og:title",
        content: "IMPULSA Click | Email marketing, landing pages y pruebas A/B",
      },
      {
        property: "og:description",
        content: "IMPULSA Click | Email marketing, landing pages y pruebas A/B",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "click-page" },
    },
  },
  component: Index,
});

function Index() {
  const portalForm = usePortalForm("/click");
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
  const [activeSlide3, setActiveSlide3] = useState(0);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        ![menuRoot0.current, menuRoot1.current].some((root) =>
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
  const carouselContent0 = (
    <>
      {activeSlide3 === 0 && (
        <Fragment key={0}>
          <h3>Conversemos sobre tus campañas</h3>
          <p className="form-subtitle">
            Cuéntanos qué proceso de comunicación quieres ordenar.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="click-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="click-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="click-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="click-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="click-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="click-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="click-web">Página web de tu empresa</label>
              <input
                type="text"
                id="click-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="click-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti">
              <button
                className="iti-btn"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setActiveSlide3((index) => (index + 1 + 3) % 3);
                }}
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="false"
                aria-controls="click-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="click-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="click-pais-menu" hidden>
                <input
                  className="iti-search"
                  type="search"
                  placeholder="Buscar país o código…"
                  autoComplete="off"
                  aria-label="Buscar país o código"
                />
                <ul className="iti-list">
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇱 Chile +56
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇦🇷 Argentina +54
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇴 Bolivia +591
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇷 Brasil +55
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇴 Colombia +57
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇷 Costa Rica +506
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇨 Ecuador +593
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇸🇻 El Salvador +503
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇸 España +34
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇸 Estados Unidos +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇬🇹 Guatemala +502
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇭🇳 Honduras +504
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇲🇽 México +52
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇳🇮 Nicaragua +505
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇦 Panamá +507
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇾 Paraguay +595
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇪 Perú +51
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇩🇴 República Dominicana +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇾 Uruguay +598
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇻🇪 Venezuela +58
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <input type="hidden" name="telefono-codigo" defaultValue="+1" />
          </div>
          <div className="form-group">
            <label htmlFor="click-comentarios">Comentarios</label>
            <textarea
              id="click-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button className="btn" type="submit">
            Solicitar demostración{" "}
            <svg>
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </button>
          <input type="hidden" name="recaptcha_response" />
          <p
            className="suite-demo-form__status"
            role="status"
            aria-live="polite"
          />
          <p className="form-note">
            Sin compromiso · Tus datos están protegidos
          </p>
        </Fragment>
      )}
      {activeSlide3 === 1 && (
        <Fragment key={1}>
          <h3>Conversemos sobre tus campañas</h3>
          <p className="form-subtitle">
            Cuéntanos qué proceso de comunicación quieres ordenar.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="click-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="click-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="click-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="click-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="click-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="click-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="click-web">Página web de tu empresa</label>
              <input
                type="text"
                id="click-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="click-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="false"
                aria-controls="click-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="click-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="click-pais-menu" hidden>
                <input
                  className="iti-search"
                  type="search"
                  placeholder="Buscar país o código…"
                  autoComplete="off"
                  aria-label="Buscar país o código"
                />
                <ul className="iti-list">
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇱 Chile +56
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇦🇷 Argentina +54
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇴 Bolivia +591
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇷 Brasil +55
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇴 Colombia +57
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇷 Costa Rica +506
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇨 Ecuador +593
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇸🇻 El Salvador +503
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇸 España +34
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇸 Estados Unidos +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇬🇹 Guatemala +502
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇭🇳 Honduras +504
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇲🇽 México +52
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇳🇮 Nicaragua +505
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇦 Panamá +507
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇾 Paraguay +595
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇪 Perú +51
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇩🇴 República Dominicana +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇾 Uruguay +598
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇻🇪 Venezuela +58
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <input type="hidden" name="telefono-codigo" defaultValue="+1" />
          </div>
          <div className="form-group">
            <label htmlFor="click-comentarios">Comentarios</label>
            <textarea
              id="click-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button className="btn" type="submit">
            Solicitar demostración{" "}
            <svg>
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </button>
          <input type="hidden" name="recaptcha_response" />
          <p
            className="suite-demo-form__status"
            role="status"
            aria-live="polite"
          />
          <p className="form-note">
            Sin compromiso · Tus datos están protegidos
          </p>
        </Fragment>
      )}
      {activeSlide3 === 2 && (
        <Fragment key={2}>
          <h3>Conversemos sobre tus campañas</h3>
          <p className="form-subtitle">
            Cuéntanos qué proceso de comunicación quieres ordenar.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="click-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="click-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="click-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="click-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="click-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="click-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="click-web">Página web de tu empresa</label>
              <input
                type="text"
                id="click-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="click-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti open" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="true"
                aria-controls="click-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="click-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div className="iti-dropdown" id="click-pais-menu">
                <input
                  className="iti-search"
                  type="search"
                  placeholder="Buscar país o código…"
                  autoComplete="off"
                  aria-label="Buscar país o código"
                />
                <ul className="iti-list">
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇱 Chile +56
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇦🇷 Argentina +54
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇴 Bolivia +591
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇧🇷 Brasil +55
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇴 Colombia +57
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇨🇷 Costa Rica +506
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇨 Ecuador +593
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇸🇻 El Salvador +503
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇪🇸 España +34
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇸 Estados Unidos +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇬🇹 Guatemala +502
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇭🇳 Honduras +504
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇲🇽 México +52
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇳🇮 Nicaragua +505
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇦 Panamá +507
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇾 Paraguay +595
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇵🇪 Perú +51
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇩🇴 República Dominicana +1
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇺🇾 Uruguay +598
                    </button>
                  </li>
                  <li>
                    <button className="iti-option" type="button">
                      🇻🇪 Venezuela +58
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <input type="hidden" name="telefono-codigo" defaultValue="+1" />
          </div>
          <div className="form-group">
            <label htmlFor="click-comentarios">Comentarios</label>
            <textarea
              id="click-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button className="btn" type="submit">
            Solicitar demostración{" "}
            <svg>
              <use {...({ href: "#i-arrow" } as any)} />
            </svg>
          </button>
          <input type="hidden" name="recaptcha_response" />
          <p
            className="suite-demo-form__status"
            role="status"
            aria-live="polite"
          />
          <p className="form-note">
            Sin compromiso · Tus datos están protegidos
          </p>
        </Fragment>
      )}
    </>
  );
  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}\n@layer imported-inline{[data-site-import-svg-default-fit="contain"]{object-fit:contain}}'
        }
      </style>
      <svg className="h-0 overflow-hidden absolute w-0" aria-hidden="true">
        <defs>
          <symbol id="c-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </symbol>
          <symbol id="c-mail" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </symbol>
          <symbol id="c-chart" viewBox="0 0 24 24">
            <path d="M4 20V4m0 16h17M8 15l3-4 3 2 5-7" />
          </symbol>
          <symbol id="c-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-11a3 3 0 1 0 0-6m2 17v-2a6 6 0 0 0-3-5.2" />
          </symbol>
          <symbol id="c-copy" viewBox="0 0 24 24">
            <rect x="8" y="8" width="12" height="12" rx="2" />
            <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </symbol>
          <symbol id="c-flask" viewBox="0 0 24 24">
            <path d="M9 3h6m-1 0v6l5.4 8.7A2.1 2.1 0 0 1 17.6 21H6.4a2.1 2.1 0 0 1-1.8-3.3L10 9V3" />
            <path d="M8 15h8" />
          </symbol>
          <symbol id="c-page" viewBox="0 0 24 24">
            <path d="M6 3h8l4 4v14H6z" />
            <path d="M14 3v5h5M9 13h6m-6 4h5" />
          </symbol>
          <symbol id="c-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </symbol>
          <symbol id="c-link" viewBox="0 0 24 24">
            <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" />
          </symbol>
          <symbol id="c-check" viewBox="0 0 24 24">
            <path d="m5 12 4.2 4L19 6" />
          </symbol>
          <symbol id="c-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </symbol>
          <symbol id="c-close" viewBox="0 0 24 24">
            <path d="m6 6 12 12M18 6 6 18" />
          </symbol>
        </defs>
      </svg>
      <header
        className={
          mobileMenuOpen
            ? "click-header is-scrolled is-menu-open"
            : "click-header is-scrolled"
        }
        ref={(node) => {
          menuRoot0.current = node;
        }}
        id="clickHeader"
        data-site-import-scroll-header={
          '{"desktop":{"added":["is-scrolled"],"removed":[],"threshold":648},"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
        }
      >
        <div className="click-shell click-header__inner">
          <a
            className="click-brand"
            aria-label="IMPULSA Click, inicio"
            href="#"
          >
            <img
              className="click-brand__logo"
              width={200}
              height={47}
              src="/site-assets/cefcac03ce4fab51.png"
              alt="IMPULSA Click"
            />
          </a>
          <nav
            className="click-nav"
            id="clickNav"
            aria-label="Navegación principal"
          >
            <a href="/">Inicio</a>
            <a className="is-active" aria-current="page" href="#">
              Click
            </a>
            <a href="/click/funcionalidades">Producto</a>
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
                aria-controls="clickSolutionsMenu"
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
                id="clickSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="687"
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
            <a href="/click/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e3b-1e92-74f3-9241-473644d6495f"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a className="click-nav__mobile-cta" href="#contacto">
              Agenda tu demo
            </a>
          </nav>
          <div className="click-header__actions">
            <a className="click-button click-button--small" href="#contacto">
              Agenda tu demo
            </a>
            <button
              className="click-menu"
              id="clickMenu"
              type="button"
              aria-label="Abrir menú"
              aria-controls="clickNav"
              aria-expanded={mobileMenuOpen}
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <svg>
                <use {...({ href: "#c-menu" } as any)} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main>
        <ImportedSectionConvierteCampaAsEn />
        <ImportedSection500EmpresasEn12 />
        <ImportedSectionDeCampaAsAisladas />
        <ImportedSectionTodoLoNecesarioPara />
        <ImportedSectionCreaCampaAsSin />
        <ImportedSectionPruebaAntesDeDecidir />
        <ImportedSectionCadaInteracciNEn />
        <ImportedSectionMarketingConectadoConVentas />
        <ImportedSectionMSControlPara />
        <ImportedSectionTeAyudamosAPoner />
        <ImportedSectionIMPULSAClickSeAdapta />
        <section
          className="click-contact [background:linear-gradient(135deg,rgb(36,59,61),rgb(29,48,50))] py-[clamp(72px,9vw,108px)] px-0"
          id="contacto"
        >
          <div className="click-shell click-contact__grid items-start grid gap-[clamp(32px,6vw,82px)]">
            <div className="min-w-0 pt-[12px] [@media(max-width:860px)]:max-w-[700px]">
              <h3 className="text-white tracking-[-0.035em] mt-0 mr-0 mb-[20px] ml-0 [font:700_clamp(1.5rem,2.8vw,2.15rem)/1.22_Poppins,sans-serif]">
                Preguntas frecuentes sobre IMPULSA Click
              </h3>
              <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,sans-serif]">
                  ¿Qué es IMPULSA Click?{" "}
                  <span
                    className="q-ic border border-solid border-[#ffffff3d] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                    aria-hidden="true"
                  >
                    <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                      <use {...({ href: "#i-chev" } as any)} />
                    </svg>
                  </span>
                </summary>
                <p className="text-[#ffffffb8]">
                  Es la solución de IMPULSA para crear campañas de email,
                  landing pages, formularios y pruebas A/B conectadas con la
                  información de tus contactos.
                </p>
              </details>
              <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,sans-serif]">
                  ¿Puedo importar mis contactos?{" "}
                  <span
                    className="q-ic border border-solid border-[#ffffff3d] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                    aria-hidden="true"
                  >
                    <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                      <use {...({ href: "#i-chev" } as any)} />
                    </svg>
                  </span>
                </summary>
                <p className="text-[#ffffffb8]">
                  Durante la puesta en marcha revisamos contigo la mejor forma
                  de importar o conectar la información de contactos disponible.
                </p>
              </details>
              <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,sans-serif]">
                  ¿Puedo crear pruebas A/B?{" "}
                  <span
                    className="q-ic border border-solid border-[#ffffff3d] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                    aria-hidden="true"
                  >
                    <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                      <use {...({ href: "#i-chev" } as any)} />
                    </svg>
                  </span>
                </summary>
                <p className="text-[#ffffffb8]">
                  Sí. Puedes comparar variantes de comunicación y revisar sus
                  métricas para orientar las siguientes campañas.
                </p>
              </details>
              <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,sans-serif]">
                  ¿Las campañas se conectan con IMPULSA CRM?{" "}
                  <span
                    className="q-ic border border-solid border-[#ffffff3d] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                    aria-hidden="true"
                  >
                    <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                      <use {...({ href: "#i-chev" } as any)} />
                    </svg>
                  </span>
                </summary>
                <p className="text-[#ffffffb8]">
                  IMPULSA Click puede ampliar el contexto de marketing al
                  conectarse con la información comercial de IMPULSA CRM. La
                  configuración se revisa según tu operación.
                </p>
              </details>
              <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,sans-serif]">
                  ¿Puedo crear landing pages?{" "}
                  <span
                    className="q-ic border border-solid border-[#ffffff3d] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                    aria-hidden="true"
                  >
                    <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                      <use {...({ href: "#i-chev" } as any)} />
                    </svg>
                  </span>
                </summary>
                <p className="text-[#ffffffb8]">
                  Sí. Puedes crear páginas y formularios para captar información
                  de prospectos y acompañar tus campañas.
                </p>
              </details>
              <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,sans-serif]">
                  ¿Cómo se mide el rendimiento de una campaña?{" "}
                  <span
                    className="q-ic border border-solid border-[#ffffff3d] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                    aria-hidden="true"
                  >
                    <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                      <use {...({ href: "#i-chev" } as any)} />
                    </svg>
                  </span>
                </summary>
                <p className="text-[#ffffffb8]">
                  El panel de campaña permite revisar envíos, aperturas, clics y
                  comparar resultados para tomar decisiones sobre futuras
                  comunicaciones.
                </p>
              </details>
              <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,sans-serif]">
                  ¿El soporte y la puesta en marcha están incluidos?{" "}
                  <span
                    className="q-ic border border-solid border-[#ffffff3d] rounded-[50%] grid flex-[0_0_24px] h-[24px] place-items-center w-[24px]"
                    aria-hidden="true"
                  >
                    <svg className="fill-none h-[14px] stroke-current w-[14px] [stroke-width:2]">
                      <use {...({ href: "#i-chev" } as any)} />
                    </svg>
                  </span>
                </summary>
                <p className="text-[#ffffffb8]">
                  El acompañamiento se define según el plan y el alcance de tu
                  implementación. En la demostración revisamos las necesidades
                  de configuración y capacitación de tu equipo.
                </p>
              </details>
            </div>
            <form
              className="contact-form suite-demo-form"
              method="post"
              data-site-import-carousel-root="0"
              onSubmit={portalForm.onSubmit}
              aria-busy={portalForm.isPending}
            >
              {carouselContent0}
            </form>
          </div>
        </section>
        <section className="click-final-cta [background:radial-gradient(circle_at_80%_30%,rgba(240,165,42,0.22),transparent_36%),rgb(255,250,242)] py-[clamp(76px,10vw,125px)] px-0">
          <div className="click-shell click-reveal is-visible max-w-[790px] text-center">
            <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] justify-center tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
              Conversemos
            </span>
            <h2 className="tracking-[-0.04em]">
              Convierte tus contactos en{" "}
              <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
                oportunidades
              </span>
              .
            </h2>
            <p className="text-(--click-text)">
              Te ayudamos a organizar tus campañas, conectar tus datos y
              construir un proceso de comunicación medible.
            </p>
            <div className="click-actions flex flex-wrap gap-[12px] mt-[29px]">
              <a
                className="click-button [@media(max-width:390px)]:flex-1"
                href="#contacto"
              >
                Solicitar demostración{" "}
                <svg className="fill-none h-[18px] stroke-current w-[18px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.2]">
                  <use {...({ href: "#c-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="click-button click-button--secondary [@media(max-width:390px)]:flex-1"
                href="/"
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
        id="batBeacon809675262014"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon674993354106"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionConvierteCampaAsEn() {
  return (
    <section
      className="click-hero [background:radial-gradient(48%_75%_at_75%_19%,rgba(240,165,42,0.24),transparent_68%),radial-gradient(36%_57%_at_13%_42%,rgba(54,137,160,0.13),transparent_69%),linear-gradient(rgb(255,250,241)_0%,rgb(255,255,255)_78%)] overflow-hidden relative"
      id="producto"
    >
      <div
        className="inset-0 opacity-45 pointer-events-none absolute [background-image:linear-gradient(rgba(216,134,2,0.067)_1px,transparent_1px),linear-gradient(90deg,rgba(216,134,2,0.067)_1px,transparent_1px)] [background-size:45px_45px] [mask-image:radial-gradient(70%_78%_at_65%_26%,rgb(0,0,0),transparent_77%)]"
        aria-hidden="true"
      />
      <div className="click-shell click-hero__layout items-center grid relative">
        <div className="click-hero__copy click-reveal is-visible [@media(max-width:860px)]:text-center">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Email marketing · Landing pages · Automatización
          </span>
          <h1 className="text-(--click-ink) tracking-[-0.06em] m-0 max-w-[630px]">
            Convierte campañas en{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              oportunidades reales
            </span>
            .
          </h1>
          <p className="text-(--click-text)">
            Crea campañas de email, landing pages y pruebas A/B conectadas con
            la información de tus clientes, para comunicar mejor y medir cada
            interacción.
          </p>
          <div className="click-actions flex flex-wrap gap-[12px] mt-[29px]">
            <a
              className="click-button [@media(max-width:390px)]:flex-1"
              href="#contacto"
            >
              Solicitar demostración{" "}
              <svg className="fill-none h-[18px] stroke-current w-[18px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.2]">
                <use {...({ href: "#c-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="click-button click-button--secondary [@media(max-width:390px)]:flex-1"
              href="#capacidades"
            >
              Conocer capacidades
            </a>
          </div>
          <ul
            className="click-hero__values flex flex-wrap list-none mt-[28px] mr-0 mb-0 ml-0 p-0"
            aria-label="Capacidades principales"
          >
            <li className="items-center flex gap-[7px]">
              <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[50%] text-(--click-primary-dark) fill-none h-[18px] p-[3px] stroke-current w-[18px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.4]">
                <use {...({ href: "#c-users" } as any)} />
              </svg>
              Campañas segmentadas
            </li>
            <li className="items-center flex gap-[7px]">
              <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[50%] text-(--click-primary-dark) fill-none h-[18px] p-[3px] stroke-current w-[18px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.4]">
                <use {...({ href: "#c-flask" } as any)} />
              </svg>
              Pruebas A/B
            </li>
            <li className="items-center flex gap-[7px]">
              <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[50%] text-(--click-primary-dark) fill-none h-[18px] p-[3px] stroke-current w-[18px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.4]">
                <use {...({ href: "#c-clock" } as any)} />
              </svg>
              Historial por contacto
            </li>
          </ul>
        </div>
        <div
          className="click-reveal is-visible min-w-0 pt-[18px] pr-0 pb-[31px] pl-0 relative [@media(max-width:860px)]:mx-auto [@media(max-width:860px)]:max-w-[670px]"
          role="img"
          aria-label="Mockup ilustrativo del panel de campañas de IMPULSA Click"
        >
          <div className="click-dashboard bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#87611f30] rounded-[18px] [box-shadow:rgba(74,49,13,0.18)_0px_25px_65px] overflow-hidden relative z-1">
            <div className="items-center flex justify-between py-[13px] px-[18px] [border-bottom:1px_solid_rgb(236,232,225)] [font:600_0.72rem_Poppins,sans-serif]">
              <div className="click-dashboard__brand text-[#263237]">
                <span className="font-extrabold">IMPULSA</span> Click
              </div>
              <div className="items-center text-[#5c7b5f] flex gap-[6px]">
                <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#79a966] rounded-[50%] h-[6px] w-[6px]" />
                Campaña programada
              </div>
            </div>
            <div className="click-dashboard__body grid">
              <aside className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdfa] text-[#8b9090] flex-col gap-[6px] [border-right:1px_solid_rgb(239,235,227)]">
                <b className="mt-0 mr-[8px] mb-[10px] ml-[8px]">Panel</b>
                <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff0d7] rounded-[6px] text-(--click-primary-dark) font-bold py-[7px] px-[8px]">
                  Campañas
                </span>
                <span className="rounded-[6px] py-[7px] px-[8px]">
                  Contactos
                </span>
                <span className="rounded-[6px] py-[7px] px-[8px]">
                  Landing pages
                </span>
                <span className="rounded-[6px] py-[7px] px-[8px]">
                  Automatizaciones
                </span>
              </aside>
              <div className="click-dashboard__content">
                <div className="click-dashboard__heading items-start flex gap-[12px] justify-between">
                  <div>
                    <small className="tracking-[0.11em]">CAMPAÑAS</small>
                    <h2>Lanzamiento julio</h2>
                  </div>
                  <button
                    className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8f4ed] rounded-[6px] text-(--click-primary-dark) py-[7px] px-[9px] [border:0px]"
                    type="button"
                  >
                    Ver campaña
                  </button>
                </div>
                <div className="click-dashboard__metrics grid mt-[16px]">
                  <div className="border border-solid border-[#eeeae3] rounded-[8px]">
                    <small className="block">Enviados</small>
                    <strong className="text-[#273538] block mt-px">
                      12.480
                    </strong>
                    <em className="text-[#639b5a] text-[0.57rem] not-italic">
                      Completado
                    </em>
                  </div>
                  <div className="border border-solid border-[#eeeae3] rounded-[8px]">
                    <small className="block">Apertura</small>
                    <strong className="text-[#273538] block mt-px">
                      41,2%
                    </strong>
                    <em className="text-[#639b5a] text-[0.57rem] not-italic">
                      + 3,1%
                    </em>
                  </div>
                  <div className="border border-solid border-[#eeeae3] rounded-[8px]">
                    <small className="block">Clics</small>
                    <strong className="text-[#273538] block mt-px">8,7%</strong>
                    <em className="text-[#639b5a] text-[0.57rem] not-italic">
                      + 1,4%
                    </em>
                  </div>
                </div>
                <div className="click-dashboard__lower gap-[10px] mt-[13px]">
                  <div className="border border-solid border-[#eeeae3] rounded-[8px] p-[10px]">
                    <div className="click-ab__title flex justify-between">
                      <b>Prueba A/B</b>
                      <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f3e5] rounded-[99px] text-[#57874f] text-[0.5rem] py-[2px] px-[5px]">
                        Completada
                      </span>
                    </div>
                    <div className="click-ab__variants grid gap-[7px] mt-[8px]">
                      <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf8f4] rounded-[6px] overflow-hidden p-[7px] relative">
                        <small className="tracking-[0.11em]">VARIANTE A</small>
                        <b className="block text-[0.56rem] mt-[3px] overflow-hidden text-ellipsis whitespace-nowrap">
                          Conoce la novedad
                        </b>
                        <i
                          className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#a2b9bd] rounded-[9px] block h-[4px] mt-[8px] mr-0 mb-[4px] ml-0"
                          style={{ width: "62%" }}
                        />
                        <em className="text-[#7c8384] text-[0.51rem] not-italic">
                          38,6% apertura
                        </em>
                      </div>
                      <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff4e1] rounded-[6px] overflow-hidden p-[7px] relative">
                        <small className="tracking-[0.11em]">VARIANTE B</small>
                        <b className="block text-[0.56rem] mt-[3px] overflow-hidden text-ellipsis whitespace-nowrap">
                          Una novedad para ti
                        </b>
                        <i
                          className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary) rounded-[9px] block h-[4px] mt-[8px] mr-0 mb-[4px] ml-0"
                          style={{ width: "79%" }}
                        />
                        <em className="text-[#7c8384] text-[0.51rem] not-italic">
                          41,2% apertura
                        </em>
                        <strong className="text-(--click-primary-dark) block text-[0.48rem] mt-[4px]">
                          Variante ganadora
                        </strong>
                      </div>
                    </div>
                  </div>
                  <div className="click-recent border border-solid border-[#eeeae3] rounded-[8px] flex-col gap-[8px] p-[10px]">
                    <b className="flex justify-between">Campañas recientes</b>
                    <span className="text-[#677172] grid text-[0.53rem] gap-[4px] grid-cols-[7px_1fr]">
                      <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#79a966] rounded-[50%] h-[6px] mt-[4px] w-[6px]" />
                      Invitación webinar{" "}
                      <small className="col-start-2">Programada</small>
                    </span>
                    <span className="text-[#677172] grid text-[0.53rem] gap-[4px] grid-cols-[7px_1fr]">
                      <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#79a966] rounded-[50%] h-[6px] mt-[4px] w-[6px]" />
                      Boletín mensual{" "}
                      <small className="col-start-2">Enviada</small>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="click-interaction items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffffff2] border border-solid border-[#d886022e] rounded-[10px] bottom-0 [box-shadow:rgba(74,49,13,0.15)_0px_12px_30px] flex gap-[9px] p-[11px] z-2 [@media(max-width:390px)]:mt-[-2px] [@media(max-width:390px)]:mr-auto [@media(max-width:390px)]:mb-0 [@media(max-width:390px)]:ml-auto">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[8px] text-(--click-primary-dark) grid flex-[0_0_31px] h-[31px] place-items-center w-[31px]">
              <svg className="fill-none h-[17px] stroke-current w-[17px] [stroke-width:2]">
                <use {...({ href: "#c-mail" } as any)} />
              </svg>
            </span>
            <div>
              <small className="block not-italic">Timeline actualizado</small>
              <b className="block">Camila abrió la campaña</b>
              <em className="block not-italic">Hace 2 minutos</em>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection500EmpresasEn12() {
  return (
    <section
      className="clients-partners [background:linear-gradient(rgb(255,255,255)_0%,rgb(246,249,249)_34%,rgb(246,249,249)_100%)] overflow-hidden pb-[clamp(30px,3.8vw,48px)] pt-[clamp(26px,3.4vw,42px)]"
      aria-labelledby="clients-partners-title"
    >
      <div className="clients-partners__container my-0 mx-auto max-w-[1180px]">
        <div className="clients-partners__heading max-w-[720px] text-center">
          <h2 className="tracking-[-0.02em]" id="clients-partners-title">
            <span className="[background:linear-gradient(120deg,rgb(5,139,138)_0%,rgb(7,168,166)_45%,rgb(53,120,170)_100%)_padding-box_text] [-webkit-text-fill-color:transparent]">
              +500 empresas en 12 países
            </span>{" "}
            confían en IMPULSA Suite.
          </h2>
          <p className="text-[#4d4d4d]">
            Desde grandes corporaciones hasta pymes en crecimiento.
          </p>
          <p className="clients-partners__experience text-[var(--suite-primary,#058b8a)] font-semibold">
            Más de 9 años acompañando a empresas en Latinoamérica.
          </p>
        </div>
      </div>
      <div
        className="clients-partners__marquee mt-[8px] pt-[14px] relative [mask-image:linear-gradient(90deg,transparent,rgb(0,0,0)_8%,rgb(0,0,0)_92%,transparent)]"
        aria-label="Empresas que confían en IMPULSA Suite"
      >
        <div className="clients-partners__row items-center flex gap-0 w-max">
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt="U. Católica de Temuco"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt="DICOM"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt="Satarem"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt="Tumi"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt="FarmaLoop"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt="Kubos"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt="Fundación Educa"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt="DAFO Vehicle"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt="Motorman"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt="Ciprecon"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={1280}
              height={427}
              src="/site-assets/8d12a4d2b7b955bd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto"
              width={1724}
              height={1258}
              src="/site-assets/2feade6c70af9f88.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={2130}
              height={652}
              src="/site-assets/0a89d7988651f8cd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={206}
              height={76}
              src="/site-assets/fd140ed299f0735d.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={250}
              height={149}
              src="/site-assets/ee425f27b70ba35a.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={1533}
              height={495}
              src="/site-assets/8494572601a8f085.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto"
              width={3194}
              height={959}
              src="/site-assets/cc2f676796d893b2.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={578}
              height={214}
              src="/site-assets/87230b084117d1ba.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={243}
              height={59}
              src="/site-assets/e61938edfbcbe3f1.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={350}
              height={79}
              src="/site-assets/998180c9132baed2.png"
              alt=""
            />
          </div>
        </div>
        <div className="clients-partners__row clients-partners__row--reverse items-center flex gap-0 mt-[16px] w-max">
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt="Bioscom"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt="Inovatec 3D"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt="Wefuel"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt="CES"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt="Bailac"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt="OsteoPerú"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt="Figarantías"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt="Amerplast"
            />
          </div>
          <div className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative">
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={179}
              height={56}
              src="/site-assets/88ead0501fdc5888.png"
              alt="Alvic"
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={1024}
              height={229}
              src="/site-assets/aca878349dbe6822.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇲🇽
            </span>
            <img
              className="block object-contain w-auto"
              width={169}
              height={89}
              src="/site-assets/1fe48dc7e791bddd.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={252}
              height={67}
              src="/site-assets/c9ff1f693da27d56.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={214}
              height={108}
              src="/site-assets/b47b2c2653621c5b.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={2560}
              height={427}
              src="/site-assets/5aa36e63568b7bb7.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
              width={585}
              height={172}
              src="/site-assets/d38c567e1a78a7bf.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇴
            </span>
            <img
              className="block object-contain w-auto"
              width={1025}
              height={210}
              src="/site-assets/980f1199987f23e2-912bbb7b1af56f2a8f5c3d825597a7db.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇨🇱
            </span>
            <img
              className="block object-contain w-auto"
              width={500}
              height={134}
              src="/site-assets/02b61b2613da7703.png"
              alt=""
            />
          </div>
          <div
            className="clients-partners__logo items-center flex shrink-0 justify-center pt-[10px] pr-[6px] pb-0 pl-[6px] relative"
            aria-hidden="true"
          >
            <span
              className="text-[1.05rem] left-[2px] leading-none absolute top-0 z-1 [filter:drop-shadow(rgba(0,0,0,0.25)_0px_1px_2px)]"
              aria-hidden="true"
            >
              🇵🇪
            </span>
            <img
              className="block object-contain w-auto"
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
          <p className="text-[#7a8a89] tracking-[0.12em] text-center uppercase">
            Aliados estratégicos
          </p>
          <div className="clients-partners__partner-row items-center flex flex-wrap justify-center">
            <img
              className="clients-partners__partner-logo mix-blend-multiply object-contain w-auto"
              width={1280}
              height={224}
              src="/site-assets/ab5060ac409b9d08.png"
              alt="Santander"
            />
            <img
              className="clients-partners__partner-logo object-contain w-auto"
              width={706}
              height={406}
              src="/site-assets/5b1ac4d477cd4d12.png"
              alt="Grupo SURA"
            />
            <div className="clients-partners__meta items-center flex gap-[9px]">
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
                <small className="block">Business Partner</small>
              </span>
            </div>
            <img
              className="clients-partners__partner-logo object-contain w-auto"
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

function ImportedSectionDeCampaAsAisladas() {
  return (
    <section
      className="click-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white"
      id="soluciones"
    >
      <div className="click-shell">
        <div className="click-section__head click-reveal is-visible mt-0 mr-auto mb-[clamp(34px,5vw,56px)] ml-auto max-w-[760px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif] [@media(max-width:620px)]:justify-start">
            ¿Por qué IMPULSA Click?
          </span>
          <h2 className="tracking-[-0.04em]">
            De campañas aisladas a una comunicación{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              conectada con tus clientes
            </span>
            .
          </h2>
          <p className="text-(--click-text)">
            Centraliza campañas, páginas, contactos y resultados para que
            marketing y ventas trabajen con la misma información.
          </p>
        </div>
        <div className="click-problem-grid grid gap-[20px]">
          <article className="click-problem click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] p-[30px] [border:1px_solid_var(--click-line)]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid h-[43px] place-items-center w-[43px]">
              <svg className="fill-none h-[21px] stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
                <use {...({ href: "#c-link" } as any)} />
              </svg>
            </span>
            <h3 className="text-(--click-ink) tracking-tight mt-[19px] mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Información dispersa
            </h3>
            <p className="text-(--click-text)">
              Evita administrar contactos, campañas y resultados en herramientas
              desconectadas.
            </p>
          </article>
          <article className="click-problem click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] p-[30px] [border:1px_solid_var(--click-line)]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid h-[43px] place-items-center w-[43px]">
              <svg className="fill-none h-[21px] stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
                <use {...({ href: "#c-chart" } as any)} />
              </svg>
            </span>
            <h3 className="text-(--click-ink) tracking-tight mt-[19px] mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Decisiones sin datos
            </h3>
            <p className="text-(--click-text)">
              Compara asuntos, contenidos y llamados a la acción mediante
              pruebas A/B.
            </p>
          </article>
          <article className="click-problem click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] p-[30px] [border:1px_solid_var(--click-line)]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid h-[43px] place-items-center w-[43px]">
              <svg className="fill-none h-[21px] stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
                <use {...({ href: "#c-clock" } as any)} />
              </svg>
            </span>
            <h3 className="text-(--click-ink) tracking-tight mt-[19px] mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Seguimiento incompleto
            </h3>
            <p className="text-(--click-text)">
              Consulta la actividad de cada contacto y conecta sus interacciones
              con el proceso comercial.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTodoLoNecesarioPara() {
  return (
    <section
      className="click-section [background:linear-gradient(rgb(255,250,242)_0%,rgb(255,255,255)_100%)]"
      id="capacidades"
    >
      <div className="click-shell">
        <div className="click-section__head click-reveal is-visible mt-0 mr-auto mb-[clamp(34px,5vw,56px)] ml-auto max-w-[760px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif] [@media(max-width:620px)]:justify-start">
            Capacidades
          </span>
          <h2 className="tracking-[-0.04em]">
            Todo lo necesario para crear, probar y{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              medir tus campañas
            </span>
            .
          </h2>
        </div>
        <div className="click-capabilities__grid grid gap-[14px]">
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-mail" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Gestión de campañas
            </h3>
            <p className="text-(--click-text)">
              Crea, duplica y programa campañas desde una misma plataforma.
            </p>
          </article>
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-users" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Segmentación de contactos
            </h3>
            <p className="text-(--click-text)">
              Organiza tus comunicaciones según la información disponible de
              cada base.
            </p>
          </article>
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-page" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Emails y landing pages
            </h3>
            <p className="text-(--click-text)">
              Trabaja con plantillas reutilizables, formularios y contenidos
              adaptables.
            </p>
          </article>
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-flask" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Pruebas A/B
            </h3>
            <p className="text-(--click-text)">
              Compara variantes y resultados para orientar tus próximas
              decisiones.
            </p>
          </article>
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-chart" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Analítica de campaña
            </h3>
            <p className="text-(--click-text)">
              Revisa envíos, aperturas, clics y compara el desempeño de cada
              campaña.
            </p>
          </article>
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-clock" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Historial por contacto
            </h3>
            <p className="text-(--click-text)">
              Conserva el contexto de campañas e interacciones en una actividad
              unificada.
            </p>
          </article>
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-copy" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Automatizaciones
            </h3>
            <p className="text-(--click-text)">
              Automatiza acciones de comunicación según la configuración de cada
              campaña.
            </p>
          </article>
          <article className="click-capability click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffd9] border border-solid border-[#d8860221] rounded-[14px]">
            <svg className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[11px] text-(--click-primary-dark) grid fill-none h-[21px] mb-[15px] place-items-center stroke-current w-[21px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.9]">
              <use {...({ href: "#c-link" } as any)} />
            </svg>
            <h3 className="text-(--click-ink) text-[1rem]! tracking-tight mt-0 mr-0 mb-[7px] ml-0 [font:700_1.12rem_Poppins,sans-serif]">
              Conexión con CRM
            </h3>
            <p className="text-(--click-text)">
              Amplía el contexto al utilizar información comercial y conservar
              interacciones.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCreaCampaAsSin() {
  return (
    <section className="click-feature">
      <div className="click-shell click-feature__grid items-center grid gap-[clamp(38px,7vw,95px)]">
        <div className="click-feature__copy click-reveal is-visible [@media(max-width:860px)]:max-w-[620px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Campañas
          </span>
          <h2 className="tracking-[-0.04em]">
            Crea campañas sin{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              comenzar desde cero
            </span>
            .
          </h2>
          <p className="text-(--click-text)">
            Utiliza plantillas, duplica campañas anteriores, segmenta tus
            contactos y programa cada envío desde una sola plataforma.
          </p>
          <ul className="grid gap-[10px] list-none mt-[25px] mr-0 mb-0 ml-0 p-0">
            <li className="pl-[25px]">Plantillas reutilizables.</li>
            <li className="pl-[25px]">Duplicación de campañas.</li>
            <li className="pl-[25px]">Segmentación de contactos.</li>
            <li className="pl-[25px]">Programación de envíos.</li>
          </ul>
        </div>
        <div
          className="click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#ded8ce] rounded-[15px] [box-shadow:var(--click-shadow)] overflow-hidden relative"
          role="img"
          aria-label="Mockup ilustrativo del editor de campaña"
        >
          <div className="text-[#3a4749] flex justify-between py-[15px] px-[18px] [border-bottom:1px_solid_rgb(235,230,221)] [font:600_0.82rem_Poppins,sans-serif]">
            <b>Nueva campaña</b>
            <span className="text-[#5c8b57] text-[0.65rem]">Guardado</span>
          </div>
          <div className="click-editor__body grid min-h-[290px]">
            <aside className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fcfaf6] text-[#8b9290] flex flex-col text-[0.65rem] gap-[6px] py-[17px] px-[10px]">
              <span className="is-active rounded-[6px] text-(--click-primary-dark) font-bold p-[7px]">
                Contenido
              </span>
              <span className="p-[7px]">Diseño</span>
              <span className="p-[7px]">Audiencia</span>
              <span className="p-[7px]">Programación</span>
            </aside>
            <div className="p-[20px]">
              <small className="tracking-widest">ASUNTO</small>
              <strong className="text-[#334144] block mt-[5px] mr-0 mb-[15px] ml-0 [font:600_0.87rem_Poppins,sans-serif]">
                Conoce las novedades de julio
              </strong>
              <div className="click-editor__email bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdf9] border border-solid border-[#ebe5da] rounded-[8px] text-[#4a585a] text-[0.72rem] p-[17px]">
                <b>Hola, Camila</b>
                <p>
                  Tenemos novedades para acompañar los próximos pasos de tu
                  equipo.
                </p>
                <button
                  className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary) rounded-[4px] text-white py-[7px] px-[12px] [border:0px]"
                  type="button"
                >
                  Conocer más
                </button>
              </div>
            </div>
          </div>
          <div className="click-editor__schedule items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff6e7] rounded-[8px] text-[#714b11] flex gap-[9px] mt-0 mr-[18px] mb-[17px] ml-[18px] p-[10px]">
            <svg className="fill-none h-[20px] stroke-current w-[20px] [stroke-width:2]">
              <use {...({ href: "#c-clock" } as any)} />
            </svg>
            <span>
              <b className="block">Programar envío</b>
              <small className="block">Miércoles 09:00</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPruebaAntesDeDecidir() {
  return (
    <section className="click-feature click-feature--reverse bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fbf8f2]">
      <div className="click-shell click-feature__grid items-center grid gap-[clamp(38px,7vw,95px)]">
        <div
          className="click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#e3ddd2] rounded-[15px] [box-shadow:var(--click-shadow)] p-[22px] [@media(max-width:860px)]:order-2"
          role="img"
          aria-label="Mockup ilustrativo de comparación de prueba A B"
        >
          <div className="text-[#3d4a4b] flex justify-between pb-[16px] [border-bottom:1px_solid_rgb(238,232,223)] [font:600_0.9rem_Poppins,sans-serif]">
            <b>Prueba A/B</b>
            <span className="text-(--click-primary-dark) text-[0.65rem]">
              Resultados
            </span>
          </div>
          <div className="click-ab-visual__cards grid gap-[13px] mt-[17px]">
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffdfa] border border-solid border-[#ede8df] rounded-[10px] p-[16px] relative">
              <small className="tracking-widest">VARIANTE A</small>
              <b className="block mt-[8px] mr-0 mb-[17px] ml-0">
                Un beneficio para tu equipo
              </b>
              <p className="text-[#798282] flex justify-between">
                Apertura <strong className="text-[#4d5a5b]">38,6%</strong>
              </p>
              <i
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9eb7b7] rounded-[8px] block h-[6px]"
                style={{ width: "64%" }}
              />
              <p className="text-[#798282] flex justify-between">
                Clics <strong className="text-[#4d5a5b]">6,9%</strong>
              </p>
              <i
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9eb7b7] rounded-[8px] block h-[6px]"
                style={{ width: "54%" }}
              />
            </div>
            <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff9ed] border border-solid border-[#ede8df] border-[#efc878]! rounded-[10px] p-[16px] relative">
              <small className="tracking-widest">VARIANTE B</small>
              <b className="block mt-[8px] mr-0 mb-[17px] ml-0">
                Una novedad para tu equipo
              </b>
              <p className="text-[#798282] flex justify-between">
                Apertura <strong className="text-[#4d5a5b]">41,2%</strong>
              </p>
              <i
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary) rounded-[8px] block h-[6px]"
                style={{ width: "82%" }}
              />
              <p className="text-[#798282] flex justify-between">
                Clics <strong className="text-[#4d5a5b]">8,7%</strong>
              </p>
              <i
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary) rounded-[8px] block h-[6px]"
                style={{ width: "70%" }}
              />
              <span className="text-(--click-primary-dark) block mt-[14px] [font:700_0.6rem_Poppins,sans-serif]">
                Variante ganadora
              </span>
            </div>
          </div>
        </div>
        <div className="click-feature__copy click-reveal is-visible [@media(max-width:860px)]:max-w-[620px] [@media(max-width:860px)]:order-1">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Pruebas A/B
          </span>
          <h2 className="tracking-[-0.04em]">
            Prueba antes de{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              decidir
            </span>
            .
          </h2>
          <p className="text-(--click-text)">
            Compara variantes y utiliza los resultados reales de tus contactos
            para elegir la comunicación con mejor desempeño.
          </p>
          <ul className="grid gap-[10px] list-none mt-[25px] mr-0 mb-0 ml-0 p-0">
            <li className="pl-[25px]">Comparación de variantes.</li>
            <li className="pl-[25px]">Métricas por versión.</li>
            <li className="pl-[25px]">Identificación de variante ganadora.</li>
            <li className="pl-[25px]">Aprendizaje para futuras campañas.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCadaInteracciNEn() {
  return (
    <section className="click-feature">
      <div className="click-shell click-feature__grid items-center grid gap-[clamp(38px,7vw,95px)]">
        <div className="click-feature__copy click-reveal is-visible [@media(max-width:860px)]:max-w-[620px]">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Visión del contacto
          </span>
          <h2 className="tracking-[-0.04em]">
            Cada interacción en el{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              contexto del cliente
            </span>
            .
          </h2>
          <p className="text-(--click-text)">
            Revisa qué campañas recibió cada contacto, cuáles abrió y qué
            contenidos generaron interés, sin perder el historial de su relación
            con tu empresa.
          </p>
          <ul className="grid gap-[10px] list-none mt-[25px] mr-0 mb-0 ml-0 p-0">
            <li className="pl-[25px]">Historial por contacto.</li>
            <li className="pl-[25px]">Aperturas y clics.</li>
            <li className="pl-[25px]">Campañas recibidas.</li>
            <li className="pl-[25px]">Conexión con la gestión comercial.</li>
          </ul>
        </div>
        <div
          className="click-timeline click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-[#e3ddd2] rounded-[15px] [box-shadow:var(--click-shadow)] p-[25px]"
          role="img"
          aria-label="Mockup ilustrativo de timeline de cliente"
        >
          <div className="click-timeline__head items-center flex gap-[11px] pb-[18px] [border-bottom:1px_solid_rgb(238,232,223)]">
            <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-primary-soft) rounded-[50%] text-(--click-primary-dark) grid h-[38px] place-items-center w-[38px] [font:700_0.78rem_Poppins,sans-serif]">
              CM
            </span>
            <div>
              <b className="block">Camila Muñoz</b>
              <small className="block">Contacto</small>
            </div>
          </div>
          <ol className="list-none mt-[18px] mr-0 mb-0 ml-0 p-0">
            <li className="grid gap-[11px] grid-cols-[32px_1fr] pb-[20px]">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff1db] rounded-[50%] text-(--click-primary-dark) grid h-[31px] place-items-center relative w-[31px] z-1">
                <svg className="fill-none h-[15px] stroke-current w-[15px] [stroke-width:2]">
                  <use {...({ href: "#c-mail" } as any)} />
                </svg>
              </i>
              <div>
                <small className="block">HOY · 10:42</small>
                <b className="block my-px mx-0">Abrió “Lanzamiento julio”</b>
                <span className="text-[#838b8b] block text-[0.62rem]">
                  Email campaign
                </span>
              </div>
            </li>
            <li className="grid gap-[11px] grid-cols-[32px_1fr] pb-[20px]">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff1db] rounded-[50%] text-(--click-primary-dark) grid h-[31px] place-items-center relative w-[31px] z-1">
                <svg className="fill-none h-[15px] stroke-current w-[15px] [stroke-width:2]">
                  <use {...({ href: "#c-link" } as any)} />
                </svg>
              </i>
              <div>
                <small className="block">HOY · 10:44</small>
                <b className="block my-px mx-0">Hizo clic en “Conocer más”</b>
                <span className="text-[#838b8b] block text-[0.62rem]">
                  Landing page
                </span>
              </div>
            </li>
            <li className="grid gap-[11px] grid-cols-[32px_1fr] pb-[20px]">
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff1db] rounded-[50%] text-(--click-primary-dark) grid h-[31px] place-items-center relative w-[31px] z-1">
                <svg className="fill-none h-[15px] stroke-current w-[15px] [stroke-width:2]">
                  <use {...({ href: "#c-page" } as any)} />
                </svg>
              </i>
              <div>
                <small className="block">14 JUL · 09:15</small>
                <b className="block my-px mx-0">Recibió boletín mensual</b>
                <span className="text-[#838b8b] block text-[0.62rem]">
                  Email campaign
                </span>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMarketingConectadoConVentas() {
  return (
    <section className="click-ecosystem bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#21383a] text-white overflow-hidden py-[clamp(76px,10vw,125px)] px-0">
      <div className="click-shell click-ecosystem__layout items-center grid gap-[55px]">
        <div className="click-reveal is-visible [@media(max-width:860px)]:text-center">
          <span className="click-eyebrow items-center text-[#f3bc63] inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Ecosistema IMPULSA
          </span>
          <h2 className="tracking-[-0.04em]">
            Marketing conectado con{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              ventas y atención
            </span>
            .
          </h2>
          <p className="text-[#ffffffb8]">
            IMPULSA Click puede operar como solución de marketing y ampliar su
            contexto al conectarse con las demás plataformas de IMPULSA.
          </p>
          <div className="flex flex-wrap gap-[9px] mt-[25px] [@media(max-width:860px)]:justify-center">
            <span className="border border-solid border-[#ffffff33] rounded-[99px] text-[#ffffffc2] py-[6px] px-[10px] [font:500_0.68rem_Poppins,sans-serif]">
              Integración
            </span>
            <span className="border border-solid border-[#ffffff33] rounded-[99px] text-[#ffffffc2] py-[6px] px-[10px] [font:500_0.68rem_Poppins,sans-serif]">
              Complemento
            </span>
            <span className="border border-solid border-[#ffffff33] rounded-[99px] text-[#ffffffc2] py-[6px] px-[10px] [font:500_0.68rem_Poppins,sans-serif]">
              Según plan
            </span>
          </div>
        </div>
        <div
          className="click-orbit click-reveal is-visible [background:radial-gradient(circle,rgba(240,165,42,0.13),transparent_47%)]"
          aria-label="Diagrama de conexión entre IMPULSA Click, CRM, SAC, contactos, landing pages y campañas"
        >
          <span className="click-orbit__center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-grad) border border-solid border-[#f0a52a99] rounded-[50%] [box-shadow:rgba(240,165,42,0.09)_0px_0px_0px_13px] text-white grid h-[114px] left-1/2 place-content-center absolute text-center top-1/2 w-[114px] z-1 [font:700_0.86rem/1_Poppins,sans-serif]">
            IMPULSA <b className="text-[1.1rem]">Click</b>
          </span>
          <span className="click-orbit__item bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#203839e6] border border-solid border-[#ffffff2e] rounded-[8px] text-white left-[7%] py-[8px] px-[10px] absolute top-[9%] whitespace-nowrap z-2">
            IMPULSA CRM
          </span>
          <span className="click-orbit__item bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#203839e6] border border-solid border-[#ffffff2e] rounded-[8px] text-white py-[8px] px-[10px] absolute right-[6%] top-[11%] whitespace-nowrap z-2">
            IMPULSA SAC
          </span>
          <span className="click-orbit__item item-contacts bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#203839e6] border border-solid border-[#ffffff2e] rounded-[8px] text-white py-[8px] px-[10px] absolute top-[45%] whitespace-nowrap z-2">
            Contactos
          </span>
          <span className="click-orbit__item item-pages bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#203839e6] border border-solid border-[#ffffff2e] rounded-[8px] bottom-[32%] text-white py-[8px] px-[10px] absolute whitespace-nowrap z-2">
            Landing pages
          </span>
          <span className="click-orbit__item bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#203839e6] border border-solid border-[#ffffff2e] rounded-[8px] bottom-[7%] text-white left-[35%] py-[8px] px-[10px] absolute whitespace-nowrap z-2">
            Campañas
          </span>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionMSControlPara() {
  return (
    <section className="click-section click-benefits bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fff8ed]">
      <div className="click-shell">
        <div className="click-section__head click-reveal is-visible mt-0 mr-auto mb-[clamp(34px,5vw,56px)] ml-auto max-w-[760px]">
          <h2 className="tracking-[-0.04em]">
            Más control para marketing. Más{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              contexto para ventas
            </span>
            .
          </h2>
        </div>
        <div className="click-benefits__grid grid gap-[14px]">
          <div className="click-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffbf] border border-solid border-[#d8860221] rounded-[11px] flex gap-[12px] p-[18px]">
            <svg className="text-(--click-primary-dark) fill-none flex-[0_0_22px] h-[22px] stroke-current w-[22px] [stroke-width:1.9]">
              <use {...({ href: "#c-mail" } as any)} />
            </svg>
            <p className="text-[#48575a] font-semibold">
              Gestión centralizada de campañas.
            </p>
          </div>
          <div className="click-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffbf] border border-solid border-[#d8860221] rounded-[11px] flex gap-[12px] p-[18px]">
            <svg className="text-(--click-primary-dark) fill-none flex-[0_0_22px] h-[22px] stroke-current w-[22px] [stroke-width:1.9]">
              <use {...({ href: "#c-copy" } as any)} />
            </svg>
            <p className="text-[#48575a] font-semibold">
              Contenido reutilizable.
            </p>
          </div>
          <div className="click-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffbf] border border-solid border-[#d8860221] rounded-[11px] flex gap-[12px] p-[18px]">
            <svg className="text-(--click-primary-dark) fill-none flex-[0_0_22px] h-[22px] stroke-current w-[22px] [stroke-width:1.9]">
              <use {...({ href: "#c-chart" } as any)} />
            </svg>
            <p className="text-[#48575a] font-semibold">
              Mejor comparación de campañas.
            </p>
          </div>
          <div className="click-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffbf] border border-solid border-[#d8860221] rounded-[11px] flex gap-[12px] p-[18px]">
            <svg className="text-(--click-primary-dark) fill-none flex-[0_0_22px] h-[22px] stroke-current w-[22px] [stroke-width:1.9]">
              <use {...({ href: "#c-clock" } as any)} />
            </svg>
            <p className="text-[#48575a] font-semibold">
              Historial de interacción por contacto.
            </p>
          </div>
          <div className="click-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffbf] border border-solid border-[#d8860221] rounded-[11px] flex gap-[12px] p-[18px]">
            <svg className="text-(--click-primary-dark) fill-none flex-[0_0_22px] h-[22px] stroke-current w-[22px] [stroke-width:1.9]">
              <use {...({ href: "#c-users" } as any)} />
            </svg>
            <p className="text-[#48575a] font-semibold">
              Información de contactos conectada.
            </p>
          </div>
          <div className="click-reveal is-visible items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffbf] border border-solid border-[#d8860221] rounded-[11px] flex gap-[12px] p-[18px]">
            <svg className="text-(--click-primary-dark) fill-none flex-[0_0_22px] h-[22px] stroke-current w-[22px] [stroke-width:1.9]">
              <use {...({ href: "#c-flask" } as any)} />
            </svg>
            <p className="text-[#48575a] font-semibold">
              Mejora continua de campañas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionTeAyudamosAPoner() {
  return (
    <section className="click-service py-[clamp(75px,9vw,110px)] px-0">
      <div className="click-shell click-service__grid items-center grid gap-[clamp(44px,9vw,130px)]">
        <div className="click-service__steps click-reveal is-visible items-center grid gap-[10px] [@media(max-width:620px)]:m-auto [@media(max-width:620px)]:max-w-[330px]">
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffaf0] border border-solid border-[#edcf97] rounded-[50%] text-(--click-primary-dark) grid place-items-center">
            01
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-grad) border border-solid border-[#edcf97] rounded-[50%] text-white grid place-items-center">
            02
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffaf0] border border-solid border-[#edcf97] rounded-[50%] text-(--click-primary-dark) grid place-items-center">
            03
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--click-grad) border border-solid border-[#edcf97] rounded-[50%] text-white grid place-items-center">
            04
          </span>
          <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffaf0] border border-solid border-[#edcf97] rounded-[50%] text-(--click-primary-dark) grid place-items-center">
            05
          </span>
        </div>
        <div className="click-reveal is-visible">
          <span className="click-eyebrow items-center text-(--click-primary-dark) inline-flex gap-[9px] tracking-[0.14em] mt-0 mr-0 mb-[17px] ml-0 uppercase [font:700_0.74rem/1_Poppins,sans-serif]">
            Acompañamiento
          </span>
          <h2 className="tracking-[-0.04em]">
            Te ayudamos a poner tus{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              campañas en marcha
            </span>
            .
          </h2>
          <p className="text-(--click-text)">
            Partimos con la configuración inicial y acompañamos la importación o
            conexión de contactos, la preparación de plantillas, capacitación y
            lanzamiento según el plan.
          </p>
          <a
            className="click-text-link items-center gap-[7px]"
            href="/metodologia"
          >
            Conoce la Metodología IMPULSA{" "}
            <svg className="fill-none h-[18px] stroke-current w-[18px] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.2]">
              <use {...({ href: "#c-arrow" } as any)} />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionIMPULSAClickSeAdapta() {
  return (
    <section className="click-section click-use-cases">
      <div className="click-shell">
        <div className="click-section__head click-reveal is-visible mt-0 mr-auto mb-[clamp(34px,5vw,56px)] ml-auto max-w-[760px]">
          <h2 className="tracking-[-0.04em]">
            IMPULSA Click se adapta a distintos objetivos de{" "}
            <span className="bg-clip-text [-webkit-text-fill-color:transparent]">
              comunicación
            </span>
            .
          </h2>
        </div>
        <div className="click-use-cases__grid grid gap-[15px]">
          <article className="click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-tl-none rounded-tr-none rounded-br-[12px] rounded-bl-[12px] [box-shadow:rgba(54,38,13,0.06)_0px_7px_24px] p-[25px] [border-top:3px_solid_var(--click-primary)]">
            <b>01</b>
            <h3 className="text-(--click-ink) text-[1.03rem]! tracking-tight mt-[19px] mr-0 mb-[7px] ml-0 mt-[18px]! [font:700_1.12rem_Poppins,sans-serif]">
              Generación de demanda
            </h3>
            <p className="text-(--click-text)">
              Campañas y landing pages para captar y activar prospectos.
            </p>
          </article>
          <article className="click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-tl-none rounded-tr-none rounded-br-[12px] rounded-bl-[12px] [box-shadow:rgba(54,38,13,0.06)_0px_7px_24px] p-[25px] [border-top:3px_solid_var(--click-primary)]">
            <b>02</b>
            <h3 className="text-(--click-ink) text-[1.03rem]! tracking-tight mt-[19px] mr-0 mb-[7px] ml-0 mt-[18px]! [font:700_1.12rem_Poppins,sans-serif]">
              Reactivación de clientes
            </h3>
            <p className="text-(--click-text)">
              Segmenta tu base y comunica novedades, productos y oportunidades.
            </p>
          </article>
          <article className="click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-tl-none rounded-tr-none rounded-br-[12px] rounded-bl-[12px] [box-shadow:rgba(54,38,13,0.06)_0px_7px_24px] p-[25px] [border-top:3px_solid_var(--click-primary)]">
            <b>03</b>
            <h3 className="text-(--click-ink) text-[1.03rem]! tracking-tight mt-[19px] mr-0 mb-[7px] ml-0 mt-[18px]! [font:700_1.12rem_Poppins,sans-serif]">
              Comunicación comercial
            </h3>
            <p className="text-(--click-text)">
              Mantén informados a clientes y prospectos con mensajes medibles.
            </p>
          </article>
          <article className="click-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-tl-none rounded-tr-none rounded-br-[12px] rounded-bl-[12px] [box-shadow:rgba(54,38,13,0.06)_0px_7px_24px] p-[25px] [border-top:3px_solid_var(--click-primary)]">
            <b>04</b>
            <h3 className="text-(--click-ink) text-[1.03rem]! tracking-tight mt-[19px] mr-0 mb-[7px] ml-0 mt-[18px]! [font:700_1.12rem_Poppins,sans-serif]">
              Fidelización
            </h3>
            <p className="text-(--click-text)">
              Desarrolla comunicaciones recurrentes según los intereses y el
              historial del cliente.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] text-[#d1e5e5] font-[family-name:Roboto,Arial,sans-serif] pt-[65px] pr-0 pb-[25px] pl-0 [@media(max-width:560px)]:pt-[65px] [@media(max-width:560px)]:pr-0 [@media(max-width:560px)]:pb-[25px] [@media(max-width:560px)]:pl-0">
      <div className="suite-container m-auto">
        <div className="footer-grid grid">
          <div>
            <img
              className="block h-auto max-w-full w-[180px]"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="IMPULSA Suite"
            />
            <p className="text-[#a8c7c6]">
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners items-center flex gap-[9px] m-0">
              <img
                className="max-h-[30px] max-w-[52px] object-contain opacity-80"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span className="text-white pl-[9px] [border-left:1px_solid_rgba(255,255,255,0.2)] [font:600_0.76rem_Poppins,Arial,sans-serif]">
                Meta
                <br />
                <small className="font-normal">Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="text-white tracking-[0px] mt-[2px] mr-0 mb-[17px] ml-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
              Productos
            </h3>
            <a href="/crm">IMPULSA CRM</a>
            <a href="/sac">IMPULSA SAC</a>
            <a href="/complementos">Complementos</a>
            <a href="/metodologia">Metodología</a>
          </div>
          <div>
            <h3 className="text-white tracking-[0px] mt-[2px] mr-0 mb-[17px] ml-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
              Empresa
            </h3>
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
            <h3 className="text-white tracking-[0px] mt-[2px] mr-0 mb-[17px] ml-0 [font:600_0.9rem_Poppins,Arial,sans-serif]">
              Recursos
            </h3>
            <a
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e3b-1e92-74f3-9241-473644d6495f"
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
              className="place-items-center"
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
              className="place-items-center"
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
              className="place-items-center"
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
              className="place-items-center"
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
