# 10 — Accessibility, Ethics, and Legal

## 1. Accessibility standard

Target **WCAG 2.2 AA** across the platform.

### Perceivable

- Text alternatives for images, diagrams, and 3D scenes.
- Captions and transcripts for video/audio.
- Sufficient contrast.
- Content reflows at 320px width.
- No information conveyed by color alone.

### Operable

- Full keyboard navigation.
- Visible focus.
- Skip links.
- No time limits by default.
- Pause/stop for motion.
- Touch targets at least 44×44px.

### Understandable

- Consistent navigation.
- Clear error messages.
- Labels and instructions.
- Predictable behavior.

### Robust

- Semantic HTML.
- ARIA only when necessary.
- Tested with NVDA and VoiceOver.
- Works with browser zoom at 200%.

## 2. 3D accessibility

Every 3D lab must provide:

- A 2D diagram or canvas equivalent.
- A data table or text summary of current state.
- Keyboard controls with documented keys.
- Screen-reader description of scene and changes.
- Reduced-motion mode.
- A “skip interactive” path that still allows mastery.
- Captions/transcripts for narration.
- Colorblind-safe encoding.

Never make 3D interaction the only way to learn or pass.

## 3. Content accessibility

- Alt text describes purpose, not just appearance.
- Long descriptions for complex diagrams.
- Headings in order.
- Lists for lists; tables for data.
- Math with accessible markup.
- Code blocks labeled with language.
- Link text meaningful out of context.
- No text baked into images.

## 4. Ethics

### Teach limitations

- Models are not oracles.
- Uncertainty and failure modes matter.
- Evaluation is part of building.
- Data provenance and consent matter.

### Include safety everywhere

- Bias and fairness
- Privacy
- Security
- Misuse
- Environmental cost
- Labor impacts
- Regulation

### Avoid hype

- No “AGI is here” framing.
- No job guarantees.
- No anthropomorphic claims without qualification.
- No “one course to rule them all.”

## 5. Sensitive content

- Content warnings for datasets involving people.
- No real personal data in examples.
- Use synthetic or public datasets.
- Avoid reproducing harmful content unnecessarily.
- Provide context for historical harms.

## 6. Minors

- Do not design for children under 13 in MVP.
- If later, comply with COPPA/GDPR-K.
- No accounts for minors without guardian consent.
- No direct messaging.

## 7. Privacy

- Data minimization.
- No ad trackers.
- Privacy-friendly analytics.
- Clear privacy policy.
- Export and delete data.
- No selling data.
- No training models on learner data without explicit consent.

## 8. Licensing

- Original content licensed deliberately (e.g., CC BY-SA 4.0 for text, MIT for code) — choose after review.
- Verify licenses for third-party assets.
- Attribute as required.
- Keep a source register.
- Do not reuse NC content in monetized contexts without permission.
- Do not imply endorsement by source providers.

## 9. Disclaimers

- Educational content only.
- Not professional advice.
- Not accreditation.
- No job guarantee.
- AI outputs can be wrong.
- Verify before using in production.

## 10. Security and abuse

- No secrets in client code.
- Validate external links.
- Moderate community spaces.
- Rate-limit optional APIs.
- Protect against prompt injection in AI tutor features.
- Do not execute untrusted code server-side.

## 11. Regulatory awareness

- EU AI Act risk categories
- GDPR data rights
- Accessibility laws (ADA, EAA)
- Sector rules for health/finance
- Export controls for some models

Content should explain these at a high level without pretending to be legal advice.
