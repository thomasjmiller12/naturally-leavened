import assert from "node:assert/strict";
import { test } from "node:test";
import { isSoldOut, nextAvailable, sessionLabels, type Session } from "./class-schedule";

const pacific = "America/Los_Angeles";
const session: Session = {
  start: "2027-01-10T02:00:00Z",
  durationMins: 180,
  spotsLeft: 4,
  date: "2027-01-09",
  url: "https://cal.com/",
  calLink: "baker/class",
};

test("the homepage passes over sold-out dates without hiding them on Classes", () => {
  const full = { ...session, spotsLeft: 0 };
  const lastSeat = { ...session, start: "2027-01-23T18:00:00Z", spotsLeft: 1 };
  assert.equal(nextAvailable([full, lastSeat]), lastSeat);
  assert.equal(nextAvailable([full]), undefined);
  assert.equal(nextAvailable([]), undefined);
  assert.equal(isSoldOut({ ...session, spotsLeft: -1 }), true);
  assert.equal(isSoldOut({ ...session, spotsLeft: null }), false);
});

test("evening classes keep their California date when UTC is a day ahead", () => {
  const labels = sessionLabels(session, pacific);
  assert.equal(labels.full, "Saturday, January 9, 2027");
  assert.equal(labels.short, "Saturday, January 9");
  assert.equal(labels.hours, "6 pm – 9 pm");
  assert.equal(labels.day, "9");
});

test("summer dates and partial hours use the scheduled start and duration", () => {
  const summer = { ...session, start: "2027-07-03T17:30:00Z", durationMins: 150 };
  assert.equal(sessionLabels(summer, pacific).hours, "10:30 am – 1 pm");
});
