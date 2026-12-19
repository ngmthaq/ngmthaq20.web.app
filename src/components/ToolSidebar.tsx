import { Link, useNavigate } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { Form } from 'react-bootstrap';

import { TOOL_CATEGORIES, TOOLS } from '../helpers/tools';

type ToolSidebarProps = { onNavigate?: () => void; onRequestOpen?: () => void };

export function ToolSidebar({ onNavigate, onRequestOpen }: ToolSidebarProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showQR, setShowQR] = useState(false);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const qrRef = useRef<HTMLDivElement | null>(null);

  const needle = query.trim().toLowerCase();
  const filtered = TOOLS.filter(tool => tool.name.toLowerCase().includes(needle));

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onRequestOpen?.();
        searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onRequestOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (qrRef.current && !qrRef.current.contains(e.target as Node)) {
        setShowQR(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== 'Enter' || filtered.length === 0) return;
    navigate({ to: filtered[0].path });
    setQuery('');
    onNavigate?.();
  }

  return (
    <div className='d-flex flex-column flex-grow-1 overflow-hidden'>
      <div className='p-2 border-bottom bg-body'>
        <Form.Control
          ref={searchRef}
          size='sm'
          type='search'
          placeholder='Search tools (Ctrl+K)'
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleSearchKeyDown}
        />
      </div>

      <nav className='flex-grow-1 overflow-auto p-2'>
        {filtered.length === 0 && <div className='small text-muted px-2'>No tools found</div>}
        {TOOL_CATEGORIES.map(category => {
          const items = filtered.filter(tool => tool.category === category);
          if (items.length === 0) return null;
          return (
            <div key={category} className='mb-3'>
              <div className='small fw-semibold text-uppercase text-muted px-2 mb-1'>
                {category}
              </div>
              {items.map(tool => (
                <Link
                  key={tool.path}
                  to={tool.path}
                  activeProps={{ className: 'active' }}
                  onClick={onNavigate}
                  className='d-flex align-items-center gap-2 px-2 py-1 rounded small text-body text-decoration-none'
                >
                  <i className={`bi ${tool.icon}`} />
                  {tool.name}
                </Link>
              ))}
            </div>
          );
        })}
      </nav>

      <div className='border-top p-2 d-flex flex-column align-items-center gap-2'>
        <div style={{ position: 'relative', display: 'inline-block' }} ref={qrRef}>
          <button
            type='button'
            className='btn btn-outline-secondary btn-sm'
            onClick={() => setShowQR(s => !s)}
            aria-expanded={showQR}
          >
            <i className='bi bi-qr-code me-1' /> Donate
          </button>
          {showQR && (
            <div
              role='dialog'
              aria-label='Donate QR code'
              style={{
                position: 'absolute',
                bottom: 'calc(100% + 8px)',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'white',
                borderRadius: 8,
                boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
                overflow: 'hidden',
                zIndex: 1000,
                width: 200,
              }}
            >
              <img src='/qr-code.png' alt='Donate QR code' className='img-fluid' />
            </div>
          )}
        </div>
        <small className='text-muted'>
          &copy; {new Date().getFullYear()} ngmthaq. All rights reserved.
        </small>
      </div>
    </div>
  );
}
