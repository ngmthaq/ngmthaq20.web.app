import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Form } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/string-converter/')({
  component: RouteComponent,
});

function convertString(input: string, conversion: string): string {
  switch (conversion) {
    case 'uppercase':
      return input.toUpperCase();
    case 'lowercase':
      return input.toLowerCase();
    case 'titlecase':
      return input.replace(
        /\w\S*/g,
        txt => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase(),
      );
    case 'camelcase':
      return input
        .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
          index === 0 ? word.toLowerCase() : word.toUpperCase(),
        )
        .replace(/\s+/g, '');
    case 'snakecase':
      return input
        .replace(/\W+/g, ' ')
        .split(/ |\B(?=[A-Z])/)
        .map(word => word.toLowerCase())
        .join('_');
    case 'reverse':
      return input.split('').reverse().join('');
    default:
      return input;
  }
}

function RouteComponent() {
  const [input, setInput] = useState('');
  const [conversion, setConversion] = useState('uppercase');
  const output = useMemo(() => convertString(input, conversion), [input, conversion]);

  return (
    <ToolPageLayout title='String Converter' icon='bi-fonts'>
      <ToolPanel title='Input' icon='bi-pencil'>
        <div className='d-flex flex-wrap gap-3 align-items-end mb-3'>
          <Form.Group>
            <Form.Label>Conversion Type</Form.Label>
            <Form.Select value={conversion} onChange={e => setConversion(e.target.value)}>
              <option value='uppercase'>Uppercase</option>
              <option value='lowercase'>Lowercase</option>
              <option value='titlecase'>Title Case</option>
              <option value='camelcase'>Camel Case</option>
              <option value='snakecase'>Snake Case</option>
              <option value='reverse'>Reverse</option>
            </Form.Select>
          </Form.Group>
        </div>
        <Form.Control
          as='textarea'
          rows={8}
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Enter text to convert...'
        />
      </ToolPanel>
      <ToolPanel title='Output' icon='bi-type' actions={<CopyButton text={output} />}>
        <Form.Control
          as='textarea'
          rows={8}
          value={output}
          readOnly
          placeholder='Converted text will appear here...'
        />
      </ToolPanel>
    </ToolPageLayout>
  );
}
