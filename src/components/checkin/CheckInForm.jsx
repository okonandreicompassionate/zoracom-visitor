import React from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function CheckInForm({ fields, onSubmit, submitLabel, id }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(e);
    }
  };

  return (
    <form id={id} onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
      {fields.map((field) => (
        <Input
          key={field.id}
          id={field.id}
          label={field.label}
          type={field.type}
          placeholder={field.placeholder}
          value={field.value}
          onChange={field.onChange}
          error={field.error}
          className={field.className}
        />
      ))}
      <Button type="submit" className="mt-2">
        {submitLabel}
      </Button>
    </form>
  );
}
