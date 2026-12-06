# Type Gym

A small game for training your eye for type. Each round shows a piece of real interface or a poster with its type set slightly wrong. You fix it by eye, lock it in, and watch it correct to the designer's setting, one property at a time.

**Play it:** [riya-marium-thomas.github.io/type-gym](https://riya-marium-thomas.github.io/type-gym/)

<!-- GIF of one round goes here: drag, lock, the step-by-step correction -->

## Why

Most designers pick type settings by habit. The difference between 1.3 and 1.5 line height, or −1% and +3% letter spacing, is something you learn to see through repetition and feedback, not by reading about it. Type Gym is that repetition, in five-minute sessions.

## How a round works

1. A screen, a component or a poster appears with one to three type properties pushed out of shape.
2. You adjust size, line height, letter spacing, weight or line length with sliders. There are no numbers while you work, so your eye does the judging.
3. You lock it. Your setting then corrects to the designer's, one property at a time, so you can see what each change does on its own.
4. Each property shows how far you were from the designer's range, and one sentence explains the biggest miss.

Five rounds make a session. Later rounds are subtler and break more at once.

## Design decisions

**Train the controls designers actually use.** The first version trained lowercase height and other properties of the font itself. That's a type designer's job, not a product designer's, so the controls became size, line height, letter spacing, weight and line length. Optical size follows the size automatically.

**Answers come from real design systems.** For interface pieces, the target comes from Material 3, Apple's Human Interface Guidelines and IBM Carbon. A list row's answer sits between Material's 14–16px body, Apple's 15–17pt and Carbon's 14px. Posters have no design system, so their targets are my own calls for now.

**Accessible answers only.** No interface target is below 12px, and nothing under 11px scores full marks, even where a design system goes smaller (Apple's tab bar labels are 10pt). Paragraphs get a line height of 1.5.

**Let the font do the spacing.** Roboto Flex has an optical size axis that adjusts letter spacing for each size by itself, so the right letter spacing for most text is zero. Only all-caps labels get extra tracking.

**Score against a range, not a point.** Good typography rarely has one right answer, and the design systems themselves disagree. Where they disagree, that spread becomes the tolerance: anything inside it gets full marks.

**Every round is winnable and none is free.** An automated check confirms each target sits inside its slider's range, and that every broken property starts clearly outside its tolerance, even in the subtlest round.

**Correct one property at a time.** Showing the full correction at once looked good but taught little. Stepping through it makes each change visible.

**No numbers until you lock.** Numbers turn eye training into slider-matching.

**Colour only means closeness.** Green is inside the range, yellow is close, salmon is far. The rest of the interface is black and white so nothing competes with the piece you're judging.

**A fox for the T.** The T in the logo is drawn from the wordmark's own T, with a fox head looking up and a tail, so it follows the weight and width the letters are set at. The tail flicks after every round, the T spins at 90 or more, and at 100 a big T rises from the bottom and lifts its crossbar like a barbell.

**Real screens, in Material 3 Expressive style.** 142 rounds: 130 interface screens across checklists, onboarding, home, health charts, chat, social, lists, bottom sheets, dialogs, search, settings, shopping, travel, media, finance, calendar, forms, and everyday apps like recipes, reading and weather, plus 12 posters. Every screen tests one role from the Material 3 type scale, such as body medium or label large, and that role is the answer.

## What I tried and dropped

- Bite-sized lessons with hints. The goal is a trained eye, and that comes from practice and feedback more than instruction.
- A report-card ending. A gym and a school at once was one metaphor too many.
- Several colour directions (bold fields, warm paper, fog blue). They pulled attention from the type being judged.
- A progress heatmap. It was there for the sake of being there.

## Built with

- One HTML file, no build step and no dependencies.
- [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex), a variable font, for the interface and every specimen.

## Run it locally

Open `index.html` in a browser. That's it.

## Roadmap

- Ask designers to set the poster jobs blind, and use their answers as the target and their spread as the tolerance.
- An AI critic that explains, in a sentence, what a trained eye sees in your setting compared with the designer's.
- Font-choice rounds: two fonts, one job, which serves it better and why.
- Shareable session results.

## Credits

- Roboto Flex is licensed under the SIL Open Font License.

## License

MIT
