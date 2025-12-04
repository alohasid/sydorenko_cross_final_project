# Task 1. Analysis of the Existing Application

## Current Key Features

- **Authentication** – phone number entry + 4-digit verification code
- **Home screen** – list of services fetched from a public MockAPI
- **Service Details screen** – image, title, price, and description
- **Shopping Cart** – add/remove items, total price calculation (Redux Toolkit)
- **Settings screen** – dark/light theme toggle (Context API) and logout
- **Bottom Tab Navigation** – Home • Cart • Settings
- **Global theming** – light/dark mode applied across the whole app
- **Performance optimizations** – `React.memo`, `useCallback`, `useColors` hook
- **Animated cart item removal** – using React Native Reanimated

## Main User Flows

1. User opens the app → enters phone number → receives verification code → logs in → lands on Home tab
2. Scrolls the service list → taps a card → views details → adds service to cart
3. Switches to **Cart** tab → sees selected services, can remove them
4. Opens **Settings** tab → toggles theme or logs out

## Areas for Functional Extension (simple & realistic)

1. **Search bar for services**  
   Add a text input above the service list that filters items by name in real time.

2. **“Booking History” tab**  
   New tab/screen that stores completed orders. After pressing “Checkout” in the cart, the current cart is moved from the `cart` slice to a new `history` slice in Redux (no external API required).

3. **Cart badge on tab icon**  
   Small red circle with the current cart item count displayed on the Cart tab icon – a standard e-commerce visual cue.



# Task 2. Functional Extension

## Implemented New Features

### 1. Search bar with real-time filtering
- Added a searchable text input on the **Home** screen
- Filters services by name as the user types (debounced for performance)
- Fully client-side – no additional API calls

### 2. New "Booking History" tab
- New tab added to the bottom navigation (4th tab: **History**)
- After pressing **"Checkout"** in the Cart, all items are moved from the cart to the history
- History items are displayed in a separate list with a timestamp
- No external API – data stored in Redux

### 3. Cart badge on tab icon
- Red badge showing the current number of items in the cart
- Displayed on the Cart tab icon
- Updates in real time


## State Management

| Feature               | Tool Used         | Reason for choice                                                                 |
|-----------------------|-------------------|-----------------------------------------------------------------------------------|
| Dark/Light theme      | **Context API**   | Simple global boolean state, no need for Redux overhead                           |
| Cart (add/remove)     | **Redux Toolkit** | Items need to persist across screens and be accessed from multiple places         |
| Booking History       | **Redux Toolkit** | History is a global list that must survive screen changes and cart clearing       |
| Search query          | **Local useState**| Short-lived UI state – no need to elevate to global store                         |


## Component Approach (modular & reusable)

All new and existing components are in separate files:

| Component                 | File path                                      | Purpose                                    |
|---------------------------|------------------------------------------------|--------------------------------------------|
| `SearchInput`             | `src/components/SearchInput.tsx`               | Reusable search bar with debounce          |
| `HistoryScreen`           | `src/screens/HistoryScreen.tsx`                | New screen showing past bookings           |
| `HistoryCard`             | `src/components/HistoryCard.tsx`               | Card for each completed booking            |
| `CartBadge`               | `src/components/CartBadge.tsx`                 | Small badge showing cart item count        |
| `CheckoutButton`          | `src/components/CheckoutButton.tsx`            | Button that moves cart → history           |
| `EmptyState`              | `src/components/EmptyState.tsx`                | Shown when cart/history is empty           |

# Task 3. UX/UI Improvements & Navigation Optimization

## Visual & Interface Improvements

- **Modern card design** for services and history items  
  → Large images, rounded corners (16dp), subtle shadows + elevation, clear price highlighting  
  → Matches popular Mobile Apps Prototyping Kit style

- **Professional tab bar**  
  → Replaced text labels with beautiful `@expo/vector-icons` (Ionicons)  
  → Custom active/inactive colors matching the primary theme (`#00C2FF`)  
  → Elevated tab bar with proper background and border

- **Cart badge**  
  → Red circle with item count positioned on the Cart icon (standard e-commerce pattern)  
  → Updates instantly when items are added/removed

- **Consistent spacing, typography, and color usage**  
  → All text and backgrounds adapt correctly to light/dark theme via `useColors()` hook

## Navigation & Transitions

- **Root Stack Navigator** configured with smooth animations:
  ```tsx
  animation: 'slide_from_right'
  animationDuration: 250


  ### Task 4 – Documentation (this file + presentation)

## Screenshots
> All screenshots are in the `/screenshots/final_project` folder.
> Presentation is [here](https://docs.google.com/presentation/d/1bK6wJHDAscUGKU46o9VsCALIZo9lR7KECf0B3J1YMys/edit?usp=sharing)

## Tech Stack
- Expo Router (file-based routing)
- React Native + TypeScript
- Redux Toolkit + RTK Query (optional)
- Context API (theme)
- React Native Reanimated
- @expo/vector-icons
- React.memo + useCallback optimization