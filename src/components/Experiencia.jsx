function Experiencia({ experiencia, titulo }) {
  return (
    <section id="experiencia" className="experiencia">
      <h2 className="seccion">{titulo}</h2>
      <div className="timeline">
        {experiencia.map((item, index) => (
          <article className="job" key={item.empresa}>
            <div className="job-header">
              <h3 className="job-company">{item.empresa}</h3>
              <div className="job-meta-right">
                <span className="job-location">{item.lugar}</span>
                <span className="job-dates">{item.fechas}</span>
              </div>
            </div>
            <p className="job-role">{item.puesto}</p>
            <ul className="job-bullets">
              {item.tareas.map((tarea) => (
                <li key={`${index}-${tarea}`}>{tarea}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experiencia;
