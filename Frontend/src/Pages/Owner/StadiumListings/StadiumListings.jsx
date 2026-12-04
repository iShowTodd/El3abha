import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOwnerData } from '../../../Context/Owner/OwnerDataContext.js';
import StadiumCard from '../components/StadiumCard.jsx';
import { Badge, Button, Card, CardTitle, DataTable, Field, Modal, Muted, PageHeading, SelectValue, TextInput } from '../components/ui.jsx';
import { useToast } from '../../../Context/Owner/ToastContext.js';
import { monthOptions } from '../../../Data/ownerData.js';
import { egp } from '../../../utils/ownerUtils.js';

const TABS = [
  ['all', 'All'],
  ['active', 'Active'],
  ['pending', 'Pending'],
  ['draft', 'Drafts'],
];

export default function StadiumListings() {
  const { owner, stadiums, setStadiumStatus } = useOwnerData();
  const navigate = useNavigate();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [month, setMonth] = useState('2026-10');
  const [tab, setTab] = useState('all');
  const [favorites, setFavorites] = useState(() => new Set());
  const [confirmPause, setConfirmPause] = useState(null);
  const monthName = monthOptions.find((m) => m.value === month).name;

  const count = (key) => (key === 'all' ? stadiums.length : stadiums.filter((s) => s.status === key).length);
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return stadiums.filter(
      (s) =>
        (tab === 'all' || s.status === tab) &&
        `${s.name} ${s.sport} ${s.neighborhood} ${s.city}`.toLowerCase().includes(term),
    );
  }, [stadiums, tab, q]);

  const toggleFavorite = (id) =>
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const togglePause = async (s) => {
    if (s.status === 'paused') {
      await setStadiumStatus(s.id, 'active');
      toast(`${s.name} is active again`);
    } else {
      setConfirmPause(s);
    }
  };

  return (
    <>
      <PageHeading
        title="Stadium listings"
        subtitle="Manage the spaces you own. Keep every listing game-ready."
        action={<Button variant="primary" onClick={() => navigate('/owner/stadium-editor/new')}>Add stadium</Button>}
      />

      <div className="flex w-full flex-col gap-[16px]">
        <div className="flex w-full flex-col gap-[20px] sm:flex-row">
          <Field label="Search  ⌄" className="min-w-0 flex-1">
            <TextInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your stadiums" />
          </Field>
          <Field label="Date range  ⌄" className="min-w-0 flex-1">
            <SelectValue value={month} onChange={setMonth} options={monthOptions} suffix="" />
          </Field>
        </div>
        <div className="flex flex-wrap gap-[8px]" role="group" aria-label="Filter by status">
          {TABS.map(([key, label]) => (
            <Badge key={key} as="button" type="button" tone={tab === key ? 'blue' : 'gray'} aria-pressed={tab === key} onClick={() => setTab(key)}>
              {label} ({count(key)})
            </Badge>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <Card className="w-full">
          <Muted>No stadiums match your filters. Clear the search or pick another status.</Muted>
        </Card>
      ) : (
        <div className="grid w-full grid-cols-1 gap-[20px] md:grid-cols-2 xl:grid-cols-3">
          {list.map((s) => (
            <StadiumCard
              key={s.id}
              stadium={s}
              favorite={favorites.has(s.id)}
              onToggleFavorite={() => toggleFavorite(s.id)}
              onManage={() => navigate(`/owner/stadium-editor/${s.id}`)}
            />
          ))}
        </div>
      )}

      <Card className="w-full">
        <CardTitle>Listing performance</CardTitle>
        <Muted>Only stadiums owned by {owner.name} are shown.</Muted>
        <DataTable
          columns={['Stadium', `${monthName} bookings`, 'Rating', 'Hourly price', 'Controls']}
          empty="No stadiums to show."
          rows={list.map((s) => ({
            key: s.id,
            title: s.name,
            parts: [s.bookingsByMonth?.[month] ?? 0, s.reviews ? `${Number(s.rating).toFixed(1)} (${s.reviews})` : 'New', egp(s.price)],
            actions: [
              { label: 'Edit', onClick: () => navigate(`/owner/stadium-editor/${s.id}`) },
              { label: s.status === 'paused' ? 'Resume' : 'Pause', onClick: () => togglePause(s) },
            ],
          }))}
        />
        <p className="w-full text-[12px] text-[#64748B]">Price changes apply to new bookings only. Confirmed bookings keep their original price.</p>
      </Card>

      {confirmPause && (
        <Modal
          title={`Pause ${confirmPause.name}?`}
          onClose={() => setConfirmPause(null)}
          footer={
            <>
              <Button onClick={() => setConfirmPause(null)}>Keep active</Button>
              <Button
                variant="primary"
                onClick={async () => {
                  await setStadiumStatus(confirmPause.id, 'paused');
                  toast(`${confirmPause.name} is paused`);
                  setConfirmPause(null);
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
