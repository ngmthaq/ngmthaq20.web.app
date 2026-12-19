import { Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Nav, Navbar, Offcanvas } from 'react-bootstrap';

import { ToolSidebar } from './ToolSidebar';

type AppShellProps = { children: React.ReactNode };

export function AppShell({ children }: AppShellProps) {
  const [showNav, setShowNav] = useState(false);
  const open = () => setShowNav(true);
  const close = () => setShowNav(false);

  return (
    <div className='d-flex flex-column vh-100'>
      <Navbar sticky='top' bg='white' className='border-bottom shadow-sm px-3'>
        <button
          type='button'
          className='btn btn-outline-secondary btn-sm me-2 d-lg-none'
          onClick={open}
          aria-label='Open tools menu'
        >
          <i className='bi bi-list' />
        </button>
        <Navbar.Brand as={Link} to='/' className='d-flex align-items-center gap-2 fw-bold'>
          <i className='bi bi-tools text-primary' />
          DevTools by ngmthaq
        </Navbar.Brand>
        <Nav className='ms-auto'>
          <a
            href='/#/resume'
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-outline-primary btn-sm'
            aria-label='My Resume'
            title='My Resume'
          >
            <i className='bi bi-file-person me-sm-1' />
            <span className='d-none d-sm-inline'>My Resume</span>
          </a>
        </Nav>
      </Navbar>

      <div className='d-flex flex-grow-1 overflow-hidden'>
        <Offcanvas
          show={showNav}
          onHide={close}
          responsive='lg'
          className='tool-sidebar border-end'
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Tools</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className='p-0 d-flex flex-column'>
            <ToolSidebar onNavigate={close} onRequestOpen={open} />
          </Offcanvas.Body>
        </Offcanvas>

        <main className='flex-grow-1 overflow-auto'>{children}</main>
      </div>
    </div>
  );
}
