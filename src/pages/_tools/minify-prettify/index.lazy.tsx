import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Form, Button, ButtonGroup, Alert } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/minify-prettify/')({
  component: RouteComponent,
});

type Mode = 'minify' | 'prettify';

function transform(type: string, mode: Mode, input: string): { output: string; error: string } {
  if (type === 'json') {
    if (!input.trim()) return { output: '', error: '' };
    try {
      const parsed = JSON.parse(input);
      return {
        output: mode === 'minify' ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2),
        error: '',
      };
    } catch (e) {
      return { output: '', error: (e as Error).message };
    }
  }
  if (mode === 'minify') {
    // Basic minify: remove extra spaces and newlines
    return { output: input.replace(/\s+/g, ' ').trim(), error: '' };
  }
  // Basic prettify: add newlines
  return {
    output: input.replace(/;/g, ';\n').replace(/{/g, '{\n').replace(/}/g, '\n}'),
    error: '',
  };
}

function RouteComponent() {
  const [type, setType] = useState('json');
  const [mode, setMode] = useState<Mode>('prettify');
  const [input, setInput] = useState('');
  const debouncedInput = useDebouncedValue(input, 300);

  const { output, error } = useMemo(
    () => transform(type, mode, debouncedInput),
    [type, mode, debouncedInput],
  );

  return (
    <ToolPageLayout title='Minify / Prettify' icon='bi-code-slash'>
      <ToolPanel title='Input' icon='bi-pencil'>
        <div className='d-flex flex-wrap gap-3 align-items-end mb-3'>
          <Form.Group>
            <Form.Label>Type</Form.Label>
            <Form.Select value={type} onChange={e => setType(e.target.value)}>
              <option value='json'>JSON</option>
              <option value='js'>JavaScript</option>
              <option value='html'>HTML</option>
            </Form.Select>
          </Form.Group>
          <ButtonGroup>
            <Button
              variant={mode === 'minify' ? 'primary' : 'outline-primary'}
              onClick={() => setMode('minify')}
            >
              Minify
            </Button>
            <Button
              variant={mode === 'prettify' ? 'primary' : 'outline-primary'}
              onClick={() => setMode('prettify')}
            >
              Prettify
            </Button>
          </ButtonGroup>
        </div>
        <Form.Control
          as='textarea'
          rows={10}
          className='tool-editor'
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Paste your code here...'
        />
      </ToolPanel>
      <ToolPanel title='Output' icon='bi-braces' actions={<CopyButton text={output} />}>
        {error && <Alert variant='danger'>{error}</Alert>}
        <Form.Control
          as='textarea'
          rows={10}
          className='tool-editor'
          value={output}
          readOnly
          placeholder='Output will appear here...'
        />
      </ToolPanel>
    </ToolPageLayout>
  );
}
