import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import { Button } from '@mui/material';
import { whatsappLink } from '../../config/contact';

const Hero = () => (
  <section id="inicio" className="hero section">
    <div className="section__inner hero__grid">
      <div className="hero__content reveal">
        <span className="eyebrow">Seminario de trading basico</span>
        <h1>
          Ingresa al <span>mundo del trading</span> con una ruta clara
        </h1>
        <p>
          Aprende los conceptos esenciales para leer el mercado, gestionar el riesgo y empezar con una base solida.
        </p>
        <div className="hero__actions">
          <Button href={whatsappLink} target="_blank" rel="noreferrer" variant="contained" endIcon={<ArrowForwardIcon />}>
            Comenzar ahora
          </Button>
          <Button href="#curso" variant="outlined" startIcon={<PlayArrowIcon />}>
            Ver programa
          </Button>
        </div>
        <div className="hero__badges" aria-label="Beneficios principales">
          {['Desde cero', 'Gestion de riesgo', 'Lectura de mercado', 'Acompanamiento'].map((badge) => (
            <span key={badge}>
              <CheckCircleOutlinedIcon /> {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="hero__visual reveal">
        <div className="browser-card">
          <div className="browser-card__bar">
            <i />
            <i />
            <i />
            <strong>creactivo.rio3/seminario</strong>
          </div>
          <div className="browser-card__screen">
            <img src="/assets/ema-brand-cover.jpeg" alt="Portada CREACTIVO con marca completa sobre fondo tecnologico" />
            <span className="float-tag float-tag--top">Basico</span>
            <span className="float-tag float-tag--bottom">Online</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
