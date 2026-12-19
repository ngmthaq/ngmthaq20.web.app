import { createLazyFileRoute } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import { Row, Col, Form } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/meta-generator/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [image, setImage] = useState('');
  const [favicon, setFavicon] = useState('');
  const [siteName, setSiteName] = useState('');

  const generatedMeta = useMemo(() => {
    const metaTags = [
      `<title>${title}</title>`,
      `<link rel="icon" href="${favicon}" />`,
      `<meta charset="UTF-8" />`,
      `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`,
    ];

    if (title) {
      metaTags.push(`<meta property="og:title" content="${title}" />`);
      metaTags.push(`<meta name="twitter:title" content="${title}" />`);
    }
    if (description) {
      metaTags.push(`<meta property="og:description" content="${description}" />`);
      metaTags.push(`<meta name="twitter:description" content="${description}" />`);
      metaTags.push(`<meta name="description" content="${description}" />`);
    }
    if (url) {
      metaTags.push(`<meta property="og:url" content="${url}" />`);
    }
    if (image) {
      metaTags.push(`<meta property="og:image" content="${image}" />`);
      metaTags.push(`<meta name="twitter:image" content="${image}" />`);
    }
    if (siteName) {
      metaTags.push(`<meta property="og:site_name" content="${siteName}" />`);
    }
    metaTags.push(`<meta property="og:type" content="website" />`);
    metaTags.push(`<meta name="twitter:card" content="summary_large_image" />`);
    return metaTags.join('\n');
  }, [title, description, url, image, favicon, siteName]);

  return (
    <ToolPageLayout title='Meta Generator' icon='bi-tags'>
      <ToolPanel title='Meta Information' icon='bi-info-circle'>
        <Row xs={1} md={2} className='g-3'>
          <Col>
            <Form.Group>
              <Form.Label>Title</Form.Label>
              <Form.Control type='text' value={title} onChange={e => setTitle(e.target.value)} />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Site Name</Form.Label>
              <Form.Control
                type='text'
                value={siteName}
                onChange={e => setSiteName(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>URL</Form.Label>
              <Form.Control type='url' value={url} onChange={e => setUrl(e.target.value)} />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Image URL</Form.Label>
              <Form.Control type='url' value={image} onChange={e => setImage(e.target.value)} />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Favicon URL</Form.Label>
              <Form.Control type='url' value={favicon} onChange={e => setFavicon(e.target.value)} />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group>
              <Form.Label>Description</Form.Label>
              <Form.Control
                as='textarea'
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>
      </ToolPanel>
      <ToolPanel
        title='Generated Meta Tags'
        icon='bi-code-slash'
        actions={<CopyButton text={generatedMeta} />}
      >
        <Form.Control
          as='textarea'
          rows={10}
          className='tool-editor'
          value={generatedMeta}
          readOnly
          placeholder='Generated meta tags will appear here...'
        />
      </ToolPanel>
    </ToolPageLayout>
  );
}
