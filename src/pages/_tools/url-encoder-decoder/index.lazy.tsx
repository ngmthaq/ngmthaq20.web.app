import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Alert, Button, ButtonGroup, Form } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/url-encoder-decoder/')({
  component: RouteComponent,
});

type Mode = 'encode' | 'decode';
type ProcessResult = { output: string; error: string };

function processInput(input: string, mode: Mode): ProcessResult {
  try {
    const output = mode === 'encode' ? encodeURIComponent(input) : decodeURIComponent(input);
    return { output, error: '' };
  } catch {
    return { output: '', error: 'Invalid input' };
  }
}

function RouteComponent() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<Mode>('encode');
  const { output, error } = useMemo(() => processInput(input, mode), [input, mode]);

  return (
    <ToolPageLayout title='URL Encoder / Decoder' icon='bi-link-45deg'>
      <ToolPanel
        title='Input'
        icon='bi-pencil'
        actions={
          <ButtonGroup size='sm'>
            <Button
              variant={mode === 'encode' ? 'primary' : 'outline-primary'}
              onClick={() => setMode('encode')}
            >
              Encode
            </Button>
            <Button
              variant={mode === 'decode' ? 'primary' : 'outline-primary'}
              onClick={() => setMode('decode')}
            >
              Decode
            </Button>
          </ButtonGroup>
        }
      >
        <Form.Control
          as='textarea'
          rows={8}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Enter URL or text...'
        />
      </ToolPanel>
      <ToolPanel title='Output' icon='bi-terminal' actions={<CopyButton text={output} />}>
        {error && <Alert variant='danger'>{error}</Alert>}
        <Form.Control
          as='textarea'
          rows={8}
          value={output}
          readOnly
          className='tool-editor'
          placeholder='Result will appear here...'
        />
      </ToolPanel>
    </ToolPageLayout>
  );
}
