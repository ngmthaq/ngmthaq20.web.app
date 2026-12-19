import { createLazyFileRoute } from '@tanstack/react-router';
import MarkdownPreview from '@uiw/react-markdown-preview';
import { useState } from 'react';
import { Form } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/markdown-viewer/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [markdown, setMarkdown] = useState('');
  const debouncedMarkdown = useDebouncedValue(markdown, 300);

  return (
    <ToolPageLayout title='Markdown Viewer' icon='bi-markdown'>
      <ToolPanel title='Markdown Input' icon='bi-pencil'>
        <Form.Control
          as='textarea'
          rows={10}
          className='tool-editor'
          value={markdown}
          onChange={e => setMarkdown(e.target.value)}
          placeholder='Enter markdown here...'
        />
      </ToolPanel>
      <ToolPanel title='Rendered Output' icon='bi-eye'>
        <div className='tool-output bg-light border rounded-3 p-3'>
          {debouncedMarkdown ? (
            <MarkdownPreview
              source={debouncedMarkdown}
              wrapperElement={{
                'data-color-mode': 'light',
              }}
            />
          ) : (
            <p className='text-muted'>Rendered markdown will appear here...</p>
          )}
        </div>
      </ToolPanel>
    </ToolPageLayout>
  );
}
