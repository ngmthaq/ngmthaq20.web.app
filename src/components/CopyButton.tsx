import { useEffect, useRef, useState } from 'react';
import { Button } from 'react-bootstrap';

import { copyToClipboard } from '../helpers/copy';

type CopyButtonProps = { text: string; label?: string };
type CopyState = 'idle' | 'copied' | 'failed';

export function CopyButton({ text, label = 'Copy' }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function show(next: CopyState) {
    setState(next);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setState('idle'), 1500);
  }

  function handleClick() {
    copyToClipboard(text).then(
      () => show('copied'),
      () => show('failed'),
    );
  }

  return (
    <Button variant='outline-secondary' size='sm' disabled={!text} onClick={handleClick}>
      {state === 'copied' ? (
        <>
          <i className='bi bi-check2 me-1' />
          Copied
        </>
      ) : state === 'failed' ? (
        'Copy failed'
      ) : (
        <>
          <i className='bi bi-clipboard me-1' />
          {label}
        </>
      )}
    </Button>
  );
}
