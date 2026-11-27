import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { metadataFor } from '@/lib/seo';
import { PageBreadcrumb, PageStructuredData } from '@/components/page-seo';

export const metadata = metadataFor('/about');

export default function About() {
  return <><PageStructuredData path="/about" label="Enfoque editorial"/><div className="wrap editorial-page"><PageBreadcrumb label="Enfoque editorial"/><span className="kicker dark">SOBRE SALUDONNET</span><h1>Información clara para cuidar la salud sexual masculina</h1><p className="lead">saludonnet reúne explicaciones sencillas para conocer productos, comparar principios activos y entender mejor la salud sexual masculina.</p><div className="editorial-visual rounded-photo"><Image src="/images/lifestyle/pareja-conexion.webp" alt="Pareja adulta conversando con confianza en casa" fill priority sizes="(max-width: 780px) 100vw, 940px"/></div><div className="editorial-panel"><h2>Nuestro criterio editorial</h2><p>Comprobamos nombres, concentraciones y datos de seguridad antes de publicarlos. Cada guía muestra las referencias utilizadas para que puedas ampliar la información.</p><h2>Actividad comercial</h2><p>El titular informa de actividad comercial en España para productos legalmente elegibles, con pago contra reembolso y un servicio de entrega de 24 horas sujeto a sus condiciones. Los datos registrales, la cobertura exacta y el canal comercial público deben verificarse antes de presentar estas condiciones como confirmadas en la web.</p><h2>Qué ofrece el catálogo</h2><p>Solo los productos de parafarmacia permitidos, disponibles y revisados pueden añadirse a la cesta. El checkout no registra pedidos mientras falte cualquier requisito operativo o legal.</p><h2>Cómo revisamos las guías</h2><p>Contrastamos la información de los medicamentos con CIMA y la Agencia Española de Medicamentos y Productos Sanitarios, y actualizamos los contenidos cuando cambian sus referencias.</p><Link href="/salud-sexual-masculina" className="button button-green">Consultar la guía principal <ArrowRight size={17}/></Link></div></div></>;
}
