import type { ReactNode } from 'react';
import { Button, Card } from 'react-bootstrap';

type ListEditorProps<T> = {
  items: T[];
  onChange: (items: T[]) => void;
  newItem: () => T;
  renderItem: (item: T, update: (item: T) => void) => ReactNode;
  itemLabel: (item: T, index: number) => string;
};

export function ListEditor<T>({
  items,
  onChange,
  newItem,
  renderItem,
  itemLabel,
}: ListEditorProps<T>) {
  const move = (from: number, to: number) => {
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
  };

  return (
    <div>
      {items.map((item, index) => (
        <Card key={index} className='mb-3'>
          <Card.Header className='d-flex align-items-center justify-content-between gap-2'>
            <span className='fw-semibold text-truncate'>{itemLabel(item, index)}</span>
            <div className='d-flex gap-1'>
              <Button
                size='sm'
                variant='outline-secondary'
                disabled={index === 0}
                onClick={() => move(index, index - 1)}
              >
                ↑
              </Button>
              <Button
                size='sm'
                variant='outline-secondary'
                disabled={index === items.length - 1}
                onClick={() => move(index, index + 1)}
              >
                ↓
              </Button>
              <Button
                size='sm'
                variant='outline-danger'
                onClick={() => onChange(items.filter((_, i) => i !== index))}
              >
                ✕
              </Button>
            </div>
          </Card.Header>
          <Card.Body>
            {renderItem(item, updated =>
              onChange(items.map((v, i) => (i === index ? updated : v))),
            )}
          </Card.Body>
        </Card>
      ))}
      {items.length === 0 && <p className='text-muted'>No items yet.</p>}
      <Button variant='outline-primary' onClick={() => onChange([...items, newItem()])}>
        Add
      </Button>
    </div>
  );
}
