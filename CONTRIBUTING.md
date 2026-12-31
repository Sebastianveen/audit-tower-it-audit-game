# How to help

Thank you for looking in here. You don't need to be a programmer. Finding a wrong answer is a big help.

## Found a mistake?

[Open an issue](../../issues) and say on which floor it is, what is wrong, and how you know it.

## Three rules for texts

1. **Never add real exam questions.** Not from an exam you took, not from memory, not "almost the same". People who take the exam promise to keep the questions secret. Such texts will be removed at once.
2. **Only your own words.** Don't copy from books, question banks, courses or standards, and don't just change a few words of them.
3. **Invented people and companies only.** Choose names that no real company has. For websites use `.example`, for IP addresses `192.0.2.x`, `198.51.100.x` or `203.0.113.x`.

## How a question looks

The floors are in `data/floors-*.js`. One question:

```js
{
 "s": "The situation, if there is one.",
 "q": "What should the auditor do FIRST?",
 "o": ["The right answer", "A good but weaker one", "A tempting mistake", "Another one"],
 "a": 0,
 "x": ["Why it is right", "Why this one is weaker", "Why this is a mistake", "Why not this one"]
}
```

- The right answer is always number 0. The game mixes them.
- All four answers should be about equally long. Otherwise people just take the longest.
- `h` marks exam level, `r` keeps a question back for bosses and mock exams.
- **Write new questions at the end of a floor.** Saved progress counts them by their place.

## Check it

Open `index.html` in a browser and play the floor. If you have Node, run `node tools/check.mjs`. It looks for missing answers, broken data and similar things.

By sending a change you confirm that it is your own work, or that you have the right to share it, and that it contains nothing secret. You agree that it goes under the [MIT licence](LICENSE). If you used AI for it, please say so and check the facts first.
