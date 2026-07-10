import InstagramIcon from '@mui/icons-material/Instagram';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { contactInfo } from '../../config/contact';
import { navItems } from '../../data/navigation';
import { services } from '../../data/services';

const Footer = () => (
  <footer className="footer">
    <div className="section__inner footer__grid">
      <div className="footer__brand">
        <strong className="footer__wordmark">CREACTIVO</strong>
        <p>Formacion simple y ordenada para ingresar al mundo del trading con criterio, riesgo controlado y acompanamiento.</p>
      </div>
      <div>
        <h3>Enlaces</h3>
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </div>
      <div>
        <h3>Cursos</h3>
        {services.slice(0, 5).map((service) => (
          <a key={service.title} href="#servicios">{service.title}</a>
        ))}
      </div>
      <div>
        <h3>Contacto</h3>
        <span><MailOutlineOutlinedIcon /> {contactInfo.email || 'Email pendiente'}</span>
        <span><InstagramIcon /> {contactInfo.instagram || 'Instagram pendiente'}</span>
        <span><PlaceOutlinedIcon /> {contactInfo.location || 'Online'}</span>
      </div>
    </div>
    <div className="footer__bottom">
      <small>© {new Date().getFullYear()} CREACTIVO. Todos los derechos reservados.</small>
    </div>
  </footer>
);

export default Footer;
