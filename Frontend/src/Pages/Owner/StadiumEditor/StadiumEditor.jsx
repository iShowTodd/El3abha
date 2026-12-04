import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload } from 'lucide-react';
import { useOwnerData } from '../../../Context/Owner/OwnerDataContext.js';
import StadiumCard from '../components/StadiumCard.jsx';
import { Badge, Button, Card, CardTitle, Field, Img, Modal, Muted, Notice, PageHeading, SelectValue, TextArea, TextInput } from '../components/ui.jsx';
import { useToast } from '../../../Context/Owner/ToastContext.js';
import { durationOptions, facilityOptions, pitchOptions, sportOptions, timeOptions } from '../../../Data/ownerData.js';
import { cx, todayLong } from '../../../utils/ownerUtils.js';

const BLANK = {
  name: '', sport: 'Football', pitchType: pitchOptions[0], description: '', price: '', bookingDuration: '1 hour',
  city: '', neighborhood: '', address: '', contact: '', mapNote: '', facilities: [], opening: '9:00 AM', closing: '12:00 AM', photos: [],
};
const STATUS_BADGE = {
  active: ['green', 'Active & approved'],
  pending: ['blue', 'Pending approval'],
  draft: ['gray', 'Draft'],
  paused: ['gray', 'Paused'],
};

// Re-mounts the form when the stadium in the URL changes.
export default function StadiumEditor({ mode = 'edit' }) {
  const { id } = useParams();
  return <EditorForm key={mode === 'new' ? 'new' : id ?? 'first'} mode={mode} id={id} />;
}

