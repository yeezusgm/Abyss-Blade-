# Abyss Blade — demo hasta el primer jefe

Versión para navegador que termina al derrotar al Guardián del Eclipse. El progreso de la demo se guarda en el navegador y utiliza claves distintas a las de la versión completa.

## Publicar con GitHub Pages

1. Crea un repositorio en GitHub y sube **el contenido extraído de este ZIP a la raíz** del repositorio, de modo que `index.html` quede en la raíz.
2. En el repositorio, entra en **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**. Elige la rama principal (`main`) y la carpeta `/ (root)` y guarda.
4. Espera a que GitHub Pages publique el sitio y abre la dirección que aparece en esa sección.

La demo debe abrirse a través de un servidor web; abrir `index.html` directamente desde el explorador de archivos puede impedir que cargue los módulos.

Para probarla en tu computadora, desde la carpeta del juego ejecuta `python -m http.server 8000` y abre `http://localhost:8000`.

## Controles

A/D o flechas: moverse · Espacio: saltar · J: atacar · W/↑ + J: ataque ascendente · K: esquivar · E: interactuar · I: códice · M: mapa · Esc: pausa.
