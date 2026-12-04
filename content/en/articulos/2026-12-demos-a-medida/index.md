---
title: "Let the customer run the equipment before buying it"
slug: "custom-demos"
description: "An AI-built simulator instead of a catalogue and a sales visit: what it is for, how it was built and what to watch out for."
date: 2026-12-04
tags: [applied-ai, technical-sales, demos]
syndication: []
---

A technical buyer no longer waits for the sales visit to get informed. They read the data sheet and download the manual before talking to anyone. With new equipment that leaves little room: the catalogue says what it is, but not how it behaves when something goes wrong.

## The case

We had just launched a self-cleaning screen filter, and I wanted to give it visibility. The usual route would have been a catalogue and a visit. Instead, I built a simulator that anyone can open in a browser: [ekofiber.netlify.app](https://ekofiber.netlify.app/).

It lets you operate the filter as you would on site, see it in 3D and trigger the typical faults to see how it responds. The idea was to try the equipment under optimal conditions and also under the problems that come up during operation.

Everything is based on the filter's data sheet and user guide, public documents that can be downloaded from the manufacturer's website.

## How it was built

I built it with Claude, in a conversation using artifacts. I started from a 3D control panel that someone else had published for a desalination plant and asked whether something similar could be done with this filter. The first version already worked. In the following ones I switched the interface to English, improved the graphics without making the file heavier and adjusted the behaviour to what the manual says.

Between versions, the model itself reviewed screenshots and fixed the visual glitches.

## What to watch out for

**AI fills the gaps with plausible values.** In a working version some operating data was missing, and the model assumed it. The values looked reasonable and were not the manufacturer's. With the manual in front of it, it corrected them. The demo is only as reliable as the documentation you give it, and for this the catalogue falls short: you need the operating manual.

**Separate data from assumptions, and say so in the demo itself.** Some things are not in any document, and the model has to approximate them. The simulator shows them apart from the manual data, each of which carries its page number. A technical buyer will look for that.

## What it takes to repeat it

It suits equipment whose behaviour does not show in a photo. It needs an operating manual with concrete data, because without one the AI improvises. If everything comes from public documentation, the demo can be shared with an open link. And it does not require coding skills: I did not write a single line.

It adds little if the product's value lies in price or service.

## What happened when I published it

I shared it on LinkedIn with an open link, and uses I had not anticipated came up. A colleague saw it as a trade show piece. An industrial water consultant asked whether he could offer it to his clients and suggested measuring the filter's effect on the plant as a whole. A catalogue does not start that conversation: nobody suggests improvements to a PDF.
