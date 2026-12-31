'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';

type Props = {
  text: string;
  path?: string;
  imageData?: () => Promise<string | null>;
  compact?: boolean;
};

function shareLinks(text: string, url: string) {
  const t = encodeURIComponent(text);
  const u = encodeURIComponent(url);
  return [
    { name: 'WhatsApp', href: `https://wa.me/?text=${t}%20${u}` },
    { name: 'X', href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${t}` },
    { name: 'Telegram', href: `https://t.me/share/url?url=${u}&text=${t}` },
  ];
}

export default function ShareBar({ text, path, imageData, compact }: Props) {
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState('');
  useEffect(() => { setOrigin(window.location.origin); }, []);
  const url = origin ? (path ? new URL(path, origin).href : window.location.href) : (path || '/');
  const links = shareLinks(text, url);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${text}\n${url || ''}`.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable */ }
  };

  const download = async () => {
    const dataUrl = await imageData?.();
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'quran-quote.png';
    a.click();
  };

  return <div className="flex flex-wrap items-center gap-1.5">
    <button type="button" onClick={copy} className="btn btn-sm" aria-label="Copy text">
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? 'Copied' : compact ? '' : 'Copy'}</span>
    </button>
    {links.map(l => <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-sm" title={`Share on ${l.name}`}>{l.name}</a>)}
    {imageData && <button type="button" onClick={download} className="btn btn-sm btn-gold" aria-label="Download quote image">
      <Download className="h-3.5 w-3.5" /><span>{compact ? '' : 'Image'}</span>
    </button>}
  </div>;
}
