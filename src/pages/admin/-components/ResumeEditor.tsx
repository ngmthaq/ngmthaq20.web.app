import { FirebaseError } from 'firebase/app';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Badge, Button, Form, Spinner, Tab, Tabs } from 'react-bootstrap';

import { emptyResume, getResume, saveResume } from '../../../helpers/resume';
import type { ResumeInfo } from '../../../helpers/resume';

import { JsonTools } from './JsonTools';
import { ListEditor } from './ListEditor';

type StringKey =
  | 'jobTitle'
  | 'gender'
  | 'email'
  | 'phone'
  | 'name'
  | 'englishName'
  | 'github'
  | 'linkedin';

const PROFILE_FIELDS: { key: StringKey; label: string }[] = [
  { key: 'jobTitle', label: 'Job title' },
  { key: 'gender', label: 'Gender' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'name', label: 'Name' },
  { key: 'englishName', label: 'English name' },
  { key: 'github', label: 'GitHub' },
  { key: 'linkedin', label: 'LinkedIn' },
];

const toLines = (text: string): string[] => text.split('\n').filter(line => line.trim() !== '');

type LinesFieldProps = {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
};

function LinesField({ label, value, onChange }: LinesFieldProps) {
  const [text, setText] = useState(value.join('\n'));

  // Keep the raw text (blank lines, trailing newline) while typing; resync on outside changes.
  if (JSON.stringify(toLines(text)) !== JSON.stringify(value)) {
    setText(value.join('\n'));
  }

  return (
    <Form.Group className='mb-3'>
      <Form.Label>{label} (one item per line)</Form.Label>
      <Form.Control
        as='textarea'
        rows={4}
        value={text}
        onChange={e => {
          setText(e.target.value);
          onChange(toLines(e.target.value));
        }}
      />
    </Form.Group>
  );
}

type TextFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function TextField({ label, value, onChange }: TextFieldProps) {
  return (
    <Form.Group className='mb-3'>
      <Form.Label>{label}</Form.Label>
      <Form.Control value={value} onChange={e => onChange(e.target.value)} />
    </Form.Group>
  );
}

