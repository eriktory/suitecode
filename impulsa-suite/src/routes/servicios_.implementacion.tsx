import { useRef } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/servicios.implementacion.css?raw";

export const Route = createFileRoute("/servicios_/implementacion")({
  head: () => ({
    meta: [
      {
        title:
          "Implementación dedicada de CRM, Mail Marketing, WhatsApp Multiagente e Intranet",
      },
      {
        name: "description",
        content:
          "Implementación dedicada de CRM, Mail Marketing, WhatsApp Multiagente e Intranet",
      },
      {
        property: "og:title",
        content:
          "Implementación dedicada de CRM, Mail Marketing, WhatsApp Multiagente e Intranet",
      },
      {
        property: "og:description",
        content:
          "Implementación dedicada de CRM, Mail Marketing, WhatsApp Multiagente e Intranet",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "es" }, body: {} } },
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
  return (
    <>
      <style>{capturedCSS}</style>
      <ImportedHeader />
      <div className="wrapper">
        <section className="banner">
          <div className="container-lg">
            <div className={"row [&]:flex-wrap"}>
              <div className={"\x63ol-12 \x63ol-md-6 d-flex items-center!"}>
                <div>
                  <h1>IMPLEMENTACIÓN DEDICADA</h1>
                  <p style={{ fontSize: "18px" }}>
                    Mediante un plan personalizado de onboarding, configura y
                    capacita, para así lograr el mejor resultado. Todo esto,
                    incluído en tu plan 🚀
                  </p>
                </div>
              </div>
              <div className={"\x63ol-12 \x63ol-md-6"}>
                <img
                  className={"img-fluid max-w-full [&]:visible"}
                  width={700}
                  height={630}
                  src="/site-assets/61883c094931c938.png"
                />
              </div>
            </div>
          </div>
        </section>
        <section id="caracteristicas">
          <div className="container-lg">
            <div className={"row [&]:flex-wrap"}>
              <div className={"\x63ol-12 \x63ol-md-6 d-flex items-center!"}>
                <img
                  className={
                    "img-fluid max-w-full [&]:visible [animation-name:zoomIn]"
                  }
                  width={945}
                  height={742}
                  src="/site-assets/392f0024c4275d3b.png"
                />
              </div>
              <div className={"\x63ol-12 \x63ol-md-6 d-flex items-center!"}>
                <div>
                  <h2>¿En qué consiste?</h2>
                  <p>
                    Es un programa dedicado con un especialista de IMPULSA que
                    estará apoyándote en todo el proceso. Consiste en 4 etapas:
                  </p>
                  <ul className="especial">
                    <li>
                      <b>Planificación</b>
                    </li>
                    Entendiendo la empresa
                    <br />
                    Definición de objetivos
                    <br />
                    Revisión de tus procesos
                    <br />
                    <br />
                    <li>
                      <b>Adaptación</b>
                    </li>
                    Configuración dedicada
                    <br />
                    Gestión de datos
                    <br />
                    Integraciones básicas (Web, Zapier)
                    <br />
                    <br />
                    <li>
                      <b>Capacitación</b>
                    </li>
                    Capacitaciones a equipo interno
                    <br />
                    Concientización digital
                    <br />
                    <br />
                    <li>
                      <b>Optimización</b>
                    </li>
                    Tips y recomendaciones de mejora
                    <br />
                    <br />
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="intranet">
          <div className="container-lg">
            <div className={"row [&]:flex-wrap"}>
              <div className={"\x63ol-12 \x63ol-md-6 d-flex items-center!"}>
                <div>
                  <h3>¿Por qué un plan de acompañamiento?</h3>
                  <ul className="especial">
                    <li>
                      Ahorras tiempo y dinero con una rápida curva de
                      aprendizaje
                    </li>
                    <li>Accedes a experiencia única de nuestros expertos</li>
                    <li>
                      Ayuda a crecer tu organización en software y metodologías
                    </li>
                    <li>Mejora la adopción de nuevas tecnologías</li>
                    <li>Soporte dedicado</li>
                  </ul>
                </div>
              </div>
              <div className={"\x63ol-12 \x63ol-md-6"}>
                <img
                  className={
                    "img-fluid max-w-full [&]:visible [animation-name:zoomIn]"
                  }
                  width={1000}
                  height={895}
                  src="/site-assets/950e5f8dcffe4ff4.png"
                />
              </div>
            </div>
          </div>
        </section>
        <ImportedSection />
        <div
          className="modal fade outline-0 overflow-x-hidden overflow-y-auto"
          id="testimonio1"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="testimonio1Title"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg items-center pointer-events-none"
            role="document"
          >
            <div className="modal-content [box-shadow:rgb(5,139,137)_10px_15px_0px] flex-col outline-0 pointer-events-auto">
              <div className="modal-header items-center shrink-0 justify-between">
                <button
                  className={
                    "btn-close text-black float-right w-[1em] [&:focus]:[box-shadow:rgba(13,110,253,0.25)_0px_0px_0px_0.25rem] [&:hover]:text-black [&:hover]:no-underline"
                  }
                  type="button"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body flex-auto">
                <img
                  className="img-fluid d-block mb-3 rounded-[0.25rem]! ml-auto! mr-auto! max-w-full"
                  width={200}
                  height={31}
                  src="/site-assets/7746fc231ff39c47.png"
                />
                <div className={"\x74ext-center mb-5 text-center!"}>
                  <p>Experiencia Revive con Impulsa CRM (Colombia)</p>
                </div>
                <div className="youtube-wrapper max-w-full overflow-hidden">
                  <img
                    src="/site-assets/4a5605c6e638e2f6.jpg"
                    alt="Video preview"
                    width="100%"
                  />
                  <button
                    className={
                      "play-button [&]:text-white left-1/2 absolute top-1/2 w-[68px] [transition:background_0.3s]"
                    }
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="modal fade outline-0 overflow-x-hidden overflow-y-auto"
          id="testimonio2"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="testimonio2Title"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg items-center pointer-events-none"
            role="document"
          >
            <div className="modal-content [box-shadow:rgb(5,139,137)_10px_15px_0px] flex-col outline-0 pointer-events-auto">
              <div className="modal-header items-center shrink-0 justify-between">
                <button
                  className={
                    "btn-close text-black float-right w-[1em] [&:focus]:[box-shadow:rgba(13,110,253,0.25)_0px_0px_0px_0.25rem] [&:hover]:text-black [&:hover]:no-underline"
                  }
                  type="button"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body flex-auto">
                <img
                  className="img-fluid d-block mb-3 rounded-[0.25rem]! ml-auto! mr-auto! max-w-full"
                  width={200}
                  height={31}
                  src="/site-assets/7746fc231ff39c47.png"
                />
                <div className={"\x74ext-center mb-5 text-center!"}>
                  <p>Experiencia Dicom con Impulsa CRM (México)</p>
                </div>
                <div className="youtube-wrapper max-w-full overflow-hidden">
                  <img
                    src="/site-assets/2f24a8cdd0124f9f.jpg"
                    alt="Video preview"
                    width="100%"
                  />
                  <button
                    className={
                      "play-button [&]:text-white left-1/2 absolute top-1/2 w-[68px] [transition:background_0.3s]"
                    }
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="modal fade outline-0 overflow-x-hidden overflow-y-auto"
          id="testimonio3"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="testimonio3Title"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg items-center pointer-events-none"
            role="document"
          >
            <div className="modal-content [box-shadow:rgb(5,139,137)_10px_15px_0px] flex-col outline-0 pointer-events-auto">
              <div className="modal-header items-center shrink-0 justify-between">
                <button
                  className={
                    "btn-close text-black float-right w-[1em] [&:focus]:[box-shadow:rgba(13,110,253,0.25)_0px_0px_0px_0.25rem] [&:hover]:text-black [&:hover]:no-underline"
                  }
                  type="button"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body flex-auto">
                <img
                  className="img-fluid d-block mb-3 rounded-[0.25rem]! ml-auto! mr-auto! max-w-full"
                  width={200}
                  height={31}
                  src="/site-assets/7746fc231ff39c47.png"
                />
                <div className={"\x74ext-center mb-5 text-center!"}>
                  <p>Experiencia Huguito Import (Perú)</p>
                </div>
                <div className="youtube-wrapper max-w-full overflow-hidden">
                  <img
                    src="/site-assets/6e8091e345dca816.jpg"
                    alt="Video preview"
                    width="100%"
                  />
                  <button
                    className={
                      "play-button [&]:text-white left-1/2 absolute top-1/2 w-[68px] [transition:background_0.3s]"
                    }
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="modal fade outline-0 overflow-x-hidden overflow-y-auto"
          id="testimonio4"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="testimonio4Title"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg items-center pointer-events-none"
            role="document"
          >
            <div className="modal-content [box-shadow:rgb(5,139,137)_10px_15px_0px] flex-col outline-0 pointer-events-auto">
              <div className="modal-header items-center shrink-0 justify-between">
                <button
                  className={
                    "btn-close text-black float-right w-[1em] [&:focus]:[box-shadow:rgba(13,110,253,0.25)_0px_0px_0px_0.25rem] [&:hover]:text-black [&:hover]:no-underline"
                  }
                  type="button"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body flex-auto">
                <img
                  className="img-fluid d-block mb-3 rounded-[0.25rem]! ml-auto! mr-auto! max-w-full"
                  width={200}
                  height={31}
                  src="/site-assets/7746fc231ff39c47.png"
                />
                <div className={"\x74ext-center mb-5 text-center!"}>
                  <p>Experiencia GS1 con Impulsa CRM (Panamá)</p>
                </div>
                <div className="youtube-wrapper max-w-full overflow-hidden">
                  <img
                    src="/site-assets/1fd13c47ef931aa7.jpg"
                    alt="Video preview"
                    width="100%"
                  />
                  <button
                    className={
                      "play-button [&]:text-white left-1/2 absolute top-1/2 w-[68px] [transition:background_0.3s]"
                    }
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="modal fade outline-0 overflow-x-hidden overflow-y-auto"
          id="testimonio5"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="testimonio5Title"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg items-center pointer-events-none"
            role="document"
          >
            <div className="modal-content [box-shadow:rgb(5,139,137)_10px_15px_0px] flex-col outline-0 pointer-events-auto">
              <div className="modal-header items-center shrink-0 justify-between">
                <button
                  className={
                    "btn-close text-black float-right w-[1em] [&:focus]:[box-shadow:rgba(13,110,253,0.25)_0px_0px_0px_0.25rem] [&:hover]:text-black [&:hover]:no-underline"
                  }
                  type="button"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body flex-auto">
                <img
                  className="img-fluid d-block mb-3 rounded-[0.25rem]! ml-auto! mr-auto! max-w-full"
                  width={200}
                  height={31}
                  src="/site-assets/7746fc231ff39c47.png"
                />
                <div className={"\x74ext-center mb-5 text-center!"}>
                  <p>
                    Experiencia Asivisa / Grupo Mustella con Impulsa CRM
                    (Guatemala)
                  </p>
                </div>
                <div className="youtube-wrapper max-w-full overflow-hidden">
                  <img
                    src="/site-assets/b8a549132371648a.jpg"
                    alt="Video preview"
                    width="100%"
                  />
                  <button
                    className={
                      "play-button [&]:text-white left-1/2 absolute top-1/2 w-[68px] [transition:background_0.3s]"
                    }
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="modal fade outline-0 overflow-x-hidden overflow-y-auto"
          id="testimonio6"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="testimonio6Title"
          aria-hidden="true"
        >
          <div
            className="modal-dialog modal-dialog-centered modal-lg items-center pointer-events-none"
            role="document"
          >
            <div className="modal-content [box-shadow:rgb(5,139,137)_10px_15px_0px] flex-col outline-0 pointer-events-auto">
              <div className="modal-header items-center shrink-0 justify-between">
                <button
                  className={
                    "btn-close text-black float-right w-[1em] [&:focus]:[box-shadow:rgba(13,110,253,0.25)_0px_0px_0px_0.25rem] [&:hover]:text-black [&:hover]:no-underline"
                  }
                  type="button"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body flex-auto">
                <img
                  className="img-fluid d-block mb-3 rounded-[0.25rem]! ml-auto! mr-auto! max-w-full"
                  width={200}
                  height={31}
                  src="/site-assets/7746fc231ff39c47.png"
                />
                <div className={"\x74ext-center mb-5 text-center!"}>
                  <p>Experiencia Atika con Impulsa CRM (Chile)</p>
                </div>
                <div className="youtube-wrapper max-w-full overflow-hidden">
                  <img
                    src="/site-assets/7329e31d5f271499.jpg"
                    alt="Video preview"
                    width="100%"
                  />
                  <button
                    className={
                      "play-button [&]:text-white left-1/2 absolute top-1/2 w-[68px] [transition:background_0.3s]"
                    }
                  >
                    ▶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="container-lg"
          style={{ marginBottom: "50px", marginTop: "150px" }}
          id="porque"
        >
          <div className={"\x74ext-center headline mb-5 text-center!"}>
            <h3>¿POR QUÉ IMPULSA SUITE?</h3>
            <p>No solo tienes alta tecnología, además excelente servicio</p>
          </div>
          <div className={"row mb-5 [&]:flex-wrap"}>
            <div className="col d-flex items-center!">
              <div className="items crm p-2 duration-1000">
                <img
                  className="img-fluid d-block mt-0 mr-auto mb-[20px] ml-auto ml-auto! mr-auto! max-w-full"
                  width={150}
                  height={150}
                  src="/site-assets/d3ce2d734381d2b4.png"
                  alt="EXPERIENCIA"
                />
                <h3>EXPERIENCIA</h3>
                <p className={"\x74ext-center text-center!"}>
                  +8 años en el mercado
                </p>
              </div>
            </div>
            <div className="col d-flex items-center!">
              <div className="items crm p-2 duration-1000">
                <img
                  className="img-fluid d-block mt-0 mr-auto mb-[20px] ml-auto ml-auto! mr-auto! max-w-full"
                  width={150}
                  height={150}
                  src="/site-assets/5aa4371a5b109387.png"
                  alt="PRECIO"
                />
                <h3>PRECIO</h3>
                <p className={"\x74ext-center text-center!"}>
                  Tecnología + Servicio imbatible
                </p>
              </div>
            </div>
            <div className="col d-flex items-center!">
              <div className="items crm p-2 duration-1000">
                <img
                  className="img-fluid d-block mt-0 mr-auto mb-[20px] ml-auto ml-auto! mr-auto! max-w-full"
                  width={150}
                  height={150}
                  src="/site-assets/0439c00c259596fb.png"
                  alt="SERVICIO"
                />
                <h3>SERVICIO</h3>
                <p className={"\x74ext-center text-center!"}>
                  Cercanía y personalización
                </p>
              </div>
            </div>
            <div className="col d-flex items-center!">
              <div className="items crm p-2 duration-1000">
                <img
                  className="img-fluid d-block mt-0 mr-auto mb-[20px] ml-auto ml-auto! mr-auto! max-w-full"
                  width={150}
                  height={150}
                  src="/site-assets/b1d78e2138f75932.png"
                  alt="ESCALABLE"
                />
                <h3>ESCALABLE</h3>
                <p className={"\x74ext-center text-center!"}>
                  Todo en 1 solo lugar
                </p>
              </div>
            </div>
            <div className="col d-flex items-center!">
              <div className="items crm p-2 duration-1000">
                <img
                  className="img-fluid d-block mt-0 mr-auto mb-[20px] ml-auto ml-auto! mr-auto! max-w-full"
                  width={150}
                  height={150}
                  src="/site-assets/98b5afd2109ac170.png"
                  alt="ADAPTACIÓN"
                />
                <h3>ADAPTACIÓN LOCAL</h3>
                <p className={"\x74ext-center text-center!"}>
                  De latinos, para latinos
                </p>
              </div>
            </div>
          </div>
        </div>
        <ImportedSection2 />
        <ImportedFooter />
      </div>
      <div>
        <div
          className="grecaptcha-badge invisible [transition:right_0.3s] bottom-[14px] [box-shadow:gray_0px_0px_5px] [overflow:hidden]"
          style={{
            width: "256px",
            height: "60px",
            display: "block",
            position: "fixed",
            right: "-186px",
            borderRadius: "2px",
          }}
        >
          <div className="grecaptcha-logo" />
          <div className="grecaptcha-error" />
          <textarea
            className="g-recaptcha-response w-[250px] [border:1px_solid_rgb(193,_193,_193)]"
            style={{
              height: "40px",
              margin: "10px 25px",
              padding: "0px",
              resize: "none",
              display: "none",
            }}
            id="g-recaptcha-response-100000"
            name="g-recaptcha-response"
          />
        </div>
      </div>
      <div
        style={{
          width: "0px",
          height: "0px",
          display: "none",
          visibility: "hidden",
        }}
        id="batBeacon823324193537"
      >
        <img
          style={{
            width: "0px",
            height: "0px",
            display: "none",
            visibility: "hidden",
          }}
          id="batBeacon854480709370"
          width="0"
          height="0"
          alt=""
        />
      </div>
    </>
  );
}

function ImportedHeader() {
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
  return (
    <header className="sticky-top sticky top-0 z-1020">
      <nav
        className={
          "navbar navbar-expand-lg navbar-light \x62g-light items-center relative [transition:background_0.5s_ease-in-out,padding_0.5s_ease-in-out]"
        }
        id="menu-impulsa"
        onClick={(event) => {
          const target =
            event.target instanceof Element
              ? event.target.closest("a[role=button]")
              : null;
          if (!target) return;
          event.preventDefault();
          const menu = target.parentElement?.querySelector("ul.dropdown-menu");
          const expanded = target.getAttribute("aria-expanded") !== "true";
          event.currentTarget
            .querySelectorAll("ul.dropdown-menu.show")
            .forEach((node) => node.classList.remove("show"));
          event.currentTarget
            .querySelectorAll("a[role=button]")
            .forEach((node) => node.setAttribute("aria-expanded", "false"));
          menu?.classList.toggle("show", expanded);
          target.setAttribute("aria-expanded", String(expanded));
        }}
      >
        <div className="container-lg">
          <a
            className="navbar-brand mr-4 whitespace-nowrap [@media(max-width:767px)]:w-[70%]"
            href="/"
          >
            <img
              className="img-fluid max-w-full"
              src="/site-assets/97bdc4f8d1ed7e94.png"
              width="200"
            />
          </a>
          <button
            className={
              "navbar-toggler text-[#0000008c] [&:focus]:[box-shadow:0px_0px_0px_0.25rem] [&:focus]:no-underline [&:hover]:no-underline"
            }
            type="button"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation"
            ref={mobileMenuButton}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {"\n                "}
            <span className="navbar-toggler-icon align-middle w-[1.5em]" />
            {"\n              "}
          </button>
          <div
            className={
              "collapse navbar-collapse items-center grow" +
              (mobileMenuOpen ? " show" : "")
            }
            id="navbarSupportedContent"
          >
            <ul className={"navbar-nav mb-2 \x6db-lg-0 list-none ml-auto!"}>
              <li className="nav-item">
                <a className="nav-link uppercase" aria-current="page" href="/">
                  Inicio
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle active uppercase whitespace-nowrap"
                  aria-expanded="false"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                >
                  Soluciones
                </a>
                <ul
                  className={
                    "dropdown-menu [&]:border border-solid border-[#00000026] rounded-[0.25rem] text-[#212529] list-none min-w-40 text-left w-[50rem] z-1000 [@media(max-width:1515px)]:w-[50rem]"
                  }
                  aria-labelledby="navbarDropdown"
                >
                  <div className={"row [&]:flex-wrap"}>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="/crm"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>CRM Comercial</strong>
                          {"\n                              "}
                          <p>Digitalice su proceso comercial</p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="/sac"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>CRM Conversacional</strong>
                          {"\n                              "}
                          <p>
                            En 1 WhatsApp varios agentes + IA + FB + Instagram.
                          </p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="/metodologia"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>Metodología</strong>
                          {"\n                              "}
                          <p>
                            Te apoyamos en todo el proceso, incluido en planes.
                          </p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                  </div>
                  <div className={"row mb-3 [&]:flex-wrap"}>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="/click"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>CRM Marketing</strong>
                          {"\n                              "}
                          <p>
                            Mailings, Landing pages y forms, fácil e integrado.
                          </p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="/unidos"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>Intranet Social</strong>
                          {"\n                              "}
                          <p>Digitalice sus comunicaciones internas</p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                  </div>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle uppercase whitespace-nowrap"
                  aria-expanded="false"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                >
                  Recursos
                </a>
                <ul
                  className={
                    "dropdown-menu [&]:border border-solid border-[#00000026] rounded-[0.25rem] text-[#212529] list-none min-w-40 text-left w-[50rem] z-1000 [@media(max-width:1515px)]:w-[50rem]"
                  }
                  aria-labelledby="navbarDropdown"
                >
                  <div className={"row [&]:flex-wrap"}>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="/lp/partner"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>Sé Partner</strong>
                          {"\n                              "}
                          <p>Asóciate con IMPULSA</p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="https://www.impulsagratis.com/"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>Herramientas Gratis</strong>
                          {"\n                              "}
                          <p>Accede a recursos sin costo</p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="https://www.sistemaimpulsa.com/blog/?ph_id=01a2a09e-807a-7614-8b77-41816b043c2f"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>Blog</strong>
                          {"\n                              "}
                          <p>Contenidos de valor</p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                  </div>
                  <div className={"row mb-3 [&]:flex-wrap"}>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="https://tutoriales.impulsasac.com/"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>Academia</strong>
                          {"\n                              "}
                          <p>Tutoriales para capacitación</p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                    <div className={"\x63ol-md-4"}>
                      <li>
                        <a
                          className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                          href="/lp/referidos"
                          target="_blank"
                        >
                          {"\n                              "}
                          <strong>¡Refiere y Gana!</strong>
                          {"\n                              "}
                          <p>Gana Dinero por tus Referidos</p>
                          {"\n                            "}
                        </a>
                      </li>
                    </div>
                  </div>
                </ul>
              </li>
              <li className="nav-item dropdown position-relative">
                <a
                  className="nav-link dropdown-toggle uppercase whitespace-nowrap"
                  aria-expanded="false"
                  href="#"
                  id="dropdownIngresar"
                  role="button"
                >
                  INGRESAR
                </a>
                <ul
                  className={
                    "dropdown-menu [&]:border border-solid border-[#00000026] rounded-[0.25rem] text-[#212529] list-none min-w-40 text-left w-[50rem] z-1000 [@media(max-width:1515px)]:w-[50rem] max-w-[150px]"
                  }
                  style={{ left: "0px" }}
                  aria-labelledby="dropdownIngresar"
                >
                  <li>
                    <a
                      className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                      href="https://app.sistemaimpulsa.com/?ph_id=01a2a09e-807a-7614-8b77-41816b043c2f"
                      target="_blank"
                    >
                      CRM
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                      href="https://app.sistemaimpulsa.com/?ph_id=01a2a09e-807a-7614-8b77-41816b043c2f"
                      target="_blank"
                    >
                      SAC
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                      href="https://app.impulsa.click"
                      target="_blank"
                    >
                      Click
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item clear-both whitespace-normal w-full [text-align:inherit]"
                      href="https://app.intranetunidos.com/"
                      target="_blank"
                    >
                      Unidos
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link uppercase" href="/contacto">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

function ImportedSection() {
  return (
    <section id="information">
      <div className="container-lg">
        <div className={"row [&]:flex-wrap"}>
          <div className={"\x63ol-12 \x63ol-md-12"}>
            <div className={"\x74ext-center text-center!"}>
              <h3>DIGITALIZANDO NEGOCIOS EN LATAM</h3>
              <div className="bajada">
                <p>Impulsando más y mejores ventas para todos</p>
              </div>
            </div>
          </div>
        </div>
        <div className={"row [&]:flex-wrap"}>
          <div className={"\x63ol-sm-4 \x69tems-testimonials"}>
            <div className="testimonial">
              <p>
                50.000 leads gestionados por Impulsa, que nos facilitó mucho el
                proceso.
              </p>
              <p>
                <a
                  className="btn-testimonial"
                  data-bs-target="#testimonio1"
                  href="#"
                >
                  Ver testimonio <i className="bi bi-camera-video-fill" />
                </a>
              </p>
            </div>
            <div className="media colombia items-center justify-start">
              <img
                width={146}
                height={146}
                src="/site-assets/f577ae98e920a823.webp"
                alt="revive"
              />
              <div className="media-body">
                <div className="overview">
                  <div className="logo">
                    <img
                      src="/site-assets/e165d9b5aa9a03d8.png"
                      alt="revive2"
                      width="100"
                    />
                  </div>
                  <div className="name">
                    <b>Danna González</b>
                  </div>
                  <div className="details">Directora de Marketing, Revive.</div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x63ol-sm-4 \x69tems-testimonials"}>
            <div className="testimonial">
              <p>
                Nos ha dado mayor rendimiento en ventas, porque ahora tenemos
                mejor control.
              </p>
              <p>
                <a
                  className="btn-testimonial"
                  data-bs-target="#testimonio2"
                  href="#"
                >
                  Ver testimonio <i className="bi bi-camera-video-fill" />
                </a>
              </p>
            </div>
            <div className="media mexico items-center justify-start">
              <img
                width={125}
                height={125}
                src="/site-assets/b15da42b199bae19.webp"
                alt="dicom"
              />
              <div className="media-body">
                <div className="overview">
                  <div className="logo">
                    <img
                      src="/site-assets/9b8ac38bde9e9b40.png"
                      alt="revive2"
                      width="100"
                    />
                  </div>
                  <div className="name">
                    <b>Lissian Cedillo</b>
                  </div>
                  <div className="details">Directora General, Dicom</div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x63ol-sm-4 \x69tems-testimonials"}>
            <div className="testimonial">
              <p>
                2 años trabajando con IMPULSA. Hemos visto mejoras en ventas y
                postventa.
              </p>
              <p>
                <a
                  className="btn-testimonial"
                  data-bs-target="#testimonio3"
                  href="#"
                >
                  Ver testimonio <i className="bi bi-camera-video-fill" />
                </a>
              </p>
            </div>
            <div className="media peru items-center justify-start">
              <img
                width={103}
                height={109}
                src="/site-assets/04f54752f0d6db96.webp"
                alt="renua"
              />
              <div className="media-body">
                <div className="overview">
                  <div className="logo">
                    <img
                      src="/site-assets/2c571cd541b1aeb1.png"
                      alt="revive2"
                      width="100"
                    />
                  </div>
                  <div className="name">
                    <b>Alejandro Bolivar</b>
                  </div>
                  <div className="details">
                    Jefe de Marketing, Huguito Import
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"row [&]:flex-wrap"}>
          <div className={"\x63ol-sm-4 \x69tems-testimonials"}>
            <div className="testimonial">
              <p>
                La plataforma es amigable e iban ayudándonos en todo lo que se
                fue presentando.
              </p>
              <p>
                <a
                  className="btn-testimonial"
                  data-bs-target="#testimonio4"
                  href="#"
                >
                  Ver testimonio <i className="bi bi-camera-video-fill" />
                </a>
              </p>
            </div>
            <div className="media panama items-center justify-start">
              <img
                width={156}
                height={158}
                src="/site-assets/ac8154f5a7f47bd6.webp"
                alt="gs1"
              />
              <div className="media-body">
                <div className="overview">
                  <div className="logo">
                    <img
                      src="/site-assets/87a593b616e675ca.png"
                      alt="revive2"
                      width="100"
                    />
                  </div>
                  <div className="name">
                    <b>Ámbar Staff</b>
                  </div>
                  <div className="details">Asistente Gerencia, GS1</div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x63ol-sm-4 \x69tems-testimonials"}>
            <div className="testimonial">
              <p>
                Es económico, incluye asesoría personalizada y fácil de
                implementar.
              </p>
              <p>
                <a
                  className="btn-testimonial"
                  data-bs-target="#testimonio5"
                  href="#"
                >
                  Ver testimonio <i className="bi bi-camera-video-fill" />
                </a>
              </p>
            </div>
            <div className="media guatemala items-center justify-start">
              <img
                width={200}
                height={200}
                src="/site-assets/f410196e77172b3f.webp"
                alt="mustella"
              />
              <div className="media-body">
                <div className="overview">
                  <div className="logo">
                    <img
                      src="/site-assets/4895f62f2d7277b5.png"
                      alt="revive2"
                      width="100"
                    />
                  </div>
                  <div className="name">
                    <b>Axel Acosta</b>
                  </div>
                  <div className="details">
                    Gerente Comercial, Grupo Mustella
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"\x63ol-sm-4 \x69tems-testimonials"}>
            <div className="testimonial">
              <p>
                Tuvo una adopción rapidísima, del equipo de marketing como
                ejecutivos, un acierto.
              </p>
              <p>
                <a
                  className="btn-testimonial"
                  data-bs-target="#testimonio6"
                  href="#"
                >
                  Ver testimonio <i className="bi bi-camera-video-fill" />
                </a>
              </p>
            </div>
            <div className="media chile items-center justify-start">
              <img
                width={125}
                height={125}
                src="/site-assets/92120d30105d215d.webp"
                alt="atika"
              />
              <div className="media-body">
                <div className="overview">
                  <div className="logo">
                    <img
                      src="/site-assets/ed3d7a878d339905.png"
                      alt="revive2"
                      width="100"
                    />
                  </div>
                  <div className="name">
                    <b>Jorgelina Milesi</b>
                  </div>
                  <div className="details">Gerente de Marketing, Atika</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSection2() {
  return (
    <section id="clientes">
      <div className="container-lg">
        <div className={"\x74ext-center headline mb-5 text-center!"}>
          <h3>+500 clientes confían en IMPULSA Suite 🚀</h3>
          <div className="bajada">
            <h4>En más de 12 países 🌎</h4>
          </div>
        </div>
        <div className="carousel" id="clientesCarousel">
          <div className="carousel-inner overflow-hidden">
            <div className="carousel-item active float-left [backface-visibility:hidden]">
              <div className={"row [&]:flex-wrap"}>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/2dd56d552d266dc2.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/841a629e1db63401.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/e331def9614ef958.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/afd9f8ed07ab830b.png"
                    />
                  </div>
                </div>
              </div>
              <div className={"row [&]:flex-wrap"}>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/c168c0ccb8a29185.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/b6f678e10644bd78.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/6855a48ff81a7262.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/596d6c86d874b197.png"
                    />
                  </div>
                </div>
              </div>
              <div className={"row [&]:flex-wrap"}>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/c7709f104d3cb586.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/1bafd2c566725b2a.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/65496a4fb55a7821.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={358}
                      height={157}
                      src="/site-assets/2780fc3955c6e761.png"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item float-left [backface-visibility:hidden]">
              <div className={"row [&]:flex-wrap"}>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/7fbc2d89b566a1d5.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/eed372569f4e3253.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/d555191925d142d3.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/756afeedc253e935.png"
                    />
                  </div>
                </div>
              </div>
              <div className={"row [&]:flex-wrap"}>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={247}
                      height={124}
                      src="/site-assets/a6877b0b56829355.jpg"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/3a8b6bf87732d175.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/17270655c921b3c7.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={247}
                      height={124}
                      src="/site-assets/c5cac7e6e97fa30b.jpg"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item float-left [backface-visibility:hidden]">
              <div className={"row [&]:flex-wrap"}>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/25f2d8fc516330e4.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/9452e005c0e9eeb4.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/71cd9036e805bbe2.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/f2c888aacdbdb9c7.png"
                    />
                  </div>
                </div>
              </div>
              <div className={"row [&]:flex-wrap"}>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/2330ef07f4d13962.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/c0fe6dde785397fe.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={300}
                      height={150}
                      src="/site-assets/6fe76ae252d70978.png"
                    />
                  </div>
                </div>
                <div className={"\x63ol-6 \x63ol-sm-3"}>
                  <div className="item-effect effect-grey">
                    <img
                      className="d-block w-full!"
                      width={247}
                      height={124}
                      src="/site-assets/9426341b41230c78.jpg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-indicators bottom-[-5em] justify-center list-none">
            <button
              className="active"
              type="button"
              data-bs-target="#clientesCarousel"
              aria-label="Slide 1"
              aria-current="true"
            />
            <button
              type="button"
              data-bs-target="#clientesCarousel"
              aria-label="Slide 2"
              className=""
            />
            <button
              type="button"
              data-bs-target="#clientesCarousel"
              aria-label="Slide 3"
              className=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer>
      <div style={{ display: "none" }} id="wsphide">
        <a
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            zIndex: "1000",
          }}
          href="https://wa.me/13022795523?text=Hola%2C%20me%20interesan%20las%20soluciones%20de%20IMPULSA%20Suite"
          id="whatsapp-float-btn"
          target="_blank"
        >
          <img
            style={{ width: "60px", height: "60px" }}
            loading="lazy"
            width={150}
            height={151}
            src="/site-assets/9b135a9038e3b4f3.png"
            alt="WhatsApp Impulsa Suite"
          />
        </a>
      </div>
      <div className="container-lg">
        <div className={"row [&]:flex-wrap"}>
          <div className={"\x63ol-md-6 \x74ext-center text-center!"}>
            <img
              className="img-fluid my-[25px] mx-0 max-w-full w-3/5"
              width={908}
              height={142}
              src="/site-assets/3539f094e72972d4.png"
              alt="Logo Impulsa Suite"
            />
            <br />
            <p className={"\x74ext-white text-white!"}>
              Suite de Digitalización Comercial para Empresas
            </p>
            <div className="rrss">
              <ul>
                <li>
                  <a
                    href="https://www.instagram.com/impulsasuite"
                    rel="noopener"
                    target="_blank"
                  >
                    <img
                      className="img-fluid max-w-full w-[35px]"
                      alt="Instagram"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/impulsasuite"
                    rel="noopener"
                    target="_blank"
                  >
                    <img
                      className="img-fluid max-w-full w-[35px]"
                      alt="Facebook"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/impulsasuite"
                    rel="noopener"
                    target="_blank"
                  >
                    <img
                      className="img-fluid max-w-full w-[35px]"
                      alt="LinkedIn"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.tiktok.com/@impulsasuite"
                    rel="noopener"
                    target="_blank"
                  >
                    <img
                      className="img-fluid max-w-full w-[35px]"
                      alt="TikTok"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className={"\x63ol-md-6"}>
            <div className={"row [&]:flex-wrap"}>
              <div className={"\x63ol-md-4"}>
                <div className="widget">
                  <strong>Empresa</strong>
                  <ul>
                    <li>
                      <a href="/contacto">Contacto</a>
                    </li>
                    <li>
                      <a href="https://www.impulsasuite.com/blog/">
                        Novedades empresa
                      </a>
                    </li>
                    <li>
                      <a href="/nosotros">Nosotros</a>
                    </li>
                    <li>
                      <a href="/tos">TOS</a> y{" "}
                      <a href="/privacidad">Privacidad</a>
                    </li>
                    <li>
                      <a href="/trabaja-con-nosotros" target="_blank">
                        Trabaja con nosotros
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"\x63ol-md-4"}>
                <div className="widget">
                  <strong>Soluciones</strong>
                  <ul>
                    <li>
                      <a
                        href="https://www.sistemaimpulsa.com/crm?ph_id=01a2a09e-807a-7614-8b77-41816b043c2f"
                        rel="noopener"
                        target="_blank"
                      >
                        CRM Comercial
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://intranetunidos.com/"
                        rel="noopener"
                        target="_blank"
                      >
                        Intranet Social
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://impulsasac.com/"
                        rel="noopener"
                        target="_blank"
                      >
                        WhatsApp Multiagente
                      </a>
                    </li>
                    <li>
                      <a href="/click" rel="noopener" target="_blank">
                        Mail Marketing
                      </a>
                    </li>
                    <li>
                      <a href="/servicios">Servicios</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={"\x63ol-md-4"}>
                <div className="widget">
                  <strong>Recursos</strong>
                  <ul>
                    <li>
                      <a
                        href="https://www.sistemaimpulsa.com/blog/?ph_id=01a2a09e-807a-7614-8b77-41816b043c2f"
                        rel="noopener"
                        target="_blank"
                      >
                        Blog de Ventas
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.impulsasuite.com/blog/"
                        rel="noopener"
                        target="_blank"
                      >
                        Blog de Impulsa
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://tutoriales.impulsasac.com/"
                        rel="noopener"
                        target="_blank"
                      >
                        Tutoriales
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.sistemaimpulsa.com/blog/que-es-un-software-crm/?ph_id=01a2a09e-807a-7614-8b77-41816b043c2f"
                        rel="noopener"
                        target="_blank"
                      >
                        ¿Qué es un CRM?
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://impulsagratis.com/"
                        rel="noopener"
                        target="_blank"
                      >
                        Herramientas gratuitas
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
