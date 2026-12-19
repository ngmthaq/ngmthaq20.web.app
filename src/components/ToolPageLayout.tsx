import { Container } from 'react-bootstrap';

type ToolPageLayoutProps = {
  title: string;
  icon: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
};

export function ToolPageLayout({ title, icon, actions, children }: ToolPageLayoutProps) {
  return (
    <Container fluid className='py-3 px-3 px-lg-4'>
      <div className='d-flex align-items-center gap-2 border-bottom pb-2 mb-3'>
        <i className={`bi ${icon} fs-4 text-primary`} />
        <h1 className='h5 mb-0 fw-semibold'>{title}</h1>
        <div className='ms-auto'>{actions}</div>
      </div>
      {children}
    </Container>
  );
}