export function ResumeEditor() {
  const [data, setData] = useState<ResumeInfo | null>(null);
  const [saved, setSaved] = useState('');
  const [loadError, setLoadError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    setLoadError('');
    setData(null);
    getResume()
      .then(info => {
        const loaded = info ?? emptyResume();
        setData(loaded);
        setSaved(JSON.stringify(loaded));
      })
      .catch(e => setLoadError(e instanceof Error ? e.message : String(e)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loadError) {
    return (
      <Alert variant='danger'>
        Could not load the resume: {loadError}{' '}
        <Button size='sm' variant='outline-danger' onClick={load}>
          Retry
        </Button>
      </Alert>
    );
  }

  if (!data) {
    return (
      <div className='text-center py-5'>
        <Spinner animation='border' variant='primary' />
      </div>
    );
  }

  const changed = JSON.stringify(data) !== saved;

  const update = (patch: Partial<ResumeInfo>) => {
    setSuccess(false);
    setData({ ...data, ...patch });
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError('');
    setSuccess(false);
    try {
      await saveResume(data);
      setSaved(JSON.stringify(data));
      setSuccess(true);
    } catch (e) {
      setSaveError(
        e instanceof FirebaseError && e.code === 'permission-denied'
          ? 'This account is not an admin.'
          : `Save failed: ${e instanceof Error ? e.message : String(e)}`,
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className='sticky-top bg-body py-2 mb-3 border-bottom d-flex align-items-center gap-2'>
        <Button onClick={handleSave} disabled={saving || !changed}>
          Save
        </Button>
        {changed && (
          <Badge bg='warning' text='dark'>
            Unsaved changes
          </Badge>
        )}
      </div>
      {saveError && <Alert variant='danger'>{saveError}</Alert>}
      {success && <Alert variant='success'>Saved.</Alert>}
      <Tabs defaultActiveKey='profile' className='mb-3'>
        <Tab eventKey='profile' title='Profile'>
          {PROFILE_FIELDS.map(({ key, label }) => (
            <TextField
              key={key}
              label={label}
              value={data[key]}
              onChange={value => update({ [key]: value })}
            />
          ))}
        </Tab>
        <Tab eventKey='general' title='General'>
          <LinesField
            label='General information'
            value={data.generalInformations}
            onChange={generalInformations => update({ generalInformations })}
          />
        </Tab>
        <Tab eventKey='work' title='Work'>
          <ListEditor
            items={data.workExperiences}
            onChange={workExperiences => update({ workExperiences })}
            newItem={() => ({ company: '', duration: '', position: '' })}
            itemLabel={(item, index) => item.company || `Work ${index + 1}`}
            renderItem={(item, set) => (
              <>
                <TextField
                  label='Company'
                  value={item.company}
                  onChange={company => set({ ...item, company })}
                />
                <TextField
                  label='Duration'
                  value={item.duration}
                  onChange={duration => set({ ...item, duration })}
                />
                <TextField
                  label='Position'
                  value={item.position}
                  onChange={position => set({ ...item, position })}
                />
              </>
            )}
          />
        </Tab>
        <Tab eventKey='projects' title='Projects'>
          <ListEditor
            items={data.projects}
            onChange={projects => update({ projects })}
            newItem={() => ({
              name: '',
              role: '',
              company: '',
              duration: '',
              description: [],
              keyFeatures: [],
              technologies: [],
            })}
            itemLabel={(item, index) => item.name || `Project ${index + 1}`}
            renderItem={(item, set) => (
              <>
                <TextField
                  label='Name'
                  value={item.name}
                  onChange={name => set({ ...item, name })}
                />
                <TextField
                  label='Role'
                  value={item.role}
                  onChange={role => set({ ...item, role })}
                />
                <TextField
                  label='Company'
                  value={item.company}
                  onChange={company => set({ ...item, company })}
                />
                <TextField
                  label='Duration'
                  value={item.duration}
                  onChange={duration => set({ ...item, duration })}
                />
                <LinesField
                  label='Description'
                  value={item.description}
                  onChange={description => set({ ...item, description })}
                />
                <LinesField
                  label='Key features'
                  value={item.keyFeatures}
                  onChange={keyFeatures => set({ ...item, keyFeatures })}
                />
                <LinesField
                  label='Technologies'
                  value={item.technologies}
                  onChange={technologies => set({ ...item, technologies })}
                />
              </>
            )}
          />
        </Tab>
        <Tab eventKey='awards' title='Awards'>
          <ListEditor
            items={data.awardsAndCertificates}
            onChange={awardsAndCertificates => update({ awardsAndCertificates })}
            newItem={() => ({ title: '', issuer: '', date: '' })}
            itemLabel={(item, index) => item.title || `Award ${index + 1}`}
            renderItem={(item, set) => (
              <>
                <TextField
                  label='Title'
                  value={item.title}
                  onChange={title => set({ ...item, title })}
                />
                <TextField
                  label='Issuer'
                  value={item.issuer}
                  onChange={issuer => set({ ...item, issuer })}
                />
                <TextField
                  label='Date'
                  value={item.date}
                  onChange={date => set({ ...item, date })}
                />
              </>
            )}
          />
        </Tab>
        <Tab eventKey='education' title='Education'>
          <ListEditor
            items={data.educations}
            onChange={educations => update({ educations })}
            newItem={() => ({ school: '', duration: '', degree: '', descriptions: [] })}
            itemLabel={(item, index) => item.school || `Education ${index + 1}`}
            renderItem={(item, set) => (
              <>
                <TextField
                  label='School'
                  value={item.school}
                  onChange={school => set({ ...item, school })}
                />
                <TextField
                  label='Duration'
                  value={item.duration}
                  onChange={duration => set({ ...item, duration })}
                />
                <TextField
                  label='Degree'
                  value={item.degree}
                  onChange={degree => set({ ...item, degree })}
                />
                <LinesField
                  label='Descriptions'
                  value={item.descriptions}
                  onChange={descriptions => set({ ...item, descriptions })}
                />
              </>
            )}
          />
        </Tab>
        <Tab eventKey='json' title='Import / Export'>
          <JsonTools value={data} onImport={info => update(info)} />
        </Tab>
      </Tabs>
    </div>
  );
}
