# PawPath Mobile App

A React Native mobile application built with Expo for pet tracking and wellness monitoring. The app allows users to track their pets' location, set up geofences, monitor wellness metrics, and manage pet profiles.

## 🚀 Tech Stack

- **Framework**: React Native with Expo SDK 52
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Zustand
- **Type Safety**: TypeScript + Zod for schema validation
- **UI Components**: Custom components with React Native
- **Maps**: React Native Maps + Expo Maps
- **Icons**: Lucide React Native
- **Fonts**: Google Fonts (Inter, Plus Jakarta Sans, RocknRoll One)
- **Styling**: NativeWind (Tailwind CSS for React Native)

## 📁 Project Structure

```
pawpath-mobile/
├── app/                          # Main application screens (Expo Router)
│   ├── (tabs)/                   # Tab-based navigation screens
│   │   ├── index.tsx            # Home/Dashboard screen
│   │   ├── geofence.tsx         # Geofence management
│   │   ├── playback.tsx         # Location playback/history
│   │   ├── profile.tsx          # Pet profile management
│   │   ├── settings.tsx         # App settings
│   │   ├── wellness.tsx         # Wellness tracking
│   │   └── _layout.tsx          # Tab layout configuration
│   ├── _layout.tsx              # Root layout
│   ├── dashboard.tsx            # Dashboard screen
│   ├── login.tsx                # Login screen
│   ├── onboarding.tsx           # Onboarding flow
│   ├── signup.tsx               # Registration screen
│   └── register/                # Multi-step registration flow
│       ├── email-verification.tsx # Email verification (6-digit code)
│       ├── pet-data.tsx         # Pet photo upload
│       ├── pet-data-name.tsx    # Pet name input
│       ├── pet-type.tsx         # Pet type selection
│       ├── pet-breed.tsx        # Pet breed selection
│       ├── pet-gender.tsx       # Pet gender selection
│       ├── pet-date-of-birth.tsx # Pet birth date
│       ├── pet-weight.tsx       # Pet weight selection
│       ├── device-setup.tsx     # Device ownership setup
│       ├── device-linking.tsx   # Device linking process
│       ├── device-linking-success.tsx # Device linking confirmation
│       ├── confirm-pet-data.tsx # Final pet data confirmation
│       └── success.tsx          # Registration completion
├── api/                         # API layer and services
│   ├── services/                # API service modules
│   │   ├── authService.ts       # Authentication services
│   │   ├── deviceService.ts     # Device management
│   │   ├── geofenceService.ts   # Geofence operations
│   │   ├── petService.ts        # Pet management
│   │   ├── storageService.ts    # File storage
│   │   ├── subscriptionService.ts # Subscription management
│   │   └── wellnessService.ts   # Wellness tracking
│   ├── apiClient.ts             # HTTP client configuration
│   └── endpoints.ts             # API endpoint definitions
├── components/                  # Reusable UI components
│   ├── AppText.tsx              # Custom text component
│   ├── ExpoMapsView.tsx         # Map component wrapper
│   ├── HeaderComponent.tsx      # Header component
│   ├── PetCard.tsx              # Pet information card
│   ├── PetDetailsCard.tsx       # Detailed pet information
│   ├── PetMapMarker.tsx         # Map marker for pets
│   ├── StatusBarComponent.tsx   # Status bar wrapper
│   └── Welcome.tsx              # Welcome screen component
├── store/                       # State management (Zustand)
│   ├── index.ts                 # Store exports
│   ├── registrationStore.ts     # Registration flow state
│   └── schemas.ts               # Zod validation schemas
├── hooks/                       # Custom React hooks
│   └── useFrameworkReady.ts     # Framework initialization hook
├── assets/                      # Static assets (images, fonts)
├── android/                     # Android-specific configuration
├── ios/                         # iOS-specific configuration
└── public/                      # Public assets for web
```

## 🏗️ Architecture Overview

### 1. **App Layer** (`app/`)
- Uses Expo Router for file-based navigation
- Each file represents a screen/route
- `(tabs)` directory contains tab-based navigation
- `_layout.tsx` files define navigation structure

### 2. **API Layer** (`api/`)
- **Services**: Modular API service classes for different domains
- **Client**: Centralized HTTP client with interceptors
- **Endpoints**: Type-safe endpoint definitions

### 3. **Components** (`components/`)
- Reusable UI components
- Platform-agnostic design
- Custom styling with NativeWind

### 4. **State Management** (`store/`)
- Zustand for global state management
- Zod schemas for type validation
- Registration flow state management

### 5. **Hooks** (`hooks/`)
- Custom React hooks for shared logic
- Framework initialization utilities

## 🔧 Key Features

### Authentication & Registration
- User registration with multi-step flow
- Email/password authentication
- Profile management

