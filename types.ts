
import type { CATEGORIES, GENDERS } from './constants';

export interface Registration {
  id: string;
  documentNumber: string;
  licenseNumber?: string;
  birthDate: string;
  fullName: string;
  category: typeof CATEGORIES[number];
  club?: string;
  sponsor?: string;
  gender: typeof GENDERS[number]['value'];
  email: string;
  mobileNumber?: string;
  registrationDate: string;
}
