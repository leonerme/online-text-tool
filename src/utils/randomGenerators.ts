function cryptoRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  const range = 0x100000000;
  const limit = range - (range % maxExclusive);
  const arr = new Uint32Array(1);
  let val = 0;
  do {
    crypto.getRandomValues(arr);
    val = arr[0];
  } while (val >= limit);
  return val % maxExclusive;
}

function cryptoRandomRange(min: number, max: number): number {
  const lo = Math.ceil(Math.min(min, max));
  const hi = Math.floor(Math.max(min, max));
  return lo + cryptoRandomInt(hi - lo + 1);
}

export function shuffleItems<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = cryptoRandomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ==================== LIST RANDOMIZER & CHOICE ====================
export function randomizeListLines(
  text: string,
  options: { dedupe?: boolean; ignoreEmpty?: boolean; limit?: number } = {}
): string[] {
  const { dedupe = false, ignoreEmpty = true, limit } = options;
  let lines = text.split(/\r?\n/).map((l) => l.trim());
  if (ignoreEmpty) lines = lines.filter(Boolean);
  if (dedupe) lines = Array.from(new Set(lines));
  const shuffled = shuffleItems(lines);
  if (limit && limit > 0) return shuffled.slice(0, limit);
  return shuffled;
}

export function pickRandomFromList(
  items: string[],
  count: number,
  allowRepeats = false
): string[] {
  if (items.length === 0) return [];
  const n = Math.max(1, Math.min(100, count));
  if (allowRepeats) {
    return Array.from({ length: n }, () => items[cryptoRandomInt(items.length)]);
  }
  return shuffleItems(items).slice(0, Math.min(n, items.length));
}

// ==================== RANDOM DATES ====================
export type DateFormatMode = 'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'full' | 'iso';

export function generateRandomDates(
  startDateIso: string,
  endDateIso: string,
  count: number,
  format: DateFormatMode = 'YYYY-MM-DD',
  sortAsc = false
): { dates: string[]; error?: string } {
  const startMs = Date.parse(startDateIso);
  const endMs = Date.parse(endDateIso);
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
    return { dates: [], error: 'Enter valid start and end dates.' };
  }
  const lo = Math.min(startMs, endMs);
  const hi = Math.max(startMs, endMs);
  const daySpan = Math.floor((hi - lo) / 86400000);
  const n = Math.max(1, Math.min(500, count));

  const pickedMs: number[] = [];
  for (let i = 0; i < n; i++) {
    const offsetDays = cryptoRandomRange(0, daySpan);
    pickedMs.push(lo + offsetDays * 86400000);
  }
  if (sortAsc) pickedMs.sort((a, b) => a - b);

  const formatted = pickedMs.map((ms) => {
    const d = new Date(ms);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    if (format === 'MM/DD/YYYY') return `${mm}/${dd}/${yyyy}`;
    if (format === 'DD/MM/YYYY') return `${dd}/${mm}/${yyyy}`;
    if (format === 'iso') return d.toISOString();
    if (format === 'full') {
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
      });
    }
    return `${yyyy}-${mm}-${dd}`;
  });
  return { dates: formatted };
}

// ==================== RANDOM IP ADDRESSES ====================
function randomPublicIpv4(): string {
  while (true) {
    const a = cryptoRandomRange(1, 223);
    const b = cryptoRandomRange(0, 255);
    const c = cryptoRandomRange(0, 255);
    const d = cryptoRandomRange(1, 254);
    if (a === 10 || a === 127) continue;
    if (a === 172 && b >= 16 && b <= 31) continue;
    if (a === 192 && b === 168) continue;
    if (a === 169 && b === 254) continue;
    if (a === 100 && b >= 64 && b <= 127) continue;
    return `${a}.${b}.${c}.${d}`;
  }
}

