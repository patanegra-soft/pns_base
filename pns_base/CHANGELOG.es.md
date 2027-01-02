# Registro de cambios

Qué cambia para quien usa este módulo, una sección por versión publicada, la más reciente primero. El encabezado es la etiqueta de git. Traducción de `CHANGELOG.md`; si difieren, manda el inglés.

## owl1-1.2.79_owl2-1.2.98_owl3-1.2.98 (2027-01-02)

- En pantalla no cambia nada. El test que abre Odoo en un navegador también corre en bases de Odoo 14 a 17 cuyo administrador no tiene «admin» de contraseña, y en Odoo 16 con un Chrome actual.

## owl1-1.2.78_owl2-1.2.97_owl3-1.2.97 (2026-12-27)

- Odoo 19 y posteriores: los trabajos con progreso de otros módulos PNS vuelven a correr en línea dentro de los tests. Odoo 19 ya no marca el hilo del test, así que el trabajo confirmaba el cursor del test y el test fallaba.

## owl1-1.2.77_owl2-1.2.96_owl3-1.2.96 (2026-12-26)

- Odoo 16 y posteriores: lo mismo, en el engranaje. Cada módulo dice dónde va Herramientas y qué abre (`addTools`); pns_base pinta la entrada. También puede esconderla a quien no es de ciertos grupos.
- Odoo 16 y posteriores: un solo botón de copiar para campos (`PnsCopyField`). Cada módulo pone su aspecto y, si quiere, sus palabras para «Copiado».
- Odoo 14 y 15: un solo botón Herramientas para todos los módulos PNS. Cada módulo dice en qué lista, ficha o kanban va y qué abre; pns_base lo pinta y lo pone en su sitio (en una ficha, junto a Editar y Crear). Odoo 16 y posteriores usan el engranaje, como antes.
- Odoo 16: las fichas tienen el mismo botón de engranaje que las listas, con las herramientas que otros módulos registran para fichas. En Odoo 17 y posteriores las muestra el engranaje de Odoo, como antes.

## owl1-1.2.76_owl2-1.2.94_owl3-1.2.94 (2026-12-10)

- Odoo 14 a 16: las acciones planificadas de los módulos PNS siguen repitiéndose, como en Odoo 17 y posteriores. Antes, una escrita sin número de ejecuciones se ejecutaba una vez y se apagaba sola. Al actualizar el módulo se vuelven a encender.

## owl1-1.2.74_owl2-1.2.92_owl3-1.2.92 (2026-11-19)

- Odoo 17.0: las pantallas de otros módulos PNS vuelven a llegar al servidor; el chat no podía abrir una sesión.
- Odoo 16: los widgets de campo de otros módulos PNS vuelven a cargar («C is not a constructor»), y el diálogo de resultado de una operación solo muestra los avisos que tocan.
- Español: los diálogos de revisión de importación y de resultado de una operación están traducidos en todas las versiones, incluidas Odoo 14 a 16. Odoo 16 ya carga el catálogo en español.

## owl1-1.2.70_owl2-1.2.84_owl3-1.2.84 (2026-11-12)

- Odoo 16: el diálogo de progreso y el enlace al registro en las listas vuelven a cargar; ahí faltaban sus plantillas de pantalla.
- Página de Apps y README: cada versión de Odoo enlaza a su página en www.patanegra.com, y la portada de la tienda se lee mejor en la cuadrícula.

## owl1-1.2.69_owl2-1.2.83_owl3-1.2.83 (2026-11-09)

- Los banners (tienda de Apps, README y web) muestran las siete series soportadas, de 14.0 a 20.0; los antiguos aún decían 14 y 19. Solo imágenes.

## owl1-1.2.68_owl2-1.2.82_owl3-1.2.82 (2026-11-09)

- Siete series probadas, cada una con su rama plana: 14.0 y 15.0 (owl1), 16.0 a 19.0 (owl2) y 20.0 (owl3, una pila nueva escrita para Owl 3).
- Odoo 20: los módulos conservan sus registros `ir.model.access.csv` e `ir.rule`, convertidos en las filas `ir.access` que dan el mismo acceso; una regla que Odoo 20 no puede expresar así se nombra en el log del servidor. `get_param` / `set_param` responden como antes; los iconos de Font Awesome se vuelven a dibujar.
- Odoo 16: las listas tienen un botón de engranaje con las herramientas que registran otros módulos. En Odoo 17 y posteriores, las pantallas de revisión de importación y de resultado vuelven a abrirse.
- Seguridad: la pregunta «¿incluir secretos?» al exportar solo ejecuta la exportación que la abrió; un usuario ya no puede apuntarla a otro modelo o método. Ayudantes nuevos en `utils/compat.py`: `binary_bytes`, `content_disposition`; los ficheros exportados se guardan a través de `raw`.

## owl1-1.2.56_owl2-1.2.65 (2026-11-04)

- Página de la tienda: una miniatura nueva en 2:1, para que el listado de Odoo Apps ya no recorte los lados del banner.

## owl1-1.2.55_owl2-1.2.64 (2026-11-04)

- Página de la tienda: un banner nuevo que dice qué es el módulo y qué series de Odoo están probadas (14.0 y 19.0). La imagen pesa mucho menos.

## owl1-1.2.54_owl2-1.2.63 (2026-11-02)

- Primer test de Odoo: abre el cliente web y falla ante cualquier error de JavaScript. Necesita Chrome; sin él, Odoo se salta el test.
- La página de la tienda y el README explican este test.

## owl1-1.2.53_owl2-1.2.62 (2026-11-02)

- Primera versión pública. La base común de todos los módulos PNS: se instala primero. Los demás módulos dependen de ella; ella no depende de ninguno.
- Las vistas escritas a la antigua (`attrs`, `<tree>`) siguen funcionando en Odoo 17 y posteriores. Trae además una pequeña librería: un solo nombre para los ayudantes que Odoo renombró entre versiones, avisos e informes, importación y exportación portables, ayudantes de PDF e imágenes, un visor de imágenes a pantalla completa y un asistente de resultado de operación.
- Seguridad: el asistente de exportación solo borra el fichero exportado del usuario que lo generó, no cualquier adjunto.
- Traducciones: «Avisos» y «Errores» en los informes de operación están traducidos, y en Odoo 19 los textos de Python y de JavaScript del módulo cargan su traducción.
