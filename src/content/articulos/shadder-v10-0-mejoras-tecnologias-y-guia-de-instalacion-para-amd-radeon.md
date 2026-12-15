---
title: "SHADDER v10.0: mejoras, tecnologías y guía de instalación para AMD Radeon"
description: >-
  La comunidad que trabaja en llevar GTA VI a PC continúa desarrollando
  herramientas para mejorar su rendimiento y experiencia gráfica. Uno de estos
  proyectos es SHADDER, un entorno basado en tecnologías DirectX 12 que combina
  un motor de ejecución personalizado con un lanzador que permite configurar
  diferentes opciones gráficas.
category: GRAND THEFT AUTO
tag: GTA VI
pubDate: 2026-12-15
draft: false
cover: /uploads/shaderamd.webp
visual: games
---
---

# SHADDER v10.0: mejoras, tecnologías y guía de instalación para AMD Radeon

La comunidad que trabaja en llevar GTA VI a PC continúa desarrollando herramientas para mejorar su rendimiento y experiencia gráfica. Uno de estos proyectos es **SHADDER**, un entorno basado en tecnologías DirectX 12 que combina un motor de ejecución personalizado con un lanzador que permite configurar diferentes opciones gráficas.

Su versión 10.0 incorpora cambios importantes en escalado de imagen, generación de fotogramas, administración de memoria de vídeo, carga de texturas y controles dentro del juego.

En esta guía repasamos sus principales características y explicamos cómo instalarlo y configurarlo utilizando una tarjeta gráfica AMD Radeon.

## ¿Qué es SHADDER?

SHADDER es un proyecto comunitario para ejecutar GTA VI en PC mediante un entorno de ejecución y un lanzador propios. Integra tecnologías de escalado, generación de fotogramas y optimizaciones destinadas a mejorar la experiencia en diferentes configuraciones de hardware.

No es un lanzamiento oficial de Rockstar Games ni sustituye una versión oficial de GTA VI para PC. Necesitas proporcionar tus propios archivos legales del juego.

## Principales mejoras de SHADDER v10.0

La versión 10.0 incorpora mejoras en diferentes áreas del motor.

### 1. AMD FSR 3.1.6, NVIDIA DLSS e Intel XeSS 3.0

El proyecto reúne diferentes tecnologías de escalado para adaptarse a distintas tarjetas gráficas:

- AMD FSR 3.1.6 para tarjetas compatibles.
- NVIDIA DLSS para tarjetas GeForce compatibles.
- Intel XeSS 3.0 con escalado y tecnologías de generación de fotogramas.

El escalado permite renderizar el juego a una resolución interna inferior y reconstruir la imagen para mostrarla a una resolución de salida mayor.

SHADDER busca mantener una resolución interna de al menos 720p o 800p en sus configuraciones de calidad, evitando depender de resoluciones internas excesivamente bajas.

### 2. Generación de fotogramas

La generación de fotogramas permite insertar imágenes adicionales entre los fotogramas renderizados para conseguir una presentación más fluida.

SHADDER integra tecnologías de generación de fotogramas de AMD, Intel y NVIDIA. También incorpora generación DLSS Multi-Frame Generation 2x, 3x y 4x para determinadas tarjetas GeForce RTX.

Es importante distinguir estas funciones: las modalidades DLSS Multi-Frame Generation no son funciones de las tarjetas AMD Radeon. En AMD se debe utilizar la tecnología FSR compatible.

### 3. Optimización de memoria VRAM

Una de las prioridades de esta versión es mejorar la administración de memoria gráfica, especialmente en tarjetas con 6 GB y 8 GB de VRAM.

Entre los cambios anunciados se encuentran:

- Administración proporcional de la carga de texturas.
- Protección de recursos de geometría.
- Ajustes en los límites de memoria para tarjetas de 6 GB.
- Grupos de memoria de texturas de 32 MiB.
- Reducción de memoria destinada a estructuras de aceleración de trazado de rayos en determinadas condiciones.

Estas mejoras buscan reducir problemas relacionados con la saturación de memoria gráfica y las interrupciones durante la carga del escenario. No garantizan un aumento de FPS en todos los equipos.

### 4. Mejoras en CPU y carga de recursos