function randomPrivateIpv4(): string {
  const choice = cryptoRandomInt(3);
  if (choice === 0) {
    return `10.${cryptoRandomRange(0, 255)}.${cryptoRandomRange(0, 255)}.${cryptoRandomRange(1, 254)}`;
  }
  if (choice === 1) {
    return `172.${cryptoRandomRange(16, 31)}.${cryptoRandomRange(0, 255)}.${cryptoRandomRange(1, 254)}`;
  }
  return `192.168.${cryptoRandomRange(0, 255)}.${cryptoRandomRange(1, 254)}`;
}

function randomIpv6(): string {
  const groups = Array.from({ length: 8 }, () =>
    cryptoRandomRange(0, 0xffff).toString(16).padStart(4, '0')
  );
  return groups.join(':');
}

export function generateRandomIps(
  version: 'ipv4' | 'ipv6' | 'both',
  scope: 'any' | 'public' | 'private',
  count: number
): string[] {
  const n = Math.max(1, Math.min(500, count));
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const useV6 = version === 'ipv6' || (version === 'both' && cryptoRandomInt(2) === 1);
    if (useV6) {
      out.push(randomIpv6());
    } else if (scope === 'public') {
      out.push(randomPublicIpv4());
    } else if (scope === 'private') {
      out.push(randomPrivateIpv4());
    } else {
      out.push(
        `${cryptoRandomRange(1, 254)}.${cryptoRandomRange(0, 255)}.${cryptoRandomRange(0, 255)}.${cryptoRandomRange(1, 254)}`
      );
    }
  }
  return out;
}

// ==================== RANDOM LETTERS ====================
const ALPHABETS = {
  english: {
    vowels: 'AEIOU',
    consonants: 'BCDFGHJKLMNPQRSTVWXYZ',
  },
  cyrillic: {
    vowels: 'АЕЁИОУЫЭЮЯ',
    consonants: 'БВГДЖЗЙКЛМНПРСТФХЦЧШЩ',
  },
  greek: {
    vowels: 'ΑΕΗΙΟΥΩ',
    consonants: 'ΒΓΔΖΘΚΛΜΝΞΠΡΣΤΦΧΨ',
  },
};

export function generateRandomLetters(options: {
  script?: 'english' | 'cyrillic' | 'greek';
  filter?: 'all' | 'vowels' | 'consonants';
  letterCase?: 'upper' | 'lower' | 'mixed';
  count?: number;
  allowDuplicates?: boolean;
}): string[] {
  const {
    script = 'english',
    filter = 'all',
    letterCase = 'upper',
    count = 10,
    allowDuplicates = true,
  } = options;
  const spec = ALPHABETS[script];
  const basePool =
    filter === 'vowels'
      ? spec.vowels
      : filter === 'consonants'
        ? spec.consonants
        : spec.vowels + spec.consonants;

  let pool = Array.from(basePool);
  if (letterCase === 'lower') {
    pool = pool.map((c) => c.toLowerCase());
  } else if (letterCase === 'mixed') {
    pool = [...pool, ...pool.map((c) => c.toLowerCase())];
  }

  const n = Math.max(1, Math.min(500, count));
  if (!allowDuplicates) {
    return shuffleItems(pool).slice(0, Math.min(n, pool.length));
  }
  return Array.from({ length: n }, () => pool[cryptoRandomInt(pool.length)]);
}

// ==================== RANDOM MONTHS ====================
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function generateRandomMonths(
  count: number,
  format: 'full' | 'short' | 'number' = 'full',
  allowDuplicates = true
): string[] {
  const n = Math.max(1, Math.min(100, count));
  const indices = allowDuplicates
    ? Array.from({ length: n }, () => cryptoRandomInt(12))
    : shuffleItems(Array.from({ length: 12 }, (_, i) => i)).slice(0, Math.min(n, 12));

  return indices.map((idx) => {
    if (format === 'short') return MONTHS[idx].slice(0, 3);
    if (format === 'number') return String(idx + 1).padStart(2, '0');
    return MONTHS[idx];
  });
}

