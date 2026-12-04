import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLoad from '../../../Hooks/useLoad.js';
import { getEarnings } from '../../../services/ownerService.js';
import { lastMonths } from '../../../api/catalog.js';
import { Button, Card, CardTitle, DataTable, Img, Metric, Modal, Notice, PageHeading, PageStatus, RevenueChart, SelectValue } from '../components/ui.jsx';
import { changeText, dayLabel, downloadCsv, egp } from '../../../utils/ownerUtils.js';

const MONTHS = lastMonths(6);
const STATUS_LABEL = { pending: 'To review', upcoming: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled', rejected: 'Rejected' };

export default function Earnings() {
  const navigate = useNavigate();
  const [month, setMonth] = useState(MONTHS[0].value);
  const [receipt, setReceipt] = useState(null);

  const load = useCallback(() => getEarnings(month), [month]);
  const { data, error, reload } = useLoad(load);

  if (!data) return <PageStatus error={error} onRetry={reload} />;
  const { summary, daily, instapayAccounts, transactions } = data;
  const monthName = MONTHS.find((m) => m.value === month).name;

  const downloadStatement = () =>
    downloadCsv(`instapay-receipts-${month}.csv`, [
      ['Booking', 'Paid at', 'Game date', 'Stadium', 'Full name', 'Email', 'Phone', 'Amount (EGP)', 'Status', 'Receipt'],
      ...transactions.map((t) => [`#${t.bookingId}`, t.paidAt, t.gameDate, t.stadium, t.fullName, t.email, t.phone, t.amount, STATUS_LABEL[t.status], t.receiptUrl]),
    ]);

  return (
    <>
      <PageHeading title="Earnings" subtitle="Your booking income: deposits paid with InstaPay and the cash you collect at the venue." />

      <div className="grid w-full grid-cols-2 gap-[12px] sm:gap-[16px] lg:flex">
        <Metric value={egp(summary.grossEarnings)} label="Gross earnings" sub={changeText(summary.changePercent)} />
        <Metric value={egp(summary.receivedViaInstapay)} label="Received via InstaPay" sub="Deposits of confirmed bookings" />
        <Metric value={egp(summary.toCollectAtVenue)} label="To collect at the venue" sub="Paid in cash on game day" />
        <Metric
          value={egp(summary.pendingReceipts.amount)}
          label="Receipts to review"
          sub={summary.pendingReceipts.count ? `${summary.pendingReceipts.count} waiting for you` : 'Nothing waiting'}
        />
      </div>

      <div className="flex w-full flex-col items-stretch gap-[20px] lg:flex-row lg:items-start">
        <Card className="min-w-0 flex-1">
          <p className="flex w-full items-baseline gap-[12px] text-[18px] font-bold text-[#17243B]">
            Earnings per day
            <SelectValue className="w-auto text-[13px] font-bold text-[#2563EB]" value={month} onChange={setMonth} options={MONTHS} aria-label="Month" />
          </p>
          <RevenueChart daily={daily} />
        </Card>

        <Card className="w-full shrink-0 lg:w-[340px]">
          <CardTitle>Your InstaPay accounts</CardTitle>
          {instapayAccounts.length === 0 && <p className="w-full text-[14px] text-[#64748B]">Add a stadium to start receiving deposits.</p>}
          {instapayAccounts.map((a) => (
            <p key={a.venueId} className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">
              {`${a.venueName}  ·  `}
              {a.instapayAddress ? <span className="font-bold">{a.instapayAddress}</span> : <span className="text-[#C0353F]">Not set</span>}
            </p>
          ))}
          <Button className="w-full" onClick={() => navigate('/owner/stadiums')}>Edit in your stadiums</Button>
        </Card>
      </div>

      <Card className="w-full">
        <CardTitle action={transactions.length ? 'Download statement' : undefined} onAction={downloadStatement}>
          InstaPay receipts · {monthName}
        </CardTitle>
        <DataTable
          columns={['Booking / player', 'Stadium', 'Deposit', 'Status', 'Receipt']}
          empty="No receipts in this month."
          rows={transactions.map((t) => ({
            key: t.bookingId,
            title: `#${t.bookingId} · ${t.fullName} · paid ${dayLabel(t.paidAt)}`,
            parts: [t.stadium, egp(t.amount), STATUS_LABEL[t.status]],
            actions: [{ label: 'View receipt', onClick: () => setReceipt(t) }],
          }))}
        />
      </Card>

      <Notice title="How your earnings work">
        Players pay a deposit to your InstaPay account and upload the receipt when they book. Check it in Bookings: once you accept, the booking is
        confirmed and the rest is paid in cash at the venue. Gross earnings count confirmed bookings only.
      </Notice>

      {receipt && (
        <Modal
          title={`InstaPay receipt · #${receipt.bookingId}`}
          onClose={() => setReceipt(null)}
          footer={
            <>
              <Button onClick={() => setReceipt(null)}>Close</Button>
              {receipt.status === 'pending' && (
                <Button variant="primary" onClick={() => navigate(`/owner/bookings?select=${receipt.bookingId}&month=${receipt.gameDate.slice(0, 7)}`)}>
                  Review in Bookings
                </Button>
              )}
            </>
          }
        >
          {receipt.receiptUrl ? (
            <a href={receipt.receiptUrl} target="_blank" rel="noreferrer" title="Open the full receipt">
              <Img src={receipt.receiptUrl} alt={`InstaPay receipt of booking #${receipt.bookingId}`} className="max-h-[320px] w-full rounded-[10px] bg-[#F5F7FB] object-contain" />
            </a>
          ) : (
            <p className="text-[14px] text-[#64748B]">No receipt was uploaded.</p>
          )}
          <p className="text-[14px] text-[#17243B]">{receipt.fullName} · {receipt.email} · {receipt.phone}</p>
          <p className="text-[14px] text-[#17243B]">{egp(receipt.amount)} · {receipt.stadium} · game on {dayLabel(receipt.gameDate)}</p>
        </Modal>
      )}
    </>
  );
}