SHADDER también incorpora cambios internos para optimizar el trabajo del procesador y la carga de recursos:

- Decodificación de texturas BC7 mediante instrucciones BMI2.
- Descompresión de DirectStorage con libdeflate 1.27.
- Grabación multiproceso de comandos.
- Procesamiento de audio espacial mediante AVX2.
- Integración de 95 sombreadores de reemplazo.

### 5. Interfaz y controles dentro del juego

El lanzador y los menús internos también recibieron una renovación visual.

Entre sus características destacan:

- Interfaz moderna con efecto de cristal.
- Monitor de rendimiento con información de FPS y tiempos de fotograma.
- Información sobre el uso de VRAM.
- Menú de configuración en tiempo real.
- Cambio de campo de visión.
- Vista en primera persona.
- Opciones para reiniciar o cerrar el juego.
- Compatibilidad con diferentes formatos de pantalla.

### 6. Contenido adicional

El proyecto también anuncia:

- Ultimate Edition y Vice City Pack habilitados de forma predeterminada.
- Menú Trainer integrado y activable desde el lanzador.
- Archivos de guardado, cachés y registros almacenados dentro de la carpeta del proyecto.

Estas opciones pueden activarse o desactivarse desde el apartado Mods.

## Requisitos y preparación

Antes de comenzar, prepara lo siguiente:

- Windows de 64 bits.
- Una tarjeta gráfica AMD Radeon compatible con las tecnologías utilizadas.
- Controladores gráficos AMD actualizados.
- Una unidad SSD con espacio suficiente.
- El archivo legal `game_scarlett_master.exe` y los archivos del juego correspondientes.

La versión de Windows publicada en GitHub incluye el lanzador, el motor, AMD FSR 3.1.6 y los demás componentes anunciados. No necesitas ejecutar instaladores externos de escaladores para esta versión.

## Tutorial: cómo instalar SHADDER v10.0 en AMD Radeon

Los siguientes pasos explican el procedimiento utilizando una tarjeta gráfica AMD. Los nombres de algunos controles pueden variar según la versión del lanzador.

### Paso 1. Descargar SHADDER

Accede a la página oficial de versiones:

