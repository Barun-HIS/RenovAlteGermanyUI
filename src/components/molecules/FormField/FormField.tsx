import { type InputHTMLAttributes } from 'react';
import { Label } from '../../atoms/Label/Label';
import { Input } from '../../atoms/Input/Input';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  fieldId: string;
}

export function FormField({ label, fieldId, className = '', ...inputProps }: FormFieldProps) {
  return (
    <div className={className}>
      <Label htmlFor={fieldId}>{label}</Label>
      <Input id={fieldId} {...inputProps} />
    </div>
  );
}
