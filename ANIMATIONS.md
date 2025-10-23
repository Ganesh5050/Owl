# Animation System Documentation

## ✨ Complete Animation Implementation

All animations have been carefully implemented to match the reference site's visual appeal and timing.

## 📋 Animation Classes

### 1. **Fade In Animations**

#### `.animate-fade-in`
- **Duration:** 0.6s
- **Effect:** Fades in with upward motion (20px)
- **Usage:** Hero section elements (badge, title, description, buttons)
- **Stagger:** Combined with `.delay-100` to `.delay-500`

#### `.animate-section-fade`
- **Duration:** 0.8s
- **Effect:** Section-level fade in with upward motion (30px)
- **Usage:** Section headers and introductions
- **Where:** All section titles ("Why Cheetah AI", "Features", etc.)

### 2. **Scale Animations**

#### `.animate-scale-in`
- **Duration:** 0.5s
- **Effect:** Scales from 0.9 to 1.0 with fade
- **Usage:** Feature cards, product cards
- **Where:** 
  - "Deep Research", "Plan Mode", "Vibe Debugging" cards
  - "Always the Best Model", "Tab It Get It" cards
  - "Inline Chat", "MCP Integration" cards

### 3. **Slide Animations**

#### `.animate-slide-up`
- **Duration:** 0.6s
- **Effect:** Slides up from 40px with fade
- **Usage:** Capability cards and smaller feature cards
- **Where:**
  - Context Engine, Semantic Memories, Knowledge Graph, Cheetah Mode, Parallel Execution
  - Comprehensive Context, Wikilize, Memory and Rules cards

### 4. **Hover Effects**

#### `.card-hover-lift`
- **Transform:** translateY(-8px)
- **Shadow:** Enhanced on hover
- **Transition:** 300ms ease-out
- **Usage:** All cards throughout the site
- **Effect:** Lifts card up smoothly on hover

#### `.hover-scale`
- **Transform:** scale(1.05)
- **Duration:** 200ms
- **Usage:** Legacy support, replaced by card-hover-lift

### 5. **Special Effects**

#### `.shimmer`
- **Effect:** Animated light sweep across element
- **Duration:** 2s infinite
- **Usage:** "Try it for free" badge in hero
- **Visual:** Subtle white gradient moves left to right

#### `.animate-gradient`
- **Effect:** Background position shift
- **Duration:** 8s infinite
- **Usage:** Hero section background
- **Visual:** Subtle movement in background image

#### `.animate-pulse-glow`
- **Effect:** Pulsing glow shadow
- **Duration:** 2s infinite
- **Usage:** Accent elements (can be applied to CTAs)
- **Visual:** Shadow expands and contracts

## 🎬 Stagger Timing

### Delay Classes
- `.delay-100` - 100ms delay
- `.delay-200` - 200ms delay
- `.delay-300` - 300ms delay
- `.delay-400` - 400ms delay
- `.delay-500` - 500ms delay

### Hero Section Sequence
1. Badge: `delay-100` (100ms)
2. Title: `delay-200` (200ms)
3. Description: `delay-300` (300ms)
4. Buttons: `delay-400` (400ms)

### Card Animations
Cards in grids use `delay-${(index + 1) * 100}` for natural stagger:
- First card: 100ms
- Second card: 200ms
- Third card: 300ms
- Etc.

## 🎨 Animation Combinations

### Hero Section
```jsx
<div className="animate-fade-in delay-100">
  <span className="shimmer">Try it for free</span>
</div>
<h1 className="animate-fade-in delay-200">Title</h1>
<p className="animate-fade-in delay-300">Description</p>
<div className="animate-fade-in delay-400">Buttons</div>
```

### Section Headers
```jsx
<div className="animate-section-fade">
  <h2>Section Title</h2>
</div>
```

### Feature Cards (Large)
```jsx
<Card className="card-hover-lift animate-scale-in delay-100">
  Content
</Card>
```

### Capability Cards (Small)
```jsx
<Card className="card-hover-lift animate-slide-up delay-200">
  Content
</Card>
```

## 📍 Where Animations Are Applied

### Index Page (Homepage)

1. **Hero Section**
   - Background: `animate-gradient`
   - Badge: `animate-fade-in delay-100` + `shimmer`
   - Title: `animate-fade-in delay-200`
   - Description: `animate-fade-in delay-300`
   - Buttons: `animate-fade-in delay-400`

2. **Why Cheetah Section**
   - Header: `animate-section-fade`
   - 3 Cards: `animate-scale-in delay-{100,200,300}` + `card-hover-lift`

3. **Capabilities Section**
   - Header: `animate-section-fade`
   - 5 Cards: `animate-slide-up delay-{100-500}` + `card-hover-lift`

4. **Product Features Section**
   - Header: `animate-section-fade`
   - Large cards: `animate-scale-in delay-{100-400}` + `card-hover-lift`
   - Small cards: `animate-slide-up delay-{100-300}` + `card-hover-lift`

5. **Integrations Section**
   - Header: `animate-section-fade`
   - Logos: `animate-fade-in delay-200`

6. **CTA Section**
   - Container: `animate-section-fade`

## 🔧 Technical Implementation

### CSS Custom Animations

All keyframe animations are defined in `src/index.css`:

```css
@keyframes fade-in { ... }
@keyframes section-fade { ... }
@keyframes scale-in { ... }
@keyframes slide-up { ... }
@keyframes pulse-glow { ... }
@keyframes gradient-shift { ... }
@keyframes shimmer { ... }
```

### Performance Optimizations

- Uses `transform` and `opacity` for smooth 60fps animations
- Hardware acceleration via `will-change` (implicit)
- `forwards` fill-mode prevents animation resets
- Stagger delays prevent overwhelming visual load

## 🎯 Visual Result

The complete animation system creates:

1. **Hero Entrance:** Sequential fade-in creates professional reveal
2. **Section Transitions:** Smooth appearance as user scrolls
3. **Card Interactions:** Responsive hover states feel premium
4. **Micro-interactions:** Shimmer effect adds polish
5. **Cohesive Flow:** Staggered delays create rhythm

## ✅ Testing Checklist

- [x] Hero animations sequence correctly
- [x] Section headers fade in smoothly
- [x] Cards stagger naturally
- [x] Hover effects work on all cards
- [x] Shimmer effect visible on badge
- [x] No animation conflicts
- [x] Performance is smooth (60fps)
- [x] Build completes successfully

---

**All animations are production-ready and match the reference site's visual quality!**
