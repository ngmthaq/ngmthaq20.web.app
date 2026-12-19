import { createLazyFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Col, Form, Row } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/word-counter/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [text, setText] = useState('');

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const charCountNoSpaces = text.replace(/\s/g, '').length;
  const lineCount = text.split('\n').length;
  const paragraphCount = text.split(/\n\s*\n/).filter(p => p.trim()).length;

  const stats = [
    { label: 'Words', value: wordCount },
    { label: 'Characters (with spaces)', value: charCount },
    { label: 'Characters (no spaces)', value: charCountNoSpaces },
    { label: 'Lines', value: lineCount },
    { label: 'Paragraphs', value: paragraphCount },
    { label: 'Reading time (min at 200 wpm)', value: Math.ceil(wordCount / 200) },
  ];

  return (
    <ToolPageLayout title='Word Counter' icon='bi-bar-chart-line'>
      <ToolPanel title='Text Input' icon='bi-pencil'>
        <Form.Control
          as='textarea'
          rows={10}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder='Enter your text here...'
        />
      </ToolPanel>
      <ToolPanel title='Statistics' icon='bi-bar-chart'>
        <Row xs={2} md={3} xl={6} className='g-3'>
          {stats.map(stat => (
            <Col key={stat.label}>
              <div className='fs-4 fw-semibold'>{stat.value}</div>
              <div className='small text-muted'>{stat.label}</div>
            </Col>
          ))}
        </Row>
      </ToolPanel>
    </ToolPageLayout>
  );
}
