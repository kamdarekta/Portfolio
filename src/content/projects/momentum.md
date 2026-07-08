---
title: "Momentum"
oneLiner: "A personal productivity app that turns conversations into action, using AI end to end."
techStack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Claude API", "Groq API"]
status: "shipped"
dateBuilt: "2025"
---

Momentum captures conversations — in person, on Teams, on Zoom — and turns them into action items automatically. From there it triages everything into an Eisenhower matrix and runs a "bias to action" focus loop to help decide what actually gets done today.

## What it does

- **Capture** — record a source, transcribe it, review the AI-extracted action items, and add them to triage.
- **Triage** — open items sorted into the four Eisenhower quadrants; complete with a click.
- **Today** — an AI-picked top three, a time-blocked agenda, and a completion ring for the day.
- **Trends** — weekly stats, time-allocation breakdowns, and the tasks that keep getting dropped.
- **Recap** — an end-of-day "did you move the needle?" check, wins, and tomorrow's setup.
- **Focus** — a full-screen sprint timer (10/25/50 minutes) for heads-down work.

## Why I built it

As a PM, most of my real work starts as a conversation, not a ticket. I wanted something that closed the loop between "what got said" and "what gets done" without me manually re-typing action items into a task list every time. It's also been a hands-on way to stay fluent in what's actually possible to build with today's AI APIs — the same fluency behind the Skills library on this site.

## Stack notes

Built with React 18 and Vite on the front end, a small Node/Express backend, Postgres for storage, and Claude/Groq APIs for transcription and extraction.
