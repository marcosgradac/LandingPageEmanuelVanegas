import { useEffect, useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Button, IconButton } from '@mui/material';
import { navItems } from '../../data/navigation';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#inicio');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean);
      const current = [...sections].reverse().find((section) => section && section.getBoundingClientRect().top <= 120);

      if (current?.id) {
        setActive(`#${current.id}`);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="promo-bar">
        <span>Acceso disponible al seminario de trading</span>
        <strong>Proximo grupo abierto</strong>
      </div>

      <nav className="navbar" aria-label="Navegacion principal">
        <a href="#inicio" className="navbar__brand" aria-label="Ir al inicio">
          <img src="/assets/ema-logo-symbol.jpeg" alt="Simbolo de CREACTIVO" />
          <span>CREACTIVO</span>
        </a>

        <div className={`navbar__links ${open ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button href="#contacto" className="navbar__cta" variant="contained">
            Inscribirme
          </Button>
        </div>

        <IconButton className="navbar__toggle" onClick={() => setOpen((value) => !value)} aria-label="Abrir menu">
          {open ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </nav>
    </header>
  );
};

export default Navbar;
