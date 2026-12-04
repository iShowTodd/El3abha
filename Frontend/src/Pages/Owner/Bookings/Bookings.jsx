import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useOwnerData } from '../../../Context/Owner/OwnerDataContext.js';
import { Badge, Button, Card, CardTitle, DataTable, Field, Modal, PageHeading, SelectValue, TextArea, TextInput } from '../components/ui.jsx';
import { useToast } from '../../../Context/Owner/ToastContext.js';
import { monthOptions } from '../../../Data/ownerData.js';
import { dayLabel, downloadCsv, egp } from '../../../utils/ownerUtils.js';

const TABS = [['all', 'All'], ['confirmed', 'Confirmed'], ['completed', 'Completed'], ['cancelled', 'Cancelled']];
const STATUS_LABEL = { confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' };
const DETAIL_BADGE = {
  confirmed: ['green', 'Confirmed · Paid'],
  completed: ['gray', 'Completed · Paid'],
  cancelled: ['red', 'Cancelled · Refunded'],
};
const CHECKIN_TEXT = {
  confirmed: 'This game has not started yet. Check-in becomes available on the booking date.',
  completed: 'This game has been played. Check-in is closed.',
  cancelled: 'This booking was cancelled, so there is no check-in.',
};

export default function Bookings() {
  const { stadiums, bookings, bookingTotals, cancelBooking } = useOwnerData();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState('');
  const [month, setMonth] = useState('2026-10');
  const [tab, setTab] = useState('all');
  const routeSelectedId = params.get('select');
  const [selectedId, setSelectedId] = useState(routeSelectedId || bookings[0]?.id);
  const [modal, setModal] = useState(null); // { type: 'contact' | 'receipt' | 'refund' | 'cancel', booking }

  const selectBooking = (id) => {
    setSelectedId(id);
    if (routeSelectedId) {
      const nextParams = new URLSearchParams(params);
      nextParams.set('select', id);
      setParams(nextParams, { replace: true });
    }
  };

  const stadiumName = (id) => stadiums.find((s) => s.id === id)?.name ?? '—';
  const monthName = monthOptions.find((m) => m.value === month).name;
  const filtering = q.trim() !== '' || tab !== 'all';

  const rows = useMemo(() => {
    const term = q.trim().toLowerCase();
    return bookings.filter(
      (b) =>
        b.date.startsWith(month) &&
        (tab === 'all' || b.status === tab) &&
        `${b.id} ${b.player} ${stadiumName(b.stadiumId)}`.toLowerCase().includes(term),
    );
  }, [bookings, stadiums, month, tab, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const selected = bookings.find((b) => b.id === (routeSelectedId || selectedId)) ?? rows[0] ?? bookings[0];
  const total = bookingTotals[month] ?? rows.length;

  const rowActions = (b) => {
    if (b.status === 'confirmed')
      return [
        { label: 'View', onClick: () => selectBooking(b.id) },
        { label: 'Contact', onClick: () => { selectBooking(b.id); setModal({ type: 'contact', booking: b }); } },
      ];
    if (b.status === 'completed') return [{ label: 'View receipt', onClick: () => { selectBooking(b.id); setModal({ type: 'receipt', booking: b }); } }];
    return [{ label: 'View refund', onClick: () => { selectBooking(b.id); setModal({ type: 'refund', booking: b }); } }];
  };

  const exportCsv = () =>
    downloadCsv(`bookings-${month}.csv`, [
      ['Booking', 'Player', 'Stadium', 'Date', 'Slot', 'Status', 'Venue revenue (EGP)'],
      ...rows.map((b) => [b.id, b.player, stadiumName(b.stadiumId), b.date, b.slot, STATUS_LABEL[b.status], b.revenue]),
    ]);

  return (
    <>
      <PageHeading title="Bookings" subtitle="Bookings for your stadiums only. Plan check-ins and follow every game." />

      <div className="flex w-full flex-col gap-[16px]">
        <div className="flex w-full flex-col gap-[20px] sm:flex-row">
          <Field label="Search  ⌄" className="min-w-0 flex-1">
            <TextInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search bookings, names or IDs" />
          </Field>
          <Field label="Date range  ⌄" className="min-w-0 flex-1">
            <SelectValue value={month} onChange={setMonth} options={monthOptions} suffix="" />
          </Field>
        </div>
        <div className="flex flex-wrap gap-[8px]" role="group" aria-label="Filter by status">
          {TABS.map(([key, label]) => (
            <Badge key={key} as="button" type="button" tone={tab === key ? 'blue' : 'gray'} aria-pressed={tab === key} onClick={() => setTab(key)}>
              {label}
            </Badge>
          ))}
        </div>
      </div>

      <Card className="w-full">
        <CardTitle action="Export CSV" onAction={exportCsv}>Stadium bookings</CardTitle>
        <DataTable
          columns={['Booking / player', 'Owned stadium', 'Slot', 'Status', 'Action']}
          empty="No bookings match these filters."
          rows={rows.map((b) => ({
            key: b.id,
            title: `${b.id} · ${b.player}`,
            parts: [stadiumName(b.stadiumId), `${dayLabel(b.date)} · ${b.slot}`, STATUS_LABEL[b.status]],
            actions: rowActions(b),
          }))}
        />
        <p className="w-full text-[12px] text-[#64748B]">
          {filtering
            ? `Showing ${rows.length} matching ${monthName} bookings`
            : `Showing ${rows.length} of ${total} ${monthName} bookings · Page 1 of ${Math.max(1, Math.ceil(total / 5))}`}
        </p>
      </Card>

      {selected && (
        <div className="flex w-full flex-col items-stretch gap-[20px] lg:flex-row lg:items-start">
          <Card className="min-w-0 flex-1">
            <CardTitle>Booking detail · {selected.id}</CardTitle>
            <Badge tone={DETAIL_BADGE[selected.status][0]}>{DETAIL_BADGE[selected.status][1]}</Badge>
            <p className="w-full text-[21px] font-bold text-[#17243B]">{selected.player}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Venue  ·  ${stadiumName(selected.stadiumId)}`}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Slot  ·  ${selected.slotLong}`}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Venue revenue  ·  ${egp(selected.revenue)}`}</p>
            {selected.note && <p className="w-full text-[14px] text-[#64748B]">Player note: “{selected.note}”</p>}
            <div className="flex w-full flex-wrap gap-[12px]">
              <Button onClick={() => setModal({ type: 'contact', booking: selected })}>Contact player</Button>
              <Button onClick={() => setModal({ type: selected.status === 'cancelled' ? 'refund' : 'receipt', booking: selected })}>
                {selected.status === 'cancelled' ? 'View refund' : 'View receipt'}
              </Button>
            </div>
          </Card>

          <Card className="min-w-0 flex-1">
            <CardTitle>Check-in information</CardTitle>
            <p className="w-full text-[14px] text-[#64748B]">{CHECKIN_TEXT[selected.status]}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Player phone  ·  ${selected.phone}`}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Duration  ·  1 hour`}</p>
            <p className="w-full text-[12px] text-[#64748B]">Bookings are confirmed automatically after payment. Owner cancellations require a reason and notify the player.</p>
            <Button disabled={selected.status !== 'confirmed'} onClick={() => setModal({ type: 'cancel', booking: selected })}>
              Request cancellation
            </Button>
          </Card>
        </div>
      )}

      {modal?.type === 'contact' && <ContactModal booking={modal.booking} onClose={() => setModal(null)} onSent={() => toast(`Message sent to ${modal.booking.player}`)} />}
      {modal?.type === 'receipt' && <ReceiptModal booking={modal.booking} venue={stadiumName(modal.booking.stadiumId)} onClose={() => setModal(null)} />}
      {modal?.type === 'refund' && <RefundModal booking={modal.booking} onClose={() => setModal(null)} />}
      {modal?.type === 'cancel' && (
        <CancelModal
          booking={modal.booking}
          onClose={() => setModal(null)}
          onConfirm={async (reason) => {
            await cancelBooking(modal.booking.id, reason);
            toast(`${modal.booking.id} cancelled. ${modal.booking.player} has been notified.`);
          }}
        />
      )}
    </>
  );
}

function ContactModal({ booking, onClose, onSent }) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const send = () => {
    if (!message.trim()) return setError('Write a message before sending.');
    onSent();
    onClose();
  };
  return (
    <Modal title={`Contact ${booking.player}`} onClose={onClose} footer={<><Button onClick={onClose}>Close</Button><Button variant="primary" onClick={send}>Send message</Button></>}>
      <p className="text-[14px] text-[#17243B]">Phone · <a className="font-bold text-[#2563EB] hover:underline" href={`tel:${booking.phone.replace(/\s/g, '')}`}>{booking.phone}</a></p>
      <Field label="Message" error={error}>
        <TextArea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write a short message" />
      </Field>
    </Modal>
  );
}

function Row({ label, value }) {
  return <p className="flex justify-between gap-4 text-[14px] text-[#17243B]"><span className="text-[#64748B]">{label}</span><span>{value}</span></p>;
}

function ReceiptModal({ booking, venue, onClose }) {
  const commission = Math.round(booking.revenue * 0.1);
  return (
    <Modal title={`Receipt · ${booking.id}`} onClose={onClose} footer={<Button onClick={onClose}>Close</Button>}>
      <Row label="Player" value={booking.player} />
      <Row label="Venue" value={venue} />
      <Row label="Slot" value={booking.slotLong} />
      <Row label="Venue revenue" value={egp(booking.revenue)} />
      <Row label="Platform commission (10%)" value={egp(commission)} />
      <Row label="Net to you" value={egp(booking.revenue - commission)} />
      <p className="text-[12px] text-[#64748B]">The EGP 30 player service fee is separate from venue revenue.</p>
    </Modal>
  );
}

function RefundModal({ booking, onClose }) {
  return (
    <Modal title={`Refund · ${booking.id}`} onClose={onClose} footer={<Button onClick={onClose}>Close</Button>}>
      <Row label="Player" value={booking.player} />
      <Row label="Refunded amount" value={egp(booking.revenue)} />
      <p className="text-[12px] text-[#64748B]">The refund goes back to the player’s original payment method.{booking.cancelReason ? ` Reason: ${booking.cancelReason}` : ''}</p>
    </Modal>
  );
}

function CancelModal({ booking, onClose, onConfirm }) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    if (!reason.trim()) return setError('Add a reason. The player will see it.');
    setBusy(true);
    await onConfirm(reason.trim());
    onClose();
  };
  return (
    <Modal title={`Cancel ${booking.id}?`} onClose={onClose} footer={<><Button onClick={onClose}>Keep booking</Button><Button variant="primary" disabled={busy} onClick={submit}>{busy ? 'Cancelling…' : 'Request cancellation'}</Button></>}>
      <p className="text-[14px] text-[#64748B]">{booking.player} will be notified and refunded {egp(booking.revenue)}.</p>
      <Field label="Reason for cancelling" error={error}>
        <TextArea value={reason} onChange={(e) => { setReason(e.target.value); setError(''); }} />
      </Field>
    </Modal>
  );
}
