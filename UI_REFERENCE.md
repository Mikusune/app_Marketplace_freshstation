# 🎨 UI/UX Layout Reference - Fresh Station Shop

## Screen Layout Structure

```
┌────────────────────────────────────┐
│  Fresh Station Logo (SVG)          │ ← shop-header.tsx
├────────────────────────────────────┤
│  📍 Bandung, Jawa Barat            │
├────────────────────────────────────┤
│ 🔍 [Search input field...]         │ ← search-bar.tsx
├────────────────────────────────────┤
│                                    │
│   ╔════════════════════════╗       │
│   ║  Banner Carousel 1/3   ║       │
│   ║     (Image)            ║       │
│   ╚════════════════════════╝       │ ← banner-carousel.tsx
│   ●  ○  ○  (dots indicator)        │
│                                    │
├────────────────────────────────────┤
│  Penawaran Eksklusif    [Lihat All]│ ← offer-section.tsx
├────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ...    │
│ │ [Image]  │ │ [Image]  │        │ ← offer-card.tsx (horizontal)
│ │ Daging   │ │ Apel     │        │
│ │ 1000g    │ │ 1kg      │        │
│ │ Rp 150k  │ │ Rp 12k   │        │
│ │  + [+]   │ │  + [+]   │        │
│ └──────────┘ └──────────┘        │
│                                    │
├────────────────────────────────────┤
│  Best Selling          [Lihat All]│
├────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ...    │
│ │ [Image]  │ │ [Image]  │        │
│ │ Ikan     │ │ Ayam     │        │
│ │ 1kg      │ │ 800g     │        │
│ │ Rp 70k   │ │ Rp 41k   │        │
│ │  + [+]   │ │  + [+]   │        │
│ └──────────┘ └──────────┘        │
│                                    │
├────────────────────────────────────┤
│  [Shop] [Search] [Cart] [♥] [👤]  │ ← bottom-navigation.tsx
└────────────────────────────────────┘
```

---

## Component Hierarchy

```
ShopScreen (app/(tabs)/shop.tsx)
│
├─ ShopHeader
│  ├─ Logo Image
│  └─ Location Info
│
├─ SearchBar
│  ├─ Search Icon
│  └─ TextInput
│
├─ BannerCarousel
│  ├─ FlatList (Horizontal)
│  │  ├─ Banner 1
│  │  ├─ Banner 2
│  │  └─ Banner 3
│  └─ Dots Indicator
│
├─ OfferSection (Exclusive)
│  ├─ Section Header
│  │  ├─ Title
│  │  └─ "See All" Button
│  └─ FlatList (Horizontal)
│     ├─ OfferCard 1
│     ├─ OfferCard 2
│     ├─ OfferCard 3
│     └─ OfferCard 4
│
├─ OfferSection (Best Selling)
│  ├─ Section Header
│  └─ FlatList (Horizontal)
│     └─ OfferCard items
│
└─ BottomNavigation (at _layout.tsx)
   ├─ Shop (Active)
   ├─ Explore
   ├─ Cart
   ├─ Favorite
   └─ Account
```

---

## OfferCard Component Breakdown

```
┌─────────────────────┐
│   OfferCard         │ width: 145px
├─────────────────────┤
│                     │
│     [Image]         │ height: 95px (image: 80x80)
│  (Product Photo)    │ bg: #F9FAFB
│                     │
├─────────────────────┤
│ Product Name        │ fontWeight: 700
│ (max 2 lines)       │ fontSize: 13px
├─────────────────────┤
│ 1kg, Fresh          │ fontSize: 11px
│                     │ opacity: 0.6
├─────────────────────┤
│ Rp 12.000  │ [+]   │ footer: flex
│            │       │ add button: 32x32
├─────────────────────┤
│ Border: #DDD        │
│ Radius: 15px        │
│ Shadow: 0 2px 3px   │
└─────────────────────┘
```

---

## Banner Carousel Detail

```
┌──────────────────────────────────┐
│   Banner Carousel                │
├──────────────────────────────────┤
│                                  │
│ ┌────────────────────────────┐   │
│ │  Banner Image 1            │   │ Height: 150px
│ │  (Paging Enabled)          │   │ Radius: 15px
│ │  (ContentFit: cover)       │   │
│ └────────────────────────────┘   │
│                                  │
│      ● ○ ○                        │ Dots Indicator
│      (Active: #10B981)            │ (Inactive: #D1D5DB)
│      (Size: 8x8px)                │
└──────────────────────────────────┘
```

---

## Color Reference

### Primary Colors
```
Primary Green:     #10B981
Dark Background:   #1F2937
Light Background:  #FFFFFF
```

### Secondary Colors
```
Border:            #DDD
Text Secondary:    #666 / #9CA3AF
Placeholder:       #F3F4F6
```

### Button States
```
Active:            #10B981 (Green)
Inactive:          #333 / #9CA3AF
Disabled:          #D1D5DB
```

---

## Responsive Breakpoints

### Mobile (default)
```
Width: 375px
Margin: 20px horizontal
Card Width: 145px
```

### Tablet (if supported)
```
Width: 768px+
Margin: adaptive
Card Width: 160px+
```

---

## Animation & Transitions

```typescript
// Image transition
transition={300}

// Banner carousel
pagingEnabled: true
snapToInterval: width

// Scroll animation
scrollEventThrottle={16}
```

---

## Accessibility Features

- [x] Touch targets (min 44x44)
- [x] Color contrast (WCAG AA)
- [x] Text sizing (scalable)
- [x] Icon labels
- [x] Alternative text (on images)

---

## Performance Optimizations

```typescript
// FlatList optimization
keyExtractor={(item) => item.id}
removeClippedSubviews={true}
maxToRenderPerBatch={10}

// Image optimization
contentFit="contain"
transition={300}
cachePolicy="disk"
```

---

## States & Interactions

### Loading State
```
- Show: ActivityIndicator
- Position: Center
- Color: #10B981
```

### Error State
```
- Show: Placeholder Image
- Icon: image-outline
- Color: #9CA3AF
```

### Empty State
```
- Show: Empty message
- Text: "Tidak ada produk tersedia"
- Centered
```

### Refresh State
```
- Show: Pull-to-refresh indicator
- Refreshing: true
- Callback: onRefresh()
```

---

## Navigation Flow

```
Shop Screen
├─ Search Bar
│  └─ Navigate to Search Results
│
├─ Banner Carousel
│  └─ Navigate to Banner Details/Promo
│
├─ Product Cards
│  └─ Navigate to Product Details
│
└─ Bottom Navigation
   ├─ Shop (Current)
   ├─ Explore (Navigate)
   ├─ Cart (Navigate)
   ├─ Favorite (Navigate)
   └─ Account (Navigate)
```

---

## Dark Mode Support

```typescript
// All components use useColorScheme()
const isDark = colorScheme === 'dark';

// Conditional styling
backgroundColor: isDark ? '#1F2937' : '#FFFFFF'
color: isDark ? '#FFF' : '#000'
```

---

**Design Version**: 1.0
**Last Updated**: November 16, 2025
