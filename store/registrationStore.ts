import { create } from 'zustand';
import { 
  signupSchema, 
  deviceSetupSchema, 
  deviceLinkingSchema, 
  petDataSchema, 
  petNameSchema, 
  petGenderSchema, 
  petBreedSchema, 
  petDateOfBirthSchema, 
  petWeightSchema,
  petTypeSchema,
  newStepSchema,
  completeRegistrationSchema,
  type SignupData,
  type DeviceSetupData,
  type DeviceLinkingData,
  type PetData,
  type PetNameData,
  type PetGenderData,
  type PetBreedData,
  type PetDateOfBirthData,
  type PetWeightData,
  type PetTypeData,
  type NewStepData,
  type CompleteRegistrationData
} from './schemas';

interface RegistrationState {
  // Form data
  signupData: Partial<SignupData>;
  deviceSetupData: Partial<DeviceSetupData>;
  deviceLinkingData: Partial<DeviceLinkingData>;
  petData: Partial<PetData>;
  petNameData: Partial<PetNameData>;
  petGenderData: Partial<PetGenderData>;
  petBreedData: Partial<PetBreedData>;
  petDateOfBirthData: Partial<PetDateOfBirthData>;
  petWeightData: Partial<PetWeightData>;
  petTypeData: Partial<PetTypeData>;
  newStepData: Partial<NewStepData>;
  
  // Validation errors
  errors: Record<string, string>;
  
  // Actions
  setSignupData: (data: Partial<SignupData>) => void;
  setDeviceSetupData: (data: Partial<DeviceSetupData>) => void;
  setDeviceLinkingData: (data: Partial<DeviceLinkingData>) => void;
  setPetData: (data: Partial<PetData>) => void;
  setPetNameData: (data: Partial<PetNameData>) => void;
  setPetGenderData: (data: Partial<PetGenderData>) => void;
  setPetBreedData: (data: Partial<PetBreedData>) => void;
  setPetDateOfBirthData: (data: Partial<PetDateOfBirthData>) => void;
  setPetWeightData: (data: Partial<PetWeightData>) => void;
  setPetTypeData: (data: Partial<PetTypeData>) => void;
  setNewStepData: (data: Partial<NewStepData>) => void;
  
  // Validation
  validateSignup: () => boolean;
  validateDeviceSetup: () => boolean;
  validateDeviceLinking: () => boolean;
  validatePetData: () => boolean;
  validatePetName: () => boolean;
  validatePetGender: () => boolean;
  validatePetBreed: () => boolean;
  validatePetDateOfBirth: () => boolean;
  validatePetWeight: () => boolean;
  validatePetType: () => boolean;
  validateNewStep: () => boolean;
  
  // Utility
  clearErrors: () => void;
  getCompleteRegistrationData: () => CompleteRegistrationData | null;
  resetStore: () => void;
}

