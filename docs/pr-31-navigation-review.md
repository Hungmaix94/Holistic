# PR #31 navigation follow-up

## Changes

- Header and footer section navigation use plain hash links (`href="#section-id"`).
- Smooth scrolling is applied once in global CSS, so the header and footer behave the same without JavaScript handlers.
- The "Talk to Us" control uses `Button asChild` with a direct anchor child; it renders one interactive element, not a button nested in a link.
- The spacing between the affected homepage sections is retained in `HomePage`.
- The unrequested "Skip to content" control was removed from the header.

## Intentionally not added

- No custom click handler, `preventDefault`, or GSAP scroll animation. Native hash navigation already selects the target section and updates the URL.
- No new package or navigation abstraction.

## Accessibility

- Smooth scrolling is disabled for users who prefer reduced motion.
