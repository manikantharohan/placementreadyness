# KodNest Premium Build System
## Design System Documentation

### Design Philosophy
**Calm, Intentional, Coherent, Confident**

This design system embodies a serious B2C product aesthetic. It is:
- ✅ Calm and professional
- ✅ Intentional in every decision
- ✅ Coherent across all components
- ✅ Confident without being flashy

**What we avoid:**
- ❌ Flashy animations
- ❌ Loud colors
- ❌ Playful elements
- ❌ Hackathon-style designs
- ❌ Gradients
- ❌ Glassmorphism
- ❌ Neon colors
- ❌ Animation noise

---

## Color System

### Primary Colors
- **Background**: `#F7F6F3` (off-white)
- **Primary Text**: `#111111` (near black)
- **Accent**: `#8B0000` (deep red)

### Semantic Colors
- **Success**: Muted green (`#4A7C59`)
- **Warning**: Muted amber (`#B8860B`)

### Usage Rules
- Maximum 4 colors across entire system
- No color variations beyond these core colors
- Maintain consistency in all contexts

---

## Typography

### Headings
- **Font**: Serif font family
- **Size**: Large, confident
- **Spacing**: Generous spacing between elements
- **Weight**: Bold/strong for hierarchy

### Body Text
- **Font**: Clean sans-serif
- **Size**: 16–18px
- **Line Height**: 1.6–1.8
- **Max Width**: 720px for text blocks
- **No decorative fonts**
- **No random sizes**

---

## Spacing System

**Consistent Scale**: `8px, 16px, 24px, 40px, 64px`

**Rules:**
- Never use random spacing (e.g., 13px, 27px)
- Whitespace is part of design
- Use scale consistently across all components

**Scale Reference:**
- `8px` - Tight spacing, small gaps
- `16px` - Standard spacing, component padding
- `24px` - Medium spacing, section gaps
- `40px` - Large spacing, major sections
- `64px` - Extra large spacing, page sections

---

## Global Layout Structure

Every page follows this structure:

```
┌─────────────────────────────────────────┐
│           TOP BAR                       │
│  [Project] [Progress] [Status]         │
├─────────────────────────────────────────┤
│         CONTEXT HEADER                  │
│  Large serif headline                  │
│  1-line subtext                        │
├──────────────────┬──────────────────────┤
│                  │                      │
│ PRIMARY          │  SECONDARY           │
│ WORKSPACE        │  PANEL               │
│ (70% width)      │  (30% width)         │
│                  │                      │
│ Main product     │  Step explanation    │
│ interaction      │  Copyable prompt     │
│                  │  Action buttons      │
│                  │                      │
├──────────────────┴──────────────────────┤
│         PROOF FOOTER                    │
│  □ UI Built  □ Logic  □ Test  □ Deploy │
└─────────────────────────────────────────┘
```

### Top Bar
- **Left**: Project name
- **Center**: Progress indicator (Step X / Y)
- **Right**: Status badge (Not Started / In Progress / Shipped)

### Context Header
- Large serif headline
- 1-line subtext
- Clear purpose
- No hype language

### Primary Workspace (70% width)
- Main product interaction area
- Clean cards
- Predictable components
- No crowding

### Secondary Panel (30% width)
- Step explanation (short)
- Copyable prompt box
- Action buttons:
  - Copy
  - Build in Lovable
  - It Worked
  - Error
  - Add Screenshot
- Calm styling

### Proof Footer (persistent bottom section)
- Checklist style
- Checkboxes: □ UI Built □ Logic Working □ Test Passed □ Deployed
- Each checkbox requires user proof input

---

## Component Rules

### Buttons

**Primary Button:**
- Solid deep red (`#8B0000`)
- White text
- Consistent padding
- Standard border radius

**Secondary Button:**
- Outlined style
- Deep red border
- Transparent background
- Same padding and border radius as primary

**Hover Effect:**
- Same transition for all buttons
- Subtle opacity change or slight darkening
- No bounce, no parallax

### Inputs
- Clean borders
- No heavy shadows
- Clear focus state
- Consistent padding
- Standard border radius

### Cards
- Subtle border
- No drop shadows
- Balanced padding (using spacing scale)
- Clean, minimal appearance

---

## Interaction Rules

### Transitions
- **Duration**: 150–200ms
- **Timing**: ease-in-out
- **No bounce**
- **No parallax**

Apply consistently to:
- Button hovers
- Input focus
- Card interactions
- State changes

---

## Error & Empty States

### Error States
- Explain what went wrong
- Provide how to fix
- Never blame the user
- Use warning color appropriately

### Empty States
- Provide next action
- Never feel dead
- Clear guidance
- Actionable content

---

## Design Principles

1. **Consistency**: Every component feels like one mind designed it
2. **No Visual Drift**: Maintain strict adherence to these rules
3. **Whitespace**: Use spacing scale religiously
4. **Color Discipline**: Maximum 4 colors, no exceptions
5. **Typography Hierarchy**: Clear, confident, generous spacing
6. **Calm Interactions**: Subtle, predictable, professional

---

## Implementation Notes

- All spacing must use the defined scale
- All colors must come from the color system
- All transitions must follow interaction rules
- All components must feel cohesive
- No exceptions without explicit design system update
