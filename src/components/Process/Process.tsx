import TrackChangesOutlinedIcon from '@mui/icons-material/TrackChangesOutlined';
import PsychologyOutlinedIcon from '@mui/icons-material/PsychologyOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';

const steps = [
  {
    number: '01',
    title: 'Fundamentos solidos',
    description: 'Conceptos esenciales de trading, lectura de velas y estructura basica de mercado.',
    Icon: TrackChangesOutlinedIcon,
  },
  {
    number: '02',
    title: 'Estrategias claras',
    description: 'Criterios de entrada, salida y validacion para no depender de impulsos.',
    Icon: PsychologyOutlinedIcon,
  },
  {
    number: '03',
    title: 'Gestion del riesgo',
    description: 'Reglas para proteger capital, definir perdida maxima y operar con plan.',
    Icon: ShieldOutlinedIcon,
  },
  {
    number: '04',
    title: 'Practica y seguimiento',
    description: 'Revision de escenarios, dudas y ejemplos para mejorar la toma de decisiones.',
    Icon: RocketLaunchOutlinedIcon,
  },
];

const Process = () => (
  <section id="proceso" className="process section">
    <div className="section__inner process__grid">
      <div className="process__intro reveal">
        <span className="eyebrow">Nuestra metodologia</span>
        <h2>El camino hacia una operativa mas ordenada</h2>
        <p>
          Un sistema paso a paso para pasar de mirar graficos sin rumbo a interpretar el mercado con estructura.
        </p>
        <div className="process__preview">
          <div className="process__mockup" aria-hidden="true">
            <span />
            <strong>Plan antes de operar</strong>
            <small>Contexto - Entrada - Riesgo - Revision</small>
          </div>
        </div>
      </div>
      <div className="process__steps">
        {steps.map(({ number, title, description, Icon }) => (
          <article className="process-step reveal" key={title}>
            <span>{number}</span>
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
