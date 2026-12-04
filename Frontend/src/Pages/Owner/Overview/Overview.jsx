import { useNavigate } from 'react-router-dom';
import { useOwnerData } from '../../../Context/Owner/OwnerDataContext.js';
import { Button, Card, CardTitle, DataTable, Metric, Muted, Notice, PageHeading, RevenueChart } from '../components/ui.jsx';
import { dayLabel, egp } from '../../../utils/ownerUtils.js';

export default function Overview() {
  const { owner, stadiums, bookings, earnings, overviewStats: s, notifications } = useOwnerData();
  const navigate = useNavigate();
  const month = earnings['2026-10'];
  const activeCount = stadiums.filter((x) => x.status === 'active').length;
  const pendingCount = stadiums.filter((x) => x.status === 'pending').length;
  const stadiumName = (id) => stadiums.find((x) => x.id === id)?.name ?? '—';
  const upcoming = bookings.filter((b) => b.status === 'confirmed').slice(0, 3);
  const latest = notifications.find((n) => n.tone === 'success');
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <>
      <PageHeading
        title="Overview"
        subtitle={`${greeting}, ${owner.firstName}. Here’s how your venues are performing.`}
        action={<Button variant="primary" onClick={() => navigate('/owner/stadium-editor/new')}>Add stadium</Button>}
      />

      <div className="grid w-full grid-cols-2 gap-[12px] sm:gap-[16px] lg:flex">
        <Metric value={egp(month.gross)} label="October earnings" sub={`${month.growth} vs ${month.prev}`} />
        <Metric value={s.bookingsThisMonth} label="Bookings this month" sub={`+${s.newBookings} new bookings`} />
        <Metric
          value={activeCount}
          label="Active stadiums"
          sub={pendingCount ? `${pendingCount} awaiting approval` : 'All listings approved'}
        />
        <Metric value={`${s.occupancy}%`} label="Occupancy rate" sub={`+${s.occupancyDelta}% this month`} />
      </div>

      <div className="flex w-full flex-col items-stretch gap-[20px] lg:flex-row lg:items-start">
        <Card className="min-w-0 flex-1">
          <CardTitle action="View earnings" onAction={() => navigate('/owner/earnings')}>Earnings this week</CardTitle>
          <p className="w-full text-[28px] font-bold text-[#17243B]">{egp(s.weekEarnings)}</p>
          <RevenueChart />
        </Card>

        <div className="flex w-full shrink-0 flex-col gap-[24px] lg:w-[330px]">
          <Card className="w-full">
            <CardTitle>Today at a glance</CardTitle>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Games today  ·  ${s.gamesToday}`}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Check-ins remaining  ·  ${s.checkInsRemaining}`}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Next payout  ·  ${s.nextPayout}`}</p>
            <Button className="w-full" onClick={() => navigate('/owner/availability')}>Manage availability</Button>
          </Card>
          {latest && (
            <Notice tone="green" title={latest.title}>
              {latest.body}
            </Notice>
          )}
        </div>
      </div>

      <Card className="w-full">
        <CardTitle action="View all" onAction={() => navigate('/owner/bookings')}>Upcoming bookings</CardTitle>
        <Muted>Bookings across your {stadiums.length} owned stadiums.</Muted>
        <DataTable
          columns={['Booking / player', 'Stadium', 'Date & time', 'Venue revenue', 'Action']}
          empty="No upcoming bookings yet."
          rows={upcoming.map((b) => ({
            key: b.id,
            title: `${b.id} · ${b.player}`,
            parts: [stadiumName(b.stadiumId), `${dayLabel(b.date)} · ${b.slot}`, egp(b.revenue)],
            actions: [{ label: 'View booking', onClick: () => navigate(`/owner/bookings?select=${b.id}`) }],
          }))}
        />
      </Card>
    </>
  );
}