[Descargar SHADDER v10.0](https://github.com/shadder6/SHADDER/releases/tag/v10.0)

Busca el archivo:

`SHADDER-v10.0-Windows.zip`

Descárgalo y espera a que termine la descarga.

### Paso 2. Extraer los archivos

Extrae el contenido completo del archivo ZIP en una carpeta de tu SSD.

Por ejemplo:

`D:\SHADDER-v10\`

Es importante conservar todas las carpetas y archivos originales. No ejecutes el lanzador directamente desde WinRAR, 7-Zip ni desde la vista previa del archivo comprimido.

### Paso 3. Abrir el lanzador

Entra en la carpeta donde extrajiste el proyecto y ejecuta:

`Shadder.exe`

El lanzador te pedirá localizar el ejecutable del juego.

Selecciona tu archivo legal:

`game_scarlett_master.exe`

También puedes establecer la ubicación desde:

`Settings → Game & Paths`

**Importante:** el aviso para aplicar el perfil NVIDIA de 1 GB de memoria de sombreadores es exclusivo de tarjetas NVIDIA. Si utilizas AMD Radeon, no necesitas aplicar ese perfil.

### Paso 4. Preparar los sombreadores

Una vez configurada la ubicación del juego, abre:

`Tools & Telemetry`

Busca la opción:

`Pre-Warm & Compile Pipelines`

Ejecuta esta función una vez para preparar y compilar los sombreadores antes de jugar.

La compilación inicial puede tardar. Es recomendable esperar a que termine antes de iniciar una partida.

### Paso 5. Seleccionar el perfil de hardware

Regresa a la pantalla principal del lanzador y selecciona el perfil que corresponda a la memoria de tu tarjeta gráfica:

- 6 GB Laptop: para equipos con 6 GB de VRAM.
- 8 GB Mid-Range: para tarjetas de gama media con 8 GB.
- 12 GB+ High-End: para tarjetas con 12 GB o más.

No selecciones un perfil superior al que puede manejar tu tarjeta gráfica. Si tienes dudas, comienza con el perfil correspondiente a tu cantidad de VRAM.

### Paso 6. Configurar AMD FSR

Abre la configuración gráfica del lanzador mediante el apartado Display o el menú de ajustes correspondiente.

Para una tarjeta AMD Radeon:

1. Busca la opción de escalado de imagen, denominada Upscaler.
2. Selecciona AMD FSR 3.1.6.
3. Si puedes elegir un nivel de calidad, comienza con Quality.
4. Mantén una resolución de salida adecuada para tu monitor.
5. Guarda los cambios.

FSR permite reconstruir la imagen desde una resolución interna inferior. Si necesitas más rendimiento, puedes probar otros niveles de escalado disponibles y comparar la calidad visual.

No selecciones DLSS para una tarjeta AMD Radeon.

### Paso 7. Configurar la generación de fotogramas

Si el menú ofrece la opción de generación de fotogramas compatible con AMD FSR, puedes activarla y probar su funcionamiento.

Ten en cuenta lo siguiente:

- La generación de fotogramas no sustituye el rendimiento base de la GPU.
- Una tasa de FPS inicial demasiado baja puede producir una experiencia poco fluida.
- Puede introducir latencia adicional o defectos visuales.
- Los resultados dependen del hardware y de la configuración.

Comienza probando el juego sin generación de fotogramas y después compara los resultados con FSR Frame Generation, si está disponible.

### Paso 8. Iniciar el juego

Una vez configuradas las opciones:

1. Regresa a la pantalla principal.
2. Comprueba que el ejecutable del juego esté correctamente seleccionado.
3. Verifica el perfil de hardware.
4. Pulsa PLAY.

La primera ejecución puede tardar mientras se preparan los recursos y los sombreadores. Evita cerrar el programa durante ese proceso.

## Controles disponibles dentro del juego

SHADDER v10.0 incorpora diferentes accesos directos:

| Tecla | Función |
| ------- | ------------------------------------------------------------- |
| F9 | Cambiar entre los modos del monitor de rendimiento. |
| F10 | Abrir o cerrar el menú de ajustes. |
| F5 | Reiniciar el juego desde el menú F10. |
| F6 | Cerrar el juego desde el menú F10. |
| F7 | Activar o desactivar la vista en primera persona. |
| F8 | Cambiar el centrado automático de la cámara del vehículo. |
| F11 | Alternar entre pantalla completa sin bordes y otros formatos. |
| \[ / \] | Ajustar la sensibilidad del apuntado con el ratón. |

El monitor de rendimiento permite consultar información sobre los tiempos de fotograma y el uso de memoria gráfica.

## ¿Vale la pena probar SHADDER con AMD Radeon?

SHADDER v10.0 incorpora AMD FSR 3.1.6 y diferentes optimizaciones que buscan mejorar la experiencia en equipos con memoria gráfica limitada.

Su compatibilidad con AMD lo convierte en una alternativa interesante para quienes desean experimentar con escalado y generación de fotogramas sin depender exclusivamente de tecnologías NVIDIA.

Sin embargo, es importante recordar que se trata de un proyecto comunitario. Los resultados pueden variar según el procesador, la tarjeta gráfica, la memoria disponible, los controladores y la versión del juego utilizada.

Lo recomendable es comenzar con una configuración equilibrada, comprobar la estabilidad y modificar las opciones progresivamente.

## Descargas y fuentes oficiales

- [Repositorio oficial de SHADDER en GitHub](https://github.com/shadder6/SHADDER)
- [Descargar SHADDER v10.0](https://github.com/shadder6/SHADDER/releases/tag/v10.0)
- [Guía oficial de instalación y controles](https://github.com/shadder6/SHADDER/blob/main/HOW-TO-PLAY.txt)
- [Página oficial del proyecto](https://shadder6.github.io/website/)

**Conclusión:** SHADDER v10.0 reúne mejoras de rendimiento, escalado de imagen, administración de VRAM y herramientas de configuración en un solo proyecto. Para los usuarios de AMD Radeon, su integración de FSR 3.1.6 ofrece una opción que merece la pena conocer y probar, siempre teniendo en cuenta las limitaciones de cada equipo y que no se trata de un port oficial de Rockstar Games.