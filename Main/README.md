# Taxidia Main Site - Next.js Frontend

A modern, responsive hotel booking website built with Next.js 14, featuring OTP authentication, advanced search, and seamless booking experience.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js App Router                  │
├─────────────────────────────────────────────────────────┤
│  (public) Routes          │  (dashboard) Routes        │
│  ├── /                    │  ├── /dashboard/bookings   │
│  ├── /search              │  ├── /dashboard/balance   │
│  ├── /hotel/[id]          │  └── /dashboard/profile    │
│  ├── /booking/[id]        │                            │
│  └── /auth/otp            │                            │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

```bash
cp .env.example .env.local
```

### 3. Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
app/
├── (public)/              # Public routes
│   ├── page.tsx          # Home page
│   ├── search/           # Search results
│   ├── hotel/[id]/       # Hotel details
│   ├── booking/[id]/     # Booking flow
│   └── auth/otp/         # OTP authentication
├── (dashboard)/           # Protected routes
│   ├── bookings/         # User bookings
│   ├── balance/          # User balance
│   └── profile/          # User profile
├── layout.tsx            # Root layout
└── globals.css           # Global styles

components/
├── SearchForm.tsx        # Search form component
├── ResultCard.tsx        # Hotel result card
├── Filters.tsx           # Search filters
├── MapPanel.tsx          # Interactive map
├── AdsBanner.tsx         # Advertisement banner
└── ui/                   # shadcn/ui components

lib/
├── api/                  # API client & hooks
├── stores/               # Zustand state management
├── validation/           # Zod schemas
└── utils.ts             # Utility functions
```

## 🔐 Authentication

### OTP Authentication Flow

```typescript
// 1. Request OTP
const { mutate: requestOtp } = useOtpRequest();
await requestOtp({ identifier: "user@example.com" });

// 2. Verify OTP
const { mutate: verifyOtp } = useOtpVerify();
await verifyOtp({
  identifier: "user@example.com",
  otp_code: "123456",
});
```

### State Management

```typescript
// User store
const { user, isAuthenticated, login, logout } = useUserStore();

// Search store
const { destination, checkInDate, results, setDestination } = useSearchStore();
```

## 🏨 Core Features

### 1. Home Page

- **Hero Section**: Compelling search form
- **Search Form**: Destination, dates, guests, rooms
- **Feature Highlights**: Key benefits and trust signals
- **Ads Integration**: Tier-based advertisement display

### 2. Search Experience

```typescript
// Search form validation
const searchSchema = z
  .object({
    destination: z.string().min(1, "Destination is required"),
    checkInDate: z.date().nullable(),
    checkOutDate: z.date().nullable(),
    guests: z.number().min(1),
    rooms: z.number().min(1),
  })
  .refine((data) => {
    if (data.checkInDate && data.checkOutDate) {
      return data.checkOutDate > data.checkInDate;
    }
    return true;
  });
