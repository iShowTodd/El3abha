export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export const isPhone = (v) => /^01[0125]\d{8}$/.test(v.replace(/[\s-]/g, ""));

export const MIN_PASSWORD = 8;
