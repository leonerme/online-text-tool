// ==================== A1Z26 CIPHER ====================
export function a1z26Encode(text: string, separator = '-'): string {
  return text
    .split(/\r?\n/)
    .map((line) =>
      line
        .split(/(\s+)/)
        .map((tok) => {
          if (/^\s+$/.test(tok)) return tok;
          const nums: string[] = [];
          let out = '';
          for (const ch of tok) {
            const code = ch.toUpperCase().charCodeAt(0);
            if (code >= 65 && code <= 90) {
              nums.push(String(code - 64));
            } else {
              if (nums.length) {
                out += nums.join(separator);
                nums.length = 0;
              }
              out += ch;
            }
          }
          if (nums.length) out += nums.join(separator);
          return out;
        })
        .join('')
    )
    .join('\n');
}

export function a1z26Decode(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) =>
      line
        .split(/(\s+)/)
        .map((tok) => {
          if (/^\s+$/.test(tok)) return tok;
          return tok.replace(/\d+(?:[-,/._]+\d+)*/g, (seq) =>
            seq
              .split(/[-,/._]+/)
              .map((nStr) => {
                const n = Number(nStr);
                if (n >= 1 && n <= 26) return String.fromCharCode(64 + n);
                return nStr;
              })
              .join('')
          );
        })
        .join('')
    )
    .join('\n');
}

// ==================== BASE64 ====================
export function base64Encode(text: string, urlSafe = false): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  let encoded = btoa(binary);
  if (urlSafe) {
    encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  return encoded;
}

export function base64Decode(input: string): { output: string; error?: string } {
  try {
    let cleaned = input.trim().replace(/-/g, '+').replace(/_/g, '/');
    while (cleaned.length % 4 !== 0) cleaned += '=';
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return { output: new TextDecoder('utf-8', { fatal: false }).decode(bytes) };
  } catch {
    return { output: '', error: 'Invalid Base64 string. Check for malformed characters or padding.' };
  }
}

// ==================== BINARY ====================
export function textToBinary(text: string, spaced = true): string {
  const bytes = new TextEncoder().encode(text);
  const bits = Array.from(bytes, (b) => b.toString(2).padStart(8, '0'));
  return bits.join(spaced ? ' ' : '');
}

export function binaryToText(input: string): { output: string; error?: string } {
  const cleaned = input.replace(/[^01]/g, '');
  if (!cleaned) return { output: '' };
  if (cleaned.length % 8 !== 0) {
    return {
      output: '',
      error: `Binary bit length (${cleaned.length}) must be a multiple of 8 bits per byte.`,
    };
  }
  const bytes = new Uint8Array(cleaned.length / 8);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(cleaned.slice(i * 8, i * 8 + 8), 2);
  }
  return { output: new TextDecoder('utf-8', { fatal: false }).decode(bytes) };
}

// ==================== HEX ====================
export function textToHex(
  text: string,
  options: { delimiter?: 'space' | 'none' | '0x'; uppercase?: boolean } = {}
): string {
  const { delimiter = 'space', uppercase = false } = options;
  const bytes = new TextEncoder().encode(text);
  const hexArr = Array.from(bytes, (b) => {
    const h = b.toString(16).padStart(2, '0');
    const cased = uppercase ? h.toUpperCase() : h;
    return delimiter === '0x' ? `0x${cased}` : cased;
  });
  return hexArr.join(delimiter === 'none' ? '' : ' ');
}

export function hexToText(input: string): { output: string; error?: string } {
  const cleaned = input.replace(/0x/gi, '').replace(/[^0-9a-fA-F]/g, '');
  if (!cleaned) return { output: '' };
  if (cleaned.length % 2 !== 0) {
    return { output: '', error: 'Hex string must have an even number of hexadecimal digits.' };
  }
  const bytes = new Uint8Array(cleaned.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(cleaned.slice(i * 2, i * 2 + 2), 16);
  }
  return { output: new TextDecoder('utf-8', { fatal: false }).decode(bytes) };
}

// ==================== CAESAR & ROT ====================
export function caesarCipher(text: string, shift: number, decode = false): string {
  const effectiveShift = decode ? (26 - (shift % 26)) % 26 : ((shift % 26) + 26) % 26;
  return text.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + effectiveShift) % 26) + base);
  });
}

export type RotVariant = 'ROT13' | 'ROT5' | 'ROT18' | 'ROT47';

