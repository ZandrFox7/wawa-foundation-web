# Web de Wawa Foundation Perú

Sitio estático en HTML, CSS y JS puros (sin dependencias). Dominio: wawafoundationperu.toca.pe

## Páginas
- `index.html`: Inicio
- `nosotros.html`: historia, misión y visión, valores, línea de tiempo, equipo
- `programas.html`: Kinder musical, Violín, Recital trimestral, pasos de inscripción, preguntas frecuentes
- `galeria.html`: galería con filtros por categoría, "Ver más", visor ampliado (flechas, teclado y deslizar en móvil)
- `apoya.html`: formas de donar, QR Yape/Plin, voluntariado
- `contacto.html`: tarjetas de contacto y formulario que abre correo o WhatsApp con el mensaje listo

## Datos de contacto (constantes)
Se editan en un solo lugar: el objeto `WAWA` al inicio de `assets/js/main.js` (teléfono, correo, redes, WhatsApp).
El header, menú móvil, barra de redes, botón de WhatsApp y footer se generan desde ahí en todas las páginas.
Pendiente: reemplazar la URL de YouTube por la del canal real.

## Cómo poner fotos
1. Copia las imágenes en `assets/img/fotos/`.
2. En cualquier página, cada espacio de foto es un `<div class="ph" data-label="Foto: ...">`.
   Para llenarlo, pon una imagen dentro:
   `<div class="ph"><img src="assets/img/fotos/clase-01.jpg" alt="Niños en clase de violín"></div>`
   El recuadro punteado desaparece solo.
3. Galería: edita la lista `FOTOS` en `assets/js/galeria.js` (una línea por foto, con título y categoría).
   Las categorías están en `CATEGORIAS` en el mismo archivo.
4. Foto de fondo del parallax (antes del footer): agrega a la etiqueta del footer de cada página
   `data-parallax-img="assets/img/fotos/parallax.jpg"`.

## Textos por completar
Están entre corchetes: `[MONTO]`, `[DATOS DE CUENTA]`, `[AÑO]`, `[Nombre]`, edades, horarios y respuestas de las preguntas frecuentes.

## Efectos incluidos
Barra de progreso de lectura, header que se compacta al bajar, apariciones al hacer scroll, contadores,
hovers en botones, tarjetas, íconos y fotos, franja andina animada, parallax, botón de WhatsApp con pulso,
botón "volver arriba". Todo se desactiva si el usuario prefiere menos movimiento.

## Fotos actuales
Las fotos de `assets/img/fotos/` se tomaron de beacons.ai/wawafoundation (capturas de ~800 px).
Para mejor calidad, reemplázalas por los archivos originales con el mismo nombre.
La franja antes del footer usa `concierto-orquesta-1.jpg` (se cambia con `data-parallax-img` en el footer).
Enlace de inscripciones y YouTube: en el objeto `WAWA` de `assets/js/main.js`.
