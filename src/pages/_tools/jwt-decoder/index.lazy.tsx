import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Alert, Form } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/jwt-decoder/')({
  component: RouteComponent,
});

const base64UrlDecode = (str: string) => {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  return atob(base64);
};

function decodeJwt(token: string) {
  try {
    const parts = token.trim().split('.');
    if (parts.length !== 3) throw new Error('Invalid JWT format');
    const header = JSON.stringify(JSON.parse(base64UrlDecode(parts[0])), null, 2);
    const payload = JSON.stringify(JSON.parse(base64UrlDecode(parts[1])), null, 2);
    return { header, payload, signature: parts[2], error: '' };
  } catch (e) {
    return { header: '', payload: '', signature: '', error: (e as Error).message };
  }
}

function RouteComponent() {
  const [token, setToken] = useState('');

  const { header, payload, signature, error } = useMemo(
    () => (token.trim() ? decodeJwt(token) : { header: '', payload: '', signature: '', error: '' }),
    [token],
  );
  const empty = !error && !header && !payload && !signature;

  return (
    <ToolPageLayout title='JWT Decoder' icon='bi-shield-lock'>
      <ToolPanel title='JWT Token' icon='bi-key'>
        <Form.Control
          as='textarea'
          rows={6}
          className='tool-editor'
          value={token}
          onChange={e => setToken(e.target.value)}
          placeholder='Paste your JWT token here...'
        />
      </ToolPanel>

      <ToolPanel title='Header' icon='bi-file-code' actions={<CopyButton text={header} />}>
        {error && <Alert variant='danger'>{error}</Alert>}
        {empty && <p className='text-muted mb-0'>Decoded JWT will appear here.</p>}
        {header && (
          <pre className='code-output mb-0'>
            <code>{header}</code>
          </pre>
        )}
      </ToolPanel>

      <ToolPanel title='Payload' icon='bi-file-text' actions={<CopyButton text={payload} />}>
        {!payload && <p className='text-muted mb-0'>Decoded JWT will appear here.</p>}
        {payload && (
          <pre className='code-output mb-0'>
            <code>{payload}</code>
          </pre>
        )}
      </ToolPanel>

      <ToolPanel title='Signature' icon='bi-pen' actions={<CopyButton text={signature} />}>
        {!signature && <p className='text-muted mb-0'>Decoded JWT will appear here.</p>}
        {signature && (
          <p className='mb-0' style={{ wordBreak: 'break-all' }}>
            {signature}
          </p>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
