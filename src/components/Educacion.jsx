function Educacion({ educacion, titulo }) {
  return (
    <section id="educacion" className="educacion">
      <h2 className="seccion">{titulo}</h2>
      <div className="edu-list">
        {educacion.map((item) => (
          <article className="edu-item" key={item.titulo}>
            <div>
              <h3 className="edu-degree">{item.titulo}</h3>
              <p className="edu-school">{item.centro}</p>
            </div>
            <span className="edu-years">{item.fechas}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Educacion;
