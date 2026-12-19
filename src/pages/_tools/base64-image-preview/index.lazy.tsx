import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Alert, Form } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/base64-image-preview/')({
  component: RouteComponent,
});

function detectImageMimeFromBase64(b64: string): string | null {
  try {
    const binary = atob(b64);
    if (binary.length >= 4) {
      const c0 = binary.charCodeAt(0);
      const c1 = binary.charCodeAt(1);
      const c2 = binary.charCodeAt(2);
      const c3 = binary.charCodeAt(3);

      // PNG: 89 50 4E 47
      if (c0 === 0x89 && c1 === 0x50 && c2 === 0x4e && c3 === 0x47) return 'image/png';
      // JPEG: FF D8 FF
      if (c0 === 0xff && c1 === 0xd8 && c2 === 0xff) return 'image/jpeg';
      // GIF: 'GIF8'
      if (binary.slice(0, 4) === 'GIF8') return 'image/gif';

      // SVG: decoded text starting with '<svg'
      const text = binary.slice(0, 200);
      if (text.trim().startsWith('<svg') || text.includes('<svg')) return 'image/svg+xml';
    }
  } catch (e) {
    console.error(e);
    return null;
  }
  return null;
}

function normalizeInputToDataUrl(input: string): { dataUrl?: string; error?: string } {
  if (!input || !input.trim()) return { error: 'No input provided' };

  const trimmed = input.trim();

  // If already a data URL
  if (/^data:image\/.+;base64,/.test(trimmed)) {
    // basic validation of base64 segment
    const parts = trimmed.split(',');
    if (parts.length < 2 || parts[1].length === 0) return { error: 'Invalid data URL' };
    try {
      atob(parts[1]);
      return { dataUrl: trimmed };
    } catch (e) {
      console.error(e);
      return { error: 'Data URL contains invalid base64' };
    }
  }

  // Try to treat as raw base64 (no data url)
  // Remove whitespace and newlines
  const candidate = trimmed.replace(/\s+/g, '');
  try {
    const mime = detectImageMimeFromBase64(candidate);
    if (!mime) return { error: 'Input is not a recognized base64 image' };
    return { dataUrl: `data:${mime};base64,${candidate}` };
  } catch (e) {
    console.error(e);
    return { error: 'Invalid base64 input' };
  }
}

function RouteComponent() {
  const [input, setInput] = useState('');
  const debouncedInput = useDebouncedValue(input, 300);

  const result = useMemo(
    () => (debouncedInput.trim() ? normalizeInputToDataUrl(debouncedInput) : null),
    [debouncedInput],
  );

  return (
    <ToolPageLayout title='Base64 Image Preview' icon='bi-eye'>
      <ToolPanel title='Input Base64' icon='bi-input-cursor-text'>
        <Form.Group>
          <Form.Label>Base64 string or data URL</Form.Label>
          <Form.Control
            as='textarea'
            rows={8}
            className='tool-editor'
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder='Paste data:image/png;base64,... or raw base64 here'
          />
        </Form.Group>
      </ToolPanel>

      <ToolPanel title='Preview' icon='bi-image'>
        {result?.error && <Alert variant='danger'>{result.error}</Alert>}
        {!result && <div className='text-muted'>Paste a base64 image to see it here.</div>}
        {result?.dataUrl && (
          <div className='text-center'>
            <img
              src={result.dataUrl}
              alt='Preview'
              className='img-fluid'
              style={{ maxHeight: '60vh' }}
            />
          </div>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
