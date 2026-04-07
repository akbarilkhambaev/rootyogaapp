# Design System Strategy: The Grounded Editorial

## 1. Overview & Creative North Star: "The Sacred Space"
This design system is not merely a digital interface; it is a digital sanctuary. Our Creative North Star is **"The Sacred Space"**—an editorial-inspired framework that prioritizes breath, stability, and organic flow over rigid digital structures. 

To break the "template" look of standard fitness platforms, we eschew traditional grids in favor of **Intentional Asymmetry**. Imagine a high-end lifestyle magazine: text may overlap image containers, and white space is treated as a functional element rather than "empty" space. This creates an atmosphere of professional calm and spiritual groundedness, moving the user from a state of "doing" to a state of "being."

## 2. Color & Tonal Architecture
The palette transitions away from clinical whites into a spectrum of warm, mineral-inspired tones. We define space through weight and warmth rather than lines.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section content. Boundaries must be defined through background color shifts. For example, a `surface-container-low` section should sit against a `surface` background to create a "zone" without the harshness of a stroke.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical, tactile layers—like handmade paper stacked upon a wooden table.
*   **Base:** `surface` (#fcf9f4) – The primary canvas.
*   **Nesting:** Use `surface-container-low` (#f6f3ee) for large sectioning and `surface-container-highest` (#e5e2dd) for interactive elements that need to feel "elevated" or closer to the user.
*   **Signature Textures:** For Hero sections and primary CTAs, use subtle linear gradients transitioning from `primary` (#412817) to `primary-container` (#5a3e2b). This adds a "soulful" depth that prevents the design from feeling flat or "web 1.0."

### The "Glass & Gradient" Rule
To evoke the "spiritual" aspect of the brand, use Glassmorphism for floating navigation bars or overlay modals. Use semi-transparent `surface` colors with a `backdrop-blur` (12px–20px). This allows the organic colors of yoga photography to bleed through the UI, softening the interface.

## 3. Typography: The Editorial Voice
Our typography scale is designed to feel like a high-end publication—authoritative yet gentle.

*   **Display & Headlines (Noto Serif):** These are our "anchors." Use `display-lg` for hero moments to evoke tradition and stability. High contrast in scale (e.g., a `display-lg` title paired with a `body-md` description) is encouraged to create professional drama.
*   **Body & UI (Manrope):** A modern sans-serif that ensures legibility. Use `body-lg` for introductory paragraphs to maintain an "expensive" editorial feel.
*   **Hierarchy:** Always prioritize the Serif for emotional resonance and the Sans-Serif for functional clarity.

## 4. Elevation & Depth: Tonal Layering
We do not use elevation to denote "z-index" in the traditional sense; we use it to denote "tranquility."

*   **The Layering Principle:** Place a `surface-container-lowest` (#ffffff) card on a `surface-container-low` (#f6f3ee) background. This creates a "soft lift" that feels natural and light.
*   **Ambient Shadows:** If a card must float (e.g., a floating video player), use a shadow with a 32px blur and 4% opacity. The shadow color should be a tinted version of `on-surface` (#1c1c19) rather than pure black, mimicking natural light filtered through a soft lens.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` (#d3c3bb) at 15% opacity. High-contrast borders are strictly forbidden.

## 5. Components

### Buttons
*   **Primary:** Background: `primary` (#412817); Text: `on-primary` (#ffffff). Shape: `xl` (1.5rem) or `full` for a pebble-like, organic feel.
*   **Secondary:** Background: `secondary-container` (#d2e6bc); Text: `on-secondary-container` (#576846). Use these for "soft" actions like "Save for Later."
*   **Tertiary:** Ghost style. Text: `primary`. No background, no border.

### Cards & Lists
*   **Constraint:** No divider lines. Separate list items using 16px–24px of vertical white space or a subtle toggle between `surface` and `surface-container-low`.
*   **Video Cards:** Use `lg` (1rem) rounded corners. The title should be in `title-md` (Manrope) for clarity, with a `label-md` category tag in `secondary`.

### Input Fields
*   **Style:** Filled style using `surface-container-highest`. No bottom line. Use `md` (0.75rem) corner radius. Focus state is indicated by a subtle shift to `primary` for the label color, not a thick border.

### Specialized Component: The "Zen Loader"
Instead of a standard spinning circle, use a gentle breathing expansion/contraction animation of the `secondary` (#526442) color to reflect the yoga "breath" during content transitions.

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical margins (e.g., 10% left, 15% right) for editorial layouts.
*   **Do** lean into the `secondary` (Sage Green) for "Growth" and "Action" related elements.
*   **Do** use plenty of white space—if it feels "too empty," you are likely on the right track.

### Don't:
*   **Don't** use pure black (#000000). Use `primary` or `on-surface` for all "dark" elements to keep the palette earthy.
*   **Don't** use sharp 90-degree corners. Everything must feel "tumbled" and soft, like a river stone.
*   **Don't** use standard "drop shadows." If the element doesn't feel like it's naturally resting on a surface, the shadow is too heavy.

### Accessibility Note:
While we use soft tones, always ensure the `on-surface` text on `surface-container` backgrounds meets a minimum 4.5:1 contrast ratio. Stability and safety also apply to the readability of our platform.