# Leyes de la Gestalt en Diseño Web

Proyecto desarrollado para el módulo **M9 - Disseny d Interficies Web**.

## Leyes representadas

1. **Proximidad** - Los elementos cercanos se perciben como grupo.
2. **Semejanza** - Elementos similares en color o forma se relacionan entre si.
3. **Continuidad** - Los ojos siguen lineas y curvas de forma natural.
4. **Cierre** - El cerebro completa formas incompletas automaticamente.
5. **Figura-Fondo** - El cerebro distingue el objeto principal del fondo.
6. **Simetria y Orden** - La simetria transmite estabilidad y confianza.
7. **Region Comun** - Elementos dentro de un mismo contenedor se perciben agrupados.
8. **Destino Comun** - Elementos que se mueven juntos se perciben relacionados.

## Ejemplos visuales

Cada ley incluye una imagen ilustrativa que muestra el principio aplicado:

- Proximidad: puntos agrupados por cercania espacial.
- Semejanza: figuras con caracteristicas visuales compartidas.
- Continuidad: elementos siguiendo un patron lineal continuo.
- Cierre: formas incompletas que el cerebro cierra mentalmente.
- Figura-Fondo: silueta de arbol donde se distingue figura y fondo.
- Simetria: composicion simetrica y equilibrada.
- Region Comun: elementos agrupados dentro de areas delimitadas.
- Destino Comun: animacion de elementos con movimiento coordinado (GIF).

## Efecto Parallax

Se ha aplicado efecto parallax en tres secciones mediante `background-attachment: fixed`:

- **Semejanza** - fondo con degradado morado fijo.
- **Cierre** - fondo con degradado verde-cian fijo.
- **Region Comun** - fondo con degradado naranja-rojo fijo.

Cada seccion incluye una capa de overlay semitransparente (`rgba(0,0,0,0.2)`) para garantizar la legibilidad del texto. En dispositivos moviles el efecto se desactiva automaticamente (`background-attachment: scroll`) por compatibilidad con iOS.

## Accesibilidad

- **Jerarquia de titulos**: H1 en el encabezado principal, H2 en cada ley.
- **Contraste**: texto blanco sobre fondos oscuros en secciones parallax; texto oscuro sobre fondos claros en secciones normales.
- **Alternativas al color**: los ejemplos visuales utilizan forma y posicion ademas del color.
- **Atributos alt**: todas las imagenes incluyen descripcion alternativa detallada.
- **Navegacion por teclado**: el menú es accesible con teclado gracias a Bootstrap.

## Tema visual

- **Color principal**: `#6366f1` (indigo suave), coherente con el concepto de percepcion visual.
- **Color secundario**: `#8b5cf6` (violeta).
- **Modo oscuro**: activado con el boton "Modo Oscuro/Claro" de la navbar, usando el sistema de temas de Bootstrap 5 (`data-bs-theme`).
- **Tipografia**: tipografia del sistema (`system-ui`) para maximo rendimiento.
- **Radio de bordes**: `0.75rem` en imagenes para un aspecto amable.

## Despliegue

El proyecto se despliega como sitio estatico (HTML + CSS + JS, sin herramienta de build).

**Pasos realizados:**
1. Repositorio subido a GitHub.
2. Conectado a Netlify/Vercel mediante importacion del repositorio.
3. Sin comando de build (sitio estatico puro).
4. URL publica generada automaticamente.

## Tecnologias

- HTML5 semantico
- Bootstrap 5.3.2
- CSS personalizado (variables CSS para theming)
- JavaScript vanilla (scroll suave + toggle modo oscuro)