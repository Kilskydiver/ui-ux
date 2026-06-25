import { useState } from 'react';
import {
  Button,
  Dropdown,
  Field,
  Input,
  Option,
  Radio,
  RadioGroup,
  Text,
} from '@fluentui/react-components';
import type { CustomerFormData, CustomerStatus } from '../models/Customer';
import {
  hasValidationErrors,
  validateCustomer,
  type ValidationErrors,
} from '../utils/validation';
import styles from './CustomerForm.module.css';

interface CustomerFormProps {
  initialData: CustomerFormData;
  submitLabel: string;
  onSubmit: (data: CustomerFormData) => Promise<void>;
  onCancel: () => void;
}

const countryOptions = [
  { value: 'Germany', label: 'Deutschland' },
  { value: 'Switzerland', label: 'Schweiz' },
  { value: 'France', label: 'Frankreich' },
  { value: 'Italy', label: 'Italien' },
  { value: 'Poland', label: 'Polen' },
  { value: 'United Kingdom', label: 'Vereinigtes Königreich' },
  { value: 'Netherlands', label: 'Niederlande' },
  { value: 'Czech Republic', label: 'Tschechien' },
  { value: 'Spain', label: 'Spanien' },
  { value: 'Austria', label: 'Österreich' },
  { value: 'Sweden', label: 'Schweden' },
  { value: 'Norway', label: 'Norwegen' },
  { value: 'Portugal', label: 'Portugal' },
  { value: 'Denmark', label: 'Dänemark' },
  { value: 'Belgium', label: 'Belgien' },
  { value: 'Ireland', label: 'Irland' },
  { value: 'Greece', label: 'Griechenland' },
  { value: 'Hungary', label: 'Ungarn' },
  { value: 'Slovakia', label: 'Slowakei' },
  { value: 'Cyprus', label: 'Zypern' },
];

export function CustomerForm({ initialData, submitLabel, onSubmit, onCancel }: CustomerFormProps) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const updateField = <K extends keyof CustomerFormData>(
    field: K,
    value: CustomerFormData[K],
  ) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
  };

  const fieldValidation = (field: keyof CustomerFormData) => {
    const message = submitted ? errors[field] : undefined;
    return message
      ? { validationState: 'error' as const, validationMessage: message }
      : {};
  };

  const handleSubmit = async () => {
    const validationErrors = validateCustomer(formData);
    setErrors(validationErrors);
    setSubmitted(true);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    setIsSaving(true);
    try {
      await onSubmit(formData);
    } finally {
      setIsSaving(false);
    }
  };

  const selectedCountry = countryOptions.find((country) => country.value === formData.country);

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void handleSubmit();
      }}
    >
      <div className={styles.grid}>
        <Field className={styles.fullWidth} label="Firma" required {...fieldValidation('company')}>
          <Input
            value={formData.company}
            onChange={(_, data) => updateField('company', data.value)}
            autoComplete="organization"
          />
        </Field>

        <Field
          label="Kundennummer"
          hint="Die Kundennummer wird automatisch vergeben."
          required
          {...fieldValidation('customerNumber')}
        >
          <Input value={formData.customerNumber} readOnly aria-readonly="true" />
        </Field>

        <Field label="Telefon" required {...fieldValidation('phone')}>
          <Input
            type="tel"
            value={formData.phone}
            onChange={(_, data) => updateField('phone', data.value)}
            placeholder="z. B. +41 79 123 45 67"
            autoComplete="tel"
          />
        </Field>

        <Field label="Vorname" required {...fieldValidation('firstName')}>
          <Input
            value={formData.firstName}
            onChange={(_, data) => updateField('firstName', data.value)}
            autoComplete="given-name"
          />
        </Field>

        <Field label="Nachname" required {...fieldValidation('lastName')}>
          <Input
            value={formData.lastName}
            onChange={(_, data) => updateField('lastName', data.value)}
            autoComplete="family-name"
          />
        </Field>

        <Field className={styles.fullWidth} label="E-Mail-Adresse" required {...fieldValidation('email')}>
          <Input
            type="email"
            value={formData.email}
            onChange={(_, data) => updateField('email', data.value)}
            placeholder="name@beispiel.ch"
            autoComplete="email"
          />
        </Field>

        <Field label="Stadt" required {...fieldValidation('city')}>
          <Input
            value={formData.city}
            onChange={(_, data) => updateField('city', data.value)}
            autoComplete="address-level2"
          />
        </Field>

        <Field label="Land" required {...fieldValidation('country')}>
          <Dropdown
            value={selectedCountry?.label ?? ''}
            selectedOptions={formData.country ? [formData.country] : []}
            placeholder="Land auswählen"
            onOptionSelect={(_, data) => updateField('country', data.optionValue ?? '')}
          >
            {countryOptions.map((country) => (
              <Option key={country.value} value={country.value}>
                {country.label}
              </Option>
            ))}
          </Dropdown>
        </Field>
      </div>

      <fieldset className={styles.statusSection}>
        <legend>Kundenstatus</legend>
        <Text as="p" size={300} className={styles.statusHelp}>
          Aktive Kunden können Rechnungen erhalten. Inaktive Kunden bleiben archiviert.
        </Text>
        <RadioGroup
          value={formData.status}
          layout="horizontal"
          onChange={(_, data) => updateField('status', data.value as CustomerStatus)}
        >
          <Radio value="Active" label="Aktiv" />
          <Radio value="Inactive" label="Inaktiv" />
        </RadioGroup>
      </fieldset>

      {submitted && hasValidationErrors(errors) && (
        <Text role="alert" className={styles.globalError}>
          Bitte prüfen Sie die markierten Felder.
        </Text>
      )}

      <div className={styles.actions}>
        <Button type="submit" appearance="primary" disabled={isSaving}>
          {isSaving ? 'Wird gespeichert …' : submitLabel}
        </Button>
        <Button type="button" appearance="secondary" onClick={onCancel} disabled={isSaving}>
          Abbrechen
        </Button>
      </div>
    </form>
  );
}
