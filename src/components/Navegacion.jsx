import { useState } from "react";

function Navegacion({ idioma, setIdioma, titulos, textoIdioma }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cambiarIdioma = idioma === "es" ? "en" : "es";

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  return (
    <nav className="navegacion" aria-label="Navegación principal">
      <button
        type="button"
        className="boton-menu"
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
        aria-controls="menu-cv"
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {menuAbierto ? (
            <path d="m6 6 12 12M18 6 6 18" />
          ) : (
            <path d="M3 6h18M3 12h18M3 18h18" />
          )}
        </svg>
      </button>
      <div
        id="menu-cv"
        className={`navegacion__enlaces${menuAbierto ? " is-open" : ""}`}
      >
        <a href="#perfil" onClick={cerrarMenu}>{titulos.perfil}</a>
        <a href="#aptitudes" onClick={cerrarMenu}>{titulos.aptitudes}</a>
        <a href="#educacion" onClick={cerrarMenu}>{titulos.educacion}</a>
        <a href="#experiencia" onClick={cerrarMenu}>{titulos.experiencia}</a>
        <a href="#proyectos" onClick={cerrarMenu}>{titulos.proyectos}</a>
      </div>
      <button
        type="button"
        className="boton-idioma"
        aria-label={idioma === "es" ? "Switch to English" : "Cambiar a español"}
        onClick={() => setIdioma(cambiarIdioma)}
      >
        <span className="boton-idioma__texto">{textoIdioma}</span>
        <span className="boton-idioma__bandera" aria-hidden="true">
          {idioma === "es" ? "🇬🇧" : "🇪🇸"}
        </span>
      </button>
    </nav>
  );
}

export default Navegacion;
