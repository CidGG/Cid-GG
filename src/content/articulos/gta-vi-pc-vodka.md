---
title: "VODKA v0.7.5: novedades, mejoras y guía de instalación para GTA VI en PC"
description: >-
  Conoce VODKA v0.7.5, la capa de compatibilidad que permite ejecutar GTA VI en
  Windows mediante una copia propia de Xbox Series. Descubre sus mejoras,
  requisitos, tecnologías y cómo instalarlo y configurarlo.
category: GRAND THEFT AUTO
tag: GTA VI
pubDate: 2026-12-15
draft: false
cover: /uploads/vodkanvidia.webp
visual: games
---
## ¿Qué es VODKA y cómo funciona?

VODKA es un proyecto comunitario de código abierto desarrollado por skuza. Se trata de una versión independiente basada en Larp, una capa de compatibilidad que permite ejecutar en Windows un título de Xbox Series mediante tecnologías gráficas y de traducción de instrucciones.

Su objetivo es ofrecer una experiencia de juego en PC con opciones de configuración gráfica, tecnologías de escalado, generación de fotogramas, administración de memoria y controles adaptados a teclado y ratón.

Es importante aclarar que VODKA no es un lanzamiento oficial de Rockstar Games ni una versión oficial de GTA VI para PC. Tampoco incluye los archivos originales del videojuego: cada usuario debe proporcionar su propia copia legítima del título compatible de Xbox Series.

El proyecto está disponible públicamente en GitHub y continúa recibiendo mejoras de la comunidad.

## Novedades de VODKA v0.7.5

La versión 0.7.5 incorpora cambios centrados en la conservación de cachés y en la integración de tecnologías de NVIDIA.

### Conservación de cachés de sombreadores

Una de las mejoras más importantes está relacionada con las actualizaciones.

Al pasar desde las versiones 0.7.2, 0.7.3 o 0.7.4, VODKA conserva las traducciones de sombreadores VSH5 y los archivos de caché de canalizaciones compatibles.

Esto permite actualizar sin realizar una reconstrucción completa de esas cachés, reduciendo el trabajo que normalmente se realiza después de instalar una versión nueva.

Por esta razón, es importante no eliminar manualmente las carpetas de caché al actualizar.

### NVIDIA Reflex 2 Frame Warp

La versión 0.7.5 incorpora una integración para instalar NVIDIA Reflex 2 Frame Warp desde el propio lanzador.

La tecnología utiliza el componente `nvngx_latewarp.dll`, que puede descargarse desde:

**System → Get Runtimes**

Cuando se activa Reflex 2 Frame Warp en una tarjeta NVIDIA RTX, el lanzador también recomienda instalar el componente correspondiente.

La descarga se verifica mediante SHA-256 y utiliza una biblioteca firmada por NVIDIA.

Esta función es experimental y debe distinguirse de la generación de fotogramas tradicional: no significa que todos los equipos o configuraciones obtendrán la misma reducción de latencia.

### Mejoras heredadas de las versiones anteriores

VODKA v0.7.5 también se beneficia de los cambios incorporados en las versiones 0.7.0 a 0.7.4:

- Mejoras en la preparación y administración de sombreadores.
- Ajustes en el uso de memoria de vídeo.
- Optimizaciones en la traducción de instrucciones gráficas.
- Correcciones relacionadas con reflejos, iluminación y trazado de rayos.
- Mejoras en la carga de recursos y texturas.
- Administración de partidas guardadas y recuperación de archivos.
- Compatibilidad experimental con tarjetas AMD Radeon.
- Rediseño del lanzador y herramientas para comprobar la instalación.
- Compatibilidad con resoluciones panorámicas y monitores ultrapanorámicos.
- Opciones de configuración para teclado, ratón y mandos.

No todas estas funciones son nuevas de la versión 0.7.5; forman parte de la evolución del proyecto.

## Tecnologías gráficas compatibles

VODKA reúne distintas tecnologías para configurar la calidad visual y el rendimiento.

### NVIDIA DLSS

Permite utilizar tecnologías de escalado de NVIDIA en las tarjetas gráficas compatibles.

Entre sus opciones se encuentran los modos de calidad, equilibrado y rendimiento, además de DLAA en configuraciones compatibles.

### NVIDIA Frame Generation

