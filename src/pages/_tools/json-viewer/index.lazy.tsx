import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Alert, Form } from 'react-bootstrap';
import ReactJson from 'react-json-view';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/json-viewer/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [input, setInput] = useState('');
  const debouncedInput = useDebouncedValue(input, 300);

  const { parsed, error } = useMemo(() => {
    try {
      return { parsed: JSON.parse(debouncedInput) as object | null, error: '' };
    } catch (e) {
      // show error only if input is non-empty
      return { parsed: null, error: debouncedInput.trim() ? (e as Error).message : '' };
    }
  }, [debouncedInput]);

  return (
    <ToolPageLayout title='JSON Viewer' icon='bi-braces'>
      <ToolPanel title='JSON Input' icon='bi-pencil'>
        <Form.Control
          as='textarea'
          rows={10}
          className='tool-editor'
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Paste your JSON here...'
        />
      </ToolPanel>

      <ToolPanel title='Tree' icon='bi-eye'>
        {error && <Alert variant='danger'>{error}</Alert>}
        {parsed && (
          <div className='tool-output'>
            <ReactJson
              src={parsed}
              name={false}
              collapsed={1}
              enableClipboard={true}
              displayDataTypes={false}
            />
          </div>
        )}
        {!error && !parsed && <p className='text-muted mb-0'>The parsed JSON will appear here.</p>}
      </ToolPanel>
    </ToolPageLayout>
  );
}
