import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Form, Table } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/csv-viewer/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [csvText, setCsvText] = useState('');
  const debouncedCsv = useDebouncedValue(csvText, 300);

  const parseCSV = (text: string) => {
    const lines = text.trim().split('\n');
    if (lines.length === 0) return null;
    const data = lines.map(line => line.split(','));
    return data;
  };

  const parsedData = useMemo(
    () => (debouncedCsv.trim() ? parseCSV(debouncedCsv) : null),
    [debouncedCsv],
  );

  return (
    <ToolPageLayout title='CSV Viewer' icon='bi-table'>
      <ToolPanel title='CSV Input' icon='bi-pencil'>
        <Form.Control
          as='textarea'
          rows={8}
          className='tool-editor'
          value={csvText}
          onChange={e => setCsvText(e.target.value)}
          placeholder='Paste your CSV data here...'
        />
      </ToolPanel>

      <ToolPanel title='Parsed Data' icon='bi-grid'>
        {parsedData && parsedData.length > 0 ? (
          <div className='tool-output'>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  {parsedData[0].map((header, index) => (
                    <th key={index}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {parsedData.slice(1).map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        ) : (
          <p className='text-muted mb-0'>Parsed CSV will appear here.</p>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
