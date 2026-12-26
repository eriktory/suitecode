import { usePortalForm } from "@/hooks/use-portal-form";
import type { CSSProperties } from "react";
import { useEffect } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/unidos.funcionalidades.css?raw";

export const Route = createFileRoute("/unidos_/funcionalidades")({
  head: () => ({
    meta: [
      { title: "Funcionalidades de Unidos | Intranet social y colaboración" },
      {
        name: "description",
        content: "Funcionalidades de Unidos | Intranet social y colaboración",
      },
      {
        property: "og:title",
        content: "Funcionalidades de Unidos | Intranet social y colaboración",
      },
      {
        property: "og:description",
        content: "Funcionalidades de Unidos | Intranet social y colaboración",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "unidos-page" },
    },
  },
  component: Index,
});

function Index() {
  const portalForm = usePortalForm("/unidos/funcionalidades");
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
          <h3>Conversemos sobre tu organización</h3>
          <p className="form-subtitle">
            Cuéntanos cómo quieres ordenar la comunicación interna y los
            procesos de tu equipo.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-funcionalidades-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-web">
                Página web de tu empresa
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-funcionalidades-telefono">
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
                aria-controls="unidos-funcionalidades-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-funcionalidades-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div
                className="iti-dropdown"
                id="unidos-funcionalidades-pais-menu"
                hidden
              >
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
            <label htmlFor="unidos-funcionalidades-comentarios">
              Comentarios
            </label>
            <textarea
              id="unidos-funcionalidades-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar demostración{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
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
          <h3>Conversemos sobre tu organización</h3>
          <p className="form-subtitle">
            Cuéntanos cómo quieres ordenar la comunicación interna y los
            procesos de tu equipo.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-funcionalidades-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-web">
                Página web de tu empresa
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-funcionalidades-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="false"
                aria-controls="unidos-funcionalidades-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-funcionalidades-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div
                className="iti-dropdown"
                id="unidos-funcionalidades-pais-menu"
                hidden
              >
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
            <label htmlFor="unidos-funcionalidades-comentarios">
              Comentarios
            </label>
            <textarea
              id="unidos-funcionalidades-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar demostración{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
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
          <h3>Conversemos sobre tu organización</h3>
          <p className="form-subtitle">
            Cuéntanos cómo quieres ordenar la comunicación interna y los
            procesos de tu equipo.
          </p>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-nombre">
                Nombre <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-nombre"
                name="nombre-contacto"
                placeholder="Nombre"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-empresa">
                Empresa <span className="req">*</span>
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-empresa"
                name="nombre-cliente"
                placeholder="Empresa"
                autoComplete="organization"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-email">
                Mail <span className="req">*</span>
              </label>
              <input
                type="email"
                id="unidos-funcionalidades-email"
                name="email-contacto"
                placeholder="Mail"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unidos-funcionalidades-web">
                Página web de tu empresa
              </label>
              <input
                type="text"
                id="unidos-funcionalidades-web"
                name="web-empresa"
                placeholder="Página web de tu empresa"
                autoComplete="url"
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="unidos-funcionalidades-telefono">
              Teléfono <span className="req">*</span>
            </label>
            <div className="iti open" data-site-import-carousel-root="1">
              <button
                className="iti-btn"
                type="button"
                aria-label="Seleccionar código de país"
                aria-expanded="true"
                aria-controls="unidos-funcionalidades-pais-menu"
              >
                <span>🇺🇸</span>
                <span>+1</span>
                <svg className="iti-caret">
                  <use {...({ href: "#i-chev" } as any)} />
                </svg>
              </button>
              <input
                type="tel"
                id="unidos-funcionalidades-telefono"
                name="telefono-contacto"
                placeholder="9 1234 5678"
                autoComplete="tel-national"
                required
              />
              <div
                className="iti-dropdown"
                id="unidos-funcionalidades-pais-menu"
              >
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
            <label htmlFor="unidos-funcionalidades-comentarios">
              Comentarios
            </label>
            <textarea
              id="unidos-funcionalidades-comentarios"
              name="comentarios"
              placeholder="Cuéntenos en detalle qué necesita"
            />
          </div>
          <button type="submit">
            Solicitar demostración{" "}
            <svg>
              <use {...({ href: "#u-arrow" } as any)} />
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
          '@layer imported-inline{@media(max-width:767px){[data-import-mobile-style="0"]{transform:none!important;}}}'
        }
      </style>
      <svg className="unidos-sprite absolute" aria-hidden="true">
        <defs>
          <symbol id="u-arrow" viewBox="0 0 24 24">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </symbol>
          <symbol id="u-news" viewBox="0 0 24 24">
            <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />
          </symbol>
          <symbol id="u-users" viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-11a3 3 0 1 0 0-6m2 17v-2a6 6 0 0 0-3-5.2" />
          </symbol>
          <symbol id="u-file" viewBox="0 0 24 24">
            <path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6m-6 4h5" />
          </symbol>
          <symbol id="u-flow" viewBox="0 0 24 24">
            <path d="M6 4h12v5H6zM6 15h12v5H6zM12 9v6M9 12l3 3 3-3" />
          </symbol>
          <symbol id="u-search" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="6" />
            <path d="m16 16 4 4" />
          </symbol>
          <symbol id="u-check" viewBox="0 0 24 24">
            <path d="m5 12 4 4L19 6" />
          </symbol>
          <symbol id="u-menu" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </symbol>
        </defs>
      </svg>
      <header
        className="unidos-header bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffe6] sticky top-0 z-50 [backdrop-filter:blur(16px)]"
        ref={(node) => {
          menuRoot0.current = node;
        }}
        id="unidosHeader"
      >
        <div className="unidos-shell unidos-header__inner justify-between m-auto">
          <a
            className="unidos-brand tracking-[-0.06em]"
            aria-label="Unidos, inicio"
            href="/unidos"
          >
            <img
              className="unidos-brand__logo"
              width={702}
              height={242}
              src="/site-assets/fb28d291738f0950.png"
              alt="Unidos"
            />
          </a>
          <nav
            className={
              "unidos-nav gap-[27px] [@media(max-width:900px)]:bg-none [@media(max-width:900px)]:[background-position:0%_0%] [@media(max-width:900px)]:[background-size:auto_auto] [@media(max-width:900px)]:[background-repeat:repeat] [@media(max-width:900px)]:[background-origin:padding-box] [@media(max-width:900px)]:[background-clip:border-box] [@media(max-width:900px)]:[background-attachment:scroll] [@media(max-width:900px)]:bg-white [@media(max-width:900px)]:[box-shadow:rgba(43,31,81,0.08)_0px_15px_25px] [@media(max-width:900px)]:flex-col [@media(max-width:900px)]:left-0 [@media(max-width:900px)]:py-[20px] [@media(max-width:900px)]:px-[24px] [@media(max-width:900px)]:fixed [@media(max-width:900px)]:right-0 [@media(max-width:900px)]:[border-bottom:1px_solid_var(--unidos-line)]" +
              (mobileMenuOpen ? " is-open" : "")
            }
            id="unidosNav"
            aria-label="Navegación principal"
          >
            <a href="/">Inicio</a>
            <a href="/unidos">Unidos</a>
            <a className="is-active" aria-current="page" href="#">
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
                className="solutions-menu__trigger items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-transparent cursor-pointer gap-[5px]"
                aria-expanded={openMenu0 === "observed-0"}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpenMenu0((open) =>
                    open === "observed-0" ? null : "observed-0",
                  );
                }}
                type="button"
                aria-controls="unidosSolutionsMenu"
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
                id="unidosSolutionsMenu"
                data-site-import-observed-popup=""
                data-site-import-responsive="440"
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
            <a href="/unidos/planes">Planes</a>
            <a
              href="https://app.sistemaimpulsa.com/?ph_id=01a29e3b-1ed6-76c5-a132-d5285ec28c0c"
              rel="noopener"
              target="_blank"
            >
              Ingresar
            </a>
            <a className="unidos-nav__mobile-cta" href="#contacto">
              Solicitar demostración
            </a>
          </nav>
          <div className="unidos-header__actions">
            <a
              className="unidos-button unidos-button--small items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] gap-[8px] justify-center py-[10px] px-[15px]"
              href="#contacto"
            >
              Solicitar demostración
            </a>
            <button
              className="unidos-menu [@media(max-width:900px)]:bg-none [@media(max-width:900px)]:[background-position:0%_0%] [@media(max-width:900px)]:[background-size:auto_auto] [@media(max-width:900px)]:[background-repeat:repeat] [@media(max-width:900px)]:[background-origin:padding-box] [@media(max-width:900px)]:[background-clip:border-box] [@media(max-width:900px)]:[background-attachment:scroll] [@media(max-width:900px)]:bg-transparent [@media(max-width:900px)]:text-(--unidos-primary) [@media(max-width:900px)]:p-[6px] [@media(max-width:900px)]:[border:0px]"
              id="unidosMenu"
              type="button"
              aria-label="Abrir menú"
              aria-controls="unidosNav"
              aria-expanded={mobileMenuOpen}
              ref={mobileMenuButton}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              <svg>
                <use {...({ href: "#u-menu" } as any)} />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <main>
        <ImportedSectionTodoLoQueTu />
        <nav
          className="unidos-features-nav bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#fffffff0] sticky z-20 [backdrop-filter:blur(12px)] [border-bottom:1px_solid_var(--unidos-line)] [@media(prefers-reduced-motion:reduce)]:scroll-auto"
          aria-label="Áreas de funcionalidades"
        >
          <div className="unidos-shell m-auto overflow-x-auto">
            <a
              data-site-import-scroll-header={
                '{"mobile":{"added":["is-current"],"removed":[],"threshold":2532}}'
              }
              href="#comunicacion"
            >
              Comunicación
            </a>
            <a
              data-site-import-scroll-header={
                '{"mobile":{"added":["is-current"],"removed":[],"threshold":3798}}'
              }
              href="#conocimiento"
            >
              Conocimiento + IA
            </a>
            <a
              className="is-current"
              data-site-import-scroll-header={
                '{"mobile":{"added":["is-current"],"removed":[],"threshold":5697}}'
              }
              href="#personas"
            >
              Personas y cultura
            </a>
            <a
              data-site-import-scroll-header={
                '{"mobile":{"added":[],"removed":["is-current"],"threshold":2532}}'
              }
              href="#procesos"
            >
              Procesos internos
            </a>
          </div>
        </nav>
        <section className="unidos-features-overview" id="funcionalidades">
          <div className="unidos-shell m-auto">
            <header
              className="unidos-section__head unidos-reveal is-visible"
              data-site-import-scroll-header={
                '{"desktop":{"added":["is-visible"],"removed":[],"threshold":648}}'
              }
            >
              <span className="unidos-eyebrow">
                Una plataforma, cuatro áreas
              </span>
              <h2>
                Capacidades que conectan la <span>operación interna</span>.
              </h2>
            </header>
            <div className="unidos-feature-overview bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white">
              <a className="unidos-reveal is-visible" href="#comunicacion">
                <svg>
                  <use {...({ href: "#u-news" } as any)} />
                </svg>
                <h3>Comunicación y colaboración</h3>
                <p>
                  Noticias, canales, chat y contenidos para mantener a los
                  equipos alineados.
                </p>
                <span className="mt-[14px]">Explorar →</span>
              </a>
              <a className="unidos-reveal is-visible" href="#conocimiento">
                <svg>
                  <use {...({ href: "#u-search" } as any)} />
                </svg>
                <h3>Conocimiento + IA</h3>
                <p>
                  Documentos, información corporativa y consultas sobre fuentes
                  autorizadas.
                </p>
                <span className="mt-[14px]">Explorar →</span>
              </a>
              <a className="unidos-reveal is-visible" href="#personas">
                <svg>
                  <use {...({ href: "#u-users" } as any)} />
                </svg>
                <h3>Personas y cultura</h3>
                <p>
                  Directorio, calendario, encuestas y buzones de participación.
                </p>
                <span className="mt-[14px]">Explorar →</span>
              </a>
              <a className="unidos-reveal is-visible" href="#procesos">
                <svg>
                  <use {...({ href: "#u-flow" } as any)} />
                </svg>
                <h3>Procesos internos</h3>
                <p>
                  Vacaciones, documentos personales, certificados y firma
                  unificada.
                </p>
                <span className="mt-[14px]">Explorar →</span>
              </a>
            </div>
          </div>
        </section>
        <ImportedSectionLaInformaciNY />
        <ImportedSectionElConocimientoDeLa />
        <section className="unidos-feature-domain" id="personas">
          <div className="unidos-shell m-auto">
            <header
              className="unidos-feature-domain__head unidos-reveal is-visible"
              data-site-import-scroll-header={
                '{"desktop":{"added":["is-visible"],"removed":[],"threshold":3240}}'
              }
            >
              <span className="unidos-eyebrow">Personas y cultura</span>
              <h2>
                Más información, participación y conexión entre{" "}
                <span>las personas</span>.
              </h2>
            </header>
            <div className="unidos-personas-grid">
              <article className="unidos-reveal is-visible">
                <img
                  className="border border-solid border-[#eeeaf5] rounded-[9px]"
                  width={1000}
                  height={1000}
                  src="/site-assets/c5dce7e34d98a542.png"
                  alt="Vista del directorio de Unidos"
                />
                <h3>Directorio</h3>
                <p>
                  Consulta perfiles, áreas, cargos y datos de contacto para
                  conocer mejor a las personas de la organización.
                </p>
              </article>
              <article className="unidos-reveal is-visible">
                <img
                  className="border border-solid border-[#eeeaf5] rounded-[9px]"
                  width={1000}
                  height={1000}
                  src="/site-assets/74d6cbdfc81dcf45.png"
                  alt="Vista del calendario de Unidos"
                />
                <h3>Calendario</h3>
                <p>
                  Reúne cumpleaños, aniversarios, eventos y fechas relevantes
                  para la organización.
                </p>
              </article>
              <article className="unidos-reveal is-visible">
                <img
                  className="border border-solid border-[#eeeaf5] rounded-[9px]"
                  width={1000}
                  height={1000}
                  src="/site-assets/c5f3899500fa1cbc.png"
                  alt="Vista de encuestas internas en Unidos"
                />
                <h3>Encuestas</h3>
                <p>
                  Crea consultas, votaciones y encuestas internas para conocer
                  la opinión de los equipos.
                </p>
              </article>
              <article className="unidos-reveal is-visible">
                <img
                  className="border border-solid border-[#eeeaf5] rounded-[9px]"
                  width={1000}
                  height={1000}
                  src="/site-assets/77ab86e171c6574b.png"
                  alt="Vista de buzones en Unidos"
                />
                <h3>Buzones</h3>
                <p>
                  Crea formularios internos para recibir solicitudes, ideas,
                  consultas o retroalimentación de los colaboradores.
                </p>
              </article>
            </div>
          </div>
        </section>
        <ImportedSectionSolicitudesYDocumentosCon />
        <section className="unidos-platform-trust [background:linear-gradient(120deg,rgb(48,36,86),rgb(71,50,136))] text-white">
          <div className="unidos-shell unidos-platform-trust__inner unidos-reveal is-visible m-auto max-w-[860px]">
            <svg className="flex-none [@media(max-width:560px)]:mb-[17px]">
              <use {...({ href: "#u-check" } as any)} />
            </svg>
            <div>
              <span className="unidos-eyebrow">Plataforma</span>
              <h2>Disponible desde cualquier lugar.</h2>
              <p>
                Unidos opera en la nube para facilitar el acceso mediante
                navegador, mantener la plataforma actualizada y acompañar su
                operación según el plan.
              </p>
            </div>
          </div>
        </section>
        <section
          className="unidos-features-final [background:radial-gradient(circle_at_50%_0px,rgb(232,225,248),transparent_55%),rgb(255,255,255)] text-center"
          id="unidos-features-cta"
        >
          <div className="unidos-shell unidos-reveal is-visible m-auto max-w-[780px]">
            <span className="unidos-eyebrow">Conversemos</span>
            <h2>
              Conecta la comunicación y los procesos internos de{" "}
              <span>tu empresa</span>.
            </h2>
            <p>
              Te ayudamos a definir qué capacidades necesita tu organización y
              cómo implementarlas para que las personas realmente las utilicen.
            </p>
            <div className="unidos-actions flex-wrap mt-[28px]">
              <a
                className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
                href="#contacto"
              >
                Solicitar demostración{" "}
                <svg>
                  <use {...({ href: "#u-arrow" } as any)} />
                </svg>
              </a>
              <a
                className="unidos-button unidos-button--secondary items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-transparent border-(--unidos-primary-muted)! rounded-[10px] gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
                href="/unidos"
              >
                Volver a Unidos
              </a>
            </div>
          </div>
        </section>
        <section
          className="unidos-demo [background:linear-gradient(135deg,rgb(45,34,86),rgb(29,26,44))]"
          id="contacto"
        >
          <div className="unidos-shell m-auto">
            <header
              className="unidos-demo__head unidos-reveal is-visible"
              data-site-import-scroll-header={
                '{"desktop":{"added":["is-visible"],"removed":[],"threshold":5832}}'
              }
            >
              <span className="unidos-eyebrow">Hablemos</span>
              <h2>Agenda tu demo y conoce UNIDOS en 30 minutos.</h2>
            </header>
            <div className="unidos-demo__grid">
              <div className="contact-faq min-w-0 [@media(max-width:860px)]:max-w-[700px]">
                <h3 className="cf-title tracking-[-0.035em]">
                  Preguntas frecuentes
                </h3>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Qué es Unidos?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Es una intranet para centralizar comunicación interna,
                    conocimiento y procesos de tu organización.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Podemos organizar canales por áreas o equipos?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Sí. Puedes estructurar espacios para áreas, sedes, proyectos
                    o comunidades según la forma en que trabaja tu empresa.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Se pueden publicar noticias y comunicados?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Sí. Unidos permite compartir novedades, comunicados y
                    contenidos con las audiencias que definas.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Cómo se administran los documentos internos?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Puedes centralizar políticas, procedimientos y otros
                    documentos en una biblioteca organizada por categorías y
                    permisos.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Incluye procesos y aprobaciones?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Permite configurar solicitudes internas y flujos de
                    aprobación de acuerdo con el alcance de tu implementación.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Se integra con otras plataformas?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Las integraciones se evalúan según los sistemas
                    involucrados, la configuración y el alcance definido para tu
                    proyecto.
                  </p>
                </details>
                <details className="faq-item mt-0 mr-0 mb-[10px] ml-0 py-0 px-[15px]">
                  <summary className="items-center text-white cursor-pointer gap-[9px] justify-between list-none py-[15px] px-0 [font:600_0.86rem/1.4_Poppins,Arial,sans-serif]">
                    ¿Incluye acompañamiento de implementación?{" "}
                    <span className="q-ic" aria-hidden="true">
                      <svg>
                        <use {...({ href: "#u-arrow" } as any)} />
                      </svg>
                    </span>
                  </summary>
                  <p>
                    Sí. El servicio contempla configuración, puesta en marcha y
                    acompañamiento según el plan contratado.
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
        id="batBeacon748192848562"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon221505920025"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionTodoLoQueTu() {
  return (
    <section
      className="unidos-features-hero [background:radial-gradient(circle_at_78%_25%,rgba(102,80,168,0.2),transparent_28%),radial-gradient(circle_at_10%_10%,rgba(43,166,180,0.12),transparent_25%),rgb(250,249,254)]"
      id="producto"
    >
      <div className="unidos-shell unidos-features-hero__grid m-auto">
        <div className="unidos-reveal is-visible">
          <span className="unidos-eyebrow">Funcionalidades · Unidos</span>
          <h1>
            Todo lo que tu organización necesita para{" "}
            <span>comunicarse, colaborar y avanzar</span>.
          </h1>
          <p>
            Centraliza noticias, conversaciones, conocimiento y procesos
            internos en una plataforma diseñada para conectar a las personas con
            la información de tu empresa.
          </p>
          <div className="unidos-actions flex-wrap mt-[28px]">
            <a
              className="unidos-button items-center [background:linear-gradient(120deg,var(--unidos-primary),var(--unidos-primary-bright))] border border-solid border-transparent rounded-[10px] gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
              href="#contacto"
            >
              Solicitar demostración{" "}
              <svg>
                <use {...({ href: "#u-arrow" } as any)} />
              </svg>
            </a>
            <a
              className="unidos-button unidos-button--secondary items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white border border-solid border-transparent border-(--unidos-primary-muted)! rounded-[10px] gap-[8px] justify-center py-[13px] px-[20px] [@media(max-width:560px)]:w-full"
              href="#funcionalidades"
            >
              Explorar funcionalidades
            </a>
          </div>
        </div>
        <div
          className="unidos-features-dashboard unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[16px] [box-shadow:rgba(43,31,81,0.15)_0px_25px_55px] overflow-hidden [border:1px_solid_var(--unidos-primary-muted)] [@media(max-width:900px)]:m-auto [@media(max-width:900px)]:max-w-[620px]"
          role="img"
          aria-label="Mockup ilustrativo de las funcionalidades de Unidos"
        >
          <header className="items-center gap-[14px] h-[48px]">
            <b>
              <span>Unidos</span>
            </b>
            <small>Inicio</small>
            <em className="ml-auto">3 notificaciones</em>
          </header>
          <div>
            <aside>
              <span className="is-active">Inicio</span>
              <span>Canales</span>
              <span>Chat</span>
              <span>Biblioteca</span>
              <span>Firma unificada</span>
            </aside>
            <section>
              <article>
                <small>NOTICIAS</small>
                <b>Actualización para los equipos</b>
                <p>Revisa los materiales y documentos disponibles.</p>
                <span>24 reacciones · 12 comentarios</span>
              </article>
              <div className="unidos-features-dashboard__split mt-[10px]">
                <div className="border border-solid border-[#eeeaf5] rounded-[8px]">
                  <small># equipo-operaciones</small>
                  <b>Coordinación de la semana</b>
                  <p>Camila: dejé el material actualizado.</p>
                </div>
                <div className="border border-solid border-[#eeeaf5] rounded-[8px]">
                  <small>COACH IA</small>
                  <b>Encontré la política solicitada</b>
                  <p>Basada en contenido autorizado.</p>
                </div>
              </div>
            </section>
          </div>
          <footer className="items-center gap-[14px] h-[43px]">
            <span>Firma unificada · 1 documento pendiente</span>
            <b>Estado: en revisión</b>
          </footer>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLaInformaciNY() {
  return (
    <section className="unidos-feature-domain" id="comunicacion">
      <div className="unidos-shell m-auto">
        <header
          className="unidos-feature-domain__head unidos-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":1296}}'
          }
        >
          <span className="unidos-eyebrow">Comunicación y colaboración</span>
          <h2>
            La información y las conversaciones de tu empresa en{" "}
            <span>un solo lugar</span>.
          </h2>
          <p>
            Publica novedades y crea espacios para que las personas se coordinen
            sin perder el contexto de cada tema.
          </p>
        </header>
        <div className="unidos-feature-row mb-[38px]">
          <div
            className="unidos-channel-mockup unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.1)_0px_18px_42px] min-h-[290px] overflow-hidden [border:1px_solid_var(--unidos-line)]"
            role="img"
            aria-label="Mockup ilustrativo de canales y chat"
          >
            <aside>
              <b>Canales</b>
              <span className="is-active"># gerencia</span>
              <span># operaciones</span>
              <span># proyecto-norte</span>
              <b>Chat</b>
              <span>Camila Muñoz</span>
            </aside>
            <div>
              <header>
                <b># operaciones</b>
                <small>14 integrantes</small>
              </header>
              <p>
                <i>CM</i>
                <span>
                  <b>Camila Muñoz</b>
                  <small>Compartió la actualización de esta semana.</small>
                </span>
              </p>
              <p>
                <i>AR</i>
                <span>
                  <b>Andrés Rojas</b>
                  <small>Gracias, ya está revisado.</small>
                </span>
              </p>
              <footer>Escribe un mensaje…</footer>
            </div>
          </div>
          <div className="unidos-feature-row__copy unidos-reveal is-visible">
            <h3>Canales + Chat</h3>
            <p>
              Crea espacios por área, proyecto, sede o comunidad para organizar
              la comunicación y mantener cada conversación en contexto. El chat
              facilita conversaciones directas entre personas y equipos dentro
              de la plataforma.
            </p>
            <ul>
              <li>Espacios por equipo, proyecto o comunidad.</li>
              <li>Conversaciones directas y de equipo.</li>
              <li>Historial para conservar el contexto.</li>
              <li>Comunicación centralizada dentro de Unidos.</li>
            </ul>
          </div>
        </div>
        <div className="unidos-feature-grid">
          <article className="unidos-reveal is-visible items-center">
            <img
              className="border border-solid border-[#eeeaf5] rounded-[9px]"
              width={1000}
              height={1000}
              src="/site-assets/ae9f42744320a0fd.png"
              alt="Vista de publicaciones de noticias en Unidos"
            />
            <div>
              <h3>Noticias</h3>
              <p>
                Publica novedades, comunicados y contenidos relevantes para toda
                la organización o audiencias específicas.
              </p>
            </div>
          </article>
          <article className="unidos-reveal is-visible items-center">
            <img
              className="border border-solid border-[#eeeaf5] rounded-[9px]"
              width={1000}
              height={1000}
              src="/site-assets/160888eebaafc88a.png"
              alt="Vista de galerías multimedia en Unidos"
            />
            <div>
              <h3>Galerías</h3>
              <p>
                Comparte fotografías, videos y contenidos multimedia vinculados
                con actividades y comunicación corporativa.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionElConocimientoDeLa() {
  return (
    <section
      className="unidos-feature-domain bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe]"
      id="conocimiento"
    >
      <div className="unidos-shell m-auto">
        <header
          className="unidos-feature-domain__head unidos-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":2592}}'
          }
        >
          <span className="unidos-eyebrow">Conocimiento + IA</span>
          <h2>
            El conocimiento de la empresa, organizado y{" "}
            <span>fácil de consultar</span>.
          </h2>
          <p>
            Organiza políticas, procedimientos, beneficios y contenidos
            institucionales en espacios fáciles de encontrar.
          </p>
        </header>
        <div className="unidos-knowledge-grid mb-[22px]">
          <div
            className="unidos-library-visual unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.08)_0px_16px_36px] overflow-hidden [border:1px_solid_var(--unidos-line)]"
            role="img"
            aria-label="Mockup ilustrativo de biblioteca de documentos"
          >
            <header>
              <b>Biblioteca interna</b>
              <span>⌕ Buscar documentos</span>
            </header>
            <div>
              <aside>
                <b>Categorías</b>
                <span>Políticas</span>
                <span>Personas</span>
                <span>Operaciones</span>
                <span>Beneficios</span>
              </aside>
              <section>
                <small>DOCUMENTOS DESTACADOS</small>
                <article>
                  <svg>
                    <use {...({ href: "#u-file" } as any)} />
                  </svg>
                  <span>
                    <b>Política de trabajo híbrido</b>
                    <small>Personas · Actualizada hoy</small>
                  </span>
                </article>
                <article>
                  <svg>
                    <use {...({ href: "#u-file" } as any)} />
                  </svg>
                  <span>
                    <b>Procedimiento de solicitudes</b>
                    <small>Operaciones · Documento interno</small>
                  </span>
                </article>
              </section>
            </div>
          </div>
          <div
            className="unidos-coach-mockup unidos-reveal is-visible self-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.08)_0px_16px_36px] overflow-hidden [border:1px_solid_var(--unidos-line)]"
            role="img"
            aria-label="Mockup ilustrativo de Coach IA"
          >
            <header className="items-center gap-[9px]">
              <i>✦</i>
              <span>
                <b>Coach IA</b>
                <small>Consulta información interna</small>
              </span>
            </header>
            <p className="unidos-coach-mockup__question bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f1edf9] rounded-[9px]">
              ¿Dónde encuentro la política de trabajo híbrido?
            </p>
            <p className="unidos-coach-mockup__answer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[9px] [border:1px_solid_var(--unidos-primary-muted)]">
              <b>Encontré información relacionada.</b> Puedes revisar la
              política disponible en la biblioteca de Personas.
            </p>
            <small>
              Respuesta orientada a contenidos autorizados por la organización.
            </small>
          </div>
        </div>
        <div className="unidos-feature-grid unidos-feature-grid--three">
          <article className="unidos-reveal is-visible items-center">
            <svg>
              <use {...({ href: "#u-file" } as any)} />
            </svg>
            <h3>Información corporativa</h3>
            <p>
              Reúne políticas, procedimientos, beneficios y contenidos
              institucionales.
            </p>
          </article>
          <article className="unidos-reveal is-visible items-center">
            <svg>
              <use {...({ href: "#u-search" } as any)} />
            </svg>
            <h3>Librería digital</h3>
            <p>
              Centraliza documentos y archivos corporativos según los permisos
              definidos.
            </p>
          </article>
          <article className="unidos-reveal is-visible items-center">
            <i>✦</i>
            <h3>Coach IA</h3>
            <p>
              Permite consultar información interna utilizando fuentes
              autorizadas por la organización.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSolicitudesYDocumentosCon() {
  return (
    <section
      className="unidos-feature-domain bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#faf9fe]"
      id="procesos"
    >
      <div className="unidos-shell m-auto">
        <header
          className="unidos-feature-domain__head unidos-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":3888}}'
          }
        >
          <span className="unidos-eyebrow">Procesos internos</span>
          <h2>
            Solicitudes y documentos con mayor <span>trazabilidad</span>.
          </h2>
        </header>
        <div className="unidos-feature-row unidos-feature-row--reverse mb-[38px]">
          <div
            className="unidos-signature-mockup unidos-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[15px] [box-shadow:rgba(43,31,81,0.08)_0px_16px_36px] overflow-hidden [border:1px_solid_var(--unidos-line)] [@media(max-width:900px)]:order-2"
            role="img"
            aria-label="Mockup ilustrativo de firma unificada"
          >
            <header>
              <span>Firma unificada</span>
              <b>1 pendiente</b>
            </header>
            <article>
              <small>DOCUMENTO</small>
              <h3>Certificado de antigüedad</h3>
              <p>Participantes: Camila Muñoz · Personas</p>
              <ol>
                <li className="is-done">✓ Documento preparado</li>
                <li className="is-active">2 Firma pendiente</li>
                <li>3 Documento disponible</li>
              </ol>
            </article>
            <footer>Historial del proceso disponible</footer>
          </div>
          <div className="unidos-feature-row__copy unidos-reveal is-visible">
            <h3>Documentos y firmas</h3>
            <p>
              Centraliza solicitudes de firma, participantes, estados y
              documentos firmados dentro de un mismo proceso. Los certificados
              de antigüedad pueden gestionarse como parte de estos flujos
              internos.
            </p>
            <ul>
              <li>Solicitudes y participantes en un solo proceso.</li>
              <li>Estados pendientes y completados.</li>
              <li>Historial asociado a documentos internos.</li>
              <li>Sin afirmar condiciones legales no verificadas.</li>
            </ul>
          </div>
        </div>
        <div className="unidos-feature-grid unidos-feature-grid--three">
          <article className="unidos-reveal is-visible items-center">
            <img
              className="border border-solid border-[#eeeaf5] rounded-[9px]"
              width={1000}
              height={1000}
              src="/site-assets/0ed5c0744a5cf400.png"
              alt="Vista de solicitudes de vacaciones en Unidos"
            />
            <h3>Vacaciones</h3>
            <p>
              Permite solicitar, revisar y aprobar vacaciones, manteniendo un
              historial del proceso.
            </p>
          </article>
          <article className="unidos-reveal is-visible items-center">
            <img
              className="border border-solid border-[#eeeaf5] rounded-[9px]"
              width={1000}
              height={1000}
              src="/site-assets/b24219d92094bf0a.png"
              alt="Vista de liquidaciones en Unidos"
            />
            <h3>Liquidaciones</h3>
            <p>
              Entrega acceso privado a liquidaciones y documentos personales
              autorizados.
            </p>
          </article>
          <article className="unidos-reveal is-visible items-center">
            <img
              className="border border-solid border-[#eeeaf5] rounded-[9px]"
              width={1000}
              height={1000}
              src="/site-assets/9ee2db4d0e3349ac.png"
              alt="Vista de certificados de antigüedad en Unidos"
            />
            <h3>Certificados</h3>
            <p>
              Genera documentos internos como certificados de antigüedad a
              partir de la información y flujo configurado.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className="suite-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] font-[family-name:Roboto,Arial,sans-serif]">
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
            <p>
              Digitalización comercial, tecnología y servicio para empresas en
              Latinoamérica.
            </p>
            <div className="footer-partners m-0">
              <img
                className="opacity-80"
                width={960}
                height={575}
                src="/site-assets/148cd9114d4741fb.png"
                alt="Amazon Web Services"
              />
              <span>
                Meta
                <br />
                <small>Business Partner</small>
              </span>
            </div>
          </div>
          <div>
            <h3 className="tracking-[0px]">Productos</h3>
            <a href="/crm">IMPULSA CRM</a>
            <a href="/sac">IMPULSA SAC</a>
            <a href="/complementos">Complementos</a>
            <a href="/metodologia">Metodología</a>
          </div>
          <div>
            <h3 className="tracking-[0px]">Empresa</h3>
            <a href="/nosotros">Nosotros</a>
            <a
              href="https://www.impulsasuite.com/blog/"
              rel="noopener noreferrer"
              target="_blank"
            >
              Novedades
            </a>
            <a href="/trabaja-con-nosotros">Trabaja con nosotros</a>
            <span className="footer-legal-links my-[9px] mx-0">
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
            <h3 className="tracking-[0px]">Recursos</h3>
            <a
              href="https://www.sistemaimpulsa.com/blog?ph_id=01a29e3b-1ed6-76c5-a132-d5285ec28c0c"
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
        <div className="footer-bottom justify-between mt-[45px] [border-top:1px_solid_rgba(255,255,255,0.13)]">
          <span>© 2026 IMPULSA Suite. Todos los derechos reservados.</span>
          <span
            className="footer-socials gap-[12px] [@media(max-width:560px)]:flex-nowrap [@media(max-width:560px)]:mt-[14px]"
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
              <svg aria-hidden="true" viewBox="0 0 24 24">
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
              <svg aria-hidden="true" viewBox="0 0 24 24">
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
              <svg aria-hidden="true" viewBox="0 0 24 24">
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
