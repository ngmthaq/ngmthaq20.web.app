import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Alert, Form } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/timestamp-to-date/')({
  component: RouteComponent,
});

type ConvertResult = { result: string; error: string };

function convertTimestamp(timestamp: string, unit: string, timezone: string): ConvertResult {
  if (!timestamp.trim()) return { result: '', error: '' };
  const num = parseFloat(timestamp);
  if (isNaN(num)) return { result: '', error: 'Invalid timestamp' };
  const date = unit === 'seconds' ? new Date(num * 1000) : new Date(num);
  if (isNaN(date.getTime())) return { result: '', error: 'Invalid date' };
  const options: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  };
  return { result: date.toLocaleString('en-US', options), error: '' };
}

function RouteComponent() {
  const [timestamp, setTimestamp] = useState('');
  const [unit, setUnit] = useState('seconds');
  const [timezone, setTimezone] = useState('UTC');
  const { result, error } = useMemo(
    () => convertTimestamp(timestamp, unit, timezone),
    [timestamp, unit, timezone],
  );

  return (
    <ToolPageLayout title='Timestamp to Date' icon='bi-clock'>
      <ToolPanel title='Input' icon='bi-pencil'>
        <div className='d-flex flex-wrap gap-3 align-items-end'>
          <Form.Group>
            <Form.Label>Timestamp</Form.Label>
            <Form.Control
              type='text'
              value={timestamp}
              onChange={e => setTimestamp(e.target.value)}
              placeholder='Enter timestamp...'
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Unit</Form.Label>
            <Form.Select value={unit} onChange={e => setUnit(e.target.value)}>
              <option value='seconds'>Seconds</option>
              <option value='milliseconds'>Milliseconds</option>
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Timezone</Form.Label>
            <Form.Select value={timezone} onChange={e => setTimezone(e.target.value)}>
              <option value='UTC'>UTC</option>
              <option value='America/New_York'>Eastern Time</option>
              <option value='America/Los_Angeles'>Pacific Time</option>
              <option value='Europe/London'>London</option>
              <option value='Asia/Tokyo'>Tokyo</option>
            </Form.Select>
          </Form.Group>
        </div>
      </ToolPanel>
      <ToolPanel title='Result' icon='bi-calendar-check'>
        {error && <Alert variant='danger'>{error}</Alert>}
        {result && (
          <Alert variant='success' className='mb-0'>
            <strong>Date:</strong> {result}
          </Alert>
        )}
        {!error && !result && (
          <p className='text-muted mb-0'>The converted date will appear here.</p>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
