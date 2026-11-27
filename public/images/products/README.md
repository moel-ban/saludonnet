# Imágenes de producto

El catálogo actual incluye las imágenes WebP de las diez referencias configuradas en `src/data/products.ts`. Antes de publicar, confirma que cada imagen representa exactamente el producto que se puede dispensar y que su procedencia y derechos de uso están documentados.

## Añadir una imagen principal

1. Prepara una fotografía propia o con licencia comercial válida.
2. Comprueba que representa exactamente el producto verificado.
3. Guárdala aquí, preferiblemente en formato WebP o AVIF.
4. Añade la ruta y un texto alternativo preciso en `src/data/products.ts`:

```ts
image: '/images/products/nombre-del-producto.webp',
imageAlt: 'Descripción breve y precisa del producto',
```

Si falta una imagen o la ruta no es válida, la web mantiene el marcador «Imagen próximamente» sin romper el diseño.

Antes de publicar, verifica la procedencia, los derechos de uso, la identidad del producto, el etiquetado, las especificaciones, las afirmaciones comerciales y los requisitos aplicables en España y la Unión Europea.
