---
title: "Cómo se hizo Water Wars"
slug: "water-wars"
description: "Cuatro juegos de navegador para explicar a clientes el tratamiento de agua: por qué un juego, cómo cada regla cuenta el proceso y cómo se hicieron con IA."
date: 2026-12-07
project: "/juegos"
about: "/juegos/#water-wars"
tags: [ia-aplicada, venta-tecnica, juegos]
---

## Para quién y por qué

Water Wars nació para clientes. El pretratamiento, la ultrafiltración, la química de membranas o la desinfección UV se explican casi siempre con hojas técnicas, gráficas y presentaciones. Es información necesaria y, contada así, dura de digerir. Un juego me pareció una forma innovadora y amena de presentarla.

El canal era LinkedIn: cada juego se aloja como una página web y el post lleva el enlace. Se juega en el navegador, sin instalar nada.

## Qué se hizo

Cuatro juegos, uno por etapa del tratamiento, publicados a partir de julio de 2026 en este orden: filtros de cartucho (Pretreatment), filtros autolimpiantes y ultrafiltración (UF Under Siege), química de membranas (Chemical Quest) y desinfección ultravioleta (UV Strike). Cada uno es un único archivo HTML, con los gráficos y el sonido generados por código. Las fichas de los cuatro están en el apartado [Juegos](/juegos/) de la web.

## La regla del juego es la regla del proceso

Un juego enseña algo cuando sus reglas son las del proceso. Si el jugador entiende por qué pierde, ha entendido el equipo.

En Pretreatment, la barra de vida es la presión diferencial del cartucho. Sube con el ensuciamiento, y cuando el cartucho se agota se acaba la partida. El jefe final es el ensuciamiento de la membrana, y su barra mide la calidad del agua de alimentación.

En UV Strike, el arma no dispara balas, sino un haz continuo, porque la desinfección UV es una dosis: intensidad por tiempo. El microorganismo tiene que quedarse dentro del haz hasta recibir su dosis, y una lámpara sucia o gastada reduce la dosis recibida. Al final queda inactivado, que es exactamente lo que hace la luz UV.

## Cómo se hizo con IA

El código lo escribió Claude. El diseño, el guion y la iteración son míos, y las portadas las hice con ChatGPT como generador de imagen.

El método cambió entre el primer juego y el último. Pretreatment empezó con una pregunta: si Claude podía hacer un juego de acción al estilo Metal Slug en HTML con el concepto que yo había preparado, un filtro de cartucho con sombrero de sheriff que defiende los bastidores de ósmosis inversa. UV Strike empezó con un brief completo escrito por mí: identidad, mecánicas, eventos de proceso y reglas de precisión técnica. Con el brief, la IA ya no tenía que adivinar qué enseñar.

Después de cada versión jugable pedía a Claude una revisión. En UV Strike propuso 30 mejoras y elegí 18, entre ellas una ficha educativa antes del jefe final y un informe de proceso al terminar la partida. Claude programaba y comprobaba cada cambio con pruebas automáticas. Yo jugaba y decidía qué entraba.

## Qué costó

Varias cosas solo aparecieron jugando. En una pantalla grande de ordenador, Pretreatment se veía borroso, mientras que en el móvil se veía bien, hasta que se ajustó el escalado. Algunos enemigos voladores y otros pegados al suelo quedaban fuera del alcance del disparo: hubo que ampliar la zona de impacto y hacer que uno de ellos bajara en picado.

Los controles táctiles obligan a elegir. UF Under Siege, en primera persona, se juega solo con teclado y ratón. En UV Strike, el móvil usa botones en lugar de arrastrar la nave.

## Qué pasó al publicarlo

Hubo reacciones de dentro y de fuera de la empresa. Una directora de investigación de la casa destacó que el juego deja claro por qué importa elegir bien el pretratamiento. Un responsable de ingeniería y proyectos de desalación lo vio como una idea que engancha. Y el fundador de una consultora de gestión del agua contó que no pudo dejar de jugar y lo compartió con tres contactos. De eso se trataba: material técnico que circula sin que el comercial esté delante.
