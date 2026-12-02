function Aptitudes({ aptitudes, titulo }) {
  return (
    <section id="aptitudes" className="aptitudes">
      <h2 className="seccion">{titulo}</h2>
      {aptitudes.map((grupo) => (
        <section className="grupo-aptitudes" key={grupo.titulo}>
          <h3 className="sub-heading">{grupo.titulo}</h3>
          {grupo.tipo === "idiomas" ? (
            <ul className="lang-list">
              {grupo.items.map((item) => (
                <li className="lang-item" key={item.nombre}>
                  <span className="lang-name">{item.nombre}</span>
                  <span className="lang-level">{item.nivel}</span>
                </li>
              ))}
            </ul>
          ) : grupo.tipo === "info" ? (
            <div className="info-note">
              {grupo.items.map((item) => <p key={item}>{item}</p>)}
            </div>
          ) : grupo.items.some((item) => item.includes(":")) ? (
            <div className="lista-aptitudes">
              {grupo.items.map((item) => {
                const [etiqueta, valores] = item.split(/:\s*/, 2);
                return valores ? (
                  <div className="categoria-aptitud" key={item}>
                    <span className="skill-cat-label">{etiqueta}</span>
                    <ul className="tag-list">
                      {valores.split(", ").map((valor) => (
                        <li className="tag" key={valor}>{valor}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="info-note" key={item}>{item}</p>
                );
              })}
            </div>
          ) : (
            <ul className="clean-list">
              {grupo.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </section>
  );
}

export default Aptitudes;
