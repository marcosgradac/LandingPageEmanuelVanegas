import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { whatsappLink } from '../../config/contact';

const FloatingWhatsApp = () => (
  <a className="floating-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Hablar por WhatsApp">
    <WhatsAppIcon />
    <span>Contactame</span>
  </a>
);

export default FloatingWhatsApp;
