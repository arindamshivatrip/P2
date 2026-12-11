export const MOBILE_NAVIGATION_ID = "mobile-primary-navigation";

export function mobileMenuDisclosureProps(expanded: boolean) {
  return {
    "aria-expanded": expanded,
    "aria-controls": MOBILE_NAVIGATION_ID
  };
}
