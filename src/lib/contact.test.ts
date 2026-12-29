import assert from "node:assert/strict";
import { test } from "node:test";
import { HAYLEE_EMAIL, HAYLEE_SMS_HREF, privateClassInquiry } from "./contact";

test("Gmail, mail apps and SMS preserve the private class draft as written", () => {
  const dates = "Jan 9 & 23 + Feb 13? #2";
  const draft = privateClassInquiry("5", `  ${dates}  `);
  assert.ok(draft.message.includes("for 5 people"));
  assert.ok(draft.message.includes(`dates are ${dates}.`));
  const gmail = new URL(draft.gmail);
  const email = new URL(draft.email);
  const sms = new URL(draft.sms);
  assert.equal(gmail.origin, "https://mail.google.com");
  assert.equal(gmail.searchParams.get("view"), "cm");
  assert.equal(gmail.searchParams.get("to"), HAYLEE_EMAIL);
  assert.equal(email.protocol, "mailto:");
  assert.equal(email.pathname, HAYLEE_EMAIL);
  assert.equal(gmail.searchParams.get("su"), "Private sourdough class");
  assert.equal(email.searchParams.get("subject"), gmail.searchParams.get("su"));
  assert.equal(sms.protocol + sms.pathname, HAYLEE_SMS_HREF);
  for (const url of [gmail, email, sms]) {
    assert.equal(url.searchParams.get("body"), draft.message);
  }
});

test("a private class inquiry can omit the group size and dates", () => {
  const { message } = privateClassInquiry("", "   ");
  assert.doesNotMatch(message, /people|preferred dates/);
  assert.match(message, /availability and pricing/);
});
