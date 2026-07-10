import CheckIcon from '@mui/icons-material/Check';

const features = [
  'Conceptos explicados desde cero',
  'Ejemplos visuales y concretos',
  'Gestion del riesgo como prioridad',
  'Metodo simple para analizar graficos',
  'Acompanamiento para ordenar dudas',
  'Contenido pensado para avanzar paso a paso',
];

const Differential = () => (
  <section className="differential section">
    <div className="section__inner differential__grid reveal">
      <div className="differential__visual">
        <div className="differential__panel" aria-hidden="true">
          <span>Base</span>
          <span>Riesgo</span>
          <span>Metodo</span>
          <span>Practica</span>
        </div>
      </div>
      <div className="differential__content">
        <span className="eyebrow">Diferencial</span>
        <h2>No se trata de adivinar, se trata de tener estructura</h2>
        <p>
          El objetivo es que entiendas que mirar, como interpretar el contexto y cuando conviene esperar antes de operar.
        </p>
        <div className="differential__features">
          {features.map((feature) => (
            <span key={feature}>
              <CheckIcon /> {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Differential;
