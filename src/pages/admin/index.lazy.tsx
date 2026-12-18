import { createLazyFileRoute } from '@tanstack/react-router';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { Button, Container, Spinner } from 'react-bootstrap';

import { auth } from '../../helpers/firebase';

import { LoginForm } from './-components/LoginForm';
import { ResumeEditor } from './-components/ResumeEditor';

export const Route = createLazyFileRoute('/admin/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [user, setUser] = useState<User | null | 'loading'>('loading');

  useEffect(() => {
    document.title = 'Resume Admin';
    return onAuthStateChanged(auth, setUser);
  }, []);

  if (user === 'loading') {
    return (
      <div className='d-flex min-vh-100 align-items-center justify-content-center'>
        <Spinner animation='border' variant='primary' />
      </div>
    );
  }

  if (!user) {
    return (
      <Container className='py-5' style={{ maxWidth: '28rem' }}>
        <LoginForm />
      </Container>
    );
  }

  return (
    <Container className='py-4'>
      <div className='d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3'>
        <div>
          <h1 className='h4 mb-0'>Resume Admin</h1>
          <small className='text-muted'>{user.email}</small>
        </div>
        <div className='d-flex gap-2'>
          <a
            href='/#/resume'
            target='_blank'
            rel='noopener noreferrer'
            className='btn btn-outline-primary'
          >
            View resume
          </a>
          <Button variant='outline-secondary' onClick={() => signOut(auth)}>
            Sign out
          </Button>
        </div>
      </div>
      <ResumeEditor />
    </Container>
  );
}
