import { useNavigate } from 'react-router-dom';
import { useOwnerData } from '../../../Context/Owner/OwnerDataContext.js';
import useLoad from '../../../Hooks/useLoad.js';
import { getOverview } from '../../../services/ownerService.js';
import { Button, Card, CardTitle, DataTable, Metric, Muted, Notice, PageHeading, PageStatus, RevenueChart } from '../components/ui.jsx';
import { changeText, dayLabel, egp, slotText } from '../../../utils/ownerUtils.js';

const monthName = (month) => new Date(`${month}-01T00:00:00`).toLocaleDateString('en-US', { month: 'long' });

export default function Overview() {
  const { owner, stadiums } = useOwnerData();
  const navigate = useNavigate();
  const { data, error, reload } = useLoad(getOverview);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  if (!data) return <PageStatus error={error} onRetry={reload} />;
  const { cards, earningsThisWeek, todayAtAGlance: today, latestBooking, nextGames } = data;
  const pendingCount = stadiums.filter((x) => x.status === 'pending').length;

  return (
    <>
      <PageHeading
        title="Overview"
        subtitle={`${greeting}, ${owner.firstName}. Here’s how your venues are performing.`}
        action={<Button variant="primary" onClick={() => navigate('/owner/stadium-editor/new')}>Add stadium</Button>}
      />

      <div className="grid w-full grid-cols-2 gap-[12px] sm:gap-[16px] lg:flex">
        <Metric
          value={egp(cards.earningsThisMonth.total)}
          label={`${monthName(cards.earningsThisMonth.month)} earnings`}
          sub={changeText(cards.earningsThisMonth.changePercent)}
        />
        <Metric value={cards.bookingsThisMonth.total} label="Bookings this month" sub={`+${cards.bookingsThisMonth.newLast7Days} in the last 7 days`} />
        <Metric
          value={cards.stadiums.active}
          label="Active stadiums"
          sub={pendingCount ? `${pendingCount} awaiting approval` : `${cards.stadiums.total} in total`}
        />
        <Metric value={`${cards.occupancyRate}%`} label="Occupancy rate" sub="Booked slots this month" />
      </div>

      <div className="flex w-full flex-col items-stretch gap-[20px] lg:flex-row lg:items-start">
        <Card className="min-w-0 flex-1">
          <CardTitle action="View earnings" onAction={() => navigate('/owner/earnings')}>Earnings this week</CardTitle>
          <p className="w-full text-[28px] font-bold text-[#17243B]">{egp(earningsThisWeek.total)}</p>
          <RevenueChart daily={earningsThisWeek.daily} />
        </Card>

        <div className="flex w-full shrink-0 flex-col gap-[24px] lg:w-[330px]">
          <Card className="w-full">
            <CardTitle>Today at a glance</CardTitle>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Games today  ·  ${today.gamesToday}`}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Check-ins remaining  ·  ${today.checkInsRemaining}`}</p>
            <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Bookings to review  ·  ${today.bookingsToReview}`}</p>
            <Button className="w-full" onClick={() => navigate('/owner/availability')}>Manage availability</Button>
          </Card>
          {latestBooking && (
            <Notice tone="green" title="Latest booking">
              #{latestBooking.id} · {latestBooking.player.name} booked {latestBooking.venue.name} for {dayLabel(latestBooking.date)},{' '}
              {slotText(latestBooking.startTime, latestBooking.endTime)}.
            </Notice>
          )}
        </div>
      </div>

      <Card className="w-full">
        <CardTitle action="View all" onAction={() => navigate('/owner/bookings')}>Upcoming bookings</CardTitle>
        <Muted>The next confirmed games across your {stadiums.length} stadiums.</Muted>
        <DataTable
          columns={['Booking / player', 'Stadium', 'Date & time', 'Booking total', 'Action']}
          empty="No upcoming bookings yet."
          rows={nextGames.map((b) => ({
            key: b.id,
            title: `#${b.id} · ${b.player.name}`,
            parts: [b.venue.name, `${dayLabel(b.date)} · ${slotText(b.startTime, b.endTime)}`, egp(b.totalPrice)],
            actions: [{ label: 'View booking', onClick: () => navigate(`/owner/bookings?select=${b.id}&month=${b.date.slice(0, 7)}`) }],
          }))}
        />
      </Card>
    </>
  );
}
