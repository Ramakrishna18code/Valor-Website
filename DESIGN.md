# Valor Lift Services design system

Industrial editorial: a calm, precise engineering identity with strong information hierarchy and restrained action colour. The site uses deep engineering navy, warm neutral surfaces, steel text and a controlled orange accent. It avoids purple, novelty gradients, fake proof and repetitive rounded-card layouts.

Sora is used for display headings and Inter for body/interface text. Use wide editorial sections, technical linework, service lists and split content blocks. Keep request, phone and WhatsApp actions visible on mobile.

## Normative tokens

- Engineering navy: `#173d32` / dark ink: `#202826`
- Warm ivory: `#f7f4ec` / sage surface: `#dfe9dc`
- Steel text: `#74817b` / restrained action amber: `#d99a28`
- Display: Sora, with fluid `clamp()` sizing. Interface/body: Inter. Technical labels: DM Mono.

## Components

Shared components include the responsive header, mobile navigation, enquiry CTA/form, service list rows, editorial page intro, app detail blocks, regional confirmation note, resource list, legal review notice and footer. Interactive elements use semantic links/buttons, visible focus styling and reduced-motion-friendly transitions. Forms must keep the disabled/loading/error states and must not claim success unless the approved backend adapter returns a reference.

## Theme system

`src/theme.css` owns semantic colors, typography families, spacing primitives, focus rings and dark surfaces. `ThemeManager` follows `prefers-color-scheme` until a user choice is stored as `valor-theme` in local storage. Components consume semantic tokens rather than page-level theme hex values. Dark tokens use `#101820`, `#17232D`, `#202E39`, `#F2F0E9`, `#C0C9CD`, `#E58A4D` and `#35434D`.
