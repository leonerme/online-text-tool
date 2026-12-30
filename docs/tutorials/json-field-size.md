# Does a 17-byte note fit a 30-byte JSON request?

A warehouse app sends a short note to a label printer. The API accepts at most 30 bytes in the entire UTF-8 JSON body. The note itself takes 17 bytes. Will it fit?

Try this fictional value with one line feed after the 4 and no final line break. The second line ends with a slightly smiling face.

```text
Bin "A"\4
Go 🙂
```

## Predict the stored value

The printer should receive the quotation marks, one backslash before the 4 and a real line break. In [JSON Stringify Text](https://onlinetexttool.net/json-stringify-text/), select **Escape / Stringify** and keep the outer quotes enabled. The result is a single JSON string literal.

```json
"Bin \"A\"\\4\nGo 🙂"
```

Copy the entire literal into [JSON Unstringifier](https://onlinetexttool.net/json-unstringifier/). Check that it returns the two original lines. If the printer displays `\n` between the lines, check whether the client escaped a field before serializing the object.

## Measure exactly what crosses the wire

Save the following as `measure.mjs` and run `node measure.mjs` with Node.js 20 or newer. No packages or network connection are needed.

```js
import assert from 'node:assert/strict';

const note = 'Bin "A"\\4\nGo 🙂';
const literal = JSON.stringify(note);
const body = JSON.stringify({ note });
const twice = JSON.stringify({ note: literal });
const bytes = s => new TextEncoder().encode(s).length;

const rows = { note, literal, body, twice };
const sizes = Object.entries(rows).map(([stage, s]) => [stage, s.length, bytes(s)]);
assert.deepEqual(sizes, [
  ['note', 15, 17], ['literal', 21, 23],
  ['body', 30, 32], ['twice', 41, 43]
]);
assert.equal(JSON.parse(body).note, note);
assert.notEqual(JSON.parse(twice).note, note);
assert.equal(bytes(body) <= 30, false);
console.table(sizes);
```

| Stage | UTF-16 units | UTF-8 bytes |
| --- | ---: | ---: |
| Original field | 15 | 17 |
| Quoted string literal | 21 | 23 |
| Compact object | 30 | 32 |
| Object containing the already quoted string | 41 | 43 |

The 30-byte limit fails by **two bytes**. A JavaScript length check would pass the compact object. The emoji occupies two UTF-16 units and four UTF-8 bytes. Escaping the quotes, backslash and line feed adds four bytes, the pair of outer quotes adds two, and the object adds nine.

## Fix the boundary

Pass the raw field to the object serializer once. If an HTTP library already serializes objects, give it the object. If it expects a string body, supply the serialized object. Check the contract for field limits versus whole-body limits and whether it measures compressed bytes. The example measures the compact, uncompressed JSON body alone.

To test a different boundary, replace the emoji with `OK`. Both use two JavaScript units. The new body fits in 30 bytes. Update the expected sizes before running the assertions again.

### Further practice

- [Try the two-line worksheet and answer key](https://onlinetexttool.net/references/json-stringify-text.txt).
- MDN documents [JSON serialization](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify), [string length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length) and [UTF-8 encoding](https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder/encode).
