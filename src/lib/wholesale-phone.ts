export const MONTHLY_LINE_RATE = 40;
export const ACCOUNT_RECOVERY_FEE = 4;
export const MICHIGAN_TELECOM_TAX_RATE = 0.06;
export const STATE_911_RATE = 0.25;
export const TECHNICAL_911_RATE = 0.82;
export const WHOLESALE_MINUTE_RATE = 0.003;
export const WHOLESALE_DID_RATE = 0.5;

export const MICHIGAN_COUNTY_911 = [
  { name: "Alcona", countyCharge: 3.0 },
  { name: "Alger", countyCharge: 0.42 },
  { name: "Allegan", countyCharge: 3.0 },
  { name: "Alpena", countyCharge: 3.0 },
  { name: "Antrim", countyCharge: 0 },
  { name: "Arenac", countyCharge: 0.42 },
  { name: "Baraga", countyCharge: 0.42 },
  { name: "Barry", countyCharge: 0 },
  { name: "Bay", countyCharge: 0 },
  { name: "Benzie", countyCharge: 3.0 },
  { name: "Berrien", countyCharge: 0.42 },
  { name: "Branch", countyCharge: 2.95 },
  { name: "Calhoun", countyCharge: 0.6 },
  { name: "Cass", countyCharge: 1.39 },
  { name: "Charlevoix", countyCharge: 0.61 },
  { name: "Cheboygan", countyCharge: 0.61 },
  { name: "Chippewa", countyCharge: 2.75 },
  { name: "Clare", countyCharge: 1.75 },
  { name: "Clinton", countyCharge: 1.5 },
  { name: "Crawford", countyCharge: 2.35 },
  { name: "Delta", countyCharge: 0.8 },
  { name: "Dickinson", countyCharge: 0.68 },
  { name: "Eaton", countyCharge: 1.65 },
  { name: "Emmet", countyCharge: 0.61 },
  { name: "Genesee", countyCharge: 3.0 },
  { name: "Gladwin", countyCharge: 0.51 },
  { name: "Gogebic", countyCharge: 2.5 },
  { name: "Grand Traverse", countyCharge: 2.5 },
  { name: "Gratiot", countyCharge: 3.0 },
  { name: "Hillsdale", countyCharge: 3.0 },
  { name: "Houghton", countyCharge: 1.1 },
  { name: "Huron", countyCharge: 2.2 },
  { name: "Ingham", countyCharge: 1.8 },
  { name: "Ionia", countyCharge: 3.0 },
  { name: "Iosco", countyCharge: 0.2 },
  { name: "Iron", countyCharge: 0 },
  { name: "Isabella", countyCharge: 3.0 },
  { name: "Jackson", countyCharge: 1.5 },
  { name: "Kalamazoo", countyCharge: 0.42 },
  { name: "Kalkaska", countyCharge: 2.52 },
  { name: "Kent", countyCharge: 1.15 },
  { name: "Keweenaw", countyCharge: 0 },
  { name: "Lake", countyCharge: 0 },
  { name: "Lapeer", countyCharge: 2.29 },
  { name: "Leelanau", countyCharge: 0.42 },
  { name: "Lenawee", countyCharge: 3.0 },
  { name: "Livingston", countyCharge: 1.85 },
  { name: "Luce", countyCharge: 0.99 },
  { name: "Mackinac", countyCharge: 2.5 },
  { name: "Macomb", countyCharge: 0.42 },
  { name: "Manistee", countyCharge: 0 },
  { name: "Marquette", countyCharge: 0.42 },
  { name: "Mason", countyCharge: 2.09 },
  { name: "Mecosta", countyCharge: 3.0 },
  { name: "Menominee", countyCharge: 2.12 },
  { name: "Midland", countyCharge: 0 },
  { name: "Missaukee", countyCharge: 3.0 },
  { name: "Monroe", countyCharge: 2.0 },
  { name: "Montcalm", countyCharge: 3.0 },
  { name: "Montmorency", countyCharge: 3.0 },
  { name: "Muskegon", countyCharge: 2.75 },
  { name: "Newaygo", countyCharge: 3.0 },
  { name: "Oakland", countyCharge: 0.42 },
  { name: "Oceana", countyCharge: 2.09 },
  { name: "Ogemaw", countyCharge: 1.38 },
  { name: "Ontonagon", countyCharge: 0.51 },
  { name: "Osceola", countyCharge: 3.0 },
  { name: "Oscoda", countyCharge: 0.45 },
  { name: "Otsego", countyCharge: 3.0 },
  { name: "Ottawa", countyCharge: 0 },
  { name: "Presque Isle", countyCharge: 2.75 },
  { name: "Roscommon", countyCharge: 0 },
  { name: "Saginaw", countyCharge: 2.65 },
  { name: "Sanilac", countyCharge: 0.44 },
  { name: "Schoolcraft", countyCharge: 0.42 },
  { name: "Shiawassee", countyCharge: 2.65 },
  { name: "St. Clair", countyCharge: 0.6 },
  { name: "St. Joseph", countyCharge: 0.42 },
  { name: "Tuscola", countyCharge: 2.03 },
  { name: "Van Buren", countyCharge: 3.0 },
  { name: "Washtenaw", countyCharge: 0.43 },
  { name: "Wayne", countyCharge: 0.42 },
  { name: "Wexford", countyCharge: 3.0 },
] as const;

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function getCounty911Rate(countyName: string) {
  const county = MICHIGAN_COUNTY_911.find((item) => item.name === countyName);
  if (!county) throw new Error(`Unknown Michigan county: ${countyName}`);
  return county;
}

export function calculateState911(lines: number) {
  const firstTenLines = Math.min(lines, 10) * STATE_911_RATE;
  const additionalLineGroups = Math.ceil(Math.max(lines - 10, 0) / 10);
  return roundMoney(firstTenLines + additionalLineGroups * STATE_911_RATE);
}

export function calculatePhoneBill({
  lines,
  countyName,
}: {
  lines: number;
  countyName: string;
}) {
  const county = getCounty911Rate(countyName);
  const service = roundMoney(lines * MONTHLY_LINE_RATE);
  const recoveryFee = ACCOUNT_RECOVERY_FEE;
  const michiganTax = roundMoney(
    (service + recoveryFee) * MICHIGAN_TELECOM_TAX_RATE,
  );
  const county911 = roundMoney(lines * county.countyCharge);
  const technical911 = roundMoney(lines * TECHNICAL_911_RATE);
  const state911 = calculateState911(lines);
  const total = roundMoney(
    service + recoveryFee + michiganTax + county911 + technical911 + state911,
  );

  return {
    service,
    recoveryFee,
    michiganTax,
    county911,
    technical911,
    state911,
    total,
    perLine: roundMoney(total / lines),
  };
}

export function calculateWholesaleCosts({
  lines,
  minutesPerLine,
}: {
  lines: number;
  minutesPerLine: number;
}) {
  const totalMinutes = lines * minutesPerLine;
  const minutesCost = roundMoney(totalMinutes * WHOLESALE_MINUTE_RATE);
  const didCost = roundMoney(lines * WHOLESALE_DID_RATE);
  return {
    totalMinutes,
    minutesCost,
    didCost,
    total: roundMoney(minutesCost + didCost),
  };
}
