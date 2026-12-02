import cameraFlash from "../assets/icons/Camera-Flash--Streamline-Ultimate.png";
import cameraStudio from "../assets/icons/Camera-Studio--Streamline-Ultimate.png";
import concertCouple from "../assets/icons/Concert-Couple-Duet--Streamline-Ultimate.png";
import concertSpeakers from "../assets/icons/Concert-Speakers--Streamline-Ultimate.png";
import movieControls from "../assets/icons/Controls-Movie-Play--Streamline-Ultimate.png";
import desktopComputer from "../assets/icons/Desktop-Computer-1--Streamline-Ultimate.png";
import desktopMonitor from "../assets/icons/Desktop-Monitor-Smiley--Streamline-Ultimate.png";
import graphicTablet from "../assets/icons/Graphic-Tablet-Pen--Streamline-Ultimate.png";
import lensShutter from "../assets/icons/Lens-Shutter-1--Streamline-Ultimate.png";

const fuentes = [
  cameraFlash,
  cameraStudio,
  concertCouple,
  concertSpeakers,
  movieControls,
  desktopComputer,
  desktopMonitor,
  graphicTablet,
  lensShutter,
];

const columnas = ["3%", "9%", "91%", "97%"];
const numeroFilas = 18;

const iconos = Array.from({ length: numeroFilas }, (_, fila) => {
  const top = `${2.5 + fila * 5.5}%`;

  return columnas.flatMap((left, columna) => {
    if ((fila + columna) % 2 !== 0) return [];

    const index = fila * columnas.length + columna;
    const ladoDerecho = columna >= 2;

    return {
      src: fuentes[(fila * 2 + columna * 3) % fuentes.length],
      left,
      top,
      mobileLeft: ladoDerecho ? "calc(100% - 26px)" : "0px",
      mobileTop: top,
      mobileHidden: columna !== (fila % 2 === 0 ? 0 : 3),
      delay: `${-((index * 1.35) % 8)}s`,
    };
  });
}).flat();

function FondoIconos() {
  return (
    <div className="fondo-iconos" aria-hidden="true">
      {iconos.map((icono, index) => (
        <img
          className={`fondo-iconos__icono${icono.mobileHidden ? " fondo-iconos__icono--mobile-hidden" : ""}`}
          key={`${icono.src}-${index}`}
          src={icono.src}
          alt=""
          style={{
            "--icon-left": icono.left,
            "--icon-top": icono.top,
            "--icon-mobile-left": icono.mobileLeft,
            "--icon-mobile-top": icono.mobileTop,
            animationDelay: icono.delay,
          }}
        />
      ))}
    </div>
  );
}

export default FondoIconos;
