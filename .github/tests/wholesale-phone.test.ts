import { expect, test } from "bun:test";
import {
  calculatePhoneBill,
  calculateWholesaleCosts,
} from "../../src/lib/wholesale-phone";

test("monthly phone service is $40 per line", () => {
  expect(calculatePhoneBill(5).service).toBe(200);
});

test("the $4 recovery fee is charged once per account", () => {
  expect(calculatePhoneBill(1).recoveryFee).toBe(4);
  expect(calculatePhoneBill(50).recoveryFee).toBe(4);
});

test("Michigan tax is 6% of service plus the account recovery fee", () => {
  expect(calculatePhoneBill(1).michiganTax).toBe(2.64);
});

test("911 is estimated at $3.50 per line each month", () => {
  expect(calculatePhoneBill(1).estimated911).toBe(3.5);
  expect(calculatePhoneBill(5).estimated911).toBe(17.5);
});

test("five lines produce a complete monthly bill of $233.74", () => {
  expect(calculatePhoneBill(5)).toEqual({
    service: 200,
    recoveryFee: 4,
    michiganTax: 12.24,
    estimated911: 17.5,
    total: 233.74,
    perLine: 46.75,
  });
});

test("wholesale costs use $0.003 per minute and $0.50 per DID monthly", () => {
  expect(calculateWholesaleCosts({ lines: 5, minutesPerLine: 1000 })).toEqual({
    totalMinutes: 5000,
    minutesCost: 15,
    didCost: 2.5,
    total: 17.5,
  });
});
