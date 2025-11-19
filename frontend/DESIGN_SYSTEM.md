# 🎨 Design System - Booking & Scheduling System

## Color Palette

### Primary Colors (Blue)
- **Primary 50**: `#f0f9ff` - Lightest backgrounds
- **Primary 100**: `#e0f2fe` - Hover states
- **Primary 500**: `#0ea5e9` - Main brand color
- **Primary 600**: `#0284c7` - Active states
- **Primary 700**: `#0369a1` - Dark accents

### Secondary Colors (Purple)
- **Secondary 50**: `#faf5ff` - Light backgrounds
- **Secondary 500**: `#a855f7` - Secondary actions
- **Secondary 600**: `#9333ea` - Hover states
- **Secondary 700**: `#7e22ce` - Active states

### Accent Colors (Red/Pink)
- **Accent 500**: `#ef4444` - Errors, alerts
- **Accent 600**: `#dc2626` - Critical actions

### Neutral Colors
- **Gray 50**: `#f9fafb` - Backgrounds
- **Gray 100**: `#f3f4f6` - Card backgrounds
- **Gray 200**: `#e5e7eb` - Borders
- **Gray 500**: `#6b7280` - Secondary text
- **Gray 700**: `#374151` - Primary text
- **Gray 900**: `#111827` - Headers

### Success & Status
- **Success**: `#10b981` - Green
- **Warning**: `#f59e0b` - Amber
- **Info**: `#3b82f6` - Blue

## Typography

### Font Families
- **Display**: Poppins (Headings, Hero text)
- **Body**: Inter (Body text, UI elements)

### Font Sizes
- **xs**: 0.75rem (12px)
- **sm**: 0.875rem (14px)
- **base**: 1rem (16px)
- **lg**: 1.125rem (18px)
- **xl**: 1.25rem (20px)
- **2xl**: 1.5rem (24px)
- **3xl**: 1.875rem (30px)
- **4xl**: 2.25rem (36px)
- **5xl**: 3rem (48px)

### Font Weights
- **Normal**: 400
- **Medium**: 500
- **Semibold**: 600
- **Bold**: 700

## Spacing

Based on 4px grid system:
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)
- **3xl**: 4rem (64px)

## Border Radius
- **sm**: 0.375rem (6px)
- **md**: 0.5rem (8px)
- **lg**: 0.75rem (12px)
- **xl**: 1rem (16px)
- **2xl**: 1.5rem (24px)
- **full**: 9999px (Circular)

## Shadows
- **sm**: `0 1px 2px 0 rgb(0 0 0 / 0.05)`
- **md**: `0 4px 6px -1px rgb(0 0 0 / 0.1)`
- **lg**: `0 10px 15px -3px rgb(0 0 0 / 0.1)`
- **soft**: `0 2px 15px -3px rgba(0, 0, 0, 0.07)`
- **glow**: `0 0 15px rgba(14, 165, 233, 0.3)`

## Component Styles

### Buttons
- **Primary**: Blue background, white text, rounded-lg, shadow-md
- **Secondary**: Purple background, white text, rounded-lg
- **Outline**: Border with primary color, transparent background
- **Ghost**: No background, hover shows light background
- **Sizes**: sm (py-2 px-4), md (py-3 px-6), lg (py-4 px-8)

### Cards
- **Background**: White (light mode), Gray-800 (dark mode)
- **Border**: 1px solid gray-200
- **Radius**: rounded-xl
- **Shadow**: shadow-soft
- **Padding**: p-6

### Inputs
- **Border**: 1px solid gray-300
- **Radius**: rounded-lg
- **Focus**: Ring-2 ring-primary-500
- **Height**: h-12 (48px)
- **Padding**: px-4

### Modals
- **Backdrop**: bg-black/50
- **Container**: bg-white, rounded-2xl, shadow-2xl
- **Max Width**: max-w-md (forms), max-w-4xl (content)

## Responsive Breakpoints
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

## Accessibility
- **Contrast Ratio**: Minimum 4.5:1 for normal text
- **Focus States**: Always visible with ring
- **Touch Targets**: Minimum 44x44px
- **ARIA Labels**: Required for icons and interactive elements

## Animation
- **Duration**: 150ms (fast), 300ms (normal), 500ms (slow)
- **Easing**: ease-in-out (default), ease-out (entrances)
- **Transitions**: opacity, transform, colors

## Dark Mode
- Toggle available in user menu
- Automatic system preference detection
- Smooth transitions between modes
- Adjusted colors for readability
