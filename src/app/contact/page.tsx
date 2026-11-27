import { Mail } from 'lucide-react';
import Link from 'next/link';
import { STORE } from '@/lib/store';
import { metadataFor } from '@/lib/seo';
import { PageBreadcrumb, PageStructuredData } from '@/components/page-seo';
import { ConsultationForm } from '@/components/consultation-form';

export const metadata = metadataFor('/contact');

export default function Contact() {
  return <><PageStructuredData path="/contact" label="Contacto"/><div className="wrap editorial-page"><PageBreadcrumb label="Contacto"/><span className="kicker dark">CONTACTO</span><h1>Contacta con saludonnet</h1><p className="lead">Envía una solicitud de información general sobre el sitio, sus recursos educativos o el catálogo de parafarmacia.</p><div className="contact-grid"><div><Mail/><h2>Solicitud general de información</h2><p>Tras recibir tu solicitud, el equipo de saludonnet revisará tus datos de contacto y responderá sobre cuestiones generales del sitio cuando el canal esté disponible.</p><p>Este formulario no permite solicitar una consulta clínica ni enviar información médica. Puedes consultar antes nuestras <Link href="/faq">preguntas frecuentes</Link> y el <Link href="/about">enfoque editorial de saludonnet</Link>.</p><ConsultationForm/>{STORE.email && <p><a href={`mailto:${STORE.email}`}>Contacto general: {STORE.email}</a></p>}</div><div><h2>Si tu consulta es sobre tu salud</h2><p>No envíes informes, recetas ni otros datos de salud por este formulario o por correo. El canal de contacto general no sustituye la atención sanitaria.</p><p>El envío de una solicitud no constituye una consulta médica, una compra, una receta ni una autorización de dispensación. Tampoco confirma una cita o una valoración profesional.</p><p>Un profesional sanitario cualificado puede orientarte según tu situación. Ante una urgencia médica en España, llama al 112.</p></div></div></div></>;
}
