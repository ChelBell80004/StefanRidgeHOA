# Stefan Ridge HOA Website Design Guidelines

## Design Approach
**Reference-Based Approach** drawing from community platforms like Nextdoor and modern municipal websites, combined with Colorado's natural aesthetic. The design prioritizes accessibility, clarity, and warmth to serve residents of all ages and technical abilities.

## Core Design Principles
1. **Colorado Character**: Incorporate mountain/nature imagery subtly without overwhelming functionality
2. **Community Warmth**: Friendly, approachable design that encourages resident interaction
3. **Information Clarity**: Clean hierarchy that makes finding documents, events, and contacts effortless
4. **Responsive Accessibility**: Mobile-friendly with touch-friendly interaction areas

## Typography
- **Primary Font**: Inter or Source Sans Pro (clean, highly readable for all ages)
- **Headings**: 
  - H1: 2.5rem (40px), semibold
  - H2: 2rem (32px), semibold  
  - H3: 1.5rem (24px), medium
- **Body Text**: 1rem (16px), regular, generous line-height (1.6) for readability
- **Navigation**: 0.95rem (15px), medium weight

## Layout System
**Spacing Scale**: Tailwind units of 2, 4, 6, 8, 12, 16
- Section padding: py-12 to py-16
- Component spacing: gap-6 to gap-8
- Sidebar width: 280px (desktop), full-width drawer (mobile)

**Grid Structure**:
- Left sidebar navigation (persistent on desktop, hamburger on mobile)
- Main content area: max-w-6xl with comfortable padding
- Events calendar: Full-width grid layout
- Meetups forum: Thread-based layout with clear visual separation

## Component Library

### Navigation (Left Sidebar)
- Fixed sidebar on desktop (280px width)
- Neighborhood sign image at top (maintains aspect ratio)
- Vertical navigation list with clear active states
- "Login" button at bottom for Resident Directory access
- Mobile: Hamburger menu triggering slide-out drawer

### Homepage Hero
- Large neighborhood sign image (full-width, height ~400-500px)
- Welcoming headline overlay: "Welcome to Stefan Ridge"
- Subtle mountain silhouette background treatment
- Quick links to Events and Meetups prominently displayed

### Events Calendar
- Dual-view toggle: Month grid and List view
- Event cards with date badge, title, time, location
- Filter by event type
- "Add to Calendar" functionality for each event

### Meetups Forum
- Discussion thread cards with avatar placeholders, title, preview text, timestamp
- Example thread: "Families with littles, let's go to the new playground at 2 PM Saturday"
- "Create New Meetup" prominent button
- Email subscription toggle per thread (envelope icon with "Get updates" text)
- Reply count and last activity indicators

### Board Members
- Card grid layout (2-3 columns on desktop, 1 on mobile)
- Professional headshot placeholder, name, title, contact email
- Approachable presentation with short bio section

### Documents
- Organized by category (HOA Documents, Covenants, Forms, Meeting Minutes)
- List view with document title, file type icon, date, download button
- Search functionality at top

### Resident Directory (Login Protected)
- Search bar with filters (street, last name)
- Directory cards with name, address, contact info
- "Login Required" gate screen with Replit Auth integration
- Clear messaging about privacy and access restrictions

### Forms & Interactions
- Input fields: Clear labels, generous padding (py-3 px-4)
- Buttons: Rounded (rounded-lg), medium size with clear hover states
- Form validation with friendly error messages
- Success confirmations with checkmark icons

## Images
**Required Images**:
1. **Neighborhood Sign**: Homepage hero section - the Stefan Ridge sign from provided URL, full-width treatment with subtle overlay for text readability
2. **Mountain Backdrop**: Subtle Colorado mountain silhouette as decorative element in header/footer areas (SVG or optimized PNG)
3. **Board Member Placeholders**: Professional headshot frames (use avatar initials or placeholder illustrations)

**Image Treatment**:
- Hero images: Maintain aspect ratio, subtle darkening overlay (20-30% opacity) for text legibility
- All images: Rounded corners (rounded-lg) for softer, friendlier feel
- Buttons over images: Backdrop blur effect (backdrop-blur-sm) with semi-transparent backgrounds

## Animations
**Minimal, purposeful motion**:
- Sidebar navigation: Smooth slide-in transition (300ms) on mobile
- Hover states: Subtle scale (1.02) on cards and buttons
- Page transitions: Simple fade-in for content areas
- No auto-playing carousels or distracting effects

## Accessibility
- WCAG AA compliant contrast ratios throughout
- Keyboard navigation fully supported
- Focus states clearly visible with outline
- Form labels properly associated
- Alt text for all images
- Touch targets minimum 44x44px

## Page-Specific Guidelines

**Homepage**: Welcome message, upcoming events preview (next 3), recent meetup discussions (latest 3), quick access cards to key sections

**Events Page**: Full calendar view at top, filters, "Create Event" for admin, integrated Meetups section below with clear visual separation

**Contact Us**: Simple form (name, email, subject, message), Board contact information, HOA management company details if applicable

**About**: Neighborhood history, community guidelines, neighborhood map, key statistics (number of homes, amenities)

This design creates a warm, accessible hub for the Stefan Ridge community while maintaining the functional clarity residents need for HOA management tasks.