export function rotTransform(text: string, variant: RotVariant): string {
  if (variant === 'ROT13') return caesarCipher(text, 13);
  if (variant === 'ROT5') {
    return text.replace(/[0-9]/g, (d) => String((Number(d) + 5) % 10));
  }
  if (variant === 'ROT18') {
    return text.replace(/[a-zA-Z0-9]/g, (ch) => {
      if (ch >= '0' && ch <= '9') return String((Number(ch) + 5) % 10);
      const base = ch <= 'Z' ? 65 : 97;
      return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
    });
  }
  // ROT47 covers ASCII 33 ('!') to 126 ('~')
  return Array.from(text)
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 33 && code <= 126) {
        return String.fromCharCode(33 + ((code - 33 + 47) % 94));
      }
      return ch;
    })
    .join('');
}

// ==================== URL ENCODE / DECODE ====================
export function urlEncodeText(text: string, mode: 'component' | 'uri' = 'component'): string {
  return mode === 'component' ? encodeURIComponent(text) : encodeURI(text);
}

export function urlDecodeText(
  text: string,
  mode: 'component' | 'uri' = 'component'
): { output: string; error?: string } {
  try {
    const output = mode === 'component' ? decodeURIComponent(text) : decodeURI(text);
    return { output };
  } catch {
    return { output: '', error: 'Malformed percent-encoded URL sequence.' };
  }
}

// ==================== UTF-8 ENCODE / DECODE ====================
export type Utf8Format = 'backslash-x' | 'hex-spaced' | 'percent' | 'decimal' | 'codepoint';

export function utf8Encode(text: string, format: Utf8Format = 'backslash-x'): string {
  if (!text) return '';
  if (format === 'codepoint') {
    return Array.from(text)
      .map((ch) => {
        const cp = ch.codePointAt(0) ?? 0;
        return `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`;
      })
      .join(' ');
  }
  const bytes = new TextEncoder().encode(text);
  if (format === 'decimal') {
    return Array.from(bytes).join(' ');
  }
  if (format === 'percent') {
    return Array.from(bytes, (b) => `%${b.toString(16).toUpperCase().padStart(2, '0')}`).join('');
  }
  if (format === 'hex-spaced') {
    return Array.from(bytes, (b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
  }
  return Array.from(bytes, (b) => `\\x${b.toString(16).toUpperCase().padStart(2, '0')}`).join('');
}

export function utf8Decode(input: string): { output: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { output: '' };
  try {
    // Handle U+XXXX codepoints
    if (/^(U\+[0-9a-fA-F]{4,6}\s*)+$/i.test(trimmed)) {
      const cps = trimmed.match(/U\+([0-9a-fA-F]{4,6})/gi) ?? [];
      return {
        output: cps.map((c) => String.fromCodePoint(parseInt(c.slice(2), 16))).join(''),
      };
    }
    // Handle \xHH or %HH or spaced hex
    if (/(\\x|%|0x)[0-9a-fA-F]{2}/i.test(trimmed)) {
      const matches = trimmed.match(/[0-9a-fA-F]{2}/g) ?? [];
      const bytes = new Uint8Array(matches.map((m) => parseInt(m, 16)));
      return { output: new TextDecoder('utf-8', { fatal: true }).decode(bytes) };
    }
    // Decimal byte array
    if (/^\d{1,3}(\s+\d{1,3})*$/.test(trimmed)) {
      const nums = trimmed.split(/\s+/).map(Number);
      if (nums.some((n) => n < 0 || n > 255)) {
        return { output: '', error: 'Byte values must be between 0 and 255.' };
      }
      return { output: new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(nums)) };
    }
    // Space-separated hex bytes
    const hexTokens = trimmed.split(/\s+/);
    if (hexTokens.every((t) => /^[0-9a-fA-F]{2}$/.test(t))) {
      const bytes = new Uint8Array(hexTokens.map((h) => parseInt(h, 16)));
      return { output: new TextDecoder('utf-8', { fatal: true }).decode(bytes) };
    }
    return {
      output: '',
      error: 'Provide UTF-8 bytes as \\xHH, %HH, hex pairs (E2 82 AC), decimal bytes, or U+XXXX.',
    };
  } catch {
    return { output: '', error: 'Invalid UTF-8 byte sequence.' };
  }
}

// ==================== JSON STRINGIFY / UNSTRINGIFY ====================
export function jsonStringifyText(text: string, includeOuterQuotes = true): string {
  const escaped = JSON.stringify(text);
  return includeOuterQuotes ? escaped : escaped.slice(1, -1);
}

export function jsonUnstringifyText(input: string): { output: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) return { output: '' };
  try {
    if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
      const parsed = JSON.parse(trimmed);
      if (typeof parsed === 'string') return { output: parsed };
      return { output: JSON.stringify(parsed, null, 2) };
    }
    // Try parsing raw unquoted escaped string
    const wrapped = `"${trimmed.replace(/(?<!\\)"/g, '\\"')}"`;
    return { output: JSON.parse(wrapped) as string };
  } catch {
    return { output: '', error: 'Invalid JSON-escaped string. Check escape sequences.' };
  }
}

