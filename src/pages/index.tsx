import { createFileRoute, Link } from '@tanstack/react-router';
import { Card, Col, Container, Row } from 'react-bootstrap';

import { AppShell } from '../components/AppShell';
import { TOOL_CATEGORIES, TOOLS } from '../helpers/tools';
import { MY_WEBSITES } from '../helpers/websites';

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AppShell>
      <Container fluid className='py-4 px-3 px-lg-4'>
        <h1 className='h4 fw-bold mb-4'>All tools</h1>

        {TOOL_CATEGORIES.map(category => (
          <section key={category} className='mb-4'>
            <h2 className='h6 text-uppercase text-muted mb-3'>{category}</h2>
            <Row>
              {TOOLS.filter(tool => tool.category === category).map(tool => (
                <Col key={tool.path} xs={12} sm={6} md={4} xl={3} className='mb-4'>
                  <Card className='tool-card h-100 shadow-sm border-0 rounded-3'>
                    <Link
                      to={tool.path}
                      className='text-decoration-none h-100 d-flex flex-column align-items-center justify-content-center p-4 text-dark'
                    >
                      <i className={`bi ${tool.icon} fs-1 text-primary mb-3`} />
                      <span className='text-center fw-medium'>{tool.name}</span>
                    </Link>
                  </Card>
                </Col>
              ))}
            </Row>
          </section>
        ))}

        <section className='mb-4'>
          <h2 className='h6 text-uppercase text-muted mb-3'>My websites</h2>
          <Row>
            {MY_WEBSITES.map(site => (
              <Col key={site.url} xs={12} sm={6} md={4} xl={3} className='mb-4'>
                <Card className='tool-card h-100 shadow-sm border-0 rounded-3'>
                  <a
                    href={site.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-decoration-none h-100 d-flex flex-column align-items-center justify-content-center p-4 text-dark'
                  >
                    <i className={`bi ${site.icon} fs-1 text-primary mb-3`} />
                    <span className='text-center fw-medium'>
                      {site.name}
                      <i className='bi bi-box-arrow-up-right ms-1 small' />
                    </span>
                  </a>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      </Container>
    </AppShell>
  );
}