En tarjetas RTX compatibles, el proyecto integra tecnologías de generación de fotogramas mediante NVIDIA Streamline y MFG-Unlocker.

La configuración contempla generación de fotogramas 2x, 3x y 4x, dependiendo de la compatibilidad del equipo y de la versión instalada.

### AMD FSR

AMD Radeon cuenta con soporte experimental. Se recomienda comenzar utilizando FSR, mantener desactivada la generación de fotogramas y dejar desactivadas las funciones exclusivas de NVIDIA.

La compatibilidad todavía puede presentar errores gráficos, problemas de inicio o texturas ausentes.

### Intel XeSS

VODKA también contempla Intel XeSS como alternativa para la generación de fotogramas mediante el componente correspondiente.

Esto no significa que las tarjetas gráficas Intel tengan compatibilidad general confirmada con el proyecto. El propio repositorio indica que las GPU Intel permanecen sin verificar.

### Trazado de rayos

El proyecto incorpora mejoras en la administración de recursos utilizados por el trazado de rayos y en la preparación de canalizaciones gráficas.

Su funcionamiento depende de la GPU, los controladores y las características de DirectX 12 disponibles.

## Requisitos para utilizar VODKA

Antes de instalarlo, conviene comprobar que el equipo cumple los requisitos técnicos.

- Sistema operativo Windows 10 u 11 de 64 bits.
- Procesador x86-64-v3 compatible con AVX2.
- Tarjeta gráfica DirectX 12 compatible con las funciones requeridas por el proyecto.
- Compatibilidad con Shader Model 6.6, Enhanced Barriers, Resource Binding Tier 3 y operaciones de ondas de 32 carriles.
- Controladores gráficos compatibles y actualizados.
- Microsoft Direct3D 12 Agility SDK 1.620.2 junto al ejecutable, disponible mediante las herramientas de descarga del proyecto.
- Una copia propia y compatible del título de Xbox Series.

El trazado de rayos por hardware necesita compatibilidad DXR.

**Importante:** NVIDIA GeForce RTX es la configuración probada en Windows. AMD Radeon RDNA 2 o superior tiene soporte experimental. Las GPU Intel todavía no cuentan con compatibilidad verificada.

Cumplir los requisitos no garantiza que todas las funciones gráficas estén disponibles ni que el videojuego funcione sin errores.

## Cómo descargar e instalar VODKA v0.7.5

La descarga debe realizarse desde el repositorio y las publicaciones oficiales del desarrollador.

### Paso 1. Descargar los archivos

Abre la sección oficial de versiones:

