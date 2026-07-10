import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { testimonials } from '../../data/testimonials';

const Testimonials = () => (
  <section id="opiniones" className="testimonials section">
    <div className="section__inner">
      <div className="section-heading reveal">
        <span className="eyebrow">Experiencias</span>
        <h2>Opiniones de alumnos</h2>
        <p>Espacio preparado para cargar testimonios reales cuando esten disponibles.</p>
      </div>
      <div className="testimonials__grid">
        {testimonials.map((testimonial, index) => (
          <article className="testimonial-card reveal" key={`${testimonial.name}-${index}`}>
            <FormatQuoteIcon />
            <p>{testimonial.text}</p>
            <div>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.business}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
