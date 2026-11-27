import { Menu } from 'lucide-react';
import { CartIndicator } from './cart-indicator';

const Link = 'a';
const navigation = [
  ['/shop', 'Catálogo'],
  ['/salud-sexual-masculina', 'Salud masculina'],
  ['/problemas-de-ereccion', 'Disfunción eréctil'],
  ['/sildenafilo', 'Sildenafilo'],
  ['/blog', 'Artículos'],
  ['/faq', 'Preguntas frecuentes'],
  ['/contact', 'Contacto'],
];

export function SiteHeader() {
  return <><div className="notice"><span>Información para adultos</span><span>Fuentes oficiales y lenguaje claro</span><span>No sustituye una consulta médica</span></div>
    <header className="header"><div className="wrap nav-inner">
      <Link href="/" className="brand"><span>saludonnet</span><span className="brand-sub">SALUD SEXUAL MASCULINA</span></Link>
      <nav className="nav-links nav-links-desktop" aria-label="Navegación principal">{navigation.map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}</nav>
      <details className="nav-menu"><summary className="menu-button"><Menu aria-hidden/><span className="sr-only">Navegación principal</span></summary>
        <nav className="nav-links" aria-label="Navegación móvil">{navigation.map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}</nav>
      </details>
      <CartIndicator/>
    </div></header></>;
}