### Pet Management
- Pet profile creation and editing
- Photo upload and storage
- Breed and weight tracking

### Device Integration
- GPS device linking
- Real-time location tracking
- Device status monitoring

### Geofencing
- Create and manage geofences
- Location-based alerts
- Geofence history

### Wellness Tracking
- Activity monitoring
- Health metrics tracking
- Historical data visualization

### Maps & Location
- Real-time pet location
- Location history playback
- Interactive map interface

## 📱 Screen Flow

```
Login/Signup → Onboarding → Registration Flow
    ↓
[Multi-Step Registration]
├── Sign Up (Email/Password)
├── Email Verification (6-digit code)
├── Pet Photo Upload
├── Pet Name Input
├── Pet Type Selection
├── Pet Breed Selection
├── Pet Gender Selection
├── Pet Birth Date
├── Pet Weight Selection
├── Device Setup (Ownership)
├── Device Linking
├── Device Linking Success
├── Confirm Pet Data
└── Registration Success
    ↓
Dashboard → [Tabs Navigation]
├── Home (Dashboard)
├── Geofence Management
├── Location Playback
├── Pet Profile
├── Wellness Tracking
└── Settings
```

## 🛠️ Development Guidelines

### Adding New Interfaces

When adding new interfaces to the project, follow these guidelines:

#### 1. **API Interfaces** (`api/services/`)
```typescript
// Create a new service file: newFeatureService.ts
export interface NewFeatureData {
  id: string;
  name: string;
  // ... other properties
}

export class NewFeatureService {
  async getData(): Promise<NewFeatureData[]> {
    // Implementation
  }
  
  async createData(data: Omit<NewFeatureData, 'id'>): Promise<NewFeatureData> {
    // Implementation
  }
}
```

#### 2. **Zod Schemas** (`store/schemas.ts`)
```typescript
// Add validation schema
export const newFeatureSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  // ... other validations
});

// Export type
export type NewFeatureData = z.infer<typeof newFeatureSchema>;
```

#### 3. **API Endpoints** (`api/endpoints.ts`)
```typescript
// Add endpoint constants
export const NEW_FEATURE_ENDPOINTS = {
  ALL: '/new-features',
  CREATE: '/new-features',
  UPDATE: (id: string) => `/new-features/${id}`,
  DELETE: (id: string) => `/new-features/${id}`,
};
```

#### 4. **Components** (`components/`)
```typescript
// Create reusable component
interface NewFeatureComponentProps {
  data: NewFeatureData;
  onPress?: () => void;
}

export function NewFeatureComponent({ data, onPress }: NewFeatureComponentProps) {
  return (
    // Component implementation
  );
}
```

#### 5. **Screens** (`app/`)
```typescript
// Create new screen
export default function NewFeatureScreen() {
  // Screen implementation
  return (
    <View>
      {/* Screen content */}
    </View>
  );
}
```

### Code Style Guidelines

#### TypeScript
- Use interfaces for object shapes
- Prefer `z.infer<typeof schema>` for API types
- Use strict typing, avoid `any`

#### Components
- Use functional components with TypeScript
- Export components as named exports
- Use descriptive prop interfaces

#### State Management
- Use Zustand for global state
- Keep stores focused and modular
- Use Zod for validation

#### API Services
- Create service classes for each domain
- Use consistent error handling
- Implement proper TypeScript types

### File Naming Conventions

- **Components**: PascalCase (e.g., `PetCard.tsx`)
- **Screens**: camelCase (e.g., `petProfile.tsx`)
- **Services**: camelCase (e.g., `petService.ts`)
- **Hooks**: camelCase with `use` prefix (e.g., `usePetData.ts`)
- **Types/Schemas**: camelCase (e.g., `petSchemas.ts`)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

### Environment Setup
1. Copy `.env.example` to `.env`
2. Configure API endpoints and keys
3. Set up development certificates

## 📦 Dependencies

### Core Dependencies
- `expo`: React Native framework
- `expo-router`: File-based navigation
- `zustand`: State management
- `zod`: Schema validation
- `react-native-maps`: Map functionality
- `@gorhom/bottom-sheet`: Bottom sheet components

### Development Dependencies
- `typescript`: Type safety
- `@types/react`: React type definitions
- `@types/react-native`: React Native type definitions

## 🔍 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📱 Building for Production

### iOS
```bash
# Build for iOS
eas build --platform ios
```

### Android
```bash
# Build for Android
eas build --platform android
```

## 🤝 Contributing

1. Follow the established code style
2. Add proper TypeScript types
3. Include Zod validation for new data structures
4. Update documentation for new features
5. Test on both iOS and Android

## 📄 License

This project is proprietary software. All rights reserved.

## 🆘 Support

For technical support or questions about the codebase, please refer to the development team or create an issue in the project repository.