function EditorForm({ mode, id }) {
  const { owner, stadiums, saveStadium, setStadiumStatus } = useOwnerData();
  const navigate = useNavigate();
  const toast = useToast();
  const fileRef = useRef(null);
  const isNew = mode === 'new';
  const stadium = isNew ? null : stadiums.find((s) => s.id === id) ?? stadiums[0];

  const [f, setF] = useState(() => (stadium ? { ...stadium, price: String(stadium.price) } : BLANK));
  const [errors, setErrors] = useState({});
  const [photoError, setPhotoError] = useState('');
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const [confirmPause, setConfirmPause] = useState(false);

  const set = (key) => (value) => setF((p) => ({ ...p, [key]: value }));
  const onText = (key) => (e) => set(key)(e.target.value);
  const status = stadium?.status ?? 'draft';
  const [badgeTone, badgeLabel] = isNew ? ['gray', 'New listing'] : STATUS_BADGE[status];

  const validate = () => {
    const e = {};
    if (!f.name.trim()) e.name = 'Enter the stadium name.';
    if (!(Number(f.price) > 0)) e.price = 'Enter an hourly price above 0.';
    if (!f.city.trim()) e.city = 'Enter the city.';
    if (!f.neighborhood.trim()) e.neighborhood = 'Enter the neighborhood.';
    if (!f.address.trim()) e.address = 'Enter the street address.';
    if (!/^\+?[0-9\s-]{8,}$/.test(f.contact.trim())) e.contact = 'Enter a valid phone number.';
    if (f.opening === f.closing) e.hours = 'Opening and closing time must be different.';
    if (isNew && f.photos.length === 0) e.photos = 'Add at least one photo.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSave = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      await saveStadium({ ...f, id: stadium?.id, price: Number(f.price), lastSaved: todayLong() });
      if (isNew) {
        toast('Stadium submitted. It stays pending until an admin approves it.');
        navigate('/owner/stadiums');
      } else {
        toast('Changes saved');
      }
    } finally {
      setSaving(false);
    }
  };

  const onFiles = (e) => {
    const added = [];
    let problem = '';
    for (const file of Array.from(e.target.files ?? [])) {
      if (!['image/jpeg', 'image/png'].includes(file.type)) problem = 'Only JPG or PNG files can be uploaded.';
      else if (file.size > 10 * 1024 * 1024) problem = 'Each photo must be 10 MB or smaller.';
      else added.push(URL.createObjectURL(file));
    }
    setPhotoError(problem);
    if (added.length) {
      setF((p) => ({ ...p, photos: [...p.photos, ...added] }));
      setErrors((p) => ({ ...p, photos: undefined }));
    }
    e.target.value = '';
  };

  const toggleFacility = (name) =>
    setF((p) => ({ ...p, facilities: p.facilities.includes(name) ? p.facilities.filter((x) => x !== name) : [...p.facilities, name] }));

  const onPause = async () => {
    if (status === 'paused') {
      await setStadiumStatus(stadium.id, 'active');
      toast(`${stadium.name} is active again`);
    } else {
      setConfirmPause(true);
    }
  };

  const [cover, ...others] = f.photos;

  return (
    <>
      <PageHeading
        title="Add / edit stadium"
        subtitle={
          isNew
            ? 'Add the details players will see. New venues stay pending until an admin approves them.'
            : `Editing ${stadium.name} · Last saved ${stadium.lastSaved}`
        }
      />

      <div className="flex w-full flex-col items-stretch gap-[24px] xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-[24px]">
          <Card className="w-full">
            <CardTitle>Basic information</CardTitle>
            <Field label="Stadium name" error={errors.name} className="w-full">
              <TextInput value={f.name} onChange={onText('name')} />
            </Field>
            <div className="flex w-full flex-col gap-[20px] sm:flex-row">
              <Field label="Sport category" className="min-w-0 flex-1">
                <SelectValue value={f.sport} onChange={set('sport')} options={sportOptions} />
              </Field>
              <Field label="Pitch type" className="min-w-0 flex-1">
                <SelectValue value={f.pitchType} onChange={set('pitchType')} options={pitchOptions} />
              </Field>
            </div>
            <Field label="Description" className="w-full">
              <TextArea value={f.description} onChange={onText('description')} />
            </Field>
            <div className="flex w-full flex-col gap-[20px] sm:flex-row">
              <Field label="Hourly price (EGP)" error={errors.price} className="min-w-0 flex-1">
                <TextInput inputMode="numeric" value={f.price} onChange={onText('price')} />
              </Field>
              <Field label="Booking duration" className="min-w-0 flex-1">
                <SelectValue value={f.bookingDuration} onChange={set('bookingDuration')} options={durationOptions} />
              </Field>
            </div>
          </Card>

          <Card className="w-full">
            <CardTitle>Location & contact</CardTitle>
            <div className="flex w-full flex-col gap-[20px] sm:flex-row">
              <Field label="City" error={errors.city} className="min-w-0 flex-1">
                <TextInput value={f.city} onChange={onText('city')} />
              </Field>
              <Field label="Neighborhood" error={errors.neighborhood} className="min-w-0 flex-1">
                <TextInput value={f.neighborhood} onChange={onText('neighborhood')} />
              </Field>
            </div>
            <Field label="Street address" error={errors.address} className="w-full">
              <TextInput value={f.address} onChange={onText('address')} />
            </Field>
            <Field label="Venue contact" error={errors.contact} className="w-full">
              <TextInput type="tel" value={f.contact} onChange={onText('contact')} />
            </Field>
            <Field label="Map location" className="w-full">
              <TextInput value={f.mapNote} onChange={onText('mapNote')} placeholder="Search for a place or paste a map link" />
              <span className="w-full text-[11px] text-[#64748B]">Update the map pin to help players find your entrance.</span>
            </Field>
          </Card>

          <Card className="w-full">
            <CardTitle>Facilities</CardTitle>
            <div className="flex flex-wrap gap-[10px]" role="group" aria-label="Facilities">
              {facilityOptions.map((name) => {
                const on = f.facilities.includes(name);
                return (
                  <Badge key={name} as="button" type="button" tone={on ? 'blue' : 'gray'} aria-pressed={on} onClick={() => toggleFacility(name)}>
                    {on ? '✓ ' : ''}
                    {name}
                  </Badge>
                );
              })}
            </div>
            <div className="flex w-full flex-col gap-[20px] sm:flex-row">
              <Field label="Opening time" error={errors.hours} className="min-w-0 flex-1">
                <SelectValue value={f.opening} onChange={set('opening')} options={timeOptions} suffix="" />
              </Field>
              <Field label="Closing time" className="min-w-0 flex-1">
                <SelectValue value={f.closing} onChange={set('closing')} options={timeOptions} suffix="" />
              </Field>
            </div>
          </Card>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-[24px] xl:w-[330px]">
          <Card className="w-full">
            <CardTitle>Stadium photos</CardTitle>
            <Muted>{f.photos.length} images · First image is your cover</Muted>
            {cover ? (
              <Img src={cover} alt="Cover photo" className="h-[190px] w-full rounded-[16px] object-cover" />
            ) : (
              <div className="flex h-[190px] w-full items-center justify-center rounded-[16px] bg-[#F5F7FB] text-[13px] text-[#64748B]">No photos yet</div>
            )}
            {others.length > 0 && (
              <div className="flex w-full gap-[12px]">
                {others.slice(0, 2).map((src, i) => (
                  <Img key={i} src={src} alt={`Photo ${i + 2}`} className="h-[85px] min-w-0 flex-1 rounded-[16px] object-cover" />
                ))}
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/jpeg,image/png" multiple hidden onChange={onFiles} />
            <Button className="w-full" onClick={() => fileRef.current?.click()}>
              <Upload size={18} strokeWidth={1.75} />
              Upload photos
            </Button>
            {(photoError || errors.photos) && (
              <p role="alert" className="w-full text-[12px] text-[#C0353F]">{photoError || errors.photos}</p>
            )}
            <p className="w-full text-[12px] text-[#64748B]">JPG or PNG · Up to 10 MB each · Drag to reorder</p>
          </Card>

          <Card className="w-full">
            <CardTitle>Publishing</CardTitle>
            <Badge tone={badgeTone}>{badgeLabel}</Badge>
            <Muted>Owner: {owner.name}. Changes to location or photos may require another approval.</Muted>
            <Button variant="primary" className="w-full" disabled={saving} onClick={onSave}>
              {saving ? 'Saving…' : isNew ? 'Submit for approval' : 'Save changes'}
            </Button>
            <Button className="w-full" onClick={() => setPreview(true)}>Preview listing</Button>
            {!isNew && (
              <button type="button" onClick={onPause} className={cx('w-full text-left text-[12px] text-[#C0353F] hover:underline')}>
                {status === 'paused' ? 'Resume this stadium' : 'Pause this stadium'}
              </button>
            )}
          </Card>

          <Notice title="Adding a new stadium?">Use Add stadium from your listings. New venues stay pending until an admin approves them.</Notice>
        </div>
      </div>

      {preview && (
        <Modal title="Listing preview" onClose={() => setPreview(false)} footer={<Button onClick={() => setPreview(false)}>Close</Button>}>
          <StadiumCard
            readOnly
            stadium={{ ...f, price: Number(f.price) || 0, status: isNew ? 'pending' : status, rating: stadium?.rating ?? 0, reviews: stadium?.reviews ?? 0, name: f.name || 'Your stadium name' }}
          />
        </Modal>
      )}

      {confirmPause && (
        <Modal
          title={`Pause ${stadium.name}?`}
          onClose={() => setConfirmPause(false)}
          footer={
            <>
              <Button onClick={() => setConfirmPause(false)}>Keep active</Button>
              <Button
                variant="primary"
                onClick={async () => {
                  await setStadiumStatus(stadium.id, 'paused');
                  toast(`${stadium.name} is paused`);
                  setConfirmPause(false);
                }}
              >
                Pause stadium
              </Button>
            </>
          }
        >
          <p className="text-[14px] text-[#64748B]">Players won’t be able to book new games here until you resume it. Confirmed bookings stay protected.</p>
        </Modal>
      )}
    </>
  );
}
