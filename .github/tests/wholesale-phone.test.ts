import { expect, test } from "bun:test";
import {
  calculatePhoneBill,
  calculateState911,
  calculateWholesaleCosts,
  MICHIGAN_COUNTY_911,
} from "../../src/lib/wholesale-phone";

test("monthly phone service is $40 per line", () => {
  expect(calculatePhoneBill({ lines: 5, countyName: "Livingston" }).service).toBe(200);
});

test("the $4 recovery fee is charged once per account", () => {
  expect(calculatePhoneBill({ lines: 1, countyName: "Livingston" }).recoveryFee).toBe(4);
  expect(calculatePhoneBill({ lines: 50, countyName: "Livingston" }).recoveryFee).toBe(4);
});

test("Michigan tax is 6% of service plus the account recovery fee", () => {
  expect(calculatePhoneBill({ lines: 1, countyName: "Livingston" }).michiganTax).toBe(2.64);
});

test("Livingston County uses its $1.85 county charge plus $0.82 technical charge per line", () => {
  const estimate = calculatePhoneBill({ lines: 5, countyName: "Livingston" });
  expect(estimate.county911).toBe(9.25);
  expect(estimate.technical911).toBe(4.1);
});

test("state 911 charges the first 10 lines fully, then $0.25 per additional group of 10", () => {
  expect(calculateState911(10)).toBe(2.5);
  expect(calculateState911(11)).toBe(2.75);
  expect(calculateState911(20)).toBe(2.75);
  expect(calculateState911(21)).toBe(3);
});

test("five Livingston lines produce a complete monthly bill of $230.84", () => {
  expect(calculatePhoneBill({ lines: 5, countyName: "Livingston" }).total).toBe(230.84);
});

test("wholesale costs use $0.003 per minute and $0.50 per DID monthly", () => {
  expect(calculateWholesaleCosts({ lines: 5, minutesPerLine: 1000 })).toEqual({
    totalMinutes: 5000,
    minutesCost: 15,
    didCost: 2.5,
    total: 17.5,
  });
});

test("the calculator covers all 83 Michigan counties", () => {
  expect(MICHIGAN_COUNTY_911).toHaveLength(83);
  expect(new Set(MICHIGAN_COUNTY_911.map((county) => county.name)).size).toBe(83);
});
