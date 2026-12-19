import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Alert, Form } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/javascript-regex-test/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [regex, setRegex] = useState('');
  const [flags, setFlags] = useState({ g: false, i: false, m: false });
  const [testString, setTestString] = useState('');

  const flagStr = Object.entries(flags)
    .filter(([, v]) => v)
    .map(([k]) => k)
    .join('');

  const debouncedRegex = useDebouncedValue(regex, 300);
  const debouncedFlags = useDebouncedValue(flagStr, 300);
  const debouncedTest = useDebouncedValue(testString, 300);

  const { matches, error } = useMemo(() => {
    if (!debouncedRegex) return { matches: [] as string[], error: '' };
    try {
      const re = new RegExp(debouncedRegex, debouncedFlags);
      return { matches: debouncedTest.match(re) ?? [], error: '' };
    } catch (e) {
      return { matches: [] as string[], error: (e as Error).message };
    }
  }, [debouncedRegex, debouncedFlags, debouncedTest]);

  return (
    <ToolPageLayout title='JavaScript Regex Test' icon='bi-search'>
      <ToolPanel title='Regex Pattern' icon='bi-regex'>
        <Form.Control
          type='text'
          value={regex}
          onChange={e => setRegex(e.target.value)}
          placeholder='Enter regex pattern'
          className='mb-3'
        />
        <div className='d-flex flex-wrap gap-3 align-items-center mb-3'>
          <Form.Check
            inline
            type='checkbox'
            label='Global (g)'
            checked={flags.g}
            onChange={e => setFlags({ ...flags, g: e.target.checked })}
          />
          <Form.Check
            inline
            type='checkbox'
            label='Case Insensitive (i)'
            checked={flags.i}
            onChange={e => setFlags({ ...flags, i: e.target.checked })}
          />
          <Form.Check
            inline
            type='checkbox'
            label='Multiline (m)'
            checked={flags.m}
            onChange={e => setFlags({ ...flags, m: e.target.checked })}
          />
        </div>
        <pre className='code-output mb-0'>
          {regex
            ? `/${regex}/${flagStr}`
            : 'Enter a regex pattern to see the generated regex here.'}
        </pre>
      </ToolPanel>

      <ToolPanel title='Test String' icon='bi-input-cursor-text'>
        <Form.Control
          as='textarea'
          rows={6}
          className='tool-editor'
          value={testString}
          onChange={e => setTestString(e.target.value)}
          placeholder='Enter test string'
        />
      </ToolPanel>

      <ToolPanel title='Matches' icon='bi-list-check'>
        {error && <Alert variant='danger'>{error}</Alert>}
        {!error && !debouncedRegex && <p className='text-muted mb-0'>Enter a pattern</p>}
        {!error && debouncedRegex && matches.length === 0 && (
          <p className='mb-0'>No matches found.</p>
        )}
        {matches.length > 0 && (
          <ul className='tool-output mb-0'>
            {matches.map((match, index) => (
              <li key={index}>{match}</li>
            ))}
          </ul>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
