---
title: "How the EkoFiber simulator was made"
slug: "ekofiber-simulator"
description: "A web simulator to operate a newly launched self-cleaning filter before having it on site: who it was for, how it was built with AI in four versions and what it took."
date: 2026-12-07
subject:
  name: "EkoFiber Operator Simulator"
  url: "https://ekofiber.netlify.app/"
  language: "en"
  description: "Training simulator for operators of the EkoFiber self-cleaning filter."
tags: [applied-ai, technical-sales, simulation]
---

## Who it was for and why

EkoFiber is a self-cleaning screen filter we had just launched, and I wanted to give it visibility. The usual route would have been a catalogue, a visit and a slide deck. I wanted anyone to be able to try the equipment under optimal conditions and also under the problems that come up during operation, without waiting to have one on site.

## What was made

A web simulator, in English, that opens in the browser: [ekofiber.netlify.app](https://ekofiber.netlify.app/). It has the installation's process diagram, the backwash controller, the pressure gauges and a scale 3D model that can be opened in cutaway. It comes with ten training scenarios taken from the manual's troubleshooting guide and a guided maintenance procedure that will not let you open the filter under pressure. It also accepts operating records in CSV or XLSX.

Everything is based on public documents that the manufacturer offers on its website: the [data sheet](https://lama.es/download/LAMA-SCREEN-EKOFIBER.pdf) and the [user guide](https://lama.es/download/LAMA-SCREEN-GUIDE-FILTERS.pdf). Each figure from the manual carries its page number, and whatever no document covers is shown separately, as a simulation value.

## How it was built with AI

I built it with Claude, in a conversation using artifacts. Claude wrote the code; I decided what to ask for in each version, what documentation to give it and what a customer should see.

The starting point was a 3D control panel that someone else had published for a desalination plant. I asked whether something similar could be done with this filter. There were four versions:

1. Animated process diagram, 3D model with the data sheet dimensions, trend charts and head loss curve.
2. English interface and better graphics, with textures generated in the browser so the file stayed light.
3. Behaviour according to the manual: when and how long it backwashes, operating limits, fault scenarios and guided maintenance.
4. Separation between the manufacturer's data and the simulation values, with the page for each figure and a training simulation notice.

Between versions, Claude reviewed screenshots and fixed what went wrong, such as overlapping labels in the diagram or a cover that passed through the filter when removed.

## What it took

The documentation does not tell everything. The data sheet did not give some operating values, and the first version assumed them; with the manual in hand, they were replaced with the manufacturer's. Others are not in any document, and the simulator presents them as approximations.

The 3D had to work on very different computers. Since it could not be tested on every graphics card, the simulator includes a quality selector.

## What happened when it was published

I shared it on LinkedIn with an open link. A colleague saw it as a trade show piece. An industrial water consultant asked whether he could offer it to his clients and suggested measuring the filter's effect on the plant as a whole. And marketing asked whether it could be repeated with other products, or taught. The conversation moved from the product to the method.
