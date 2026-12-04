import { useState } from 'react';
import { useOwnerData } from '../../../Context/Owner/OwnerDataContext.js';
import { Button, Card, CardTitle, DataTable, Field, Metric, Modal, Notice, PageHeading, RevenueChart, SelectValue, TextInput } from '../components/ui.jsx';
import { useToast } from '../../../Context/Owner/ToastContext.js';
import { banks, monthOptions } from '../../../Data/ownerData.js';
import { downloadCsv, egp } from '../../../utils/ownerUtils.js';

export default function Earnings() {
  const { earnings, transactions, payout, savePayout } = useOwnerData();
  const toast = useToast();
  const [month, setMonth] = useState('2026-10');
  const [editing, setEditing] = useState(false);

  const m = earnings[month];
  const commission = Math.round(m.gross * 0.1);
  const net = m.gross - commission;
  const pending = Math.max(net - m.paid, 0);
  const list = transactions[month] ?? [];

  const rows = list.map((t, i) =>
    t.type === 'payout'
      ? { key: `${t.id}-${i}`, title: `Payout · ${t.date}`, parts: [t.stadium, egp(t.gross), t.method, t.status], actions: [] }
      : {
          key: `${t.id}-${i}`,
          title: `${t.id} · ${t.date}`,
          parts: [t.stadium, egp(t.gross), `${egp(t.gross * 0.1)} / ${egp(t.gross * 0.9)}`, t.status],
          actions: [],
        },
  );

  const downloadStatement = () =>
    downloadCsv(`statement-${month}.csv`, [
      ['Transaction', 'Date', 'Stadium', 'Gross (EGP)', 'Commission (EGP)', 'Net (EGP)', 'Status'],
      ...list.map((t) =>
        t.type === 'payout'
          ? ['Payout', t.date, t.stadium, t.gross, '', '', t.status]
          : [t.id, t.date, t.stadium, t.gross, t.gross * 0.1, t.gross * 0.9, t.status],
      ),
    ]);

  return (
    <>
      <PageHeading title="Earnings" subtitle="A clear view of your revenue, payouts and booking income." />

      <div className="grid w-full grid-cols-2 gap-[12px] sm:gap-[16px] lg:flex">
        <Metric value={egp(m.gross)} label="Gross venue revenue" sub={m.range} />
        <Metric value={egp(commission)} label="Platform commission" sub="10% of venue revenue" />
        <Metric value={egp(net)} label="Net earnings" sub={`${m.growth} vs last month`} />
        <Metric value={egp(pending)} label="Pending payout" sub={m.payoutDate && pending > 0 ? `Scheduled · ${m.payoutDate}` : 'Nothing scheduled'} />
      </div>

      <div className="flex w-full flex-col items-stretch gap-[20px] lg:flex-row lg:items-start">
        <Card className="min-w-0 flex-1">
          <p className="flex w-full items-baseline gap-[12px] text-[18px] font-bold text-[#17243B]">
            Revenue trend
            <SelectValue className="w-auto text-[13px] font-bold text-[#2563EB]" value={month} onChange={setMonth} options={monthOptions} aria-label="Month" />
          </p>
          <RevenueChart />
        </Card>

        <Card className="w-full shrink-0 lg:w-[340px]">
          <CardTitle>Your payout account</CardTitle>
          <p className="w-full text-[14px] font-bold text-[#17243B]">{payout.holder}</p>
          <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Bank  ·  ${payout.bank}`}</p>
          <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Account  ·  •••• ${payout.last4}`}</p>
          <p className="w-full whitespace-pre-wrap text-[14px] text-[#17243B]">{`Paid this month  ·  ${egp(m.paid)}`}</p>
          <Button className="w-full" onClick={() => setEditing(true)}>Manage payout details</Button>
        </Card>
      </div>

      <Card className="w-full">
        <CardTitle action="Download statement" onAction={downloadStatement}>Recent transactions</CardTitle>
        <DataTable
          columns={['Transaction', 'Stadium', 'Gross', 'Commission / net', 'Status']}
          empty="No transactions in this month."
          rows={rows}
        />
      </Card>

      <Notice title="How your earnings work">
        The EGP 30 player service fee is separate from venue revenue. Completed games enter your payout balance after a 24-hour settlement window. PZ-10482 is upcoming and not yet settled.
      </Notice>

      {editing && (
        <PayoutModal
          payout={payout}
          onClose={() => setEditing(false)}
          onSave={async (next) => {
            await savePayout(next);
            toast('Payout details saved');
          }}
        />
      )}
    </>
  );
}

function PayoutModal({ payout, onClose, onSave }) {
  const [holder, setHolder] = useState(payout.holder);
  const [bank, setBank] = useState(payout.bank);
  const [account, setAccount] = useState('');
  const [errors, setErrors] = useState({});

  const submit = async () => {
    const e = {};
    if (!holder.trim()) e.holder = 'Enter the account holder name.';
    const digits = account.replace(/\s/g, '');
    if (account && !/^\d{8,29}$/.test(digits)) e.account = 'Enter 8 to 29 digits.';
    setErrors(e);
    if (Object.keys(e).length) return;
    // Only the last 4 digits are kept in the UI state — send the full number to your backend, never store it here.
    await onSave({ holder: holder.trim(), bank, last4: digits ? digits.slice(-4) : payout.last4 });
    onClose();
  };

  return (
    <Modal title="Manage payout details" onClose={onClose} footer={<><Button onClick={onClose}>Cancel</Button><Button variant="primary" onClick={submit}>Save details</Button></>}>
      <Field label="Account holder" error={errors.holder}>
        <TextInput value={holder} onChange={(e) => setHolder(e.target.value)} />
      </Field>
      <Field label="Bank">
        <SelectValue value={bank} onChange={setBank} options={banks} />
      </Field>
      <Field label={`New account number (leave empty to keep •••• ${payout.last4})`} error={errors.account}>
        <TextInput inputMode="numeric" autoComplete="off" value={account} onChange={(e) => setAccount(e.target.value)} />
      </Field>
    </Modal>
  );
}
