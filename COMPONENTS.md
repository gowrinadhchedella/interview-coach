# interview-Coach Components Documentation

Complete reference for all components, their props, and usage examples.

## Table of Contents
1. [Decorative Components](#decorative-components)
2. [UI Components](#ui-components)
3. [Layout Components](#layout-components)
4. [Page Components](#page-components)
5. [Utilities](#utilities)

---

## Decorative Components

### AnimatedBackground
Premium cinematic background with glowing orbs and subtle grid.

**Location:** Main component wrapper

**Features:**
- Animated radial glows
- Subtle grid overlay
- Smooth color transitions
- Performance optimized

**Code:**
```jsx
<AnimatedBackground />
```

---

### FloatingOrb
Interactive 3D floating sphere with parallax effects.

**Location:** Hero section

**Features:**
- Mouse parallax tracking
- Rotating rings
- Floating particles
- Animated core with glow

**Props:**
- None (uses mouse position from parent)

**Customization:**
```javascript
// Adjust size
w-80 h-80 // Outer ring
w-64 h-64 // Middle ring
w-48 h-48 // Core

// Adjust animation speed
animate={{ rotate: 360 }}
transition={{ duration: 20 }} // Change duration
```

---

## UI Components

### NavBar
Responsive navigation bar with logo, menu items, and CTAs.

**Props:**
```typescript
interface NavBarProps {
  onNavigate: (page: string) => void
  currentPage: string
}
```

**Features:**
- Scroll-aware opacity
- Mobile hamburger menu
- Logo with gradient
- Responsive design

**Usage:**
```jsx
<NavBar onNavigate={handleNavigate} currentPage={currentPage} />
```

**Customization:**
```javascript
// Add navigation items
const navItems = ['Product', 'How It Works', 'Features', 'Pricing'];

// Change navbar height
py-4 // Padding

// Modify logo size
w-10 h-10 // Width and height
```

---

### PremiumCard
Reusable glassmorphic card component with 3D hover effects.

**Props:**
```typescript
interface PremiumCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}
```

**Features:**
- 3D tilt effect on hover
- Glassmorphism styling
- Subtle shadow effects
- Smooth transitions

**Usage:**
```jsx
<PremiumCard 
  onClick={() => handleClick()}
  hover={true}
>
  <h3>Card Content</h3>
  <p>Description text</p>
</PremiumCard>
```

**Styling:**
```javascript
// Adjust card background transparency
background: `rgba(15, 20, 36, 0.6)` // Change opacity

// Modify hover effect
whileHover={{ y: -4 }} // Adjust lift height

// Change border style
border: `1px solid ${COLORS.border}`
```

---

### StatCard
Statistics card with icon, label, value, and trend.

**Props:**
```typescript
interface StatCardProps {
  icon: React.ComponentType<{ size: number }>
  label: string
  value: string | number
  trend?: number
}
```

**Features:**
- Icon with gradient background
- Trend indicator (positive/negative)
- Animated value display
- Responsive layout

**Usage:**
```jsx
<StatCard 
  icon={Play}
  label="Interviews Taken"
  value="24"
  trend={12}
/>
```

---

## Layout Components

### Sidebar
Collapsible navigation sidebar for dashboard.

**Props:**
```typescript
interface SidebarProps {
  open: boolean
  onNavigate: (page: string) => void
}
```

**Features:**
- Collapsible with animation
- Logo at top
- Navigation menu
- User profile at bottom

**Usage:**
```jsx
<motion.div
  className="flex flex-col w-64 border-r"
  animate={{ width: sidebarOpen ? 256 : 80 }}
>
  {/* Sidebar content */}
</motion.div>
```

---

### DashboardLayout
Main layout wrapper for dashboard pages.

**Components:**
- Sidebar
- Top bar with breadcrumbs
- Main content area
- Navigation buttons

**Usage:**
```jsx
<div className="flex h-screen pt-16">
  {/* Sidebar and content */}
</div>
```

---

## Page Components

### LandingPage
Home page with hero, features, and CTAs.

**Sections:**
1. Hero with 3D orb
2. Trust indicators
3. Features showcase (3 cards)
4. How it works (3 steps)
5. Final CTA section

**Features:**
- Animated entrance
- Staggered content reveal
- Scroll-triggered animations
- Responsive layout

**Customization:**
```javascript
// Change hero headline
"AI Mock Interview Coach"

// Modify feature cards
const features = [
  { icon: Play, title: '...', desc: '...' },
  // ...
]

// Update CTA text
"Start Free"
```

---

### LoginPage
Authentication screen with email/password form.

**Features:**
- Email and password inputs
- Social login option
- Gradient background
- Link to register

**Props:**
```typescript
interface LoginPageProps {
  onNavigate: (page: string) => void
}
```

**Customization:**
```javascript
// Add more form fields
<input type="text" placeholder="Full Name" />

// Change social providers
"Continue with Google"

// Modify form width
max-w-md // Max width
```

---

### Dashboard
Main dashboard with stats and interviews list.

**Sections:**
1. Header with greeting
2. Quick action button
3. Statistics grid (4 cards)
4. Recent interviews list

**Features:**
- Responsive grid
- Animated stats
- Collapsible sidebar
- Real-time updates ready

---

### InterviewSetup
Configuration form for interview practice.

**Fields:**
- Company (dropdown)
- Role (dropdown)
- Seniority Level (dropdown)
- Interview Type (dropdown)
- Preparation Deadline (optional date picker)

**Features:**
- Form validation
- Disabled submit until complete
- Smooth transitions
- Mobile responsive

---

### InterviewPage
Live interview interface with AI interaction.

**Layout:**
- Left: Question and AI section
- Right: Webcam, metrics, controls

**Components:**
- AI interviewer display
- Question card
- Webcam preview
- Real-time metrics (4)
- Recording controls
- Timer

**Features:**
- Recording status indication
- Metric visualization
- Answer submission
- Pause/resume controls

---

### FeedbackPage
Post-interview report with score and feedback.

**Sections:**
1. Score visualization (animated)
2. Performance breakdown (5 metrics)
3. Feedback cards (Strengths, Areas, Tips)
4. Action buttons

**Features:**
- Animated score reveal
- Animated bars for each metric
- Color-coded feedback
- Call-to-action buttons

---

### ProgressPage
Analytics dashboard with charts and trends.

**Sections:**
1. Statistics overview (4 cards)
2. Score progression chart
3. Skills breakdown chart

**Features:**
- Line charts with animation
- Progress bars
- Trend indicators
- Historical data

---

### AchievementsPage
Gamification with achievement badges.

**Features:**
- Locked/unlocked states
- Icon display
- Title and description
- Unlock progress

---

### PricingPage
Pricing tiers display.

**Tiers:**
1. Free ($0/month)
2. Pro ($9.99/month)

**Features:**
- Feature lists with checkmarks
- Highlighted premium option
- CTA buttons
- Gradient borders

---

### SettingsPage
User preferences and account management.

**Sections:**
1. Profile (name, email)
2. Preferences (notifications, emails)
3. Security (password change)

**Features:**
- Toggle switches
- Input fields
- Button actions
- Form validation ready

---

## Utilities

### COLORS Object
Central color system definition.

```javascript
const COLORS = {
  background: '#05060A',
  backgroundSecondary: '#080B14',
  backgroundTertiary: '#0B1020',
  card: '#0F1424',
  cardElevated: '#131A2E',
  border: 'rgba(255,255,255,0.08)',
  borderHover: 'rgba(255,255,255,0.15)',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  indigo: '#6366F1',
  purple: '#8B5CF6',
  violet: '#A78BFA',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
};
```

**Usage:**
```javascript
backgroundColor: COLORS.background
borderColor: COLORS.border
color: COLORS.text
```

---

### Gradient Object
Predefined gradient styles.

```javascript
const gradients = {
  primary: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 50%, #8B5CF6 100%)',
  glow: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)',
};
```

**Usage:**
```javascript
style={{ background: gradients.primary }}
```

---

### Animation Presets

**Page Entrance:**
```javascript
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: -20 }}
transition={{ duration: 0.8 }}
```

**Card Hover:**
```javascript
whileHover={{ y: -4, scale: 1.02 }}
whileTap={{ scale: 0.98 }}
```

**Staggered Children:**
```javascript
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}
```

---

## State Management

### Navigation State
```javascript
const [currentPage, setCurrentPage] = useState('landing')

const handleNavigate = (page) => {
  setCurrentPage(page)
  window.scrollTo(0, 0)
}
```

### Form State (Example)
```javascript
const [formData, setFormData] = useState({
  company: '',
  role: '',
  seniority: '',
  interviewType: '',
  deadline: '',
})

const handleChange = (field, value) => {
  setFormData(prev => ({ ...prev, [field]: value }))
}
```

---

## Best Practices

### 1. Use PremiumCard for Consistency
```jsx
// ✅ Good
<PremiumCard>Content</PremiumCard>

// ❌ Avoid
<div className="custom-card">Content</div>
```

### 2. Leverage Framer Motion
```jsx
// ✅ Good - Smooth animations
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
>
  Content
</motion.div>

// ❌ Avoid - CSS transitions alone
<div className="animate-fadeIn">Content</div>
```

### 3. Use Color System
```jsx
// ✅ Good - Consistent colors
style={{ color: COLORS.primary }}

// ❌ Avoid - Hard-coded colors
style={{ color: '#3B82F6' }}
```

### 4. Responsive Design
```jsx
// ✅ Good - Mobile first
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">

// ❌ Avoid - Desktop first
<div className="flex justify-between">
```

---

## Accessibility

### Keyboard Navigation
All buttons and links should be keyboard accessible:

```jsx
<motion.button
  onClick={handleClick}
  className="focus:outline-2 focus:outline-offset-2"
  // Focus state is handled by browser
>
  Click me
</motion.button>
```

### ARIA Labels
```jsx
<button aria-label="Start new interview">
  <Plus size={20} />
</button>
```

### Contrast
All text meets WCAG AA standards (4.5:1 minimum).

---

## Performance Optimization

### Code Splitting
Components are organized for easy code splitting:

```javascript
// In main component or router
const LandingPage = React.lazy(() => import('./pages/Landing'))
```

### Lazy Loading
Use viewport detection for animations:

```jsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
>
  Content
</motion.div>
```

### Memoization
Prevent unnecessary re-renders:

```javascript
export const StatCard = React.memo(({ icon, label, value, trend }) => {
  // Component code
})
```

---

## Troubleshooting

### Animations not working
- Check Framer Motion is imported
- Ensure browser supports transform3d
- Verify animation properties are correct

### Colors not applying
- Use COLORS object for consistency
- Check CSS specificity
- Verify style prop over className

### Layout issues
- Check Tailwind is imported in CSS
- Verify breakpoint syntax (md:, lg:)
- Use browser dev tools to debug

---

**Last Updated:** August 2024
**Version:** 1.0.0
