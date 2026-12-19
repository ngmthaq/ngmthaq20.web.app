import { createLazyFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/image-converter/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = useState('image/jpeg');
  const [quality, setQuality] = useState<number>(0.5);
  const [convertedUrl, setConvertedUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setConvertedUrl(null);
    }
  };

  const handleConvert = () => {
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        blob => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setConvertedUrl(url);
          }
        },
        format,
        quality,
      );
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <ToolPageLayout title='Image Converter' icon='bi-image'>
      <ToolPanel
        title='Upload & Options'
        icon='bi-upload'
        actions={
          <Button size='sm' onClick={handleConvert} disabled={!file}>
            Convert
          </Button>
        }
      >
        <Form.Control type='file' accept='image/*' onChange={handleFileChange} className='mb-2' />
        <div className='text-muted small mb-3'>
          Supported input formats: JPEG, PNG, WebP, GIF, BMP, TIFF (browser support may vary)
        </div>
        <div className='d-flex flex-wrap gap-3 align-items-end'>
          <Form.Group>
            <Form.Label>Select Format</Form.Label>
            <Form.Select value={format} onChange={e => setFormat(e.target.value)}>
              <option value='image/jpeg'>JPEG</option>
              <option value='image/png'>PNG</option>
              <option value='image/webp'>WebP</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className='flex-grow-1'>
            <Form.Label>Quality (0 - 1) — used for JPEG/WebP</Form.Label>
            <div className='d-flex align-items-center'>
              <Form.Range
                min='0'
                max='1'
                step='0.01'
                value={String(quality)}
                onChange={e => setQuality(Number((e.target as HTMLInputElement).value))}
              />
              <div className='ms-3' style={{ minWidth: 56, textAlign: 'right' }}>
                {quality.toFixed(2)}
              </div>
            </div>
          </Form.Group>
        </div>
      </ToolPanel>

      <ToolPanel title='Result' icon='bi-eye'>
        {convertedUrl ? (
          <>
            <img src={convertedUrl} alt='Converted' className='img-fluid mb-3 d-block' />
            <a
              href={convertedUrl}
              download={`converted.${format.split('/')[1]}`}
              className='btn btn-primary'
            >
              Download
            </a>
          </>
        ) : (
          <div className='text-muted'>No converted image yet. Upload and convert an image.</div>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
