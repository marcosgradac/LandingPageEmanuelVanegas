import AutoGraphOutlinedIcon from '@mui/icons-material/AutoGraphOutlined';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import ShowChartOutlinedIcon from '@mui/icons-material/ShowChartOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import { Button } from '@mui/material';
import { whatsappLink } from '../../config/contact';
import { courseContent, coursePricing } from '../../data/course';

const learningIcons = [ShowChartOutlinedIcon, ShieldOutlinedIcon, InsightsOutlinedIcon, TaskAltOutlinedIcon];

const CourseOffer = () => (
  <section id="curso" className="course-offer section">
    <div className="section__inner">
      <div className="section-heading course-offer__heading reveal">
        <span className="eyebrow">{courseContent.label}</span>
        <h2>{courseContent.title}</h2>
        <p>{courseContent.description}</p>
      </div>

      <div className="course-offer__panel reveal">
        <div className="course-offer__media">
          <img src="/assets/ema-seminario.jpeg" alt="Seminario de Trading Basico con Emanuel Vanegas" loading="lazy" />
        </div>

        <div className="course-offer__content">
          <span className="course-offer__label">{courseContent.programLabel}</span>
          <h3>{courseContent.programTitle}</h3>
          <p>{courseContent.programDescription}</p>

          <div className="course-offer__tags" aria-label="Temas del seminario">
            {courseContent.tags.map((tag) => (
              <small key={tag}>{tag}</small>
            ))}
          </div>

          <ul className="course-offer__benefits">
            {courseContent.benefits.map((benefit) => (
              <li key={benefit}>
                <CheckCircleOutlinedIcon aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="course-offer__price" aria-label="Oferta especial del seminario">
          <span>{coursePricing.label}</span>
          <strong>{coursePricing.discount}</strong>
          <div className="course-offer__prices">
            <div>
              <small>Argentina</small>
              <p>{coursePricing.priceArs}</p>
              <del>{coursePricing.oldPriceArs}</del>
            </div>
            <div>
              <small>Exterior</small>
              <p>{coursePricing.priceUsd}</p>
              <del>{coursePricing.oldPriceUsd}</del>
            </div>
          </div>
          <p>{coursePricing.note}</p>
          <Button href={whatsappLink} target="_blank" rel="noreferrer" variant="contained" fullWidth>
            {coursePricing.cta}
          </Button>
        </aside>
      </div>

      <div className="course-offer__learning reveal">
        <div>
          <span className="eyebrow">Lo que vas a construir</span>
          <h3>{courseContent.learningTitle}</h3>
          <p>{courseContent.learningDescription}</p>
        </div>

        <div className="course-offer__learning-grid">
          {courseContent.learningCards.map((card, index) => {
            const Icon = learningIcons[index] || AutoGraphOutlinedIcon;
            return (
              <article key={card}>
                <Icon aria-hidden="true" />
                <strong>{card}</strong>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default CourseOffer;

