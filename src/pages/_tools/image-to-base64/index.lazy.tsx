import { createLazyFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/image-to-base64/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [rawBase64, setRawBase64] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setDataUrl(null);
    setRawBase64(null);
    const f = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    setFile(f);
  };

  const handleConvert = () => {
    setError(null);
    setDataUrl(null);
    setRawBase64(null);
    if (!file) {
      setError('No file selected');
      return;
    }
    if (!file.type || !file.type.startsWith('image/')) {
      setError('Selected file is not an image');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string | null;
      if (!result) {
        setError('Failed to read file');
        return;
      }
      // result is a data URL like data:image/png;base64,....
      setDataUrl(result);
      const parts = result.split(',');
      if (parts.length > 1) setRawBase64(parts[1]);
    };
    reader.onerror = () => setError('Error reading file');
    reader.readAsDataURL(file);
  };

  return (
    <ToolPageLayout title='Image to Base64' icon='bi-image-fill'>
      <ToolPanel
        title='Upload Image'
        icon='bi-upload'
        actions={
          <Button size='sm' onClick={handleConvert} disabled={!file}>
            Convert to Base64
          </Button>
        }
      >
        {error && <Alert variant='danger'>{error}</Alert>}
        <Form.Control type='file' accept='image/*' onChange={handleFileChange} className='mb-2' />
        <div className='text-muted small'>
          Select an image (PNG, JPEG, GIF, WebP, etc.). The file will be converted to a base64 data
          URL.
        </div>
        {dataUrl && (
          <div className='mt-3 text-center'>
            <img src={dataUrl} alt='Preview' className='img-fluid' style={{ maxHeight: '20vh' }} />
          </div>
        )}
      </ToolPanel>

      <ToolPanel title='Data URL' icon='bi-code' actions={<CopyButton text={dataUrl || ''} />}>
        {dataUrl ? (
          <Form.Control as='textarea' rows={6} className='tool-editor' value={dataUrl} readOnly />
        ) : (
          <div className='text-muted'>No result yet. Upload an image and click Convert.</div>
        )}
      </ToolPanel>

      <ToolPanel title='Raw Base64' icon='bi-code' actions={<CopyButton text={rawBase64 || ''} />}>
        {rawBase64 ? (
          <Form.Control as='textarea' rows={6} className='tool-editor' value={rawBase64} readOnly />
        ) : (
          <div className='text-muted'>No result yet.</div>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
