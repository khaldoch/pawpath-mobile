import { z } from 'zod';

// User signup schema
export const signupSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Device setup schema
export const deviceSetupSchema = z.object({
  hasDevice: z.boolean(),
});

// Device linking schema
export const deviceLinkingSchema = z.object({
  deviceId: z.string().min(1, 'Device ID is required').regex(/^\d+$/, 'Device ID must contain only numbers'),
});

// Pet data schema
export const petDataSchema = z.object({
  petImage: z.any(), // Image object or URI
});

// Pet name schema
export const petNameSchema = z.object({
  petName: z.string().min(1, 'Pet name is required').max(50, 'Pet name must be less than 50 characters'),
});

// Pet gender schema
export const petGenderSchema = z.object({
  gender: z.enum(['male', 'female']),
});

// Pet breed schema
export const petBreedSchema = z.object({
  breed: z.string().min(1, 'Please select a breed'),
});

// Pet date of birth schema
export const petDateOfBirthSchema = z.object({
  dateOfBirth: z.date(),
});

// Pet weight schema
export const petWeightSchema = z.object({
  weight: z.string().min(1, 'Please select a weight range'),
});

// Pet type schema
export const petTypeSchema = z.object({
  petType: z.enum(['dog', 'cat']),
});

// New registration step schema
export const newStepSchema = z.object({
  // Add your validation rules here
  // example: z.string().min(1, 'This field is required'),
});

// Complete registration schema
export const completeRegistrationSchema = z.object({
  // User data
  email: z.string().email(),
  password: z.string().min(8),
  
  // Device data
  hasDevice: z.boolean(),
  deviceId: z.string().optional(),
  
  // Pet data
  petImage: z.any(),
  petName: z.string().min(1),
  gender: z.enum(['male', 'female']),
  breed: z.string().min(1),
  dateOfBirth: z.date(),
  weight: z.string().min(1),
  petType: z.enum(['dog', 'cat']),
  
  // Add your new step data here
  // newStepData: newStepSchema,
});

// Type exports
export type SignupData = z.infer<typeof signupSchema>;
export type DeviceSetupData = z.infer<typeof deviceSetupSchema>;
export type DeviceLinkingData = z.infer<typeof deviceLinkingSchema>;
export type PetData = z.infer<typeof petDataSchema>;
export type PetNameData = z.infer<typeof petNameSchema>;
export type PetGenderData = z.infer<typeof petGenderSchema>;
export type PetBreedData = z.infer<typeof petBreedSchema>;
export type PetDateOfBirthData = z.infer<typeof petDateOfBirthSchema>;
export type PetWeightData = z.infer<typeof petWeightSchema>;
export type PetTypeData = z.infer<typeof petTypeSchema>;
export type NewStepData = z.infer<typeof newStepSchema>;
export type CompleteRegistrationData = z.infer<typeof completeRegistrationSchema>; 