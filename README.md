# Type Gym

A game for training your eye for type. Each round shows a real screen or a poster with its type set slightly wrong. You fix it by eye, lock it, and watch it correct to the designer's setting.

**Play it:** [riya-marium-thomas.github.io/type-gym](https://riya-marium-thomas.github.io/type-gym/)

<img src="media/type-gym-round-v2.gif" width="320" alt="One round of Type Gym on a phone: a welcome card whose headline is set too small is fixed by dragging the Size slider, the player scrolls down and taps Lock, and the card corrects to the designer's size">

## Why I made it

Type has rules, and design systems write them down. But rules only get you so far: you also have to train your eye to see when something is off. I made this for myself, to practise that, five rounds at a time.

## How it works

1. A card appears with up to three settings off: size, line height, letter spacing, weight or line length.
2. You fix it with sliders. There are no numbers, so your eye does the judging.
3. You lock it. It then corrects to the designer's setting one step at a time, and tells you what you missed most.

Five rounds make a session, scored out of 500.

## Decisions along the way

- **The answers come from real design systems.** Targets sit where Material 3, Apple's guidelines and IBM Carbon agree. Where they disagree, that gap is the range you get full marks in.
- **You're scored on improvement.** Locking without touching anything scores 0. Making it worse can't go below 0.
- **No numbers until you lock.** Numbers turn eye training into slider-matching.
- **One correction at a time.** Showing every fix at once looked good and taught nothing.
- **Nothing inaccessible counts as right.** No target is under 12px, even where a design system goes smaller.
- **Every setting has a shape,** so nothing depends on colour alone.

There are 142 rounds: 130 interface screens and 12 posters.

## Tried and dropped

- Lessons before each round. A one-line brief and the feedback after you lock teach more than reading did.
- A report-card ending. A gym and a school was one metaphor too many.
- An ending where the cards fly back in. It looked good, said nothing and delayed the score.
- A progress heatmap. It was there for the sake of being there.

## Built with

Plain HTML, CSS and JavaScript in three files, with no framework and no build step. The type is [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex), under the SIL Open Font License.

To run it, open `index.html` in a browser.

## Next

- Ask designers to set the posters blind, and use their answers as the targets.
- Rounds about choosing between two fonts.

## License

MIT
