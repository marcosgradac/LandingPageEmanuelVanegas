import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PlayCircleOutlineOutlinedIcon from '@mui/icons-material/PlayCircleOutlineOutlined';
import { Button } from '@mui/material';
import { whatsappLink } from '../../config/contact';

const CTA = () => (
  <section id="contacto" className="cta section">
    <div className="section__inner cta__panel reveal">
      <div className="cta__mark" aria-hidden="true" />
      <span className="eyebrow">Inscripcion</span>
      <h2>Queres ingresar al seminario?</h2>
      <p>Escribime y te paso la informacion para sumarte al proximo grupo.</p>
      <div className="cta__actions">
        <Button href={whatsappLink} target="_blank" rel="noreferrer" variant="contained" startIcon={<WhatsAppIcon />}>
          Contactame
        </Button>
        <Button href="#proyectos" variant="outlined" startIcon={<PlayCircleOutlineOutlinedIcon />}>
          Ver programa
        </Button>
      </div>
    </div>
  </section>
);

export default CTA;
