import { createLazyFileRoute } from '@tanstack/react-router';
import { diffWords } from 'diff';
import { useMemo, useState } from 'react';
import { Form } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/text-diff-viewer/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [text1, setText1] = useState('The quick brown fox jumps over the lazy dog.');
  const [text2, setText2] = useState('The quick brown dog jumps over the lazy fox.');
  const debouncedText1 = useDebouncedValue(text1, 300);
  const debouncedText2 = useDebouncedValue(text2, 300);

  const diff = useMemo(() => {
    const parts = diffWords(debouncedText1 || '', debouncedText2 || '');
    return parts.map((part, idx) => {
      const baseStyle: React.CSSProperties = { whiteSpace: 'pre-wrap' };
      if (part.added) {
        return (
          <span key={idx} style={{ ...baseStyle, backgroundColor: '#e6ffed', color: '#05400a' }}>
            {part.value}
          </span>
        );
      }
      if (part.removed) {
        return (
          <span key={idx} style={{ ...baseStyle, backgroundColor: '#ffeef0', color: '#a50e0e' }}>
            {part.value}
          </span>
        );
      }
      return (
        <span key={idx} style={baseStyle}>
          {part.value}
        </span>
      );
    });
  }, [debouncedText1, debouncedText2]);

  return (
    <ToolPageLayout title='Text Diff Viewer' icon='bi-file-diff'>
      <ToolPanel title='Original Text' icon='bi-file-text'>
        <Form.Control
          as='textarea'
          rows={6}
          value={text1}
          onChange={e => setText1(e.target.value)}
          placeholder='Enter original text...'
        />
      </ToolPanel>
      <ToolPanel title='Modified Text' icon='bi-file-earmark-diff'>
        <Form.Control
          as='textarea'
          rows={6}
          value={text2}
          onChange={e => setText2(e.target.value)}
          placeholder='Enter modified text...'
        />
      </ToolPanel>
      <ToolPanel title='Differences' icon='bi-layout-split'>
        <div className='tool-output'>
          {diff.length ? (
            <div className='bg-light rounded-3 p-3'>{diff}</div>
          ) : (
            <p className='text-muted mb-0'>Differences will appear here...</p>
          )}
        </div>
      </ToolPanel>
    </ToolPageLayout>
  );
}