// ==================== RANDOM NUMBERS ====================
export function generateRandomNumbers(
  min: number,
  max: number,
  count: number,
  options: { allowDuplicates?: boolean; sort?: 'none' | 'asc' | 'desc' } = {}
): { numbers: number[]; error?: string } {
  const lo = Math.ceil(Math.min(min, max));
  const hi = Math.floor(Math.max(min, max));
  const n = Math.max(1, Math.min(1000, count));
  const { allowDuplicates = true, sort = 'none' } = options;

  const span = hi - lo + 1;
  if (!allowDuplicates && n > span) {
    return {
      numbers: [],
      error: `Cannot pick ${n} unique integers from a range of size ${span}.`,
    };
  }

  let nums: number[] = [];
  if (allowDuplicates) {
    nums = Array.from({ length: n }, () => cryptoRandomRange(lo, hi));
  } else if (span <= 10000) {
    const all = Array.from({ length: span }, (_, i) => lo + i);
    nums = shuffleItems(all).slice(0, n);
  } else {
    const set = new Set<number>();
    while (set.size < n) {
      set.add(cryptoRandomRange(lo, hi));
    }
    nums = Array.from(set);
  }

  if (sort === 'asc') nums.sort((a, b) => a - b);
  else if (sort === 'desc') nums.sort((a, b) => b - a);

  return { numbers: nums };
}

// ==================== STRONG PASSWORD & PASSPHRASE GENERATOR ====================
const PASSPHRASE_WORDS = [
  'amber', 'anchor', 'apple', 'apricot', 'arcade', 'atlas', 'aurora', 'badge', 'bamboo', 'beacon',
  'breeze', 'bridge', 'bronze', 'cactus', 'canyon', 'cascade', 'cedar', 'citrus', 'clover', 'cobalt',
  'comet', 'compass', 'coral', 'cosmos', 'crimson', 'crystal', 'cypress', 'daisy', 'delta', 'dolphin',
  'dragon', 'ember', 'emerald', 'falcon', 'feather', 'fern', 'flint', 'forest', 'fossil', 'galaxy',
  'garden', 'garnet', 'geyser', 'glacier', 'granite', 'harbor', 'harvest', 'hazel', 'horizon', 'indigo',
  'island', 'ivory', 'jasmine', 'juniper', 'kestrel', 'lagoon', 'lantern', 'laurel', 'lemon', 'lilac',
  'linden', 'lotus', 'lunar', 'magnet', 'maple', 'marble', 'meadow', 'meteor', 'mint', 'mirage',
  'monarch', 'mosaic', 'mountain', 'nectar', 'nebula', 'nimbus', 'north', 'obsidian', 'ocean', 'olive',
  'onyx', 'opal', 'orbit', 'orchid', 'osprey', 'otter', 'panther', 'pebble', 'pelican', 'pepper',
  'phoenix', 'pine', 'planet', 'platinum', 'plume', 'prairie', 'prism', 'quartz', 'raven', 'redwood',
  'reef', 'ridge', 'ripple', 'river', 'robin', 'saffron', 'sage', 'sapphire', 'scarlet', 'sequoia',
  'shadow', 'sierra', 'silver', 'skyline', 'solar', 'solstice', 'sparrow', 'spruce', 'starlight', 'storm',
  'summit', 'sunbeam', 'sunset', 'tangerine', 'tempest', 'thistle', 'thunder', 'timber', 'topaz', 'torrent',
  'tundra', 'turquoise', 'umber', 'valley', 'velvet', 'verbena', 'vertex', 'violet', 'voyager', 'walnut',
  'waterfall', 'whisper', 'willow', 'winter', 'wren', 'zenith', 'zephyr', 'zinc',
];

export interface PasswordConfig {
  type: 'password' | 'passphrase';
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeLookAlikes: boolean;
  wordCount: number;
  separator: string;
  capitalizeWords: boolean;
  includeNumberInPassphrase: boolean;
  quantity: number;
}

