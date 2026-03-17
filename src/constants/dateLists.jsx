export const dayList = Array.from({ length: 31 }, (_, i) => ({
  id: String(i + 1),
  value: String(i + 1),
}));

export const monthList = [
  { id: "1", value: "Januar" },
  { id: "2", value: "Februar" },
  { id: "3", value: "März" },
  { id: "4", value: "April" },
  { id: "5", value: "Mai" },
  { id: "6", value: "Juni" },
  { id: "7", value: "Juli" },
  { id: "8", value: "August" },
  { id: "9", value: "September" },
  { id: "10", value: "Oktober" },
  { id: "11", value: "November" },
  { id: "12", value: "Dezember" },
];

const currentYear = new Date().getFullYear();
export const yearList = Array.from(
  { length: currentYear - 1900 + 1 },
  (_, i) => {
    const year = 1900 + i;
    return { id: String(year), value: String(year) };
  }
);