```

**Search Features:**

- Real-time validation
- Date picker with restrictions
- Guest and room selection
- Form state persistence
- SSR for SEO optimization

### 3. Search Results

```typescript
// Search results with filters
const { data: hotels, isLoading } = useSearchHotels({
  destination,
  checkInDate,
  checkOutDate,
  guests,
  rooms,
  ...filters,
});
```

**Result Features:**

- **Grid/Map Toggle**: Switch between list and map views
- **Advanced Filters**: Price, stars, amenities, location
- **Sorting Options**: Price, rating, distance
- **Lazy Loading**: Infinite scroll or pagination
- **Skeleton Loaders**: Smooth loading experience

### 4. Hotel Details

```typescript
// Hotel details page structure
export default function HotelDetailsPage() {
  const { data: hotel, isLoading } = useHotelDetails(hotelId);

  return (
    <div>
      <HotelGallery images={hotel.images} />
      <HotelInfo hotel={hotel} />
      <Tabs>
        <TabsContent value="overview">
          <HotelDescription />
        </TabsContent>
        <TabsContent value="rooms">
          <RoomSelection />
        </TabsContent>
        <TabsContent value="facilities">
          <HotelFacilities />
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

**Hotel Features:**

- **Image Gallery**: High-quality hotel photos
- **Room Selection**: Merged rooms from multiple providers
- **Facility Information**: Amenities and services
- **Location Map**: Interactive map with markers
- **SEO Optimization**: Meta tags and structured data

### 5. Booking Flow

```typescript
// Booking form validation
const guestDetailsSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
});

const payerDetailsSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  zipCode: z.string().min(1, "Zip code is required"),
  country: z.string().min(1, "Country is required"),
});
```

**Booking Features:**

- **Guest Details**: Primary guest information
- **Payer Information**: Billing details
- **Payment Methods**: Balance, card, BNPL
- **Price Breakdown**: Transparent pricing
- **Form Validation**: Real-time error handling

### 6. User Dashboard

```typescript
// Dashboard layout with protected routes
export default function DashboardLayout({ children }) {
  const { isAuthenticated } = useUserStore();

  if (!isAuthenticated) {
    redirect("/auth/otp");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <main className="lg:pl-64">
        <Header />
        {children}
      </main>
    </div>
  );
}
```

**Dashboard Features:**

- **Bookings Management**: View, cancel, download vouchers
- **Balance Overview**: Current balance and transaction history
- **Profile Settings**: Update personal information
- **Responsive Design**: Mobile-first approach

## 🎨 UI/UX Features

### Design System

```typescript
// Tailwind CSS with custom design tokens
const theme = {
  colors: {
    primary: "hsl(var(--primary))",
    secondary: "hsl(var(--secondary))",
    accent: "hsl(var(--accent))",
  },
  borderRadius: {
    lg: "var(--radius)",
    md: "calc(var(--radius) - 2px)",
    sm: "calc(var(--radius) - 4px)",
  },
};
```

### Component Library

- **shadcn/ui**: Accessible, customizable components
- **Lucide Icons**: Consistent iconography
- **Tailwind CSS**: Utility-first styling
- **Class Variance Authority**: Component variants

### Responsive Design

```typescript
// Mobile-first responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div className="col-span-1 md:col-span-2 lg:col-span-1">
    <Filters />
  </div>
  <div className="col-span-1">
    <SearchResults />
  </div>
</div>
```

## 🧪 Testing

### E2E Tests (Playwright)

```typescript
// Authentication flow test
test("should complete OTP authentication flow", async ({ page }) => {
  await page.goto("/auth/otp");
  await page.fill('input[placeholder*="email"]', "test@example.com");
  await page.click('button[type="submit"]');
  await expect(page.locator("h2")).toContainText("Verify OTP");
});
```

### Test Structure

```
tests/
├── e2e/
│   ├── auth.spec.ts       # Authentication tests
│   ├── search.spec.ts     # Search flow tests
│   ├── booking.spec.ts    # Booking process tests
│   └── dashboard.spec.ts  # Dashboard tests
└── playwright.config.ts   # Playwright configuration
```

### Running Tests

```bash
# Install Playwright
npx playwright install

# Run E2E tests
npx playwright test

# Run tests in headed mode
npx playwright test --headed

# Run specific test
npx playwright test auth.spec.ts
```

## 🔧 Development

### API Integration

```typescript
// API client configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE,
  withCredentials: true, // For httpOnly cookies
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### State Management

```typescript
// Zustand store example
interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user, token) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    { name: "user-storage" }
  )
);
```

### Form Handling

```typescript
// React Hook Form with Zod validation
const form = useForm<SearchForm>({
  resolver: zodResolver(searchSchema),
  defaultValues: {
    destination: "",
    checkInDate: null,
    checkOutDate: null,
    guests: 1,
    rooms: 1,
  },
});

const onSubmit = (data: SearchForm) => {
  // Handle form submission
  setSearchParams(data);
  router.push("/search");
};
```

## 🚀 Deployment

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Environment Variables

```env
# API Configuration
NEXT_PUBLIC_API_BASE=http://localhost:8000/api
NEXT_PUBLIC_MAP_KEY=your_mapbox_key_here
NEXT_PUBLIC_DEFAULT_PROVIDER=fake_hotels
NEXT_PUBLIC_ADS_FLAGS=true

# App Configuration
NEXT_PUBLIC_APP_NAME=Taxidia
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel

# Set environment variables
vercel env add NEXT_PUBLIC_API_BASE
```

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

FROM base AS runtime
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
EXPOSE 3000
CMD ["npm", "start"]
```

## 📊 Performance

### Optimization Features

- **SSR/SSG**: Server-side rendering for SEO
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Component and image lazy loading
- **Caching**: API response caching with React Query

### Bundle Analysis

```bash
# Analyze bundle size
npm run build
npm run analyze

# Check performance
npm run lighthouse
```

## 🔍 SEO

### Meta Tags

```typescript
// Dynamic meta tags
export const metadata: Metadata = {
  title: "Taxidia - Your Travel Partner",
  description: "Book hotels with the best prices and exclusive deals",
  keywords: "hotels, booking, travel, deals",
  openGraph: {
    title: "Taxidia - Your Travel Partner",
    description: "Book hotels with the best prices and exclusive deals",
    images: ["/og-image.jpg"],
  },
};
```

### Structured Data

```typescript
// JSON-LD for hotels
const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: hotel.name,
  description: hotel.description,
  address: hotel.address,
  starRating: hotel.rating,
  priceRange: hotel.priceRange,
};
```

## 🛠️ Troubleshooting

### Common Issues

1. **API Connection Issues**

   ```bash
   # Check API base URL
   echo $NEXT_PUBLIC_API_BASE

   # Test API connectivity
   curl http://localhost:8000/api/health
   ```

2. **Build Errors**

   ```bash
   # Clear Next.js cache
   rm -rf .next

   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **TypeScript Errors**

   ```bash
   # Check TypeScript configuration
   npx tsc --noEmit

   # Update types
   npm update @types/react @types/node
   ```

## 🤝 Contributing

1. Follow Next.js best practices
2. Use TypeScript for type safety
3. Write tests for new features
4. Follow the established component patterns
5. Update documentation

## 📄 License

Proprietary software. All rights reserved.

---

**Taxidia Main Site** - Modern, fast, and user-friendly hotel booking experience.
