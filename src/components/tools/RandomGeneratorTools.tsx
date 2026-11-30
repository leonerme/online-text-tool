import React, { useMemo, useRef, useState } from 'react';
import { RefreshCw, Share2 } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import {
  DateFormatMode,
  generatePasswords,
  generateRandomDates,
  generateRandomIps,
  generateRandomLetters,
  generateRandomMonths,
  generateRandomNumbers,
  generateUuids,
  pickRandomFromList,
  randomizeListLines,
} from '../../utils/randomGenerators';
import { ActionToolbar } from '../ActionToolbar';
import { ToolHeader } from '../ToolHeader';

const SpinControl: React.FC<{
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}> = ({ id, label, value, min, max, onChange }) => (
  <div className="field-group">
    <label htmlFor={id}>{label}</label>
    <div className="spinbutton">
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Math.max(min, Math.min(max, Number(e.target.value) || min)))}
      />
      <button
        type="button"
        aria-label={`Increase ${label}`}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  </div>
);

export const StrongPasswordTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { copyText, shareContent } = useApp();
  const [type, setType] = useState<'password' | 'passphrase'>('password');
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeLookAlikes, setExcludeLookAlikes] = useState(false);

  const [wordCount, setWordCount] = useState(4);
  const [separator, setSeparator] = useState('-');
  const [capitalizeWords, setCapitalizeWords] = useState(true);
  const [includeNumberInPassphrase, setIncludeNumberInPassphrase] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [nonce, setNonce] = useState(0);

  const result = useMemo(() => {
    void nonce;
    return generatePasswords({
      type,
      length,
      uppercase,
      lowercase,
      numbers,
      symbols,
      excludeLookAlikes,
      wordCount,
      separator,
      capitalizeWords,
      includeNumberInPassphrase,
      quantity,
    });
  }, [
    type,
    length,
    uppercase,
    lowercase,
    numbers,
    symbols,
    excludeLookAlikes,
    wordCount,
    separator,
    capitalizeWords,
    includeNumberInPassphrase,
    quantity,
    nonce,
  ]);

  const output = result.items.join('\n');

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <textarea
          className="tool-textarea mono-textarea"
          style={{ minHeight: quantity > 1 ? 180 : 90, fontSize: '1.08rem' }}
          value={output}
          readOnly
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            marginTop: 10,
          }}
        >
          <div className="actions-row">
            <button
              type="button"
              className="action-btn primary"
              onClick={() => setNonce((n) => n + 1)}
            >
              <RefreshCw size={16} />
              <span>Generate</span>
            </button>
            <button type="button" className="action-btn" onClick={() => void copyText(output)}>
              <span>Copy to Clipboard</span>
            </button>
            <button
              type="button"
              className="action-btn"
              onClick={() => void shareContent(tool.name, output)}
            >
              <Share2 size={15} />
              <span>Share</span>
            </button>
          </div>

          <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>
            Strength:{' '}
            <span style={{ color: 'var(--color-accent)' }}>
              {result.strengthLabel} ({result.entropyBits} bits)
            </span>
          </div>
        </div>

        <div className="settings-panel">
          <div className="field-group">
            <label htmlFor="pw-type">Type</label>
            <select
              id="pw-type"
              className="tool-select"
              value={type}
              onChange={(e) => setType(e.target.value as 'password' | 'passphrase')}
            >
              <option value="password">Password</option>
              <option value="passphrase">Passphrase</option>
            </select>
          </div>

          {type === 'password' ? (
            <>
              <SpinControl
                id="pw-length"
                label="Length"
                value={length}
                min={4}
                max={128}
                onChange={setLength}
              />
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={uppercase}
                  onChange={(e) => setUppercase(e.target.checked)}
                />
                <span>Uppercase</span>
              </label>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={lowercase}
                  onChange={(e) => setLowercase(e.target.checked)}
                />
                <span>Lowercase</span>
              </label>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={numbers}
                  onChange={(e) => setNumbers(e.target.checked)}
                />
                <span>Numbers</span>
              </label>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={symbols}
                  onChange={(e) => setSymbols(e.target.checked)}
                />
                <span>Symbols</span>
              </label>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={excludeLookAlikes}
                  onChange={(e) => setExcludeLookAlikes(e.target.checked)}
                />
                <span>Exclude look-alike characters</span>
              </label>
            </>
          ) : (
            <>
              <SpinControl
                id="pp-words"
                label="Words"
                value={wordCount}
                min={3}
                max={12}
                onChange={setWordCount}
              />
              <div className="field-group">
                <label htmlFor="pp-sep">Separator</label>
                <select
                  id="pp-sep"
                  className="tool-select"
                  value={separator}
                  onChange={(e) => setSeparator(e.target.value)}
                >
                  <option value="-">Hyphen (-)</option>
                  <option value="_">Underscore (_)</option>
                  <option value=".">Dot (.)</option>
                  <option value=" ">Space</option>
                </select>
              </div>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={capitalizeWords}
                  onChange={(e) => setCapitalizeWords(e.target.checked)}
                />
                <span>Capitalize words</span>
              </label>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={includeNumberInPassphrase}
                  onChange={(e) => setIncludeNumberInPassphrase(e.target.checked)}
                />
                <span>Include number</span>
              </label>
            </>
          )}

          <SpinControl
            id="pw-qty"
            label="How many"
            value={quantity}
            min={1}
            max={50}
            onChange={setQuantity}
          />
        </div>
      </div>
    </div>
  );
};

