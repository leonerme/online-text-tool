# Join lines from a PDF without flattening paragraphs

A product manual has two paragraphs. Each line in the PDF becomes a separate line after copying. A reader wants to search for “lamp needs” and still see the warning as a separate paragraph.

```text
The clip-on lamp
needs two cells.

Keep the cable
away from water.
```

First resize the editor. If the break moves, it is probably visual wrapping. If it stays after “lamp”, inspect the text for a newline. This example assumes that a blank line marks a paragraph boundary.

## Try the two outcomes

Paste the four lines and the blank line into [Remove Line Breaks](https://onlinetexttool.net/remove-line-breaks/). Choose **Keep paragraph breaks**, join with a space and keep line trimming enabled.

```text
The clip-on lamp needs two cells.

Keep the cable away from water.
```

Joining every line instead gives one space after “cells.” That version may suit a single spreadsheet cell. For a manual, it erases the separation before the warning.

## Reproduce it in a small import script

Save this as `reflow.mjs` and run `node reflow.mjs` with Node.js 20 or newer. The example accepts LF and Windows CRLF input. It trims the ends of each line and keeps spaces within a line.

```js
import assert from 'node:assert/strict';

function reflow(input, keepParagraphs = true) {
  const groups = [];
  let lines = [];
  for (const line of input.split(/\r?\n/)) {
    const part = line.trim();
    if (part) lines.push(part);
    else if (keepParagraphs && lines.length) {
      groups.push(lines.join(' '));
      lines = [];
    }
  }
  if (lines.length) groups.push(lines.join(' '));
  return groups.join('\n\n');
}

const sample = 'The clip-on lamp\nneeds two cells.\n\nKeep the cable\naway from water.';
const expected = 'The clip-on lamp needs two cells.\n\nKeep the cable away from water.';
assert.equal(reflow(sample), expected);
assert.equal(reflow(sample.replaceAll('\n', '\r\n')), expected);
assert.equal(reflow(sample, false), expected.replace('\n\n', ' '));
assert.equal(reflow('  A  B\n \t\n\n C  '), 'A  B\n\nC');
assert.equal(reflow(' \n\t'), '');
assert.equal(reflow(expected), expected);
assert.equal(reflow('clip-\non'), 'clip- on');
console.log(reflow(sample));
```

Running the function twice leaves the cleaned example unchanged. That makes a second import predictable. It cannot recover a paragraph boundary that was already lost.

## Catch a quiet error before importing

Compare `clip-` followed by `on` with `infor-` followed by `mation`. One hyphen belongs to the word. The other may come from typesetting. The script preserves both and inserts a space. Check the original and repair those cases manually. An automatic rule that deletes every line-end hyphen would also damage product names.

For a column of order IDs, each line is a record. For quoted CSV, a newline can belong inside a field. Keep those sources out of this paragraph routine. It also cannot recover reading order from multi-column layouts.

### Further practice

- [Download a different example with an answer key](https://onlinetexttool.net/references/remove-line-breaks.txt).
- See MDN on [splitting strings with a regular expression](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split).
