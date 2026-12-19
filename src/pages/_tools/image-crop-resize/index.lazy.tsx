import { createLazyFileRoute } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import Cropper from 'react-easy-crop';
import type { Area, Point } from 'react-easy-crop';

import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/image-crop-resize/')({
  component: RouteComponent,
});

type OutputFormat = 'image/png' | 'image/jpeg' | 'image/webp';

type ResultInfo = {
  url: string;
  width: number;
  height: number;
  sizeKb: number;
  fileName: string;
};

const ASPECTS: { label: string; value: number | null }[] = [
  { label: 'Original', value: null },
  { label: '1:1', value: 1 },
  { label: '4:3', value: 4 / 3 },
  { label: '3:4', value: 3 / 4 },
  { label: '16:9', value: 16 / 9 },
  { label: '9:16', value: 9 / 16 },
];

const MAX_SIDE = 10000;
const FILE_ERROR = 'Please choose an image file.';
const SIZE_ERROR = 'Width and height must be whole numbers from 1 to 10000.';
const PROCESS_ERROR = 'Could not process this image.';

function supportsWebp(): boolean {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  return canvas.toDataURL('image/webp').startsWith('data:image/webp');
}

function getRotatedSize(
  width: number,
  height: number,
  rotation: number,
): { width: number; height: number } {
  const rad = (rotation * Math.PI) / 180;
  const cos = Math.abs(Math.cos(rad));
  const sin = Math.abs(Math.sin(rad));
  return {
    width: width * cos + height * sin,
    height: width * sin + height * cos,
  };
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(PROCESS_ERROR));
    img.src = url;
  });
}

function turnImage(image: HTMLImageElement, quarterTurns: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const odd = quarterTurns % 2 !== 0;
    const canvas = document.createElement('canvas');
    canvas.width = odd ? image.naturalHeight : image.naturalWidth;
    canvas.height = odd ? image.naturalWidth : image.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error(PROCESS_ERROR));
      return;
    }
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((quarterTurns * Math.PI) / 2);
    ctx.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error(PROCESS_ERROR));
    }, 'image/png');
  });
}

function renderImage(
  image: HTMLImageElement,
  crop: Area,
  rotation: number,
  outWidth: number,
  outHeight: number,
  format: OutputFormat,
  quality: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const rotated = getRotatedSize(image.naturalWidth, image.naturalHeight, rotation);
    const source = document.createElement('canvas');
    source.width = Math.round(rotated.width);
    source.height = Math.round(rotated.height);
    const sourceCtx = source.getContext('2d');
    if (!sourceCtx) {
      reject(new Error(PROCESS_ERROR));
      return;
    }
    sourceCtx.translate(source.width / 2, source.height / 2);
    sourceCtx.rotate((rotation * Math.PI) / 180);
    sourceCtx.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);

    const output = document.createElement('canvas');
    output.width = outWidth;
    output.height = outHeight;
    const outputCtx = output.getContext('2d');
    if (!outputCtx) {
      reject(new Error(PROCESS_ERROR));
      return;
    }
    if (format === 'image/jpeg') {
      outputCtx.fillStyle = '#ffffff';
      outputCtx.fillRect(0, 0, outWidth, outHeight);
    }
    outputCtx.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, outWidth, outHeight);
    output.toBlob(
      blob => {
        if (blob) resolve(blob);
        else reject(new Error(PROCESS_ERROR));
      },
      format,
      quality,
    );
  });
}

function isValidSide(value: string): boolean {
  if (!/^\d+$/.test(value)) return false;
  const n = Number(value);
  return n >= 1 && n <= MAX_SIDE;
}

