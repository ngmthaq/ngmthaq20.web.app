import { createLazyFileRoute } from '@tanstack/react-router';
import { useState, useMemo } from 'react';
import { Row, Col, Form, Alert } from 'react-bootstrap';

import { CopyButton } from '../../../components/CopyButton';
import { ToolPageLayout } from '../../../components/ToolPageLayout';
import { ToolPanel } from '../../../components/ToolPanel';

export const Route = createLazyFileRoute('/_tools/npm-script/')({
  component: RouteComponent,
});

function RouteComponent() {
  const [packageJson, setPackageJson] = useState('');

  const parseResult = useMemo(() => {
    if (!packageJson.trim()) {
      return {
        commands: {
          npm: '',
          devNpm: '',
          yarn: '',
          devYarn: '',
          pnpm: '',
          devPnpm: '',
        },
        error: '',
      };
    }

    try {
      const parsed = JSON.parse(packageJson);

      const dependencies = parsed.dependencies
        ? Object.entries(parsed.dependencies).map(([name, version]) => `${name}@${version}`)
        : [];

      const devDependencies = parsed.devDependencies
        ? Object.entries(parsed.devDependencies).map(([name, version]) => `${name}@${version}`)
        : [];

      const npmCommand =
        dependencies.length > 0
          ? `npm install ${dependencies.join(' ')}`
          : '# No dependencies found';

      const devNpmCommand =
        devDependencies.length > 0
          ? `npm install --save-dev ${devDependencies.join(' ')}`
          : '# No devDependencies found';

      const yarnCommand =
        dependencies.length > 0 ? `yarn add ${dependencies.join(' ')}` : '# No dependencies found';

      const devYarnCommand =
        devDependencies.length > 0
          ? `yarn add --dev ${devDependencies.join(' ')}`
          : '# No devDependencies found';

      const pnpmCommand =
        dependencies.length > 0 ? `pnpm add ${dependencies.join(' ')}` : '# No dependencies found';

      const devPnpmCommand =
        devDependencies.length > 0
          ? `pnpm add -D ${devDependencies.join(' ')}`
          : '# No devDependencies found';

      return {
        commands: {
          npm: npmCommand,
          devNpm: devNpmCommand,
          yarn: yarnCommand,
          devYarn: devYarnCommand,
          pnpm: pnpmCommand,
          devPnpm: devPnpmCommand,
        },
        error: '',
      };
    } catch (e) {
      return {
        commands: {
          npm: '# No dependencies found',
          devNpm: '# No dependencies found',
          yarn: '# No dependencies found',
          devYarn: '# No dependencies found',
          pnpm: '# No dependencies found',
          devPnpm: '# No dependencies found',
        },
        error: `Invalid JSON format: ${(e as Error).message}`,
      };
    }
  }, [packageJson]);

  const commands = parseResult.commands;

  const handlePackageJsonChange = (value: string) => {
    setPackageJson(value);
  };

  const blocks = [
    { label: 'NPM (dependencies)', text: commands.npm || '' },
    { label: 'NPM (devDependencies)', text: commands.devNpm || '' },
    { label: 'Yarn (dependencies)', text: commands.yarn || '' },
    { label: 'Yarn (devDependencies)', text: commands.devYarn || '' },
    { label: 'PNPM (dependencies)', text: commands.pnpm || '' },
    { label: 'PNPM (devDependencies)', text: commands.devPnpm || '' },
  ];

  return (
    <ToolPageLayout title='NPM Script Generator' icon='bi-box-seam'>
      <ToolPanel title='Package.json Input' icon='bi-file-code'>
        <Form.Control
          as='textarea'
          rows={10}
          className='tool-editor'
          value={packageJson}
          onChange={e => handlePackageJsonChange(e.target.value)}
          placeholder='Paste your package.json content here...'
        />
      </ToolPanel>
      <ToolPanel title='Install Commands' icon='bi-terminal'>
        {parseResult.error && <Alert variant='danger'>{parseResult.error}</Alert>}
        {!parseResult.error && (
          <Row xs={1} md={2} className='g-3'>
            {blocks.map(block => (
              <Col key={block.label}>
                <div className='d-flex justify-content-between align-items-center mb-1'>
                  <Form.Label className='mb-0'>{block.label}</Form.Label>
                  <CopyButton text={block.text} />
                </div>
                <Form.Control
                  as='textarea'
                  rows={2}
                  value={block.text}
                  readOnly
                  className='font-monospace'
                />
              </Col>
            ))}
          </Row>
        )}
      </ToolPanel>
    </ToolPageLayout>
  );
}