[https://github.com/skuza-oss/vodka/releases/latest](https://github.com/skuza-oss/vodka/releases/latest)

En la publicación correspondiente a VODKA v0.7.5 encontrarás los archivos principales:

- `VODKA-Setup.exe`: instalador para Windows.
- `vodka-win64.zip`: versión portátil.
- `SHA256SUMS.txt`: archivo con las sumas de verificación.

Puedes utilizar el instalador para una instalación normal o el archivo ZIP si prefieres mantener una carpeta portátil.

### Paso 2. Comprobar la descarga

Antes de ejecutar el instalador, comprueba su integridad.

Abre PowerShell en la carpeta donde descargaste el archivo y ejecuta:

```powershell
Get-FileHash -Algorithm SHA256 .\VODKA-Setup.exe
```

Compara el resultado con el valor correspondiente a ese archivo en `SHA256SUMS.txt` de la misma publicación.

Si utilizas la versión portátil, realiza la misma comprobación con:

```powershell
Get-FileHash -Algorithm SHA256 .\vodka-win64.zip
```

No utilices una suma de verificación de otra versión: cada publicación tiene sus propios archivos y valores.

### Paso 3. Instalar el programa

Si elegiste el instalador:

1. Ejecuta `VODKA-Setup.exe`.
2. Selecciona una carpeta dedicada para VODKA.
3. Completa la instalación.
4. Abre el lanzador.

Si elegiste la versión portátil:

1. Extrae `vodka-win64.zip` en una carpeta con permisos de escritura.
2. No la extraigas dentro de la carpeta del videojuego.
3. Conserva juntos `vodka.exe`, `vodka-launcher.exe` y la carpeta `shader-replace`.
4. Ejecuta `vodka-launcher.exe`.

Si deseas guardar la configuración del lanzador junto al ejecutable, crea un archivo vacío llamado `vodka-portable.txt` en esa misma carpeta antes de iniciar el programa por primera vez.

### Paso 4. Configurar la ubicación del videojuego

En el lanzador, entra en la sección **Play**.

Selecciona la carpeta donde se encuentran los archivos de tu copia compatible de Xbox Series.

VODKA necesita que proporciones los archivos del juego. El proyecto no incluye el videojuego, sus recursos originales ni sus partidas.

### Paso 5. Instalar los componentes necesarios

Desde el lanzador puedes utilizar la sección **Runtimes** para instalar los componentes recomendados.

Entre ellos pueden encontrarse:

- Direct3D 12 Agility SDK.
- NVIDIA DLSS.
- NVIDIA Streamline.
- AMD FidelityFX.
- Intel XeSS.
- SDL3 para determinadas configuraciones de mandos.

Instala únicamente los componentes que correspondan a las tecnologías que vas a utilizar.

Si el lanzador detecta un archivo ausente o dañado, puedes utilizar la opción **Repair** para comprobar y reparar los componentes administrados por el programa.

## Configuración inicial recomendada

Después de instalar VODKA, lo recomendable es comenzar con una configuración sencilla y realizar cambios progresivamente.

### NVIDIA GeForce RTX

Si utilizas una tarjeta RTX compatible:

1. Abre **Play** y comprueba que la ubicación del juego sea correcta.
2. Instala los componentes recomendados.
3. Selecciona DLSS como tecnología de escalado.
4. Comienza con el modo Quality.
5. Mantén la generación de fotogramas desactivada durante la primera prueba.
6. Comprueba la estabilidad y el uso de memoria antes de activar otras funciones.
7. Si todo funciona correctamente, prueba la generación de fotogramas compatible con tu GPU.

La generación de fotogramas puede aumentar la fluidez visual, pero no sustituye a una buena tasa de fotogramas renderizados de forma nativa.

### AMD Radeon

El soporte para AMD es experimental, por lo que conviene utilizar una configuración conservadora.

1. Selecciona FSR como tecnología de escalado.
2. Mantén desactivada la generación de fotogramas durante las primeras pruebas.
3. Desactiva las funciones exclusivas de NVIDIA.
4. Comprueba que las texturas, reflejos y elementos del escenario se representen correctamente.
5. Aumenta progresivamente la calidad gráfica si el juego mantiene una ejecución estable.

En algunas tarjetas Radeon pueden aparecer problemas de compilación, texturas ausentes o cierres inesperados.

### Preparación de sombreadores

VODKA ofrece diferentes modos de preparación desde:

**Settings → Advanced → Shader preparation**

Sus opciones principales son:

- **Full:** realiza la preparación más completa antes de jugar.
- **Balanced:** prepara sombreadores de cálculo y sombreadores gráficos utilizados anteriormente.
- **Fast:** realiza la traducción sin preparar todas las canalizaciones gráficas.

Para priorizar una primera sesión más preparada, puedes utilizar Full. Ten presente que puede aumentar el tiempo de preparación y el consumo de memoria.

La primera ejecución después de una actualización también puede tardar más mientras se actualiza el índice de canalizaciones.

## Herramientas y opciones adicionales

VODKA incluye varias funciones que permiten ajustar la experiencia sin depender exclusivamente de archivos externos.

### PC Setup

La página PC Setup comprueba diferentes aspectos del sistema que pueden afectar al funcionamiento:

- Archivo de paginación.
- Controlador y configuración de la GPU.
- Caché de sombreadores de NVIDIA.
- Memoria RAM y espacio disponible.
- Archivos del juego.
- Programas que modifican la entrada de mandos.
- Superposiciones y otros elementos que pueden interferir.

También permite aplicar algunas recomendaciones, aunque determinadas operaciones necesitan permisos de administrador y pueden requerir reiniciar Windows.

### Monitor de rendimiento

El HUD se puede consultar con F9.

Permite observar información relacionada con la ejecución y el rendimiento del juego.

El menú F10 ofrece opciones adicionales de configuración durante la partida.

### Teclado y ratón

El proyecto incorpora controles adaptados a PC, incluyendo apuntado mediante ratón y opciones de reasignación de teclas.

Entre las teclas disponibles en la configuración predeterminada se encuentran:

- F5: alternar determinadas funciones de control a pie.
- F6: bloquear o liberar el cursor.
- F7: cambiar a la vista en primera persona en versiones compatibles.
- F8: cambiar el comportamiento de centrado automático de la cámara del vehículo.
- F9: mostrar el HUD de rendimiento.
- F10: abrir el menú de configuración.
- Alt + Enter: alternar el modo de pantalla completa sin bordes.

Las asignaciones pueden cambiarse desde el menú de controles.

### Resoluciones ultrapanorámicas

El proyecto integra compatibilidad con resoluciones panorámicas y ultrapanorámicas.

Desde Graphics puedes activar la opción Ultrawide y configurar la resolución del monitor.

La función también contempla ajustes para la interfaz, el HUD y la presentación de los elementos en pantalla.

### Administración de partidas guardadas

El lanzador incluye herramientas para respaldar, restaurar e importar partidas guardadas.

Si vienes de una instalación compatible de LarpCity, PC Setup puede detectar sus partidas e importarlas. Antes de realizar cualquier migración, conserva una copia de seguridad de tus archivos.

## Problemas conocidos y recomendaciones

VODKA continúa en desarrollo y algunas funciones pueden presentar errores según el hardware y la versión.

La compatibilidad experimental de AMD puede provocar cierres, texturas ausentes o fallos de compilación.

Además, después de publicarse v0.7.5 aparecieron reportes de usuarios sobre bandas o líneas de colores en determinadas escenas y problemas de fluidez en algunas configuraciones NVIDIA.

Estos reportes no demuestran que el problema afecte a todos los equipos, pero son un motivo para probar la actualización con precaución y conservar una versión anterior que funcione correctamente.

Si experimentas problemas:

1. Comprueba que descargaste la versión desde el repositorio oficial.
2. Verifica la integridad de los archivos.
3. Evita borrar las cachés de sombreadores sin una razón concreta.
4. Prueba primero con una configuración gráfica sencilla.
5. Comprueba los controladores de la tarjeta gráfica.
6. Consulta la sección de versiones anteriores del lanzador si necesitas regresar a una versión estable compatible.
7. Conserva los registros de errores para facilitar el diagnóstico.

Si necesitas comunicar un problema, incluye el modelo de GPU, la versión del controlador, la configuración utilizada y los pasos necesarios para reproducirlo. No compartas archivos personales ni registros que contengan información privada.

## ¿VODKA es una versión oficial de GTA VI para PC?

No. VODKA es un proyecto comunitario independiente que utiliza una capa de compatibilidad para ejecutar una copia propia del título de Xbox Series en Windows.

No es un port oficial desarrollado o distribuido por Rockstar Games y no debe confundirse con una versión comercial de GTA VI para PC.

Su desarrollo demuestra el trabajo que puede realizar una comunidad de programadores para experimentar con compatibilidad, traducción gráfica y optimización.

## Conclusión

VODKA v0.7.5 continúa ampliando las posibilidades de los proyectos comunitarios relacionados con GTA VI en PC.

La conservación de cachés, las herramientas de configuración, la integración de NVIDIA Reflex 2 Frame Warp y las mejoras heredadas de versiones anteriores convierten al proyecto en una alternativa técnica interesante para quienes desean experimentar con una capa de compatibilidad.

Sin embargo, es importante recordar que todavía existen limitaciones, que el soporte de AMD es experimental y que los resultados dependen del hardware, los controladores y la configuración utilizada.

Antes de instalarlo, comprueba los requisitos, verifica las descargas y conserva tus partidas y configuraciones.

---

## Fuentes oficiales y seguimiento

- [VODKA: repositorio oficial en GitHub](https://github.com/skuza-oss/vodka)
- [VODKA: versiones y notas de actualización](https://github.com/skuza-oss/vodka/releases)
- [VODKA v0.7.5: publicación oficial](https://github.com/skuza-oss/vodka/releases/tag/v0.7.5)
- [VODKA: documentación y guía de uso](https://github.com/skuza-oss/vodka/blob/main/README.md)
- [VODKA: seguimiento de errores y reportes](https://github.com/skuza-oss/vodka/issues)