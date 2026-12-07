---
title: "Cómo se hizo el simulador EkoFiber"
slug: "simulador-ekofiber"
description: "Un simulador web para operar un filtro autolimpiante recién lanzado antes de tenerlo en planta: para quién, cómo se construyó con IA en cuatro versiones y qué costó."
date: 2026-12-07
subject:
  name: "EkoFiber Operator Simulator"
  url: "https://ekofiber.netlify.app/"
  language: "en"
  description: "Simulador de formación para operadores del filtro autolimpiante EkoFiber."
tags: [ia-aplicada, venta-tecnica, simulacion]
---

## Para quién y por qué

El EkoFiber es un filtro autolimpiante de malla que acabábamos de lanzar, y quería darle visibilidad. Lo habitual habría sido catálogo, visita y presentación. Quería que cualquiera pudiera probar el equipo en condiciones óptimas y también ante los problemas que surgen durante la operación, sin esperar a tenerlo en planta.

## Qué se hizo

Un simulador web, en inglés, que se abre en el navegador: [ekofiber.netlify.app](https://ekofiber.netlify.app/). Tiene el diagrama de proceso de la instalación, el controlador de lavado, los manómetros y un modelo 3D a escala que se puede abrir en corte. Trae diez escenarios de formación sacados del localizador de averías del manual y un mantenimiento guiado que no deja abrir el filtro a presión. También admite registros de operación en CSV o XLSX.

Todo se apoya en documentación pública que el fabricante ofrece en su web: la [ficha técnica](https://lama.es/download/LAMA-SCREEN-EKOFIBER.pdf) y el [manual de usuario](https://lama.es/download/LAMA-SCREEN-GUIDE-FILTERS.pdf). Cada dato del manual lleva su página, y lo que ningún documento recoge aparece aparte, como valor de simulación.

## Cómo se hizo con IA

Lo hice con Claude, en una conversación con artefactos. Claude escribió el código; yo decidí qué pedir en cada versión, qué documentación darle y qué debía ver un cliente.

El punto de partida fue un panel de control en 3D que otra persona había publicado para una desaladora. Pregunté si se podía hacer algo parecido con este filtro. Hubo cuatro versiones:

1. Diagrama de proceso animado, modelo 3D con las cotas de la ficha técnica, gráficas de tendencia y curva de pérdida de carga.
2. Interfaz en inglés y mejores gráficos, con las texturas generadas en el navegador para que el archivo siguiera siendo ligero.
3. Funcionamiento según el manual: cuándo y cuánto lava, límites de operación, escenarios de avería y mantenimiento guiado.
4. Separación entre los datos del fabricante y los valores de simulación, con la página de cada dato y un aviso de simulación de formación.

Entre una versión y otra, Claude revisaba capturas de pantalla y corregía lo que salía mal, como etiquetas solapadas en el diagrama o una tapa que atravesaba el filtro al retirarla.

## Qué costó

La documentación no lo cuenta todo. La ficha técnica no daba algunos valores de funcionamiento y la primera versión los supuso; con el manual delante, se cambiaron por los del fabricante. Otros no están en ningún documento, y el simulador los presenta como aproximaciones.

El 3D tenía que funcionar en ordenadores muy distintos. Como no se podía probar con cada tarjeta gráfica, el simulador incluye un selector de calidad.

## Qué pasó al publicarlo

Lo compartí en LinkedIn con el enlace abierto. Un compañero lo vio como pieza para ferias. Un consultor de agua industrial preguntó si podía ofrecérselo a sus clientes y propuso medir el efecto del filtro en el conjunto de la planta. Y desde marketing preguntaron si se podía repetir con otros productos o enseñar a hacerlo. La conversación pasó del producto al método.
