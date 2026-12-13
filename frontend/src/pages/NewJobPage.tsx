import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createJob } from '../api';

const MATERIALS = [
  { name: 'Quartz', note: 'Low maintenance · most popular', price: '$78 / sq ft', swatch: 'quartz' },
  { name: 'Granite', note: 'Natural stone · heat resistant', price: '$62 / sq ft', swatch: 'granite' },
  { name: 'Marble', note: 'Classic veining · premium finish', price: '$96 / sq ft', swatch: 'marble' },
];

export function NewJobPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [customerName, setCustomerName] = useState('');
  const [material, setMaterial] = useState(MATERIALS[0].name);
  const save = useMutation({ mutationFn: createJob, onSuccess: (job) => { queryClient.invalidateQueries({ queryKey: ['jobs'] }); navigate(`/jobs/${job.id}`); } });
  const handleSubmit = (event: FormEvent) => { event.preventDefault(); save.mutate({ customerName, material }); };

  return <div className="narrow-page">
    <Link to="/" className="back-link">← All jobs</Link>
    <div className="eyebrow">New estimate</div><h1>Start a counter quote</h1>
    <p className="lede">Set up the customer and material. You can shape the counter and fine-tune the estimate next.</p>
    {save.error && <p className="errors">{save.error.message}</p>}
    <form className="setup-card" onSubmit={handleSubmit}>
      <label className="field-label">Customer name<input className="text-input" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. The Martinez kitchen" required autoFocus /></label>
      <div className="field-label">Surface material<div className="material-grid">{MATERIALS.map((item) => <button type="button" key={item.name} className={`material-option ${material === item.name ? 'selected' : ''}`} onClick={() => setMaterial(item.name)}><span className={`material-swatch ${item.swatch}`} /><span><strong>{item.name}</strong><small>{item.note}</small></span><b>{item.price}</b></button>)}</div></div>
      <div className="form-actions"><Link to="/" className="button secondary">Cancel</Link><button type="submit" className="button" disabled={save.isPending}>{save.isPending ? 'Creating…' : 'Create estimate'}</button></div>
    </form><p className="fine-print">Estimates are directional and can be refined after a site measure.</p>
  </div>;
}
