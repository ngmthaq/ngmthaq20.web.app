import { createLazyFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/text-generator/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [type, setType] = useState('lorem');
  const [count, setCount] = useState(1);
  const [unit, setUnit] = useState('paragraphs');
  const [generatedText, setGeneratedText] = useState('');

  const loremWords = [
    'lorem',
    'ipsum',
    'dolor',
    'sit',
    'amet',
    'consectetur',
    'adipiscing',
    'elit',
    'sed',
    'do',
    'eiusmod',
    'tempor',
    'incididunt',
    'ut',
    'labore',
    'et',
    'dolore',
    'magna',
    'aliqua',
    'ut',
    'enim',
    'ad',
    'minim',
    'veniam',
    'quis',
    'nostrud',
    'exercitation',
    'ullamco',
    'laboris',
    'nisi',
    'ut',
    'aliquip',
    'ex',
    'ea',
    'commodo',
    'consequat',
    'duis',
    'aute',
    'irure',
    'dolor',
    'in',
    'reprehenderit',
    'in',
    'voluptate',
    'velit',
    'esse',
    'cillum',
    'dolore',
    'eu',
    'fugiat',
    'nulla',
    'pariatur',
    'excepteur',
    'sint',
    'occaecat',
    'cupidatat',
    'non',
    'proident',
    'sunt',
    'in',
    'culpa',
    'qui',
    'officia',
    'deserunt',
    'mollit',
    'anim',
    'id',
    'est',
    'laborum',
  ];

  const generateLorem = (numParagraphs: number) => {
    const paragraphs = [];
    for (let i = 0; i < numParagraphs; i++) {
      const sentenceCount = Math.floor(Math.random() * 5) + 3;
      const sentences = [];
      for (let j = 0; j < sentenceCount; j++) {
        const wordCount = Math.floor(Math.random() * 10) + 5;
        const words = [];
        for (let k = 0; k < wordCount; k++) {
          words.push(loremWords[Math.floor(Math.random() * loremWords.length)]);
        }
        sentences.push(words.join(' ').charAt(0).toUpperCase() + words.join(' ').slice(1) + '.');
      }
      paragraphs.push(sentences.join(' '));
    }
    return paragraphs.join('\n\n');
  };

  const generateNumbers = (num: number) => {
    return Array.from({ length: num }, (_, i) => (i + 1).toString()).join('\n');
  };

  const handleGenerate = () => {
    let text = '';
    if (type === 'lorem') {
      if (unit === 'paragraphs') {
        text = generateLorem(count);
      } else if (unit === 'words') {
        text = loremWords.slice(0, count).join(' ');
      } else if (unit === 'sentences') {
        const sentences = [];
        for (let i = 0; i < count; i++) {
          const wordCount = Math.floor(Math.random() * 10) + 5;
          const words = loremWords.slice(0, wordCount);
          sentences.push(words.join(' ').charAt(0).toUpperCase() + words.join(' ').slice(1) + '.');
        }
        text = sentences.join(' ');
      }
    } else if (type === 'numbers') {
      text = generateNumbers(count);
    }
    setGeneratedText(text);
  };

  return (
    <ToolPageLayout title='Text Generator' icon='bi-shuffle'>
      <ToolPanel
        title='Options'
        icon='bi-sliders'
        actions={
          <Button size='sm' onClick={handleGenerate}>
            Generate
          </Button>
        }
      >
        <div className='d-flex flex-wrap gap-3 align-items-end'>
          <Form.Group>
            <Form.Label>Type</Form.Label>
            <Form.Select value={type} onChange={e => setType(e.target.value)}>
              <option value='lorem'>Lorem Ipsum</option>
              <option value='numbers'>Numbers</option>
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Count</Form.Label>
            <Form.Control
              type='number'
              min='1'
              value={count}
              onChange={e => setCount(parseInt(e.target.value) || 1)}
            />
          </Form.Group>
          {type === 'lorem' && (
            <Form.Group>
              <Form.Label>Unit</Form.Label>
              <Form.Select value={unit} onChange={e => setUnit(e.target.value)}>
                <option value='paragraphs'>Paragraphs</option>
                <option value='sentences'>Sentences</option>
                <option value='words'>Words</option>
              </Form.Select>
            </Form.Group>
          )}
        </div>
      </ToolPanel>
      <ToolPanel
        title='Generated Text'
        icon='bi-file-text'
        actions={<CopyButton text={generatedText} />}
      >
        <Form.Control
          as='textarea'
          rows={10}
          value={generatedText}
          readOnly
          placeholder='Generated text will appear here...'
        />
      </ToolPanel>
    </ToolPageLayout>
  );
}
