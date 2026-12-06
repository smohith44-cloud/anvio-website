import { useState } from 'react';
import { submitForm } from '../utils/submitForm';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

function validateField(name, value, rules = {}) {
  const trimmed = typeof value === 'string' ? value.trim() : '';

  if (rules.required && !trimmed) {
    return rules.requiredMessage || 'This field is required.';
  }

  if (trimmed && rules.email && !EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }

  if (trimmed && rules.phone && !PHONE_REGEX.test(trimmed)) {
    return 'Please enter a valid phone number (7–20 digits).';
  }

  if (trimmed && rules.minLength && trimmed.length < rules.minLength) {
    return `Please enter at least ${rules.minLength} characters.`;
  }

  if (trimmed && rules.url) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return 'URL must start with http:// or https://';
      }
    } catch {
      return 'Please enter a valid URL (e.g. https://...).';
    }
  }

  return '';
}

export function useFormValidation({ initialValues, schema, formType }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitResult, setSubmitResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const err = validateField(name, value, schema[name]);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value, schema[name]);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextTouched = {};
    const nextErrors = {};
    let hasError = false;

    Object.keys(schema).forEach((key) => {
      nextTouched[key] = true;
      const err = validateField(key, values[key], schema[key]);
      if (err) {
        nextErrors[key] = err;
        hasError = true;
      }
    });

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (hasError) {
      setSubmitResult(null);
      return false;
    }

    const result = await submitForm(formType, values);
    setSubmitResult(result);
    return true;
  };

  return {
    values,
    setValues,
    errors,
    touched,
    submitResult,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
