import { Card } from 'react-bootstrap';

type ToolPanelProps = {
  title: string;
  icon?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  bodyClassName?: string;
};

export function ToolPanel({ title, icon, actions, children, bodyClassName }: ToolPanelProps) {
  return (
    <Card className='mb-3 shadow-sm border-0 rounded-3'>
      <Card.Header className='bg-body d-flex align-items-center gap-2 py-2'>
        {icon && <i className={`bi ${icon} text-primary`} />}
        <span className='small fw-semibold text-uppercase text-muted'>{title}</span>
        <div className='ms-auto d-flex gap-2'>{actions}</div>
      </Card.Header>
      <Card.Body className={bodyClassName}>{children}</Card.Body>
    </Card>
  );
}
