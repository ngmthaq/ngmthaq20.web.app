import { useState } from 'react';
import { Alert, Button, Col, Form, Row } from 'react-bootstrap';

import { copyToClipboard } from '../../../helpers/copy';
import { normalizeResume } from '../../../helpers/resume';
import type { ResumeInfo } from '../../../helpers/resume';

type JsonToolsProps = {
  value: ResumeInfo;
  onImport: (info: ResumeInfo) => void;
};

export function JsonTools({ value, onImport }: JsonToolsProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleLoad = () => {
    setError('');
    setInfo('');
    let parsed: unknown;
    try {
      parsed = JSON.parse(input);
    } catch (e) {
      setError(`Invalid JSON: ${(e as Error).message}`);
      return;
    }
    try {
      onImport(normalizeResume(parsed));
      setInfo('Loaded. Check the tabs, then click Save.');
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const exported = JSON.stringify(value, null, 2);

  return (
    <Row className='g-3'>
      <Col lg={6}>
        <h2 className='h6'>Import</h2>
        {error && <Alert variant='danger'>{error}</Alert>}
        {info && <Alert variant='info'>{info}</Alert>}
        <Form.Control
          as='textarea'
          rows={18}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Paste resume JSON here...'
        />
        <Button className='mt-2' onClick={handleLoad}>
          Load into editor
        </Button>
      </Col>
      <Col lg={6}>
        <h2 className='h6'>Export</h2>
        <Form.Control as='textarea' rows={18} value={exported} readOnly />
        <Button
          className='mt-2'
          variant='outline-primary'
          onClick={() => copyToClipboard(exported)}
        >
          Copy
        </Button>
      </Col>
    </Row>
  );
}
