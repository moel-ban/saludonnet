import Link from 'next/link';
export default function NotFound() { return <div className="wrap editorial-page"><span className="kicker dark">ERROR 404</span><h1>Esta página no está disponible</h1><p className="lead">Puede que el enlace haya cambiado o que la dirección no sea correcta.</p><Link href="/" className="button button-green">Volver al inicio</Link></div>; }
