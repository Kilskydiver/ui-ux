import type { CustomerFormData } from '../models/Customer';

export type ValidationErrors = Partial<Record<keyof CustomerFormData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCustomer(data: CustomerFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.customerNumber.trim()) errors.customerNumber = 'Die Kundennummer fehlt.';
  if (!data.firstName.trim()) errors.firstName = 'Bitte geben Sie den Vornamen ein.';
  if (!data.lastName.trim()) errors.lastName = 'Bitte geben Sie den Nachnamen ein.';
  if (!data.company.trim()) errors.company = 'Bitte geben Sie die Firma ein.';

  if (!data.email.trim()) {
    errors.email = 'Bitte geben Sie eine E-Mail-Adresse ein.';
  } else if (!EMAIL_PATTERN.test(data.email)) {
    errors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
  }

  if (!data.phone.trim()) errors.phone = 'Bitte geben Sie eine Telefonnummer ein.';
  if (!data.city.trim()) errors.city = 'Bitte geben Sie die Stadt ein.';
  if (!data.country.trim()) errors.country = 'Bitte wählen Sie ein Land aus.';

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