export function generatePasswords(cfg: PasswordConfig): {
  items: string[];
  entropyBits: number;
  strengthLabel: string;
} {
  const qty = Math.max(1, Math.min(50, cfg.quantity));

  if (cfg.type === 'passphrase') {
    const wc = Math.max(3, Math.min(12, cfg.wordCount));
    const items = Array.from({ length: qty }, () => {
      const words = Array.from({ length: wc }, () => {
        const w = PASSPHRASE_WORDS[cryptoRandomInt(PASSPHRASE_WORDS.length)];
        return cfg.capitalizeWords ? w.charAt(0).toUpperCase() + w.slice(1) : w;
      });
      if (cfg.includeNumberInPassphrase) {
        const idx = cryptoRandomInt(words.length);
        words[idx] = `${words[idx]}${cryptoRandomRange(10, 99)}`;
      }
      return words.join(cfg.separator);
    });
    const baseEntropy = wc * Math.log2(PASSPHRASE_WORDS.length) + (cfg.includeNumberInPassphrase ? 6.5 : 0);
    const entropyBits = Math.round(baseEntropy);
    return {
      items,
      entropyBits,
      strengthLabel:
        entropyBits >= 80 ? 'Very Strong' : entropyBits >= 60 ? 'Strong' : entropyBits >= 40 ? 'Moderate' : 'Weak',
    };
  }

  let upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let lower = 'abcdefghijklmnopqrstuvwxyz';
  let nums = '0123456789';
  const syms = '!@#$%^&*()-_=+[]{};:,.<>?/';

  if (cfg.excludeLookAlikes) {
    upper = upper.replace(/[IO]/g, '');
    lower = lower.replace(/[lo]/g, '');
    nums = nums.replace(/[01]/g, '');
  }

  const activePools: string[] = [];
  if (cfg.uppercase) activePools.push(upper);
  if (cfg.lowercase) activePools.push(lower);
  if (cfg.numbers) activePools.push(nums);
  if (cfg.symbols) activePools.push(syms);
  if (activePools.length === 0) activePools.push(lower);

  const combinedPool = activePools.join('');
  const len = Math.max(4, Math.min(128, cfg.length));

  const items = Array.from({ length: qty }, () => {
    const chars: string[] = [];
    // Guarantee at least one character from each enabled set when length permits
    for (const pool of activePools) {
      if (chars.length < len) {
        chars.push(pool[cryptoRandomInt(pool.length)]);
      }
    }
    while (chars.length < len) {
      chars.push(combinedPool[cryptoRandomInt(combinedPool.length)]);
    }
    return shuffleItems(chars).join('');
  });

  const entropyBits = Math.round(len * Math.log2(combinedPool.length));
  const strengthLabel =
    entropyBits >= 90
      ? 'Very Strong'
      : entropyBits >= 64
        ? 'Strong'
        : entropyBits >= 40
          ? 'Moderate'
          : 'Weak';

  return { items, entropyBits, strengthLabel };
}

// ==================== UUID GENERATOR (v4 & v7 RFC 9562) ====================
export function generateUuidV4(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return formatUuidBytes(bytes);
}

export function generateUuidV7(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const now = BigInt(Date.now());
  // 48-bit big-endian Unix timestamp in milliseconds
  bytes[0] = Number((now >> 40n) & 0xffn);
  bytes[1] = Number((now >> 32n) & 0xffn);
  bytes[2] = Number((now >> 24n) & 0xffn);
  bytes[3] = Number((now >> 16n) & 0xffn);
  bytes[4] = Number((now >> 8n) & 0xffn);
  bytes[5] = Number(now & 0xffn);
  // Version 7 + RFC 4122/9562 variant
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return formatUuidBytes(bytes);
}

function formatUuidBytes(bytes: Uint8Array): string {
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function generateUuids(
  version: 'v4' | 'v7',
  count: number,
  options: { uppercase?: boolean; noHyphens?: boolean; braces?: boolean } = {}
): string[] {
  const n = Math.max(1, Math.min(1000, count));
  const { uppercase = false, noHyphens = false, braces = false } = options;
  return Array.from({ length: n }, () => {
    let u = version === 'v7' ? generateUuidV7() : generateUuidV4();
    if (noHyphens) u = u.replace(/-/g, '');
    if (uppercase) u = u.toUpperCase();
    if (braces) u = `{${u}}`;
    return u;
  });
}
