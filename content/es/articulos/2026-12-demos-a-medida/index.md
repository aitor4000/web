---
title: "Que el cliente opere el equipo antes de comprarlo"
slug: "demos-a-medida"
description: "Un simulador hecho con IA en lugar de catálogo y visita: para qué sirve, cómo se construyó y qué conviene vigilar."
date: 2026-12-04
tags: [ia-aplicada, venta-tecnica, demos]
syndication: []
---

Un comprador técnico ya no espera a la visita para informarse. Lee la ficha y descarga el manual antes de hablar con nadie. Con un equipo nuevo eso deja poco margen: el catálogo dice qué es, pero no cómo se comporta cuando algo falla.

## El caso

Acabábamos de lanzar un filtro autolimpiante de malla y quería darle visibilidad. Lo habitual habría sido catálogo y visita. En su lugar hice un simulador que cualquiera puede abrir en el navegador: [ekofiber.netlify.app](https://ekofiber.netlify.app/).

Permite operar el filtro como en planta, verlo en 3D y provocar las averías típicas para ver cómo responde. La idea era probar el equipo en condiciones óptimas y también ante los problemas que surgen durante la operación.

Todo se apoya en la ficha técnica y el manual de usuario, documentación pública que se descarga en la web del fabricante.

## Cómo se hizo

Lo hice con Claude, en una conversación con artefactos. Partí de un panel de control en 3D que otra persona había publicado para una desaladora y pregunté si se podía hacer algo parecido con este filtro. La primera versión ya funcionaba. En las siguientes pasé la interfaz al inglés, mejoré los gráficos sin engordar el archivo y ajusté el funcionamiento a lo que dice el manual.

Entre una versión y otra, el propio modelo revisaba capturas de pantalla y corregía los fallos visuales.

## Lo que conviene vigilar

**La IA rellena los huecos con valores plausibles.** En una versión de trabajo faltaban algunos datos de funcionamiento y el modelo los supuso. Parecían razonables y no eran los del fabricante. Con el manual delante, los corrigió. La demo es tan fiable como la documentación que le das, y para esto el catálogo se queda corto: hace falta el manual de operación.

**Hay que separar datos y supuestos, y decirlo en la propia demo.** Hay cosas que ningún documento recoge y que el modelo tiene que aproximar. El simulador las presenta aparte de los datos del manual, que llevan su página. Un comprador técnico lo va a buscar.

## Qué hace falta para repetirlo

Encaja con equipos cuyo comportamiento no se ve en una foto. Necesita un manual de operación con datos concretos, porque sin él la IA improvisa. Si todo sale de documentación pública, la demo se comparte con un enlace abierto. Y no exige saber programar: yo no escribí ni una línea.

Aporta poco si el valor del producto está en el precio o en el servicio.

## Qué pasó al publicarlo

Lo compartí en LinkedIn con el enlace abierto y aparecieron usos que no había previsto. Un compañero lo vio como pieza para ferias. Un consultor de agua industrial preguntó si podía ofrecérselo a sus clientes y propuso medir el efecto del filtro en el conjunto de la planta. Un catálogo no provoca esa conversación: nadie propone mejoras a un PDF.
