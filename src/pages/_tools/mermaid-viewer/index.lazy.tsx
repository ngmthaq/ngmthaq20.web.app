import { createLazyFileRoute } from '@tanstack/react-router';
import MarkdownPreview from '@uiw/react-markdown-preview';
import mermaid from 'mermaid';
import { useState, useRef, useEffect, Fragment } from 'react';
import { Form } from 'react-bootstrap';
import { getCodeString } from 'rehype-rewrite';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';
import { useDebouncedValue } from '../../../hooks/useDebouncedValue';

export const Route = createLazyFileRoute('/_tools/mermaid-viewer/')({
  component: RouteComponent,
});

const randomid = () => parseInt(String(Math.random() * 1e15), 10).toString(36);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Code(props: any) {
  const { children, className = '' } = props;
  const [demoid] = useState(() => `dome${randomid()}`);
  const container = useRef<HTMLElement | null>(null);
  const isMermaid = className && /^language-mermaid/.test(String(className).toLowerCase());
  let code = '';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (props.node && (props.node as any).children) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    code = getCodeString((props.node as any).children);
  } else {
    code = (Array.isArray(children) ? children[0] : children) || '';
  }

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!mounted) return;
      if (container.current && isMermaid) {
        try {
          const str = await mermaid.render(demoid, code);
          if (container.current) container.current.innerHTML = str.svg;
        } catch (error) {
          if (container.current) container.current.innerHTML = String(error);
        }
      }
    })();
    return () => {
      mounted = false;
    };
    // intentionally depend on these
  }, [container, isMermaid, code, demoid]);

  if (isMermaid) {
    return (
      <Fragment>
        <code id={demoid} style={{ display: 'none' }} />
        <code ref={container} data-name='mermaid' />
      </Fragment>
    );
  }
  return <code>{children}</code>;
}

const sample = `The following are some examples of diagrams that can be made using Mermaid.

\n\`\`\`mermaid
graph TD
A[Hard] -->|Text| B(Round)
B --> C{Decision}
C -->|One| D[Result 1]
C -->|Two| E[Result 2]
\`\`\`

\n\`\`\`mermaid
sequenceDiagram
Alice->>John: Hello John, how are you?
loop Healthcheck
    John->>John: Fight against hypochondria
end
Note right of John: Rational thoughts!
John-->>Alice: Great!
John->>Bob: How about you?
Bob-->>John: Jolly good!
\`\`\`
`;

function RouteComponent() {
  const [markdown, setMarkdown] = useState(sample);
  const debouncedMarkdown = useDebouncedValue(markdown, 500);

  return (
    <ToolPageLayout title='Mermaid Viewer' icon='bi-diagram-3'>
      <ToolPanel title='Markdown / Mermaid Input' icon='bi-pencil'>
        <Form.Control
          as='textarea'
          rows={10}
          className='tool-editor'
          value={markdown}
          onChange={e => setMarkdown(e.target.value)}
          placeholder='Enter markdown with ```mermaid code blocks...'
        />
      </ToolPanel>
      <ToolPanel title='Rendered Output' icon='bi-eye'>
        <div className='tool-output bg-light border rounded-3 p-3'>
          {debouncedMarkdown ? (
            <MarkdownPreview
              source={debouncedMarkdown}
              components={{ code: Code }}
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