// ==================== MORSE CODE ====================
const MORSE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.',
  '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-',
  '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
  '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.',
  '$': '...-..-', '@': '.--.-.',
};

const REVERSE_MORSE_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([char, code]) => [code, char])
);

export function textToMorse(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) =>
      line
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) =>
          Array.from(word.toUpperCase())
            .map((ch) => MORSE_MAP[ch] ?? '')
            .filter(Boolean)
            .join(' ')
        )
        .join(' / ')
    )
    .join('\n');
}

export function morseToText(morse: string): string {
  return morse
    .split(/\r?\n/)
    .map((line) =>
      line
        .trim()
        .split(/\s*\/\s*|\s{3,}/)
        .filter(Boolean)
        .map((word) =>
          word
            .trim()
            .split(/\s+/)
            .map((code) => REVERSE_MORSE_MAP[code] ?? '')
            .join('')
        )
        .join(' ')
    )
    .join('\n');
}

// ==================== MD5 (RFC 1321) ====================
function safeAdd(x: number, y: number): number {
  const lsw = (x & 0xffff) + (y & 0xffff);
  const msw = (x >> 16) + (y >> 16) + (lsw >> 16);
  return (msw << 16) | (lsw & 0xffff);
}
function bitRotateLeft(num: number, cnt: number): number {
  return (num << cnt) | (num >>> (32 - cnt));
}
function md5cmn(q: number, a: number, b: number, x: number, s: number, t: number): number {
  return safeAdd(bitRotateLeft(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b);
}
function md5ff(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
  return md5cmn((b & c) | (~b & d), a, b, x, s, t);
}
function md5gg(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
  return md5cmn((b & d) | (c & ~d), a, b, x, s, t);
}
function md5hh(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
  return md5cmn(b ^ c ^ d, a, b, x, s, t);
}
function md5ii(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
  return md5cmn(c ^ (b | ~d), a, b, x, s, t);
}

export function md5Hash(input: string, uppercase = false): string {
  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;
  const wordCount = (((bytes.length + 8) >> 6) + 1) * 16;
  const words = new Int32Array(wordCount);
  for (let i = 0; i < bytes.length; i++) {
    words[i >> 2] |= bytes[i] << ((i % 4) * 8);
  }
  words[bytes.length >> 2] |= 0x80 << ((bytes.length % 4) * 8);
  words[wordCount - 2] = bitLen & 0xffffffff;
  words[wordCount - 1] = Math.floor(bitLen / 0x100000000);

  let a = 1732584193;
  let b = -271733879;
  let c = -1732584194;
  let d = 271733878;

  for (let i = 0; i < words.length; i += 16) {
    const olda = a;
    const oldb = b;
    const oldc = c;
    const oldd = d;

    a = md5ff(a, b, c, d, words[i], 7, -680876936);
    d = md5ff(d, a, b, c, words[i + 1], 12, -389564586);
    c = md5ff(c, d, a, b, words[i + 2], 17, 606105819);
    b = md5ff(b, c, d, a, words[i + 3], 22, -1044525330);
    a = md5ff(a, b, c, d, words[i + 4], 7, -176418897);
    d = md5ff(d, a, b, c, words[i + 5], 12, 1200080426);
    c = md5ff(c, d, a, b, words[i + 6], 17, -1473231341);
    b = md5ff(b, c, d, a, words[i + 7], 22, -45705983);
    a = md5ff(a, b, c, d, words[i + 8], 7, 1770035416);
    d = md5ff(d, a, b, c, words[i + 9], 12, -1958414417);
    c = md5ff(c, d, a, b, words[i + 10], 17, -42063);
    b = md5ff(b, c, d, a, words[i + 11], 22, -1990404162);
    a = md5ff(a, b, c, d, words[i + 12], 7, 1804603682);
    d = md5ff(d, a, b, c, words[i + 13], 12, -40341101);
    c = md5ff(c, d, a, b, words[i + 14], 17, -1502002290);
    b = md5ff(b, c, d, a, words[i + 15], 22, 1236535329);

    a = md5gg(a, b, c, d, words[i + 1], 5, -165796510);
    d = md5gg(d, a, b, c, words[i + 6], 9, -1069501632);
    c = md5gg(c, d, a, b, words[i + 11], 14, 643717713);
    b = md5gg(b, c, d, a, words[i], 20, -373897302);
    a = md5gg(a, b, c, d, words[i + 5], 5, -701558691);
    d = md5gg(d, a, b, c, words[i + 10], 9, 38016083);
    c = md5gg(c, d, a, b, words[i + 15], 14, -660478335);
    b = md5gg(b, c, d, a, words[i + 4], 20, -405537848);
    a = md5gg(a, b, c, d, words[i + 9], 5, 568446438);
    d = md5gg(d, a, b, c, words[i + 14], 9, -1019803690);
    c = md5gg(c, d, a, b, words[i + 3], 14, -187363961);
    b = md5gg(b, c, d, a, words[i + 8], 20, 1163531501);
    a = md5gg(a, b, c, d, words[i + 13], 5, -1444681467);
    d = md5gg(d, a, b, c, words[i + 2], 9, -51403784);
    c = md5gg(c, d, a, b, words[i + 7], 14, 1735328473);
    b = md5gg(b, c, d, a, words[i + 12], 20, -1926607734);

    a = md5hh(a, b, c, d, words[i + 5], 4, -378558);
    d = md5hh(d, a, b, c, words[i + 8], 11, -2022574463);
    c = md5hh(c, d, a, b, words[i + 11], 16, 1839030562);
    b = md5hh(b, c, d, a, words[i + 14], 23, -35309556);
    a = md5hh(a, b, c, d, words[i + 1], 4, -1530992060);
    d = md5hh(d, a, b, c, words[i + 4], 11, 1272893353);
    c = md5hh(c, d, a, b, words[i + 7], 16, -155497632);
    b = md5hh(b, c, d, a, words[i + 10], 23, -1094730640);
    a = md5hh(a, b, c, d, words[i + 13], 4, 681279174);
    d = md5hh(d, a, b, c, words[i], 11, -358537222);
    c = md5hh(c, d, a, b, words[i + 3], 16, -722521979);
    b = md5hh(b, c, d, a, words[i + 6], 23, 76029189);
    a = md5hh(a, b, c, d, words[i + 9], 4, -640364487);
    d = md5hh(d, a, b, c, words[i + 12], 11, -421815835);
    c = md5hh(c, d, a, b, words[i + 15], 16, 530742520);
    b = md5hh(b, c, d, a, words[i + 2], 23, -995338651);

    a = md5ii(a, b, c, d, words[i], 6, -198630844);
    d = md5ii(d, a, b, c, words[i + 7], 10, 1126891415);
    c = md5ii(c, d, a, b, words[i + 14], 15, -1416354905);
    b = md5ii(b, c, d, a, words[i + 5], 21, -57434055);
    a = md5ii(a, b, c, d, words[i + 12], 6, 1700485571);
    d = md5ii(d, a, b, c, words[i + 3], 10, -1894986606);
    c = md5ii(c, d, a, b, words[i + 10], 15, -1051523);
    b = md5ii(b, c, d, a, words[i + 1], 21, -2054922799);
    a = md5ii(a, b, c, d, words[i + 8], 6, 1873313359);
    d = md5ii(d, a, b, c, words[i + 15], 10, -30611744);
    c = md5ii(c, d, a, b, words[i + 6], 15, -1560198380);
    b = md5ii(b, c, d, a, words[i + 13], 21, 1309151649);
    a = md5ii(a, b, c, d, words[i + 4], 6, -145523070);
    d = md5ii(d, a, b, c, words[i + 11], 10, -1120210379);
    c = md5ii(c, d, a, b, words[i + 2], 15, 718787259);
    b = md5ii(b, c, d, a, words[i + 9], 21, -343485551);

    a = safeAdd(a, olda);
    b = safeAdd(b, oldb);
    c = safeAdd(c, oldc);
    d = safeAdd(d, oldd);
  }

  const hexChars = uppercase ? '0123456789ABCDEF' : '0123456789abcdef';
  const digest = [a, b, c, d]
    .map((val) => {
      let str = '';
      for (let j = 0; j <= 3; j++) {
        const byte = (val >> (j * 8)) & 0xff;
        str += hexChars.charAt((byte >> 4) & 0x0f) + hexChars.charAt(byte & 0x0f);
      }
      return str;
    })
    .join('');

  return digest;
}
