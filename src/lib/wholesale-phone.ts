export const MONTHLY_LINE_RATE = 40;
export const ACCOUNT_RECOVERY_FEE = 4;
export const MICHIGAN_TELECOM_TAX_RATE = 0.06;
export const ESTIMATED_911_PER_LINE = 3.5;
export const WHOLESALE_MINUTE_RATE = 0.003;
export const WHOLESALE_DID_RATE = 0.5;

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculatePhoneBill(lines: number) {
  const service = roundMoney(lines * MONTHLY_LINE_RATE);
  const recoveryFee = ACCOUNT_RECOVERY_FEE;
  const michiganTax = roundMoney(
    (service + recoveryFee) * MICHIGAN_TELECOM_TAX_RATE,
  );
  const estimated911 = roundMoney(lines * ESTIMATED_911_PER_LINE);
  const total = roundMoney(service + recoveryFee + michiganTax + estimated911);

  return {
    service,
    recoveryFee,
    michiganTax,
    estimated911,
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
