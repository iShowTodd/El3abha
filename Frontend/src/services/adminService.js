// Backend/service layer for the Admin module.
// Today every function returns mock data from adminData.js.
// Later, replace the bodies with real API calls (fetch/axios) — hooks and views won't change.
import * as data from "../Data/adminData.js";

export function getOverviewData() {
  return {
    stats: data.overviewStats,
    actions: data.overviewActions,
    activity: data.recentActivity,
  };
}

export function getBookingsData() {
  return {
    bookings: data.bookings,
    monthTotal: data.bookingsMonthTotal,
  };
}

export function getComplaintsData() {
  return {
    admins: data.complaintAdmins,
    resolutionTypes: data.resolutionTypes,
    complaints: data.complaints,
  };
}

export function getReportsData() {
  return {
    stats: data.reportStats,
    stadiums: data.reportStadiums,
    sportOptions: data.sportOptions,
    cityOptions: data.cityOptions,
    sports: data.reportSports,
  };
}

export function getSettingsData() {
  return {
    general: data.defaultGeneralSettings,
    policies: data.defaultPolicies,
    notifications: data.defaultNotifications,
    admins: data.settingsAdmins,
  };
}

export function getSportsCategoriesData() {
  return { categories: data.sportsCategories };
}

export function getStadiumApprovalsData() {
  return {
    stadiums: data.approvalStadiums,
  };
}

export function getUsersOwnersData() {
  return {
    accounts: data.accounts,
    total: data.accountsTotal,
  };
}
