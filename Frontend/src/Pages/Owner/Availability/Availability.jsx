import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarX } from 'lucide-react';
import { useOwnerData } from '../../../Context/Owner/OwnerDataContext.js';
import { Badge, Button, Card, CardTitle, Field, Muted, Notice, PageHeading, SelectValue, TextInput } from '../components/ui.jsx';
import { useToast } from '../../../Context/Owner/ToastContext.js';
import { timeOptions, weeks } from '../../../Data/ownerData.js';
import { SLOTS, buildWeek, cx, egp } from '../../../utils/ownerUtils.js';

export default function Availability() {
  const { stadiums, bookings, slotOverrides, blockSlot, saveOpeningHours } = useOwnerData();
  const navigate = useNavigate();
  const toast = useToast();
  const owned = stadiums.filter((s) => s.status !== 'draft');
  const [stadiumId, setStadiumId] = useState(owned[0]?.id);
  const [weekId, setWeekId] = useState(weeks[0].id);
  const [selectedDay, setSelectedDay] = useState('Sun 18');
  const [reason, setReason] = useState('Turf maintenance');
  const [blockKey, setBlockKey] = useState('Sun 18|9:00–10:00 PM');
  const [blockError, setBlockError] = useState('');
  const blockRef = useRef(null);
  const reasonRef = useRef(null);

  const stadium = stadiums.find((s) => s.id === stadiumId);
  const days = useMemo(() => buildWeek(weekId), [weekId]);
  const confirmed = bookings.find((b) => b.status === 'confirmed');

  const slotState = (dayKey, slot) =>
    slotOverrides[stadiumId]?.[`${dayKey}|${slot}`] ?? { status: 'available', label: `Available · ${egp(stadium.price)}` };

  const onWeek = (id) => {
    const first = buildWeek(id)[0];
    setWeekId(id);
    setSelectedDay(first.key);
    setBlockKey(`${first.key}|${SLOTS[0]}`);
    setBlockError('');
  };

  const blockOptions = days.flatMap((d) =>
    SLOTS.map((slot) => ({
      value: `${d.key}|${slot}`,
      label: `${d.month} ${d.date} · ${slot}`,
      disabled: slotState(d.key, slot).status !== 'available',
    })),
  );
  // The selected option may be unavailable (e.g. already blocked); keep it visible but not pickable.
  const focusBlockForm = () => {
    blockRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    reasonRef.current?.focus();
  };

  const onSlot = (day, slot, state) => {
    setSelectedDay(day.key);
    if (state.status === 'available') {
      setBlockKey(`${day.key}|${slot}`);
      setBlockError('');
      focusBlockForm();
    } else if (state.status === 'booked') {
      navigate(state.bookingId ? `/owner/bookings?select=${state.bookingId}` : '/owner/bookings');
    }
  };

  const onSaveBlock = async () => {
    const [dayKey, slot] = blockKey.split('|');
    const state = slotState(dayKey, slot);
    if (!reason.trim()) return setBlockError('Add a reason so you remember why this time is blocked.');
    if (state.status === 'booked') return setBlockError('That slot has a confirmed booking. Confirmed games stay protected.');
    if (state.status === 'blocked') return setBlockError('That time is already blocked. Pick another slot.');
    setBlockError('');
    await blockSlot(stadiumId, blockKey, reason.trim());
    toast('Time blocked');
  };

  if (!stadium) return <Muted>Add a stadium first to manage its availability.</Muted>;

  return (
    <>
      <PageHeading title="Availability" subtitle="Protect every game. Plan your owned stadium’s hours." />

      <div className="flex w-full flex-col items-stretch gap-[20px] md:flex-row md:items-start">
        <Field label="Your stadium" className="min-w-0 flex-1">
          <SelectValue value={stadiumId} onChange={setStadiumId} options={owned.map((s) => ({ value: s.id, label: s.name }))} />
        </Field>
        <Field label="Calendar" className="min-w-0 flex-1">
          <SelectValue value={weekId} onChange={onWeek} options={weeks.map((w) => ({ value: w.id, label: w.label }))} suffix="" />
        </Field>
        <Button onClick={focusBlockForm}>
          <CalendarX size={18} strokeWidth={1.75} />
          Block time
        </Button>
      </div>

      <Card className="w-full">
        <CardTitle>Weekly availability</CardTitle>
        <Muted>{stadium.bookingDuration === '1 hour' ? '1-hour' : stadium.bookingDuration} slots · {egp(stadium.price)} / hour · Cairo local time</Muted>
        <div className="flex flex-wrap gap-[8px]">
          <Badge tone="green">Available</Badge>
          <Badge tone="blue">Booked</Badge>
          <Badge tone="gray">Blocked</Badge>
        </div>
        <div className="flex w-full gap-[10px] overflow-x-auto pb-[4px] text-[#17243B]">
          {days.map((d) => (
            <div key={d.key} className={cx('flex min-w-[132px] flex-1 flex-col gap-[16px] rounded-[10px] p-[12px]', selectedDay === d.key ? 'bg-[#EFF6FF]' : 'bg-[#F5F7FB]')}>
              <button type="button" onClick={() => setSelectedDay(d.key)} className="w-full text-left text-[13px] font-bold">
                {d.key}
              </button>
              <div className="flex flex-col gap-[15px]">
                {SLOTS.map((slot) => {
                  const state = slotState(d.key, slot);
                  return (
                    <button key={slot} type="button" onClick={() => onSlot(d, slot, state)} className="w-full text-left text-[12px] hover:underline focus-visible:underline focus-visible:outline-none">
                      <span className="block">{slot}</span>
                      <span className="block">{state.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="flex w-full flex-col items-stretch gap-[20px] lg:flex-row lg:items-start">
        <OpeningHours key={stadium.id} stadium={stadium} onSave={async (h) => { await saveOpeningHours(stadium.id, h); toast('Opening hours saved'); }} />

        <div ref={blockRef} className="flex min-w-0 flex-1">
        <Card className="w-full">
          <CardTitle>Block a time range</CardTitle>
          <Field label="Reason" className="w-full">
            <TextInput ref={reasonRef} value={reason} onChange={(e) => setReason(e.target.value)} />
          </Field>
          <Field label="Date & time" error={blockError} className="w-full">
            <SelectValue value={blockKey} onChange={(v) => { setBlockKey(v); setBlockError(''); }} options={blockOptions} suffix="" />
          </Field>
          <Button onClick={onSaveBlock}>Save blocked time</Button>
        </Card>
        </div>
      </div>

      {confirmed && (
        <Notice title="Confirmed games stay protected">
          {confirmed.id} is booked for {confirmed.whenLong}. Availability changes cannot overwrite a confirmed booking.
        </Notice>
      )}
    </>
  );
}

function OpeningHours({ stadium, onSave }) {
  const [opening, setOpening] = useState(stadium.opening);
  const [closing, setClosing] = useState(stadium.closing);
  const [error, setError] = useState('');
  const save = () => {
    if (opening === closing) return setError('Opening and closing time must be different.');
    setError('');
    onSave({ opening, closing });
  };
  return (
    <Card className="min-w-0 flex-1">
      <CardTitle>Weekly opening hours</CardTitle>
      <Field as="div" label="Open daily" error={error} className="w-full">
        <span className="flex items-center gap-[8px]">
          <SelectValue className="w-auto text-[14px] text-[#17243B]" value={opening} onChange={setOpening} options={timeOptions} suffix="" aria-label="Opening time" />
          <span className="text-[14px] text-[#17243B]">—</span>
          <SelectValue className="w-auto text-[14px] text-[#17243B]" value={closing} onChange={setClosing} options={timeOptions} suffix="" aria-label="Closing time" />
        </span>
      </Field>
      <Button variant="primary" onClick={save}>Save opening hours</Button>
    </Card>
  );
}
