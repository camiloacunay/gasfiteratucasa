# Gasfiter a tu casa — sitio web

Sitio estático listo para GitHub Pages y preparado para el dominio:

**https://gasfiteratucasa.cl/**

## Datos ya configurados

- Marca: Gasfiter a tu casa
- Teléfono / WhatsApp: +56 9 8757 2679
- Cobertura principal: Talca
- Dominio: gasfiteratucasa.cl
- Formulario: no usa backend; prepara el mensaje y abre WhatsApp

## Estructura

```text
gasfiteratucasa_web/
├── index.html
├── styles.css
├── script.js
├── CNAME
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── 404.html
└── assets/
    ├── logo.webp
    ├── marca.webp
    ├── datos.webp
    ├── favicon.ico
    ├── favicon.png
    └── apple-touch-icon.png
```

## Subir a GitHub

Sube **todo el contenido de esta carpeta a la raíz del repositorio**, no la carpeta contenedora.

Después ve a:

**Settings → Pages → Build and deployment**

- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

El archivo `CNAME` ya contiene `gasfiteratucasa.cl`.

## DNS del dominio

Para el dominio raíz `gasfiteratucasa.cl`, configura registros A de GitHub Pages:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Para `www`, usa un CNAME apuntando a tu dominio de GitHub Pages, por ejemplo:

```text
www -> camiloacunay.github.io
```

Cuando GitHub valide el dominio, activa **Enforce HTTPS**.

## Qué conviene revisar antes de publicar

1. Confirma que el teléfono +56 9 8757 2679 es el número final.
2. Confirma si deseas indicar comunas o sectores adicionales además de Talca.
3. Si cuentas con correo, horario, Google Business Profile o redes sociales, se pueden agregar después.
4. Las imágenes originales fueron optimizadas a WebP para mejorar carga y rendimiento.

## V4 — Detección de fugas con gas trazador

Nueva sección de inicio, página especializada, formulario y SEO. Conserva CNAME, teléfono, imágenes originales y hosting. Para publicar, copiar el contenido del ZIP a la raíz de main, incluyendo la carpeta deteccion-de-fugas. No se incluyen fotografías nuevas del equipo ni afirmaciones de efectividad garantizada.


## V4.1 - Imagen lateral

La sección de gas trazador incluye una fotografía referencial de gasfitería procedente del sitio original. No representa una detección real con gas trazador. Reemplazar `assets/deteccion-fugas.webp` por una fotografía propia del nuevo servicio y actualizar el texto alternativo y el pie de foto en `index.html`.
