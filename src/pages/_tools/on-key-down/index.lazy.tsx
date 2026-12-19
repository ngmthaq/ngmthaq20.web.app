import { createLazyFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Form } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/on-key-down/')({
  component: RouteComponent,
});

type KeyEventInfo = {
  key: string;
  code: string;
  altKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  metaKey: boolean;
};

function RouteComponent() {
  const [keyEvent, setKeyEvent] = useState<KeyEventInfo | null>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    setKeyEvent({
      key: e.key,
      code: e.code,
      altKey: e.altKey,
      ctrlKey: e.ctrlKey,
      shiftKey: e.shiftKey,
      metaKey: e.metaKey,
    });
  };

  return (
    <ToolPageLayout title='On Key Down' icon='bi-keyboard'>
      <ToolPanel title='Key Input' icon='bi-input-cursor'>
        <Form.Control
          as='textarea'
          rows={6}
          onKeyDown={handleKeyDown}
          placeholder='Type here to see key events...'
        />
      </ToolPanel>
      <ToolPanel title='Key Event Info' icon='bi-info-circle'>
        <pre className='code-output mb-0'>
          {keyEvent
            ? JSON.stringify(keyEvent, null, 2)
            : 'Press any key in the input box to see event info here.'}
        </pre>
      </ToolPanel>
    </ToolPageLayout>
  );
}
