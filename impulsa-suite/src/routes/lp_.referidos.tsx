import { useRef } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/lp.referidos.css?raw";

export const Route = createFileRoute("/lp_/referidos")({
  head: () => ({
    meta: [
      { title: "Programa de Referidos | IMPULSA Suite" },
      { name: "description", content: "Programa de Referidos | IMPULSA Suite" },
      {
        property: "og:title",
        content: "Programa de Referidos | IMPULSA Suite",
      },
      {
        property: "og:description",
        content: "Programa de Referidos | IMPULSA Suite",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: {
    importedDocument: {
      html: { lang: "es-CL" },
      body: { className: "suite-home suite-referrals" },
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
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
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
        className={
          mobileMenuOpen
            ? "referrals-header suite-nav menu-open"
            : "referrals-header suite-nav"
        }
        id="suiteNav"
        data-site-import-scroll-header={
          '{"desktop":{"added":["is-scrolled"],"removed":[],"threshold":648},"mobile":{"added":["is-scrolled"],"removed":[],"threshold":633}}'
        }
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMobileMenuOpen(false);
            mobileMenuButton.current?.focus();
          }
        }}
      >
        <div className="suite-container referrals-header__inner suite-nav__inner">
          <a
            className="referrals-header__brand"
            aria-label="IMPULSA Suite, inicio"
            href="/"
          >
            <img
              src="/site-assets/97bdc4f8d1ed7e94.png"
              alt="IMPULSA Suite"
              width="174"
              height="43"
            />
          </a>
          <nav
            className="referrals-header__links"
            id="suiteMenu"
            aria-label="Navegación del programa"
          >
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#beneficios">Beneficios</a>
            <a href="#preguntas">Preguntas frecuentes</a>
            <a className="button button--small" href="/contacto?tags=Referidos">
              Quiero participar{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </nav>
          <button
            className="referrals-header__menu suite-menu-button"
            id="suiteMenuButton"
            type="button"
            aria-label="Abrir menú"
            aria-controls="suiteMenu"
            aria-expanded={mobileMenuOpen}
            ref={mobileMenuButton}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true">
              <use {...({ href: "#s-menu" } as any)} />
            </svg>
          </button>
        </div>
      </header>
      <main>
        <ImportedSectionRefiereEmpresasAIMPULSA />
        <ImportedSectionUnaPresentaciNUn />
        <ImportedSectionTGenerasLaConexi />
        <ImportedSectionUnaSuiteParaEmpresas />
        <ImportedSectionUnaFormaSimpleDe />
        <section className="referrals-section referrals-video bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--ref-soft)">
          <div className="suite-container referrals-video__grid items-center grid">
            <div className="suite-reveal is-visible flex justify-center">
              <video
                className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] rounded-[15px] [box-shadow:rgba(7,56,61,0.17)_0px_18px_44px] block max-h-[650px] [@media(max-width:500px)]:max-w-[350px]"
                controls
                preload="auto"
                poster="/site-assets/45b27e91d5884ab4.png"
              >
                <source
                  src="https://www.impulsasuite.com/lp/recursos/referidos.mp4"
                  type="video/mp4"
                />
                Tu navegador no soporta video HTML5. Puedes solicitar
                información del programa mediante el formulario de contacto.
              </video>
            </div>
            <div className="referrals-video__copy suite-reveal is-visible">
              <span className="eyebrow">Una guía breve</span>
              <h2>Conoce el programa en pocos minutos</h2>
              <p>
                Revisa cómo registrar oportunidades y qué ocurre cuando una
                empresa referida avanza con IMPULSA.
              </p>
              <a
                className="text-link mt-[16px]"
                href="/contacto?tags=Referidos"
              >
                Quiero participar{" "}
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section className="referrals-section">
          <div className="suite-container">
            <header
              className="referrals-heading referrals-heading--center suite-reveal is-visible"
              data-site-import-scroll-header={
                '{"desktop":{"added":["is-visible"],"removed":[],"threshold":3888}}'
              }
            >
              <span className="eyebrow">Por qué IMPULSA</span>
              <h2>
                Tecnología propia y un equipo que acompaña todo el proceso.
              </h2>
            </header>
            <div className="referrals-trust__items suite-reveal is-visible items-center rounded-[15px] grid gap-[16px] p-[24px] [border:1px_solid_var(--ref-line)]">
              <div className="py-[10px] px-[18px]">
                <b className="text-(--suite-deep) block [font:700_1.35rem_Poppins]">
                  +500
                </b>
                <span className="text-(--ref-muted) block text-[0.78rem]">
                  empresas
                </span>
              </div>
              <div className="py-[10px] px-[18px]">
                <b className="text-(--suite-deep) block [font:700_1.35rem_Poppins]">
                  12 países
                </b>
                <span className="text-(--ref-muted) block text-[0.78rem]">
                  en Latinoamérica
                </span>
              </div>
              <div className="py-[10px] px-[18px]">
                <b className="text-(--suite-deep) block [font:700_1.35rem_Poppins]">
                  +8 años
                </b>
                <span className="text-(--ref-muted) block text-[0.78rem]">
                  de experiencia
                </span>
              </div>
              <p className="text-(--ref-muted) text-[0.88rem] leading-[1.55] [@media(max-width:900px)]:col-start-1 [@media(max-width:900px)]:col-end-[-1] [@media(max-width:900px)]:pt-[13px] [@media(max-width:900px)]:pr-[18px] [@media(max-width:900px)]:pb-0 [@media(max-width:900px)]:pl-[18px] [@media(max-width:900px)]:[border-top:1px_solid_var(--ref-line)]">
                Tecnología desarrollada por IMPULSA para conectar gestión
                comercial, conversaciones y operación.
              </p>
            </div>
          </div>
        </section>
        <ImportedSectionPreguntasFrecuentes />
        <section className="referrals-cta [background:linear-gradient(115deg,rgb(3,76,82),rgb(8,127,133))] text-white text-center">
          <div className="suite-container suite-reveal is-visible max-w-[760px]">
            <span className="eyebrow eyebrow--light">
              Programa de referidos
            </span>
            <h2>¿Conoces una empresa que podría trabajar mejor con IMPULSA?</h2>
            <p className="text-[#d3f1ef] leading-[1.65] max-w-[600px]">
              Únete al programa, presenta la oportunidad y deja que nuestro
              equipo se encargue del proceso comercial.
            </p>
            <div className="items-center flex justify-center [@media(max-width:500px)]:flex-col">
              <a
                className="button button--white"
                href="/contacto?tags=Referidos"
              >
                Quiero participar{" "}
                <svg aria-hidden="true">
                  <use {...({ href: "#s-arrow" } as any)} />
                </svg>
              </a>
              <a className="[font:600_0.86rem_Poppins]" href="/#ecosistema">
                Conocer IMPULSA Suite
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="referrals-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#06373d] text-[#bcd4d3] py-[31px] px-0">
        <div className="suite-container referrals-footer__inner items-center text-[0.76rem] gap-[25px] justify-between [@media(max-width:700px)]:text-center">
          <img
            className="block h-auto w-[145px] [@media(max-width:700px)]:mt-0 [@media(max-width:700px)]:mr-auto [@media(max-width:700px)]:mb-[17px] [@media(max-width:700px)]:ml-auto"
            src="/site-assets/3539f094e72972d4.png"
            alt="IMPULSA Suite"
            width="180"
            height="45"
          />
          <nav
            className="flex gap-[17px] [@media(max-width:700px)]:flex-wrap [@media(max-width:700px)]:justify-center [@media(max-width:700px)]:mb-[15px]"
            aria-label="Enlaces legales"
          >
            <a href="/contacto">Contacto</a>
            <a href="/tos">Términos de servicio</a>
            <a href="/privacidad">Privacidad</a>
            <a
              href="https://www.linkedin.com/company/impulsasuite"
              rel="noopener"
              target="_blank"
            >
              LinkedIn
            </a>
          </nav>
          <span>© 2026 IMPULSA Suite.</span>
        </div>
      </footer>
      <div
        className="[width:0px] [height:0px] hidden invisible"
        id="batBeacon230630667705"
      >
        <img
          className="[width:0px] [height:0px] hidden invisible"
          id="batBeacon627700809315"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedSectionRefiereEmpresasAIMPULSA() {
  return (
    <section className="referrals-hero [background:radial-gradient(circle_at_93%_20%,rgba(57,119,187,0.16),transparent_27%),radial-gradient(circle_at_12%_5%,rgba(5,139,138,0.13),transparent_27%),linear-gradient(rgb(247,252,252),rgb(255,255,255))] overflow-hidden relative">
      <div className="suite-container referrals-hero__grid items-center grid">
        <div className="suite-reveal is-visible">
          <span className="eyebrow">
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--suite-teal) rounded-[50%] [box-shadow:rgba(5,139,138,0.12)_0px_0px_0px_5px] h-[8px] w-[8px]" />{" "}
            Programa de referidos
          </span>
          <h1 className="leading-[1.08] max-w-[680px]">
            Refiere empresas a IMPULSA y recibe{" "}
            <em className="bg-clip-text text-transparent not-italic">
              USD 100
            </em>{" "}
            por cada nuevo cliente.
          </h1>
          <p className="text-(--ref-muted) text-[1.1rem] leading-[1.7] max-w-[620px]">
            Presenta empresas que necesiten mejorar su gestión comercial o sus
            conversaciones por WhatsApp. Nuestro equipo se encarga de la
            evaluación, demostración, propuesta e implementación.
          </p>
          <div className="referrals-actions flex mt-[30px] [@media(max-width:500px)]:flex-col">
            <a className="button" href="/contacto?tags=Referidos">
              Quiero participar{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
            <a className="text-link" href="#como-funciona">
              Ver cómo funciona{" "}
              <svg aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </a>
          </div>
          <div
            className="referrals-proof mt-[34px] pt-[20px] [border-top:1px_solid_var(--ref-line)] [@media(max-width:700px)]:flex-wrap"
            aria-label="Características del programa"
          >
            <span className="text-(--ref-muted) text-[0.77rem] [@media(max-width:500px)]:block">
              Comisión por cliente que contrata
            </span>
            <span className="text-(--ref-muted) text-[0.77rem] [@media(max-width:500px)]:block">
              Link único para referir
            </span>
            <span className="text-(--ref-muted) text-[0.77rem] [@media(max-width:500px)]:block">
              IMPULSA gestiona la venta
            </span>
          </div>
        </div>
        <div
          className="suite-reveal is-visible min-w-0 [@media(max-width:900px)]:max-w-[540px]"
          aria-label="Flujo del programa de referidos"
        >
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#ffffffc7] border border-solid border-[#cfe2e1] rounded-[22px] [box-shadow:rgba(9,70,76,0.13)_0px_24px_55px] grid gap-[8px] grid-cols-[1fr] p-[23px]">
            <div className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f1faf9] rounded-[11px] text-[#165b60] flex gap-[13px] p-[13px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d5efed] rounded-[8px] text-[#057c7e] grid h-[30px] place-items-center w-[30px] [font:700_0.67rem_Poppins]">
                01
              </span>
              <b className="[font:600_0.86rem/1.3_Poppins]">
                Tú presentas
                <br />
                una empresa
              </b>
            </div>
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9acac8] block h-[13px] m-auto w-px" />
            <div className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#e7f7f5] rounded-[11px] text-[#165b60] flex gap-[13px] p-[13px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#d5efed] rounded-[8px] text-[#057c7e] grid h-[30px] place-items-center w-[30px] [font:700_0.67rem_Poppins]">
                02
              </span>
              <b className="[font:600_0.86rem/1.3_Poppins]">
                IMPULSA evalúa
                <br />y realiza la demo
              </b>
            </div>
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9acac8] block h-[13px] m-auto w-px" />
            <div className="items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#edf3fb] rounded-[11px] text-[#315c91] flex gap-[13px] p-[13px]">
              <span className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#dbe8f7] rounded-[8px] text-[#3977bb] grid h-[30px] place-items-center w-[30px] [font:700_0.67rem_Poppins]">
                03
              </span>
              <b className="[font:600_0.86rem/1.3_Poppins]">
                El cliente
                <br />
                contrata
              </b>
            </div>
            <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9acac8] block h-[13px] m-auto w-px" />
            <div className="[background:linear-gradient(125deg,rgb(3,76,82),rgb(8,125,133))] rounded-[12px] text-white p-[17px] text-center">
              <small className="block tracking-[0.08em] [font:500_0.65rem_Poppins]">
                COMISIÓN ÚNICA
              </small>
              <strong className="block my-[2px] mx-0 [font:700_1.6rem_Poppins]">
                USD 100
              </strong>
              <span className="block tracking-[0.08em] [font:500_0.65rem_Poppins]">
                por nuevo cliente
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaPresentaciNUn() {
  return (
    <section
      className="referrals-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--ref-soft)"
      id="como-funciona"
    >
      <div className="suite-container">
        <header
          className="referrals-heading referrals-heading--center suite-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":648}}'
          }
        >
          <span className="eyebrow">Cómo funciona</span>
          <h2>
            Una presentación, un proceso comercial gestionado por IMPULSA.
          </h2>
        </header>
        <ol className="referrals-steps grid gap-[16px] list-none m-0 p-0">
          <li className="suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] py-[24px] px-[20px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[9px] text-(--suite-teal) grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              01
            </b>
            <h3 className="text-[1rem]">Te registras</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              Solicitas acceso al programa y recibes las instrucciones para
              comenzar.
            </p>
          </li>
          <li className="suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] py-[24px] px-[20px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[9px] text-(--suite-teal) grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              02
            </b>
            <h3 className="text-[1rem]">Presentas la oportunidad</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              Compartes los datos de una empresa que podría beneficiarse de
              IMPULSA.
            </p>
          </li>
          <li className="suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] py-[24px] px-[20px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[9px] text-(--suite-teal) grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              03
            </b>
            <h3 className="text-[1rem]">Gestionamos el proceso</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              Contactamos al prospecto, entendemos su necesidad y realizamos la
              demostración y propuesta.
            </p>
          </li>
          <li className="suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white rounded-[14px] py-[24px] px-[20px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[9px] text-(--suite-teal) grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              04
            </b>
            <h3 className="text-[1rem]">Recibes tu comisión</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              Cuando el referido cumple las condiciones del programa y se
              convierte en cliente, se genera la comisión.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionTGenerasLaConexi() {
  return (
    <section className="referrals-section">
      <div className="suite-container referrals-responsibilities__grid items-center grid">
        <header
          className="referrals-heading suite-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":1296}}'
          }
        >
          <span className="eyebrow">Trabajo en conjunto</span>
          <h2>
            Tú generas la conexión. IMPULSA se encarga del proceso comercial.
          </h2>
          <p>
            Una colaboración clara para que la empresa referida reciba una
            recomendación pertinente y una implementación bien acompañada.
          </p>
        </header>
        <div className="responsibility-list suite-reveal is-visible grid gap-[15px]">
          <section className="rounded-[14px] p-[25px] [border:1px_solid_var(--ref-line)]">
            <span className="text-(--suite-deep) tracking-[0.06em] uppercase [font:700_0.78rem_Poppins]">
              Tu participación
            </span>
            <ul className="list-none mt-[15px] mr-0 mb-0 ml-0 p-0">
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Identificar una empresa con una necesidad real.
              </li>
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Realizar la presentación o registrar el referido.
              </li>
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Compartir contexto básico de la oportunidad.
              </li>
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Respetar las reglas del programa.
              </li>
            </ul>
          </section>
          <section className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f5faff] border-[#cfe4f2]! rounded-[14px] p-[25px] [border:1px_solid_var(--ref-line)]">
            <span className="text-(--suite-deep) tracking-[0.06em] uppercase [font:700_0.78rem_Poppins]">
              IMPULSA se encarga de
            </span>
            <ul className="list-none mt-[15px] mr-0 mb-0 ml-0 p-0">
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Contactar al prospecto y levantar su necesidad.
              </li>
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Realizar la demostración y preparar la propuesta.
              </li>
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Gestionar el cierre comercial.
              </li>
              <li className="text-[0.9rem] pt-[7px] pr-0 pb-[7px] pl-[20px]">
                Implementar y dar soporte al cliente.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaSuiteParaEmpresas() {
  return (
    <section className="referrals-section bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8fbfc]">
      <div className="suite-container">
        <header
          className="referrals-heading suite-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":1944}}'
          }
        >
          <span className="eyebrow">Soluciones que puedes referir</span>
          <h2>
            Una Suite para empresas que necesitan vender, atender y operar con
            más contexto.
          </h2>
        </header>
        <div className="referrals-solutions__grid grid gap-[17px]">
          <a
            className={
              "referral-solution suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[27px] [&:hover]:[box-shadow:var(--suite-shadow)]"
            }
            href="/crm"
          >
            <span className="text-(--suite-teal) tracking-[0.08em] [font:700_0.7rem_Poppins]">
              IMPULSA CRM
            </span>
            <h3 className="text-[1.2rem]">Fuerza de ventas</h3>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.6]">
              Gestión de clientes, oportunidades, cotizaciones, actividades y
              equipos comerciales.
            </p>
            <b className="items-center text-(--suite-deep) inline-flex gap-[6px] mt-[16px] [font:600_0.8rem_Poppins]">
              Conocer CRM{" "}
              <svg className="fill-none h-[16px] w-[16px]" aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </b>
          </a>
          <a
            className={
              "referral-solution suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[27px] [&:hover]:[box-shadow:var(--suite-shadow)]"
            }
            href="/sac"
          >
            <span className="text-[#3977bb] tracking-[0.08em] [font:700_0.7rem_Poppins]">
              IMPULSA SAC
            </span>
            <h3 className="text-[1.2rem]">Conversaciones por WhatsApp</h3>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.6]">
              Atención multiagente, WhatsApp API, inteligencia artificial,
              canales y seguimiento.
            </p>
            <b className="items-center text-(--suite-deep) inline-flex gap-[6px] mt-[16px] [font:600_0.8rem_Poppins]">
              Conocer SAC{" "}
              <svg className="fill-none h-[16px] w-[16px]" aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </b>
          </a>
          <a
            className={
              "referral-solution suite-reveal is-visible bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white p-[27px] [&:hover]:[box-shadow:var(--suite-shadow)]"
            }
            href="/complementos"
          >
            <span className="text-(--suite-teal) tracking-[0.08em] [font:700_0.7rem_Poppins]">
              Complementos
            </span>
            <h3 className="text-[1.2rem]">Capacidades que amplían la Suite</h3>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.6]">
              Agendamiento, e-commerce CRM, email marketing, telefonía,
              inteligencia artificial e integraciones.
            </p>
            <b className="items-center text-(--suite-deep) inline-flex gap-[6px] mt-[16px] [font:600_0.8rem_Poppins]">
              Ver complementos{" "}
              <svg className="fill-none h-[16px] w-[16px]" aria-hidden="true">
                <use {...({ href: "#s-arrow" } as any)} />
              </svg>
            </b>
          </a>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionUnaFormaSimpleDe() {
  return (
    <section className="referrals-section referrals-benefits" id="beneficios">
      <div className="suite-container">
        <header
          className="referrals-heading referrals-heading--center suite-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":2592}}'
          }
        >
          <span className="eyebrow">Beneficios del programa</span>
          <h2>
            Una forma simple de ampliar el valor que entregas a tus clientes.
          </h2>
        </header>
        <div className="referrals-benefits__grid grid gap-[15px]">
          <article className="suite-reveal is-visible rounded-[14px] py-[25px] px-[21px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[9px] text-(--suite-teal) grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              01
            </b>
            <h3 className="text-[1rem]">Comisión por cliente</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              Recibe USD 100 por cada oportunidad referida que cumpla las
              condiciones del programa y contrate.
            </p>
          </article>
          <article className="suite-reveal is-visible rounded-[14px] py-[25px] px-[21px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#eaf1fa] rounded-[9px] text-[#3977bb] grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              02
            </b>
            <h3 className="text-[1rem]">Proceso comercial gestionado</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              IMPULSA se encarga de la evaluación, demostración, propuesta y
              cierre.
            </p>
          </article>
          <article className="suite-reveal is-visible rounded-[14px] py-[25px] px-[21px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[9px] text-(--suite-teal) grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              03
            </b>
            <h3 className="text-[1rem]">Portafolio empresarial</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              Recomienda CRM, WhatsApp multiagente, complementos e
              integraciones.
            </p>
          </article>
          <article className="suite-reveal is-visible rounded-[14px] py-[25px] px-[21px] [border:1px_solid_var(--ref-line)]">
            <b className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-muted rounded-[9px] text-(--suite-teal) grid h-[34px] place-items-center w-[34px] [font:700_0.7rem_Poppins]">
              04
            </b>
            <h3 className="text-[1rem]">Registro del referido</h3>
            <p className="text-(--ref-muted) text-[0.87rem] leading-[1.58]">
              Recibes un link único para presentar oportunidades al programa.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionPreguntasFrecuentes() {
  return (
    <section
      className="referrals-section referrals-faq bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#f8fbfc]"
      id="preguntas"
    >
      <div className="suite-container referrals-faq__grid grid">
        <header
          className="referrals-heading suite-reveal is-visible"
          data-site-import-scroll-header={
            '{"desktop":{"added":["is-visible"],"removed":[],"threshold":4536}}'
          }
        >
          <span className="eyebrow">Condiciones y preguntas</span>
          <h2>Preguntas frecuentes</h2>
          <p>
            La validación del referido, la generación de la comisión y el pago
            están sujetos a las condiciones vigentes del programa.
          </p>
          <a className="text-link" href="/contacto?tags=Referidos">
            Solicitar información del programa{" "}
            <svg aria-hidden="true">
              <use {...({ href: "#s-arrow" } as any)} />
            </svg>
          </a>
        </header>
        <div className="suite-reveal is-visible [border-top:1px_solid_var(--ref-line)]">
          <details className="p-0 [border-bottom:1px_solid_var(--ref-line)]">
            <summary className="cursor-pointer flex gap-[14px] justify-between list-none py-[20px] px-0">
              ¿Quién puede participar?
            </summary>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.65] max-w-[650px]">
              El programa está dirigido a personas y organizaciones que puedan
              presentar empresas con una necesidad real de CRM, gestión
              comercial o atención por WhatsApp. La solicitud de participación
              es revisada por IMPULSA.
            </p>
          </details>
          <details className="p-0 [border-bottom:1px_solid_var(--ref-line)]">
            <summary className="cursor-pointer flex gap-[14px] justify-between list-none py-[20px] px-0">
              ¿Qué se considera un referido válido?
            </summary>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.65] max-w-[650px]">
              Una empresa presentada mediante el mecanismo habilitado por el
              programa, con información suficiente para que IMPULSA pueda
              evaluar la oportunidad. La validación final corresponde al
              programa.
            </p>
          </details>
          <details className="p-0 [border-bottom:1px_solid_var(--ref-line)]">
            <summary className="cursor-pointer flex gap-[14px] justify-between list-none py-[20px] px-0">
              ¿Cuándo se genera la comisión?
            </summary>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.65] max-w-[650px]">
              Cuando una oportunidad referida cumple las condiciones vigentes y
              se convierte en cliente. La comisión comunicada para este programa
              es única, no recurrente.
            </p>
          </details>
          <details className="p-0 [border-bottom:1px_solid_var(--ref-line)]">
            <summary className="cursor-pointer flex gap-[14px] justify-between list-none py-[20px] px-0">
              ¿Cómo se registra una oportunidad?
            </summary>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.65] max-w-[650px]">
              Tras solicitar acceso, IMPULSA entrega las instrucciones y el link
              único de referido para registrar o compartir oportunidades.
            </p>
          </details>
          <details className="p-0 [border-bottom:1px_solid_var(--ref-line)]">
            <summary className="cursor-pointer flex gap-[14px] justify-between list-none py-[20px] px-0">
              ¿Qué soluciones puedo recomendar?
            </summary>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.65] max-w-[650px]">
              IMPULSA CRM, IMPULSA SAC y los complementos e integraciones
              disponibles para cada necesidad.
            </p>
          </details>
          <details className="p-0 [border-bottom:1px_solid_var(--ref-line)]">
            <summary className="cursor-pointer flex gap-[14px] justify-between list-none py-[20px] px-0">
              ¿Cómo se realiza el pago y en qué países aplica?
            </summary>
            <p className="text-(--ref-muted) text-[0.9rem] leading-[1.65] max-w-[650px]">
              Estas condiciones se confirman durante la solicitud de acceso,
              según las reglas vigentes del programa y la oportunidad
              presentada.
            </p>
          </details>
        </div>
      </div>
    </section>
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
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>(
        "video[loop]:not([autoplay]):not([controls])",
      ),
    )
      .filter(
        (video) =>
          video.muted && !video.closest("[data-site-import-carousel-store]"),
      )
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