export const YesNoWheelTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const [includeMaybe, setIncludeMaybe] = useState(false);
  const [instantMode, setInstantMode] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string>('Ready to spin');
  const [history, setHistory] = useState<string[]>([]);
  const timerRef = useRef<number | null>(null);

  const segments = includeMaybe
    ? ['YES', 'NO', 'MAYBE', 'YES', 'NO', 'MAYBE']
    : ['YES', 'NO', 'YES', 'NO', 'YES', 'NO'];

  const colors: Record<string, string> = {
    YES: '#19a967',
    NO: '#d94a38',
    MAYBE: '#e09f1f',
  };

  const spinWheel = () => {
    if (spinning) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);

    const pickedIdx = Math.floor(Math.random() * segments.length);
    const chosen = segments[pickedIdx];
    const segAngle = 360 / segments.length;
    // Pointer is at top (-90 deg). Align chosen slice center with top.
    const sliceCenter = pickedIdx * segAngle + segAngle / 2;
    const targetMod = (360 - sliceCenter) % 360;
    const currentMod = rotation % 360;
    const deltaToTarget = (targetMod - currentMod + 360) % 360;
    const extraSpins = instantMode ? 0 : 1440 + Math.floor(Math.random() * 720);
    const nextRot = rotation + extraSpins + deltaToTarget;

    setRotation(nextRot);
    if (instantMode) {
      setResult(chosen);
      setHistory((prev) => [chosen, ...prev].slice(0, 20));
    } else {
      setSpinning(true);
      setResult('Spinning...');
      timerRef.current = window.setTimeout(() => {
        setSpinning(false);
        setResult(chosen);
        setHistory((prev) => [chosen, ...prev].slice(0, 20));
      }, 2800);
    }
  };

  const segAngle = 360 / segments.length;

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            padding: '12px 0',
          }}
        >
          {/* Pointer */}
          <div style={{ position: 'relative', width: 290, height: 290 }}>
            <div
              style={{
                position: 'absolute',
                top: -12,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 0,
                height: 0,
                borderLeft: '12px solid transparent',
                borderRight: '12px solid transparent',
                borderTop: '22px solid var(--color-text)',
                zIndex: 4,
              }}
            />
            <svg
              viewBox="-110 -110 220 220"
              width="290"
              height="290"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: instantMode ? 'none' : 'transform 2.8s cubic-bezier(0.15, 0.85, 0.2, 1)',
              }}
            >
              {segments.map((label, i) => {
                const startDeg = i * segAngle - 90;
                const endDeg = startDeg + segAngle;
                const startRad = (startDeg * Math.PI) / 180;
                const endRad = (endDeg * Math.PI) / 180;
                const x1 = 100 * Math.cos(startRad);
                const y1 = 100 * Math.sin(startRad);
                const x2 = 100 * Math.cos(endRad);
                const y2 = 100 * Math.sin(endRad);
                const midDeg = startDeg + segAngle / 2;
                const midRad = (midDeg * Math.PI) / 180;
                const tx = 62 * Math.cos(midRad);
                const ty = 62 * Math.sin(midRad);

                return (
                  <g key={i}>
                    <path
                      d={`M 0 0 L ${x1} ${y1} A 100 100 0 0 1 ${x2} ${y2} Z`}
                      fill={colors[label]}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text
                      x={tx}
                      y={ty}
                      fill="#ffffff"
                      fontSize={includeMaybe ? '11' : '14'}
                      fontWeight="800"
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(${midDeg + 90} ${tx} ${ty})`}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}
              <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#06294e" strokeWidth="3" />
            </svg>
          </div>

          <div
            style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              color: colors[result] ?? 'var(--color-text)',
            }}
          >
            {result}
          </div>

          <button
            type="button"
            className="action-btn primary"
            style={{ padding: '0 24px', height: 42, fontSize: '1rem' }}
            onClick={spinWheel}
            disabled={spinning}
          >
            <RefreshCw size={17} />
            <span>{spinning ? 'Spinning...' : 'Spin Wheel'}</span>
          </button>

          <div className="settings-panel" style={{ width: '100%', justifyContent: 'center' }}>
            <label className="switch-row">
              <input
                type="checkbox"
                checked={includeMaybe}
                onChange={(e) => setIncludeMaybe(e.target.checked)}
              />
              <span>Include &ldquo;Maybe&rdquo;</span>
            </label>
            <label className="switch-row">
              <input
                type="checkbox"
                checked={instantMode}
                onChange={(e) => setInstantMode(e.target.checked)}
              />
              <span>Instant mode</span>
            </label>
          </div>

          {history.length > 0 && (
            <div style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
              Recent spins: {history.join(' · ')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const RandomGeneratorSuiteTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast } = useApp();
  const [listText, setListText] = useState('Alice\nBob\nCharlie\nDiana\nEvan');
  const [dedupe, setDedupe] = useState(false);
  const [pickCount, setPickCount] = useState(1);
  const [allowRepeats, setAllowRepeats] = useState(false);
  const [output, setOutput] = useState('');

  // Number generator
  const [minNum, setMinNum] = useState(1);
  const [maxNum, setMaxNum] = useState(100);
  const [numCount, setNumCount] = useState(5);
  const [numSort, setNumSort] = useState<'none' | 'asc' | 'desc'>('none');

  // Date generator
  const [startDate, setStartDate] = useState('2020-01-01');
  const [endDate, setEndDate] = useState('2026-12-31');
  const [dateFormat, setDateFormat] = useState<DateFormatMode>('YYYY-MM-DD');

  // IP generator
  const [ipVer, setIpVer] = useState<'ipv4' | 'ipv6' | 'both'>('ipv4');
  const [ipScope, setIpScope] = useState<'any' | 'public' | 'private'>('any');

  // Letter generator
  const [script, setScript] = useState<'english' | 'cyrillic' | 'greek'>('english');
  const [letterFilter, setLetterFilter] = useState<'all' | 'vowels' | 'consonants'>('all');
  const [letterCase, setLetterCase] = useState<'upper' | 'lower' | 'mixed'>('upper');

  // Month generator
  const [monthFormat, setMonthFormat] = useState<'full' | 'short' | 'number'>('full');

  // UUID generator
  const [uuidVersion, setUuidVersion] = useState<'v4' | 'v7'>('v4');
  const [uuidUpper, setUuidUpper] = useState(false);
  const [uuidNoHyphens, setUuidNoHyphens] = useState(false);
  const [uuidBraces, setUuidBraces] = useState(false);

  const [error, setError] = useState('');

  const handleGenerate = () => {
    setError('');
    switch (tool.id) {
      case 'list-randomizer': {
        const res = randomizeListLines(listText, { dedupe, ignoreEmpty: true });
        setOutput(res.join('\n'));
        break;
      }
      case 'random-choice-generator': {
        const items = listText
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean);
        setOutput(pickRandomFromList(items, pickCount, allowRepeats).join('\n'));
        break;
      }
      case 'random-number-generator': {
        const res = generateRandomNumbers(minNum, maxNum, numCount, {
          allowDuplicates: allowRepeats,
          sort: numSort,
        });
        if (res.error) setError(res.error);
        else setOutput(res.numbers.join('\n'));
        break;
      }
      case 'random-date-generator': {
        const res = generateRandomDates(startDate, endDate, numCount, dateFormat);
        if (res.error) setError(res.error);
        else setOutput(res.dates.join('\n'));
        break;
      }
      case 'random-ip-address-generator':
        setOutput(generateRandomIps(ipVer, ipScope, numCount).join('\n'));
        break;
      case 'random-letter-generator':
        setOutput(
          generateRandomLetters({
            script,
            filter: letterFilter,
            letterCase,
            count: numCount,
            allowDuplicates: allowRepeats,
          }).join(' ')
        );
        break;
      case 'random-month-generator':
        setOutput(generateRandomMonths(numCount, monthFormat, allowRepeats).join('\n'));
        break;
      case 'uuid-generator':
        setOutput(
          generateUuids(uuidVersion, numCount, {
            uppercase: uuidUpper,
            noHyphens: uuidNoHyphens,
            braces: uuidBraces,
          }).join('\n')
        );
        break;
    }
  };

  const isListBased = tool.id === 'list-randomizer' || tool.id === 'random-choice-generator';

  return (
    <div>
      <ToolHeader tool={tool} />
      <div className="editor-shell">
        {isListBased ? (
          <div className="dual-pane">
            <div className="pane-box">
              <div className="pane-header">
                <span>Items (one per line)</span>
              </div>
              <textarea
                className="tool-textarea"
                value={listText}
                onChange={(e) => setListText(e.target.value)}
              />
            </div>
            <div className="pane-box">
              <div className="pane-header">
                <span>Result</span>
              </div>
              <textarea
                className="tool-textarea"
                placeholder="Click Generate to produce random output..."
                value={output}
                readOnly
              />
            </div>
          </div>
        ) : (
          <textarea
            className="tool-textarea mono-textarea"
            placeholder="Click Generate to create random values..."
            value={output}
            readOnly
          />
        )}

        {error && <div className="error-banner">{error}</div>}

        <div className="settings-panel">
          {tool.id === 'list-randomizer' && (
            <label className="switch-row">
              <input
                type="checkbox"
                checked={dedupe}
                onChange={(e) => setDedupe(e.target.checked)}
              />
              <span>Remove duplicates</span>
            </label>
          )}

          {tool.id === 'random-choice-generator' && (
            <>
              <SpinControl
                id="choice-count"
                label="How many to pick"
                value={pickCount}
                min={1}
                max={100}
                onChange={setPickCount}
              />
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={allowRepeats}
                  onChange={(e) => setAllowRepeats(e.target.checked)}
                />
                <span>Allow repeat picks</span>
              </label>
            </>
          )}

          {tool.id === 'random-number-generator' && (
            <>
              <div className="field-group">
                <label htmlFor="rng-min">Minimum</label>
                <input
                  id="rng-min"
                  type="number"
                  className="tool-input"
                  value={minNum}
                  onChange={(e) => setMinNum(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="rng-max">Maximum</label>
                <input
                  id="rng-max"
                  type="number"
                  className="tool-input"
                  value={maxNum}
                  onChange={(e) => setMaxNum(Number(e.target.value))}
                />
              </div>
              <div className="field-group">
                <label htmlFor="rng-sort">Sort</label>
                <select
                  id="rng-sort"
                  className="tool-select"
                  value={numSort}
                  onChange={(e) => setNumSort(e.target.value as 'none' | 'asc' | 'desc')}
                >
                  <option value="none">Random order</option>
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={allowRepeats}
                  onChange={(e) => setAllowRepeats(e.target.checked)}
                />
                <span>Allow duplicates</span>
              </label>
            </>
          )}

          {tool.id === 'random-date-generator' && (
            <>
              <div className="field-group">
                <label htmlFor="date-start">Start Date</label>
                <input
                  id="date-start"
                  type="date"
                  className="tool-input"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="date-end">End Date</label>
                <input
                  id="date-end"
                  type="date"
                  className="tool-input"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="date-fmt">Format</label>
                <select
                  id="date-fmt"
                  className="tool-select"
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value as DateFormatMode)}
                >
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="full">Readable (Nov 26, 2026)</option>
                  <option value="iso">ISO 8601</option>
                </select>
              </div>
            </>
          )}

          {tool.id === 'random-ip-address-generator' && (
            <>
              <div className="field-group">
                <label htmlFor="ip-ver">Version</label>
                <select
                  id="ip-ver"
                  className="tool-select"
                  value={ipVer}
                  onChange={(e) => setIpVer(e.target.value as 'ipv4' | 'ipv6' | 'both')}
                >
                  <option value="ipv4">IPv4</option>
                  <option value="ipv6">IPv6</option>
                  <option value="both">Mixed (IPv4 &amp; IPv6)</option>
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="ip-scope">Address Range</label>
                <select
                  id="ip-scope"
                  className="tool-select"
                  value={ipScope}
                  onChange={(e) => setIpScope(e.target.value as 'any' | 'public' | 'private')}
                >
                  <option value="any">Any</option>
                  <option value="public">Public only</option>
                  <option value="private">Private (RFC 1918)</option>
                </select>
              </div>
            </>
          )}

          {tool.id === 'random-letter-generator' && (
            <>
              <div className="field-group">
                <label htmlFor="let-script">Alphabet</label>
                <select
                  id="let-script"
                  className="tool-select"
                  value={script}
                  onChange={(e) => setScript(e.target.value as 'english' | 'cyrillic' | 'greek')}
                >
                  <option value="english">English (Latin)</option>
                  <option value="cyrillic">Cyrillic</option>
                  <option value="greek">Greek</option>
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="let-filter">Include</label>
                <select
                  id="let-filter"
                  className="tool-select"
                  value={letterFilter}
                  onChange={(e) =>
                    setLetterFilter(e.target.value as 'all' | 'vowels' | 'consonants')
                  }
                >
                  <option value="all">All Letters</option>
                  <option value="vowels">Vowels Only</option>
                  <option value="consonants">Consonants Only</option>
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="let-case">Case</label>
                <select
                  id="let-case"
                  className="tool-select"
                  value={letterCase}
                  onChange={(e) => setLetterCase(e.target.value as 'upper' | 'lower' | 'mixed')}
                >
                  <option value="upper">Uppercase</option>
                  <option value="lower">Lowercase</option>
                  <option value="mixed">Mixed</option>
                </select>
              </div>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={allowRepeats}
                  onChange={(e) => setAllowRepeats(e.target.checked)}
                />
                <span>Allow duplicates</span>
              </label>
            </>
          )}

          {tool.id === 'random-month-generator' && (
            <>
              <div className="field-group">
                <label htmlFor="mo-fmt">Format</label>
                <select
                  id="mo-fmt"
                  className="tool-select"
                  value={monthFormat}
                  onChange={(e) => setMonthFormat(e.target.value as 'full' | 'short' | 'number')}
                >
                  <option value="full">Full Name (January)</option>
                  <option value="short">Abbreviated (Jan)</option>
                  <option value="number">Numeric (01–12)</option>
                </select>
              </div>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={allowRepeats}
                  onChange={(e) => setAllowRepeats(e.target.checked)}
                />
                <span>Allow duplicates</span>
              </label>
            </>
          )}

          {tool.id === 'uuid-generator' && (
            <>
              <div className="field-group">
                <label htmlFor="uuid-ver">Version</label>
                <select
                  id="uuid-ver"
                  className="tool-select"
                  value={uuidVersion}
                  onChange={(e) => setUuidVersion(e.target.value as 'v4' | 'v7')}
                >
                  <option value="v4">UUID v4 (Random)</option>
                  <option value="v7">UUID v7 (Time-ordered)</option>
                </select>
              </div>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={uuidUpper}
                  onChange={(e) => setUuidUpper(e.target.checked)}
                />
                <span>Uppercase</span>
              </label>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={uuidNoHyphens}
                  onChange={(e) => setUuidNoHyphens(e.target.checked)}
                />
                <span>No hyphens</span>
              </label>
              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={uuidBraces}
                  onChange={(e) => setUuidBraces(e.target.checked)}
                />
                <span>Braces &#123;...&#125;</span>
              </label>
            </>
          )}

          {!isListBased && (
            <SpinControl
              id="rng-qty"
              label="Quantity"
              value={numCount}
              min={1}
              max={500}
              onChange={setNumCount}
            />
          )}
        </div>

        <ActionToolbar
          text={output}
          downloadFilename={`${tool.id}.txt`}
          onClear={() => {
            setOutput('');
            showToast('Output cleared');
          }}
          extraActions={
            <button type="button" className="action-btn primary" onClick={handleGenerate}>
              <RefreshCw size={15} />
              <span>Generate</span>
            </button>
          }
        />
      </div>
    </div>
  );
};
