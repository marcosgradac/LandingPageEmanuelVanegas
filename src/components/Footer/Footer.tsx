import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { contactInfo, whatsappLink } from '../../config/contact';

const Footer = () => (
  <footer className="footer">
    <div className="section__inner footer__simple">
      <div className="footer__brand">
        <strong className="footer__wordmark">CREACTIVO</strong>
        <p>Formacion practica para comenzar a entender el mundo del trading.</p>
      </div>

      <a href={whatsappLink} target="_blank" rel="noreferrer">
        <WhatsAppIcon aria-hidden="true" />
        {contactInfo.whatsapp || 'WhatsApp pendiente'}
      </a>
    </div>
    <div className="footer__bottom">
      <small>© {new Date().getFullYear()} Creactivo. Todos los derechos reservados.</small>
    </div>
  </footer>
);

export default Footer;
