import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MOBILE_NAVIGATION_ID,
  mobileMenuDisclosureProps
} from "./mobile-menu-accessibility";

test("mobile menu disclosure exposes its current state and controlled navigation", () => {
  const closed = mobileMenuDisclosureProps(false);
  const open = mobileMenuDisclosureProps(true);

  assert.equal(closed["aria-expanded"], false);
  assert.equal(open["aria-expanded"], true);
  assert.equal(closed["aria-controls"], MOBILE_NAVIGATION_ID);
  assert.equal(open["aria-controls"], MOBILE_NAVIGATION_ID);
});
