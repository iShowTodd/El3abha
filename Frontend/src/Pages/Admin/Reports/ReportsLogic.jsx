import { useState } from "react";
import { getReportsData } from "../../../services/adminService.js";
import { downloadCsv } from "../../../utils/downloadCsv.js";

export default function useReports({ defaultPeriod, allSports, allCities }) {
  const data = getReportsData();
  const [period, setPeriod] = useState(defaultPeriod);
  const [sport, setSport] = useState(allSports);
  const [city, setCity] = useState(allCities);

  const visible = data.stadiums.filter((s) => {
    const sportOk = sport === allSports || s.sport === sport;
    const cityOk = city === allCities || s.city === city;
    return sportOk && cityOk;
  });

  const totalBookings = visible.reduce((sum, s) => sum + s.bookings, 0);

  const sportRows = data.sports.map((name) => {
    const count = visible
      .filter((s) => s.sport === name)
      .reduce((sum, s) => sum + s.bookings, 0);
    const share = totalBookings === 0 ? 0 : Math.round((count / totalBookings) * 100);
    return { name, count, share };
  });

  function exportReport() {
    const header = "Stadium,Owner,Sport,City,Bookings,Revenue,Occupancy";
    const rows = visible.map(
      (s) => `${s.name},${s.owner},${s.sport},${s.city},${s.bookings},${s.revenue},${s.occupancy}%`
    );
    downloadCsv("report.csv", [header, ...rows].join("\n"));
  }

  return {
    stats: data.stats,
    sportOptions: data.sportOptions,
    cityOptions: data.cityOptions,
    period, setPeriod,
    sport, setSport,
    city, setCity,
    visible, sportRows, exportReport,
  };
}
