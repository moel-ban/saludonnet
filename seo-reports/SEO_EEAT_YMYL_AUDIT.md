# Auditoría E-E-A-T y YMYL

## Señales positivas

- Aviso visible: la web se identifica como parafarmacia y declara que no vende medicamentos con o sin receta.
- Las fichas no publicadas no entran en catálogo ni checkout.
- El contenido sanitario muestra fuentes oficiales en sus plantillas.
- No se encontraron ratings agregados, testimonios, médicos inventados ni credenciales profesionales falsas en el marcado revisado.
- La aplicación falla de forma cerrada cuando faltan requisitos comerciales.

## Riesgos críticos

- El contenido heredado sobre medicamentos es YMYL y no consta como revisado por un profesional sanitario real.
- Existen afirmaciones de dosis, duración, interacciones, contraindicaciones y precio en rutas heredadas.
- La página de contacto habla de coordinar consulta con un profesional sanitario, pero no existe identidad o servicio profesional verificable en los datos públicos del proyecto.
- `BUSINESS_INFO` contiene una afirmación de autorización farmacéutica suministrada por el titular, pero los datos registrales siguen pendientes. Una parafarmacia no debe presentarse como farmacia autorizada sin evidencia.
- Las fechas de contenido no deben cambiarse para simular actualidad; se conservaron.

## Requisitos antes de publicación pública

1. Revisión jurídica de la separación entre parafarmacia, farmacia y contenido farmacológico.
2. Revisión clínica real de cualquier contenido YMYL que se mantenga.
3. Identificación verificable de autor, editor y, si existe, revisor; no atribuir credenciales sin evidencia.
4. Confirmación de titular, domicilio, contacto, condiciones y actividad.
5. Política editorial con proceso de fuentes, correcciones y actualización realmente aplicado.

La AEMPS establece que la venta online de medicamentos sin receta solo puede realizarla una oficina de farmacia autorizada y listada, y prohíbe la venta telemática de medicamentos sujetos a receta: [AEMPS](https://www.aemps.gob.es/informa/medIlegales/informacion-sobre-la-venta-de-medicamentos-a-traves-de-sitios-web-y-aplicaciones-para-moviles/).

