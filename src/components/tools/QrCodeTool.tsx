import React, { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Download, Share2, Upload } from 'lucide-react';
import { ToolMeta } from '../../data/toolsRegistry';
import { useApp } from '../../context/AppContext';
import { ToolHeader } from '../ToolHeader';

type QrContentType = 'url' | 'text' | 'email' | 'phone' | 'whatsapp' | 'telegram' | 'wifi';
type QrIconMode = 'off' | 'monochrome' | 'color' | 'custom';
type ErrorLevel = 'L' | 'M' | 'Q' | 'H';

const TYPE_ICONS: Record<QrContentType, { symbol: string; color: string }> = {
  url: { symbol: '🌐', color: '#0d8cb2' },
  text: { symbol: '📝', color: '#cd5019' },
  email: { symbol: '✉️', color: '#d93025' },
  phone: { symbol: '📞', color: '#19a967' },
  whatsapp: { symbol: '💬', color: '#25D366' },
  telegram: { symbol: '✈️', color: '#229ED9' },
  wifi: { symbol: '📶', color: '#7b3fe4' },
};

export const QrCodeTool: React.FC<{ tool: ToolMeta }> = ({ tool }) => {
  const { showToast, downloadFile, shareContent } = useApp();

  const [contentType, setContentType] = useState<QrContentType>('url');
  const [urlVal, setUrlVal] = useState('https://onlinetexttool.com');
  const [textVal, setTextVal] = useState('Hello from Online Text Tool!');
  const [emailTo, setEmailTo] = useState('hello@example.com');
  const [emailSubject, setEmailSubject] = useState('');
  const [phoneVal, setPhoneVal] = useState('+15551234567');
  const [handleVal, setHandleVal] = useState('onlinetexttool');
  const [wifiSsid, setWifiSsid] = useState('MyNetwork');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiAuth, setWifiAuth] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');
  const [wifiHidden, setWifiHidden] = useState(false);

  const [iconMode, setIconMode] = useState<QrIconMode>('off');
  const [customLogoUrl, setCustomLogoUrl] = useState<string>('');
  const [fgColor, setFgColor] = useState('#000000');
  const [transparentBg, setTransparentBg] = useState(false);
  const [errorLevel, setErrorLevel] = useState<ErrorLevel>('M');
  const [quietZone, setQuietZone] = useState(true);

  const [previewDataUrl, setPreviewDataUrl] = useState('');
  const [svgString, setSvgString] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const payload = useMemo(() => {
    switch (contentType) {
      case 'url':
        return urlVal.trim() || 'https://onlinetexttool.com';
      case 'text':
        return textVal || ' ';
      case 'email': {
        const sub = emailSubject.trim() ? `?subject=${encodeURIComponent(emailSubject.trim())}` : '';
        return `mailto:${emailTo.trim()}${sub}`;
      }
      case 'phone':
        return `tel:${phoneVal.replace(/\s+/g, '')}`;
      case 'whatsapp':
        return `https://wa.me/${phoneVal.replace(/[^\d]/g, '')}`;
      case 'telegram':
        return `https://t.me/${handleVal.replace(/^@/, '').trim()}`;
      case 'wifi': {
        const esc = (s: string) => s.replace(/([\\;,:""])/g, '\\$1');
        return `WIFI:T:${wifiAuth};S:${esc(wifiSsid)};P:${wifiAuth === 'nopass' ? '' : esc(wifiPass)};H:${wifiHidden};;`;
      }
    }
  }, [contentType, urlVal, textVal, emailTo, emailSubject, phoneVal, handleVal, wifiSsid, wifiPass, wifiAuth, wifiHidden]);

  const effectiveErrorLevel: ErrorLevel = iconMode !== 'off' ? 'H' : errorLevel;

  useEffect(() => {
    let active = true;
    const renderQr = async () => {
      try {
        const margin = quietZone ? 4 : 0;
        const darkHex = /^#[0-9a-fA-F]{6}$/.test(fgColor) ? fgColor : '#000000';
        const lightHex = transparentBg ? '#00000000' : '#ffffff';

        const svg = await QRCode.toString(payload, {
          type: 'svg',
          errorCorrectionLevel: effectiveErrorLevel,
          margin,
          color: { dark: darkHex, light: lightHex },
        });

        const canvas = canvasRef.current;
        if (!canvas) return;
        await QRCode.toCanvas(canvas, payload, {
          width: 320,
          margin,
          errorCorrectionLevel: effectiveErrorLevel,
          color: { dark: darkHex, light: lightHex },
        });

        // Draw optional center badge/logo
        const ctx = canvas.getContext('2d');
        if (ctx && iconMode !== 'off') {
          const boxSize = 68;
          const cx = (canvas.width - boxSize) / 2;
          const cy = (canvas.height - boxSize) / 2;
          ctx.fillStyle = transparentBg ? '#ffffff' : '#ffffff';
          ctx.beginPath();
          ctx.roundRect(cx, cy, boxSize, boxSize, 10);
          ctx.fill();

          if (iconMode === 'custom' && customLogoUrl) {
            const img = new Image();
            await new Promise<void>((res) => {
              img.onload = () => {
                ctx.drawImage(img, cx + 6, cy + 6, boxSize - 12, boxSize - 12);
                res();
              };
              img.onerror = () => res();
              img.src = customLogoUrl;
            });
          } else {
            const spec = TYPE_ICONS[contentType];
            ctx.fillStyle = iconMode === 'monochrome' ? darkHex : spec.color;
            ctx.font = '34px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(spec.symbol, canvas.width / 2, canvas.height / 2 + 2);
          }
        }

        if (active) {
          setSvgString(svg);
          setPreviewDataUrl(canvas.toDataURL('image/png'));
        }
      } catch {
        // ignore intermediate invalid input
      }
    };
    void renderQr();
    return () => {
      active = false;
    };
  }, [payload, effectiveErrorLevel, quietZone, fgColor, transparentBg, iconMode, customLogoUrl, contentType]);

  const handleCopyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'));
      if (blob && 'ClipboardItem' in window) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('QR Code PNG copied to clipboard');
        return;
      }
    } catch {
      // fallback below
    }
    await navigator.clipboard.writeText(payload);
    showToast('QR payload copied to clipboard');
  };

  const handleDownloadPng = () => {
    if (!previewDataUrl) return;
    const a = document.createElement('a');
    a.href = previewDataUrl;
    a.download = 'qrcode.png';
    a.click();
    showToast('Downloaded qrcode.png');
  };

  const handleLogoUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomLogoUrl(String(reader.result ?? ''));
      setIconMode('custom');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <ToolHeader tool={tool} />

      <div className="editor-shell">
        <div className="dual-pane" style={{ alignItems: 'start' }}>
          {/* Controls Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="field-group">
              <label htmlFor="qr-type">Content type</label>
              <select
                id="qr-type"
                className="tool-select"
                value={contentType}
                onChange={(e) => setContentType(e.target.value as QrContentType)}
              >
                <option value="url">URL / Link</option>
                <option value="text">Plain text</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="telegram">Telegram</option>
                <option value="wifi">WiFi</option>
              </select>
            </div>

            {contentType === 'url' && (
              <div className="field-group">
                <label htmlFor="qr-url">Content</label>
                <textarea
                  id="qr-url"
                  className="tool-textarea"
                  style={{ minHeight: 80 }}
                  value={urlVal}
                  onChange={(e) => setUrlVal(e.target.value)}
                />
              </div>
            )}

            {contentType === 'text' && (
              <div className="field-group">
                <label htmlFor="qr-text">Plain text</label>
                <textarea
                  id="qr-text"
                  className="tool-textarea"
                  style={{ minHeight: 90 }}
                  value={textVal}
                  onChange={(e) => setTextVal(e.target.value)}
                />
              </div>
            )}

            {contentType === 'email' && (
              <>
                <div className="field-group">
                  <label htmlFor="qr-email">Email address</label>
                  <input
                    id="qr-email"
                    type="email"
                    className="tool-input"
                    value={emailTo}
                    onChange={(e) => setEmailTo(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="qr-subj">Subject (optional)</label>
                  <input
                    id="qr-subj"
                    type="text"
                    className="tool-input"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                  />
                </div>
              </>
            )}

            {(contentType === 'phone' || contentType === 'whatsapp') && (
              <div className="field-group">
                <label htmlFor="qr-phone">Phone number</label>
                <input
                  id="qr-phone"
                  type="tel"
                  className="tool-input"
                  value={phoneVal}
                  onChange={(e) => setPhoneVal(e.target.value)}
                />
              </div>
            )}

            {contentType === 'telegram' && (
              <div className="field-group">
                <label htmlFor="qr-tg">Telegram username</label>
                <input
                  id="qr-tg"
                  type="text"
                  className="tool-input"
                  value={handleVal}
                  onChange={(e) => setHandleVal(e.target.value)}
                />
              </div>
            )}

            {contentType === 'wifi' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="field-group">
                  <label htmlFor="wifi-ssid">Network Name (SSID)</label>
                  <input
                    id="wifi-ssid"
                    type="text"
                    className="tool-input"
                    value={wifiSsid}
                    onChange={(e) => setWifiSsid(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="wifi-auth">Encryption</label>
                  <select
                    id="wifi-auth"
                    className="tool-select"
                    value={wifiAuth}
                    onChange={(e) => setWifiAuth(e.target.value as 'WPA' | 'WEP' | 'nopass')}
                  >
                    <option value="WPA">WPA / WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">None</option>
                  </select>
                </div>
                {wifiAuth !== 'nopass' && (
                  <div className="field-group">
                    <label htmlFor="wifi-pass">Password</label>
                    <input
                      id="wifi-pass"
                      type="text"
                      className="tool-input"
                      value={wifiPass}
                      onChange={(e) => setWifiPass(e.target.value)}
                    />
                  </div>
                )}
                <label className="switch-row" style={{ alignSelf: 'end', paddingBottom: 8 }}>
                  <input
                    type="checkbox"
                    checked={wifiHidden}
                    onChange={(e) => setWifiHidden(e.target.checked)}
                  />
                  <span>Hidden network</span>
                </label>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="field-group">
                <label htmlFor="qr-icon">Icon (switches error correction to High)</label>
                <select
                  id="qr-icon"
                  className="tool-select"
                  value={iconMode}
                  onChange={(e) => setIconMode(e.target.value as QrIconMode)}
                >
                  <option value="off">Off</option>
                  <option value="monochrome">Monochrome</option>
                  <option value="color">Color</option>
                  <option value="custom">Custom logo</option>
                </select>
                {iconMode === 'custom' && (
                  <div style={{ marginTop: 6 }}>
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => handleLogoUpload(e.target.files?.[0])}
                    />
                    <button
                      type="button"
                      className="action-btn"
                      onClick={() => logoInputRef.current?.click()}
                    >
                      <Upload size={14} />
                      <span>Upload logo</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="qr-color-hex">Color (accepts hex)</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="color"
                    aria-label="Color picker"
                    value={/^#[0-9a-fA-F]{6}$/.test(fgColor) ? fgColor : '#000000'}
                    onChange={(e) => setFgColor(e.target.value)}
                    style={{ width: 44, height: 38, padding: 2, borderRadius: 4 }}
                  />
                  <input
                    id="qr-color-hex"
                    type="text"
                    className="tool-input mono-textarea"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
              <div className="field-group">
                <label htmlFor="qr-ec">Error correction</label>
                <select
                  id="qr-ec"
                  className="tool-select"
                  disabled={iconMode !== 'off'}
                  value={effectiveErrorLevel}
                  onChange={(e) => setErrorLevel(e.target.value as ErrorLevel)}
                >
                  <option value="L">Low (7%)</option>
                  <option value="M">Medium (15%)</option>
                  <option value="Q">Quartile (25%)</option>
                  <option value="H">High (30%)</option>
                </select>
              </div>

              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={transparentBg}
                  onChange={(e) => setTransparentBg(e.target.checked)}
                />
                <span>Transparent background</span>
              </label>

              <label className="switch-row">
                <input
                  type="checkbox"
                  checked={quietZone}
                  onChange={(e) => setQuietZone(e.target.checked)}
                />
                <span>Quiet zone (clear border)</span>
              </label>
            </div>
          </div>

          {/* Preview Column */}
          <div
            style={{
              background: 'var(--color-surface-bg)',
              border: '1px solid var(--color-container-border)',
              borderRadius: 'var(--radius-md)',
              padding: 20,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <canvas ref={canvasRef} style={{ display: 'none' }} />
            {previewDataUrl && (
              <div
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius)',
                  background: transparentBg
                    ? 'repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 50% / 16px 16px'
                    : '#ffffff',
                }}
              >
                <img
                  src={previewDataUrl}
                  alt="Generated QR code"
                  style={{ width: 240, height: 240, display: 'block' }}
                />
              </div>
            )}

            <div className="actions-row">
              <button
                type="button"
                className="action-btn"
                onClick={() => void handleCopyImage()}
              >
                <Copy size={15} />
                <span>Copy Image</span>
              </button>
              <button
                type="button"
                className="action-btn"
                onClick={() => void shareContent('QR Code', payload)}
              >
                <Share2 size={15} />
                <span>Share</span>
              </button>
              <button type="button" className="action-btn primary" onClick={handleDownloadPng}>
                <Download size={15} />
                <span>PNG</span>
              </button>
              <button
                type="button"
                className="action-btn"
                onClick={() => downloadFile('qrcode.svg', svgString, 'image/svg+xml')}
              >
                <Download size={15} />
                <span>SVG</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