export const useRegistrationStore = create<RegistrationState>((set, get) => ({
  // Initial state
  signupData: {},
  deviceSetupData: {},
  deviceLinkingData: {},
  petData: {},
  petNameData: {},
  petGenderData: {},
  petBreedData: {},
  petDateOfBirthData: {},
  petWeightData: {},
  petTypeData: {},
  newStepData: {},
  errors: {},

  // Setters
  setSignupData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.signup;
    return { 
      signupData: { ...state.signupData, ...data },
      errors: newErrors
    };
  }),

  setDeviceSetupData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.deviceSetup;
    return { 
      deviceSetupData: { ...state.deviceSetupData, ...data },
      errors: newErrors
    };
  }),

  setDeviceLinkingData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.deviceLinking;
    return { 
      deviceLinkingData: { ...state.deviceLinkingData, ...data },
      errors: newErrors
    };
  }),

  setPetData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.petData;
    return { 
      petData: { ...state.petData, ...data },
      errors: newErrors
    };
  }),

  setPetNameData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.petName;
    return { 
      petNameData: { ...state.petNameData, ...data },
      errors: newErrors
    };
  }),

  setPetGenderData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.petGender;
    return { 
      petGenderData: { ...state.petGenderData, ...data },
      errors: newErrors
    };
  }),

  setPetBreedData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.petBreed;
    return { 
      petBreedData: { ...state.petBreedData, ...data },
      errors: newErrors
    };
  }),

  setPetDateOfBirthData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.petDateOfBirth;
    return { 
      petDateOfBirthData: { ...state.petDateOfBirthData, ...data },
      errors: newErrors
    };
  }),

  setPetWeightData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.petWeight;
    return { 
      petWeightData: { ...state.petWeightData, ...data },
      errors: newErrors
    };
  }),

  setPetTypeData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.petType;
    return { 
      petTypeData: { ...state.petTypeData, ...data },
      errors: newErrors
    };
  }),

  setNewStepData: (data) => set((state) => {
    const newErrors = { ...state.errors };
    delete newErrors.newStep;
    return { 
      newStepData: { ...state.newStepData, ...data },
      errors: newErrors
    };
  }),

  // Validation methods
  validateSignup: () => {
    const { signupData } = get();
    try {
      signupSchema.parse(signupData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.signup;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, signup: errorMessage } }));
      return false;
    }
  },

  validateDeviceSetup: () => {
    const { deviceSetupData } = get();
    try {
      deviceSetupSchema.parse(deviceSetupData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.deviceSetup;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, deviceSetup: errorMessage } }));
      return false;
    }
  },

  validateDeviceLinking: () => {
    const { deviceLinkingData } = get();
    try {
      deviceLinkingSchema.parse(deviceLinkingData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.deviceLinking;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, deviceLinking: errorMessage } }));
      return false;
    }
  },

  validatePetData: () => {
    const { petData } = get();
    try {
      petDataSchema.parse(petData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.petData;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, petData: errorMessage } }));
      return false;
    }
  },

  validatePetName: () => {
    const { petNameData } = get();
    try {
      petNameSchema.parse(petNameData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.petName;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, petName: errorMessage } }));
      return false;
    }
  },

  validatePetGender: () => {
    const { petGenderData } = get();
    try {
      petGenderSchema.parse(petGenderData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.petGender;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, petGender: errorMessage } }));
      return false;
    }
  },

  validatePetBreed: () => {
    const { petBreedData } = get();
    try {
      petBreedSchema.parse(petBreedData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.petBreed;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, petBreed: errorMessage } }));
      return false;
    }
  },

  validatePetDateOfBirth: () => {
    const { petDateOfBirthData } = get();
    try {
      petDateOfBirthSchema.parse(petDateOfBirthData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.petDateOfBirth;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, petDateOfBirth: errorMessage } }));
      return false;
    }
  },

  validatePetWeight: () => {
    const { petWeightData } = get();
    try {
      petWeightSchema.parse(petWeightData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.petWeight;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, petWeight: errorMessage } }));
      return false;
    }
  },

  validatePetType: () => {
    const { petTypeData } = get();
    try {
      petTypeSchema.parse(petTypeData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.petType;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, petType: errorMessage } }));
      return false;
    }
  },

  validateNewStep: () => {
    const { newStepData } = get();
    try {
      newStepSchema.parse(newStepData);
      set((state) => {
        const newErrors = { ...state.errors };
        delete newErrors.newStep;
        return { errors: newErrors };
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.errors?.[0]?.message || 'Validation failed';
      set((state) => ({ errors: { ...state.errors, newStep: errorMessage } }));
      return false;
    }
  },

  // Utility methods
  clearErrors: () => set({ errors: {} }),

  getCompleteRegistrationData: () => {
    const state = get();
    const completeData = {
      ...state.signupData,
      ...state.deviceSetupData,
      ...state.deviceLinkingData,
      ...state.petData,
      ...state.petNameData,
      ...state.petGenderData,
      ...state.petBreedData,
      ...state.petDateOfBirthData,
      ...state.petWeightData,
      ...state.petTypeData,
      ...state.newStepData,
    };

    try {
      return completeRegistrationSchema.parse(completeData);
    } catch {
      return null;
    }
  },

  resetStore: () => set({
    signupData: {},
    deviceSetupData: {},
    deviceLinkingData: {},
    petData: {},
    petNameData: {},
    petGenderData: {},
    petBreedData: {},
    petDateOfBirthData: {},
    petWeightData: {},
    petTypeData: {},
    newStepData: {},
    errors: {},
  }),
})); 