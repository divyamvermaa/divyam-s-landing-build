# Trust strip and package card fixes

## Implementation
- Rework the trust strip into a one-column, two-column, and four-column grid with equal item padding and breakpoint-specific internal dividers.
- Split each package card into content and action areas so prices, availability labels, and booking buttons align within every grid row.
- Add the Child Health Check package as the final full-body package with the supplied copy and price.
- Extend package tests to prove the ₹2,050 price equals the six listed test prices from the typed price catalogue.

## Verification
- Run the relevant tests and confirm the preview build is clean.
- Test the production build at 390px, 768px, and 1280px for trust-strip dividers, icon alignment, package action alignment, the new card, console errors, and horizontal overflow.
