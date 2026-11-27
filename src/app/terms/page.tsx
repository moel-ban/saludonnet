import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor('/terms');

export default function Terms() {
  return <div className="wrap editorial-page legal-page">
    <span className="kicker dark">TÉRMINOS Y CONDICIONES</span>
    <h1>Condiciones de uso</h1>
    <p className="lead">saludonnet ofrece información y, cuando todos los requisitos están habilitados, permite registrar pedidos de productos revisados y legalmente elegibles.</p>
    <div className="editorial-panel">
      <h2>Pedido e importes</h2>
      <p>El servidor comprueba de nuevo cada producto, presentación, cantidad y precio. El pedido solo se considera registrado cuando aparece la página de confirmación; si se muestra un error, la cesta se conserva. La disponibilidad y preparación se confirman por separado.</p>
      <h2>Pago contra reembolso</h2>
      <p>El estado del pago permanece pendiente al registrar el pedido. No se realiza un cobro online ni se solicitan datos bancarios. El importe se abona mediante el servicio contra reembolso conforme a las condiciones confirmadas para la entrega.</p>
      <h2>Productos permitidos</h2>
      <p>El catálogo puede incluir productos de parafarmacia y referencias reguladas que hayan superado la revisión documental, comercial y legal exigible. La disponibilidad del checkout depende de la autorización, la dispensación, el etiquetado, el inventario y las condiciones de entrega configuradas para el entorno.</p>
      <h2>Uso del contenido</h2>
      <p>La información sanitaria es general y no debe utilizarse para decidir un diagnóstico, una dosis o un tratamiento.</p>
    </div>
  </div>;
}
