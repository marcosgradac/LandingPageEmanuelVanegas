import { services } from '../../data/services';

const Services = () => (
  <section id="servicios" className="services section">
    <div className="section__inner">
      <div className="section-heading reveal">
        <span className="eyebrow">Programas de formacion</span>
        <h2>Nuestros cursos</h2>
        <p>Contenido organizado para avanzar desde los fundamentos hasta una lectura mas profesional del mercado.</p>
      </div>
      <div className="services__grid">
        {services.map(({ title, description, tag, Icon }) => (
          <article className="service-card reveal" key={title}>
            <div className="service-card__icon">
              <Icon />
            </div>
            <span>{tag}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
