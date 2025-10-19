# React Native Development Request for v0

## Project Overview
I need help with a **React Native mobile app** called **"Pet Profile App"** (PawPath). This is a pet wellness and profile management application built with Expo and React Native.

## Technical Stack & Requirements

### Core Technologies
- **React Native**: 0.76.3
- **Expo**: ~52.0.0
- **TypeScript**: ~5.3.3
- **React**: 18.3.1
- **Expo Router**: ~4.0.0 (for navigation)

### Key Dependencies
- **Navigation**: @react-navigation/native, @react-navigation/stack
- **UI Components**: @gorhom/bottom-sheet, lucide-react-native
- **Maps**: react-native-maps, expo-maps
- **State Management**: zustand
- **Validation**: zod
- **Icons**: @expo/vector-icons
- **Fonts**: @expo-google-fonts/inter, @expo-google-fonts/plus-jakarta-sans, @expo-google-fonts/rocknroll-one
- **Gestures**: react-native-gesture-handler, react-native-reanimated
- **Calendar**: react-native-calendars
- **Image Picker**: expo-image-picker

### Current Project Structure
```
app/
├── _layout.tsx
├── onboarding.tsx
├── login.tsx
├── signup.tsx
├── dashboard.tsx
└── (tabs)/
    ├── _layout.tsx
    ├── index.tsx (Home)
    ├── playback.tsx
    ├── profile.tsx
    ├── settings.tsx
    └── wellness.tsx

components/
├── Welcome.tsx
├── HeaderComponent.tsx
├── PetCard.tsx
├── StatusBarComponent.tsx
└── AppText.tsx
```

## Design Requirements

### Brand Identity
- **Primary Color**: #ff5b00 (Orange)
- **App Name**: Pet Profile App / PawPath
- **Theme**: Modern, clean, pet-friendly design

### Current Features
1. **Authentication**: Login/Signup screens
2. **Onboarding**: Welcome flow
3. **Tab Navigation**: 5 main tabs (Home, Playback, Profile, Settings, Wellness)
4. **Pet Management**: Pet cards and profiles
5. **Wellness Tracking**: Health monitoring
6. **Playback**: Audio/activity features
7. **Settings**: App configuration

## What I Need Help With

### 1. Figma Design Implementation
Please help me implement a **Figma design** for this React Native app. I'll provide the Figma link/design, and you should:

- Follow the exact design specifications from Figma
- Implement proper responsive layouts
- Use the correct color scheme and typography
- Ensure pixel-perfect implementation
- Handle different screen sizes appropriately

### 2. React Native Best Practices
When implementing the design, please follow these React Native best practices:

- Use **functional components** with TypeScript
- Implement proper **TypeScript interfaces** for props and data
- Use **Expo Router** for navigation (not React Navigation directly)
- Follow **mobile-first responsive design**
- Implement proper **error handling** and loading states
- Use **Zustand** for state management when needed
- Implement **Zod validation** for forms and data
- Use **proper accessibility** features (accessibilityLabel, accessibilityHint)

### 3. Component Architecture
- Create **reusable components** that follow the design system
- Implement **proper prop interfaces** for all components
- Use **consistent naming conventions** (camelCase for variables, PascalCase for components)
- Implement **proper TypeScript types** for all data structures

### 4. Styling Approach
- Use **React Native StyleSheet** for styling
- Implement **responsive design** using Dimensions API
- Use **proper color constants** and theme variables
- Ensure **cross-platform compatibility** (iOS/Android)

## Technical Constraints

### Version Compatibility
Please ensure all code is compatible with:
- React Native 0.76.3
- Expo ~52.0.0
- TypeScript ~5.3.3
- React 18.3.1

### Platform Support
- **Primary**: iOS and Android
- **Secondary**: Web (if needed)
- Use **platform-specific code** when necessary (`.ios.tsx`, `.android.tsx`)

### Performance Requirements
- Implement **proper image optimization**
- Use **lazy loading** for heavy components
- Implement **proper memory management**
- Follow **React Native performance best practices**

## Specific Requests

### 1. Design Implementation
When I provide the Figma design, please:
- Analyze the design thoroughly
- Break down the UI into reusable components
- Implement the exact colors, fonts, and spacing
- Ensure proper touch targets and accessibility
- Implement smooth animations and transitions

### 2. Code Quality
- Write **clean, readable, and maintainable code**
- Use **proper TypeScript types** throughout
- Implement **error boundaries** where appropriate
- Add **proper comments** for complex logic
- Follow **React Native naming conventions**

### 3. Testing Considerations
- Write **testable components**
- Use **proper prop validation**
- Implement **error handling** for edge cases
- Ensure **accessibility compliance**

## Current Issues to Address

Based on the logs, there are some issues to fix:
1. **Package version mismatches** - Some packages need updates
2. **New Architecture warning** - Should enable new architecture
3. **Navigation warning** - "onboarding" route issue
4. **Bridgeless mode** - Ensure compatibility

## Next Steps

1. **Provide Figma Design**: I'll share the Figma design link
2. **Component Breakdown**: You'll help break down the design into components
3. **Implementation**: You'll implement the components following the design
4. **Integration**: You'll help integrate the new components into the existing app
5. **Testing**: You'll ensure everything works properly

## Communication Preferences

- **Code Examples**: Please provide complete, working code examples
- **Explanations**: Include brief explanations for complex implementations
- **Best Practices**: Always follow React Native and TypeScript best practices
- **Iterative Approach**: Let's work on one component/screen at a time

---

**Ready to proceed!** Please let me know when you're ready to receive the Figma design, and I'll provide the specific design requirements for implementation. 