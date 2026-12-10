---
title: Rules authority
description: Which rules source the game follows when sources disagree, and how rulings are recorded and tested.
sidebar:
  order: 2
---

The game follows the official rules, not these docs and not community sites. When sources disagree, the higher one
wins:

1. **The latest Rules Reference Guide, v1.8 (July 2026)**, for general rules and timing.
2. **Current official errata**, for individual cards.
3. **FFG rulings issued after v1.8**, unless a later rules update contradicts them.
4. **Older FFG rulings**, where they agree with v1.8.
5. **The game's own call**, only where no official source answers the question.

Community sites such as Hall of Heroes and MarvelCDB are useful pointers into that material, but never an authority on
their own.

## How a conflict is handled

- **The higher source wins, every time**, and the code that follows it says which sources disagreed and why.
- **Rulings are cited by date**, next to the Rules Reference page they clarify.
- **The game's own calls are decisions, not guesses.** A question no source answers goes to the maintainer as a short
  multiple-choice question, and the answer is recorded with the code that follows it.
- **A newer source can overturn an older call.** When an official answer arrives, it replaces the game's call.
- **Rulings are tested.** Each ruling the game follows has a regression test, so a later change can't quietly undo it.

## Think a card plays wrong?

Check the [Rules Reference](https://hallofheroeslcg.com/wp-content/uploads/2026/07/mc_rulesreference_v18_compressed.pdf)
and [FFG's latest rulings](https://hallofheroeslcg.com/latest-ffg-rulings-post-rrg-1-7/) first. If the game still
disagrees, use the bug button in the game (it copies the game log for your report), or
[open an issue](https://github.com/quincarter/marvel-champions-digital-game/issues/new/choose) with the card, what happened and what you expected.

The full page, with every Rules Reference version and rulings page, is
[Rules authority](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/project/rules-authority.md) in the game's repository.
