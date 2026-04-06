# Design System Specification: High-Octane Precision

## 1. Overview & Creative North Star: "The Synthetic Edge"
This design system is built on the philosophy of **"The Synthetic Edge."** It represents a collision between the clinical precision of high-end consumer electronics and the visceral, high-fps energy of competitive gaming culture. 

To break the "template" look, we move away from static, boxy grids. Instead, we utilize **intentional asymmetry**, **overlapping glass surfaces**, and **light-leaks** to create a sense of depth that feels like a high-performance HUD. We do not use borders to define space; we use light, blur, and tonal shifts to guide the eye. Every element should feel like it is powered by an internal light source, floating in a deep, pressurized vacuum.

---

## 2. Colors & Surface Logic

### The Palette
The color logic leverages the high-contrast tension between the deep `#131313` base and the volatile energy of "Electric Neon Green" and "Digital Purple."

*   **Primary (Energy):** `primary` (#efffe3) and `primary_container` (#39ff14). Used for critical actions and "active" states.
*   **Secondary (Atmosphere):** `secondary` (#ebb2ff) and `secondary_container` (#b600f8). Used for secondary progression, highlights, and accentuating the futuristic vibe.
*   **Tertiary (Precision):** `tertiary` (#ecfdff) and `tertiary_container` (#55f2ff). Reserved for data, technical readouts, and cooling effects.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined through:
1.  **Background Shifts:** Placing a `surface_container_low` card atop a `surface` background.
2.  **Luminous Gradients:** Using a subtle 1px inner-glow (using `primary` at 10% opacity) instead of a solid stroke.
3.  **Negative Space:** Relying on the spacing scale to create distinct visual groupings.

### The "Glass & Gradient" Rule
To achieve the high-tech aesthetic, all primary floating elements must utilize **Glassmorphism**:
*   **Background:** Use `surface_variant` or `surface_container_high` with an opacity of 60-80%.
*   **Effect:** Apply a `backdrop-filter: blur(20px)`.
*   **The Signature Glow:** CTAs should never be flat. Use a linear gradient from `primary_fixed` to `primary_container` at a 135-degree angle to simulate "RGB" light flow.

---

## 3. Typography: Editorial Kineticism

The typography strategy pairs the architectural weight of **Space Grotesk** with the utilitarian clarity of **Manrope**.

*   **Display & Headlines (Space Grotesk):** These are your brand’s "voice." Use `display-lg` for hero moments with tight letter-spacing (-0.04em). The goal is to feel massive and immovable, like a monolithic structure.
*   **Titles & Body (Manrope):** `title-lg` down to `body-sm`. Manrope provides a neutral, high-readability balance to the aggressive headings.
*   **Labels (Inter):** Reserved for technical data, specs, and micro-copy. Use `label-md` in all-caps with increased letter-spacing (0.1em) to mimic hardware serial numbers.

**Typography Hierarchy:**
- **Primary Headers:** Bold, aggressive, and often white (`on_surface`) to pop against the dark void.
- **Support Text:** Use `on_surface_variant` to create a natural hierarchy, ensuring the eye isn't overwhelmed by bright text everywhere.

---

## 4. Elevation & Depth: Tonal Layering

We do not "drop shadows" on everything. We "lift" surfaces through light.

*   **The Layering Principle:** 
    *   **Level 0 (Base):** `surface` (#131313).
    *   **Level 1 (Sections):** `surface_container_low`.
    *   **Level 2 (Cards/Modules):** `surface_container_high`.
    *   **Level 3 (Popovers/Tooltips):** `surface_bright` + Glassmorphism.
*   **Ambient Shadows:** For Level 3 elements, use a shadow with a blur radius of 40px and a 6% opacity, tinted with `surface_tint`. This creates a soft "aura" rather than a dark smudge.
*   **The "Ghost Border" Fallback:** If a container is lost in the darkness, apply a 1px stroke using `outline_variant` at **15% opacity**. It should be felt, not seen.

---

## 5. Components: Forged in Light

### Buttons
*   **Primary:** Gradient fill (`primary_fixed` to `primary_container`). Border-radius `md`. On hover, add a `primary` outer glow (8px blur).
*   **Secondary:** Ghost style. Transparent fill, `outline` stroke at 40% opacity. On hover, the background fills with `secondary_container` at 10% opacity.
*   **Tertiary:** Text-only, using `secondary_fixed_dim` with a subtle underline that expands on hover.

### Cards & Lists
*   **No Dividers:** Lists use `surface_container_lowest` for even-numbered items to create a "zebra" effect without lines.
*   **Cards:** Use `xl` roundedness for a soft-tech feel. Background is `surface_container_high` with a 20px backdrop blur.

### Input Fields
*   **Default:** `surface_container_highest` background, no border, `sm` roundedness.
*   **Focus State:** A 1px "Electric Green" (`primary_container`) soft-glow border and a subtle internal gradient transition.

### Custom Component: The "Pulse" Chip
For gaming status (Online, In-Game, In-Queue), use a selection chip with a small glowing dot using `primary_fixed` that has a slow, 2-second opacity pulse animation (100% to 40%).

---

## 6. Do’s and Don’ts

### Do
*   **Use Asymmetry:** Place a large `display-lg` headline overlapping a glass container to create an editorial, high-end feel.
*   **Leverage Blurs:** Use large, colorful "blobs" of `secondary_container` and `tertiary_container` deep in the background (z-index: -1) to create atmospheric depth.
*   **Respect the Void:** Leave ample "dead space" (surface #131313) to allow the neon elements to feel meaningful.

### Don't
*   **No Pure White:** Never use `#FFFFFF` for text or backgrounds. Use `on_surface` (#e5e2e1) to prevent eye strain in ultra-dark environments.
*   **No Default Grids:** Avoid 12-column layouts that look like a generic dashboard. Shift columns or vary widths to create a "custom-built" look.
*   **No Hard Edges on Light:** Never use high-opacity neon glows. They should feel like soft gas, not neon tubes. Keep glow opacities under 30%.