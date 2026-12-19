import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Form, Table } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/query-params-parser/')({
  component: RouteComponent,
});

function toParamArray(searchParams: URLSearchParams): [string, string][] {
  const paramArray: [string, string][] = [];
  for (const [key, value] of searchParams) {
    paramArray.push([key, value]);
  }
  return paramArray;
}

function parseParams(input: string): [string, string][] {
  try {
    return toParamArray(new URL(input).searchParams);
  } catch {
    // If not full URL, try as query string
    try {
      return toParamArray(new URLSearchParams(input.startsWith('?') ? input : '?' + input));
    } catch {
      return [];
    }
  }
}

function RouteComponent() {
  const [input, setInput] = useState('');
  const params = useMemo(() => parseParams(input), [input]);

  return (
    <ToolPageLayout title='Query Params Parser' icon='bi-question-circle'>
      <ToolPanel title='URL or Query String' icon='bi-link'>
        <Form.Control
          type='text'
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Enter URL or query string (e.g., ?key=value&foo=bar)'
        />
      </ToolPanel>
      <ToolPanel title='Parsed Parameters' icon='bi-table'>
        {params.length > 0 ? (
          <div className='tool-output'>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Key</th>
                  <th>Value</th>
                </tr>
              </thead>
              <tbody>
                {params.map(([key, value], index) => (
                  <tr key={index}>
                    <td>{key}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <div className='text-muted'>
            No parameters parsed yet. Enter a URL or query string above.
          </div>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
