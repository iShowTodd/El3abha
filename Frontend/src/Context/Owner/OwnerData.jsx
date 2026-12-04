import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { OwnerDataContext } from './OwnerDataContext.js';
import * as api from '../../services/ownerService.js';

export function OwnerDataProvider({ children }) {
  const { pathname } = useLocation();
  const isOwnerRoute = pathname === '/owner' || pathname.startsWith('/owner/');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let off = false;
    api.getWorkspace().then((d) => !off && setData(d)).catch((e) => !off && setError(e));
    return () => {
      off = true;
    };
  }, []);

  const actions = useMemo(
    () => ({
      async saveStadium(draft) {
        const saved = await api.saveStadium(draft);
        const isNew = !saved.id;
        const record = isNew
          ? { ...saved, id: `s${Date.now()}`, status: 'pending', rating: 0, reviews: 0, bookingsByMonth: {} }
          : saved;
        setData((cur) => ({
          ...cur,
          stadiums: isNew
            ? [...cur.stadiums, record]
            : cur.stadiums.map((s) => (s.id === record.id ? { ...s, ...record } : s)),
        }));
        return record;
      },
      async setStadiumStatus(id, status) {
        await api.setStadiumStatus(id, status);
        setData((cur) => ({ ...cur, stadiums: cur.stadiums.map((s) => (s.id === id ? { ...s, status } : s)) }));
      },
      async cancelBooking(id, reason) {
        await api.cancelBooking(id, reason);
        setData((cur) => ({
          ...cur,
          bookings: cur.bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled', cancelReason: reason } : b)),
        }));
      },
      async blockSlot(stadiumId, key, reason) {
        await api.blockSlot(stadiumId, key, reason);
        setData((cur) => ({
          ...cur,
          slotOverrides: {
            ...cur.slotOverrides,
            [stadiumId]: { ...(cur.slotOverrides[stadiumId] || {}), [key]: { status: 'blocked', label: `Blocked · ${reason}` } },
          },
        }));
      },
      async saveOpeningHours(id, hours) {
        await api.saveOpeningHours(id, hours);
        setData((cur) => ({ ...cur, stadiums: cur.stadiums.map((s) => (s.id === id ? { ...s, ...hours } : s)) }));
      },
      async savePayout(payout) {
        const saved = await api.savePayout(payout);
        setData((cur) => ({ ...cur, payout: saved }));
      },
      markNotificationsRead() {
        setData((cur) => ({ ...cur, notifications: cur.notifications.map((n) => ({ ...n, unread: false })) }));
      },
    }),
    [],
  );

  if (isOwnerRoute && error) return <p className="p-10 text-[14px] text-[#C0353F]">We couldn’t load your venues. Refresh the page to try again.</p>;
  if (isOwnerRoute && !data) return <p className="p-10 text-[14px] text-[#64748B]">Loading your venues…</p>;
  return <OwnerDataContext.Provider value={data ? { ...data, ...actions } : null}>{children}</OwnerDataContext.Provider>;
}
