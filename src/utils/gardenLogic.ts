import type { LeafPattern, LightLevel, MoistureLevel, PlantItem } from '../data/plants';

export interface EmailValidationResult {
  valid: boolean;
  error?: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface PlantFilterCriteria {
  light?: LightLevel | 'All';
  moisture?: MoistureLevel | 'All';
  petFriendlyOnly?: boolean;
  query?: string;
}

export interface SnapTraits {
  leafPattern: LeafPattern;
  light: LightLevel;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email: string): EmailValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailCheck = validateEmail(input.email);
  if (!emailCheck.valid) {
    errors.email = emailCheck.error;
  }

  if (input.message.trim().length < 8) {
    errors.message = 'Please share a brief message about your garden (at least 8 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function toggleFavoriteId(favorites: readonly string[], plantId: string): string[] {
  if (favorites.includes(plantId)) {
    return favorites.filter((id) => id !== plantId);
  }
  return [...favorites, plantId];
}

export function filterPlants(
  plants: readonly PlantItem[],
  criteria: PlantFilterCriteria
): PlantItem[] {
  const query = criteria.query?.trim().toLowerCase() ?? '';
  return plants.filter((plant) => {
    if (criteria.light && criteria.light !== 'All' && plant.light !== criteria.light) {
      return false;
    }
    if (criteria.moisture && criteria.moisture !== 'All' && plant.moisture !== criteria.moisture) {
      return false;
    }
    if (criteria.petFriendlyOnly && !plant.petFriendly) {
      return false;
    }
    if (query) {
      const haystack = `${plant.name} ${plant.scientificName} ${plant.subtitle} ${plant.description}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function identifyPlantByTraits(
  plants: readonly PlantItem[],
  traits: SnapTraits
): PlantItem {
  const exact = plants.find(
    (p) => p.leafPattern === traits.leafPattern && p.light === traits.light
  );
  if (exact) return exact;

  const byPattern = plants.find((p) => p.leafPattern === traits.leafPattern);
  if (byPattern) return byPattern;

  const byLight = plants.find((p) => p.light === traits.light);
  return byLight ?? plants[0];
}

export function getMoistureStatus(
  percent: number,
  min = 25,
  max = 60
): 'Optimal' | 'Low' | 'High' {
  if (percent < min) return 'Low';
  if (percent > max) return 'High';
  return 'Optimal';
}
