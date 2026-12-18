import { FirebaseError } from 'firebase/app';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, Card, Form } from 'react-bootstrap';

import { auth } from '../../../helpers/firebase';

const getMessage = (error: unknown): string => {
  if (error instanceof FirebaseError) {
    if (
      ['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'].includes(error.code)
    ) {
      return 'Wrong email or password.';
    }
    if (error.code === 'auth/too-many-requests') {
      return 'Too many tries. Please wait and try again.';
    }
  }
  return `Sign in failed: ${error instanceof Error ? error.message : String(error)}`;
};

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(getMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className='shadow-sm border-0 rounded-3'>
      <Card.Body>
        <Card.Title className='mb-3'>Resume Admin</Card.Title>
        {error && <Alert variant='danger'>{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className='mb-3'>
            <Form.Label>Email</Form.Label>
            <Form.Control
              type='email'
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete='username'
              required
            />
          </Form.Group>
          <Form.Group className='mb-3'>
            <Form.Label>Password</Form.Label>
            <Form.Control
              type='password'
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete='current-password'
              required
            />
          </Form.Group>
          <Button type='submit' disabled={busy}>
            Sign in
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
