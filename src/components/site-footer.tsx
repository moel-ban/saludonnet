import { STORE } from '@/lib/store';

const Link = 'a';

export function SiteFooter() {
  return <footer className="footer"><div className="wrap footer-grid">
    <div><Link className="footer-logo" href="/">saludonnet</Link><p>Información clara y responsable sobre salud sexual masculina para personas adultas en España.</p><span className="footer-adult">Productos, comparativas y guías prácticas</span></div>
    <div><h3>Salud masculina</h3><Link href="/salud-sexual-masculina">Guía de salud sexual masculina</Link><Link href="/problemas-de-ereccion">Qué es la disfunción eréctil</Link><Link href="/guias/causas-de-la-disfuncion-erectil">Causas de la disfunción eréctil</Link><Link href="/guias/cuando-consultar-al-urologo">Cuándo consultar al urólogo</Link><Link href="/guias/salud-cardiovascular-masculina">Salud cardiovascular masculina</Link></div>
    <div><h3>Sobre saludonnet</h3><Link href="/shop">Catálogo</Link><Link href="/blog">Artículos</Link><Link href="/about">Enfoque editorial</Link><Link href="/faq">Preguntas frecuentes</Link><Link href="/contact">Contacto</Link><Link href="/privacy">Privacidad</Link><Link href="/terms">Términos y condiciones</Link><p>Los pedidos online solo se habilitan para productos de parafarmacia revisados y cuando la configuración operativa está completa.</p>{STORE.email && <a href={`mailto:${STORE.email}`}>{STORE.email}</a>}</div>
  </div><p className="wrap footer-legal">Esta es una Parafarmacia. No vendemos medicamentos que requieran receta ni medicamentos sin receta (OTC).</p><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} {STORE.name}. Información para España.</span><span>Guías prácticas · Información para adultos</span></div></footer>;
}
