"use client";
import { useState } from "react";

export default function Page() {
  const [input, setInput] = useState("");
  const [extracted, setExtracted] = useState("");
  const [stats, setStats] = useState({ before: 0, after: 0, duplicates: 0 });

  function extractEmails(text: string): string[] {
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const matches = text.match(emailRegex);
    return matches || [];
  }

  function handleExtract() {
    const emails = extractEmails(input);
    const beforeCount = emails.length;
    
    // Remove duplicates (case-insensitive)
    const unique = Array.from(new Set(emails.map(e => e.toLowerCase())));
    const afterCount = unique.length;
    const duplicatesCount = beforeCount - afterCount;
    
    // Sort alphabetically
    unique.sort();
    
    setExtracted(unique.join('\n'));
    setStats({ before: beforeCount, after: afterCount, duplicates: duplicatesCount });
  }

  function handleClear() {
    setInput("");
    setExtracted("");
    setStats({ before: 0, after: 0, duplicates: 0 });
  }

  function handleCopy() {
    navigator.clipboard.writeText(extracted);
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 8 }}>Email Extractor</h1>
      <div style={{ color: '#666', marginBottom: 16 }}>Extract email addresses from text, remove duplicates, and get clean list.</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <div>
          <label htmlFor="input" style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}>Input Text</label>
          <textarea
            id="input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste text containing email addresses here..."
            style={{ width: '100%', minHeight: 400, boxSizing: 'border-box', padding: 12, border: '1px solid #ccc', borderRadius: 6, fontFamily: 'Consolas, monospace', fontSize: 13 }}
          />
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <label htmlFor="extracted" style={{ fontWeight: 600 }}>Extracted Emails</label>
            {extracted && (
              <button
                onClick={handleCopy}
                style={{ background: '#16a34a', color: '#fff', border: 0, padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontSize: 12 }}
              >
                Copy
              </button>
            )}
          </div>
          <textarea
            id="extracted"
            value={extracted}
            readOnly
            placeholder="Extracted emails will appear here..."
            style={{ width: '100%', minHeight: 400, boxSizing: 'border-box', padding: 12, border: '1px solid #ccc', borderRadius: 6, fontFamily: 'Consolas, monospace', fontSize: 13, background: '#f9fafb' }}
          />
        </div>
      </div>

      {stats.before > 0 && (
        <div style={{ marginBottom: 16, padding: 16, background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div style={{ display: 'flex', gap: 24, fontSize: 14 }}>
            <div>
              <strong style={{ color: '#374151' }}>Before:</strong> <span style={{ color: '#6b7280' }}>{stats.before} emails</span>
            </div>
            <div>
              <strong style={{ color: '#374151' }}>After (unique):</strong> <span style={{ color: '#16a34a' }}>{stats.after} emails</span>
            </div>
            <div>
              <strong style={{ color: '#374151' }}>Duplicates removed:</strong> <span style={{ color: '#dc2626' }}>{stats.duplicates}</span>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 12 }}>
        <button
          onClick={handleExtract}
          disabled={!input.trim()}
          style={{
            background: input.trim() ? '#2563eb' : '#9ca3af',
            color: '#fff',
            border: 0,
            padding: '12px 24px',
            borderRadius: 6,
            fontWeight: 600,
            cursor: input.trim() ? 'pointer' : 'not-allowed',
            fontSize: 14
          }}
        >
          Extract Emails
        </button>
        <button
          onClick={handleClear}
          style={{
            background: '#6b7280',
            color: '#fff',
            border: 0,
            padding: '12px 24px',
            borderRadius: 6,
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: 14
          }}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}

