# Module 19: Exercises

1. **Email Format Validator:** Write a practical regex `isValidEmail(str)` validating `local@domain.tld` (no spaces, at least 2-char TLD).
2. **Extract Hashtags:** Write `extractHashtags(post)` returning all `#tag` names (letters/digits/underscore) without the `#` using lookbehind or capture groups.
3. **Mask Credit Card:** Replace all digits except the last 4 in `"4111-2222-3333-4444"` using lookahead regex `/(?=.{4,}$)\d/g` or equivalent.
4. **CamelCase to kebab-case:** Convert `"backgroundColorPrimary"` into `"background-color-primary"` with `.replace()`.