function RouteComponent() {
  const webpSupported = useMemo(() => supportsWebp(), []);
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number } | null>(null);
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [quarterTurns, setQuarterTurns] = useState(0);
  const [turnedUrl, setTurnedUrl] = useState<string | null>(null);
  const [aspectIndex, setAspectIndex] = useState(0);
  const [croppedArea, setCroppedArea] = useState<Area | null>(null);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [keepRatio, setKeepRatio] = useState(true);
  const [format, setFormat] = useState<OutputFormat>('image/png');
  const [quality, setQuality] = useState(92);
  const [result, setResult] = useState<ResultInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!imageUrl) return;
    return () => URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  useEffect(() => {
    if (!turnedUrl) return;
    return () => URL.revokeObjectURL(turnedUrl);
  }, [turnedUrl]);

  useEffect(() => {
    if (!imageUrl || quarterTurns === 0) return;
    let cancelled = false;
    loadImage(imageUrl)
      .then(image => turnImage(image, quarterTurns))
      .then(blob => {
        if (!cancelled) setTurnedUrl(URL.createObjectURL(blob));
      })
      .catch(() => {
        if (!cancelled) setError(PROCESS_ERROR);
      });
    return () => {
      cancelled = true;
    };
  }, [imageUrl, quarterTurns]);

  const displayUrl = quarterTurns === 0 ? imageUrl : (turnedUrl ?? imageUrl);

  const resultUrl = result?.url ?? null;
  useEffect(() => {
    if (!resultUrl) return;
    return () => URL.revokeObjectURL(resultUrl);
  }, [resultUrl]);

  const aspectValue = ASPECTS[aspectIndex].value;
  const aspect = useMemo(() => {
    if (aspectValue !== null) return aspectValue;
    if (!naturalSize) return 1;
    const rotated = getRotatedSize(naturalSize.width, naturalSize.height, rotation);
    return rotated.width / rotated.height;
  }, [aspectValue, naturalSize, rotation]);

  const sizeValid = isValidSide(width) && isValidSide(height);
  const showSizeError = !!imageUrl && !sizeValid;
  const showQuality = format !== 'image/png';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setResult(null);
    if (!selected.type.startsWith('image/')) {
      setFile(null);
      setImageUrl(null);
      setTurnedUrl(null);
      setQuarterTurns(0);
      setNaturalSize(null);
      setCroppedArea(null);
      setError(FILE_ERROR);
      return;
    }
    setError(null);
    setFile(selected);
    setImageUrl(URL.createObjectURL(selected));
    setTurnedUrl(null);
    setQuarterTurns(0);
    setNaturalSize(null);
    setCroppedArea(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setAspectIndex(0);
  };

  const handleCropComplete = (_area: Area, areaPixels: Area) => {
    setCroppedArea(areaPixels);
    setWidth(String(Math.round(areaPixels.width)));
    setHeight(String(Math.round(areaPixels.height)));
  };

  const handleWidthChange = (value: string) => {
    setWidth(value);
    if (keepRatio && croppedArea && isValidSide(value)) {
      const next = Math.round((Number(value) * croppedArea.height) / croppedArea.width);
      setHeight(String(next));
    }
  };

  const handleHeightChange = (value: string) => {
    setHeight(value);
    if (keepRatio && croppedArea && isValidSide(value)) {
      const next = Math.round((Number(value) * croppedArea.width) / croppedArea.height);
      setWidth(String(next));
    }
  };

  const handleTurn = (delta: number) => {
    const next = (quarterTurns + delta + 4) % 4;
    setQuarterTurns(next);
    if (next === 0) setTurnedUrl(null);
    setCrop({ x: 0, y: 0 });
    setCroppedArea(null);
  };

  const handleReset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setQuarterTurns(0);
    setTurnedUrl(null);
  };

  const handleApply = async () => {
    if (!file || !displayUrl || !croppedArea || !sizeValid) return;
    setError(null);
    try {
      const image = await loadImage(displayUrl);
      const outWidth = Number(width);
      const outHeight = Number(height);
      const blob = await renderImage(
        image,
        croppedArea,
        rotation,
        outWidth,
        outHeight,
        format,
        quality / 100,
      );
      if (blob.type !== format) throw new Error(PROCESS_ERROR);
      const ext = format === 'image/jpeg' ? 'jpg' : format.split('/')[1];
      const baseName = file.name.replace(/\.[^.]+$/, '');
      setResult({
        url: URL.createObjectURL(blob),
        width: outWidth,
        height: outHeight,
        sizeKb: blob.size / 1024,
        fileName: `${baseName}-edited.${ext}`,
      });
    } catch {
      setResult(null);
      setError(PROCESS_ERROR);
    }
  };

  return (
    <ToolPageLayout title='Image Crop & Resize' icon='bi-crop'>
      <ToolPanel title='Image' icon='bi-image'>
        <Form.Control type='file' accept='image/*' onChange={handleFileChange} className='mb-3' />
        {error && <Alert variant='danger'>{error}</Alert>}
        {displayUrl ? (
          <div className='position-relative bg-dark rounded' style={{ height: 400 }}>
            <Cropper
              image={displayUrl}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={aspect}
              minZoom={1}
              maxZoom={3}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onRotationChange={setRotation}
              onCropComplete={handleCropComplete}
              onMediaLoaded={media =>
                setNaturalSize({ width: media.naturalWidth, height: media.naturalHeight })
              }
            />
          </div>
        ) : (
          <div className='text-muted'>Choose an image to start.</div>
        )}
      </ToolPanel>

      <ToolPanel
        title='Options'
        icon='bi-sliders'
        actions={
          <Button
            size='sm'
            onClick={handleApply}
            disabled={!imageUrl || !croppedArea || !sizeValid}
          >
            Apply
          </Button>
        }
      >
        {showSizeError && <Alert variant='danger'>{SIZE_ERROR}</Alert>}
        <div className='d-flex flex-wrap gap-3 mb-3'>
          <Form.Group>
            <Form.Label>Aspect ratio</Form.Label>
            <Form.Select
              value={aspectIndex}
              onChange={e => setAspectIndex(Number(e.target.value))}
              disabled={!imageUrl}
            >
              {ASPECTS.map((item, index) => (
                <option key={item.label} value={index}>
                  {item.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group className='flex-grow-1'>
            <Form.Label>Zoom ({zoom.toFixed(2)}x)</Form.Label>
            <Form.Range
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={e => setZoom(Number(e.target.value))}
              disabled={!imageUrl}
            />
          </Form.Group>
        </div>
        <Form.Group className='mb-3'>
          <Form.Label>Fine rotation ({rotation}°)</Form.Label>
          <Form.Range
            min={-180}
            max={180}
            step={1}
            value={rotation}
            onChange={e => setRotation(Number(e.target.value))}
            disabled={!imageUrl}
          />
          <div className='d-flex flex-wrap gap-2'>
            <Button
              size='sm'
              variant='outline-secondary'
              onClick={() => handleTurn(-1)}
              disabled={!imageUrl}
            >
              <i className='bi bi-arrow-counterclockwise me-1' />
              Rotate left 90°
            </Button>
            <Button
              size='sm'
              variant='outline-secondary'
              onClick={() => handleTurn(1)}
              disabled={!imageUrl}
            >
              <i className='bi bi-arrow-clockwise me-1' />
              Rotate right 90°
            </Button>
            <Button
              size='sm'
              variant='outline-secondary'
              onClick={handleReset}
              disabled={!imageUrl}
            >
              <i className='bi bi-arrow-repeat me-1' />
              Reset
            </Button>
            <span className='align-self-center text-muted small'>Turned {quarterTurns * 90}°</span>
          </div>
        </Form.Group>
        <div className='d-flex flex-wrap gap-3 align-items-end mb-3'>
          <Form.Group>
            <Form.Label>Width (px)</Form.Label>
            <Form.Control
              type='number'
              value={width}
              onChange={e => handleWidthChange(e.target.value)}
              disabled={!imageUrl}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Height (px)</Form.Label>
            <Form.Control
              type='number'
              value={height}
              onChange={e => handleHeightChange(e.target.value)}
              disabled={!imageUrl}
            />
          </Form.Group>
          <Form.Check
            type='checkbox'
            id='keep-aspect-ratio'
            label='Keep aspect ratio'
            checked={keepRatio}
            onChange={e => setKeepRatio(e.target.checked)}
            className='mb-2'
          />
        </div>
        <div className='d-flex flex-wrap gap-3 align-items-end'>
          <Form.Group>
            <Form.Label>Format</Form.Label>
            <Form.Select value={format} onChange={e => setFormat(e.target.value as OutputFormat)}>
              <option value='image/png'>PNG</option>
              <option value='image/jpeg'>JPEG</option>
              {webpSupported && <option value='image/webp'>WebP</option>}
            </Form.Select>
          </Form.Group>
          {showQuality && (
            <Form.Group className='flex-grow-1'>
              <Form.Label>Quality ({quality}%)</Form.Label>
              <Form.Range
                min={10}
                max={100}
                step={1}
                value={quality}
                onChange={e => setQuality(Number(e.target.value))}
              />
            </Form.Group>
          )}
        </div>
      </ToolPanel>

      {result && (
        <ToolPanel title='Result' icon='bi-eye'>
          <img src={result.url} alt='Edited' className='img-fluid mb-3 d-block' />
          <div className='text-muted small mb-3'>
            {result.width} × {result.height} px · {result.sizeKb.toFixed(1)} KB
          </div>
          <a href={result.url} download={result.fileName} className='btn btn-primary'>
            Download
          </a>
        </ToolPanel>
      )}
    </ToolPageLayout>
  );
}
