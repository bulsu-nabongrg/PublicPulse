import { TextField } from "@mui/material";
import React from "react";
import { Controller } from "react-hook-form";

export const TextBox = ({
  control,
  name,
  label,
  placeholder,
  variant,
  size,
}) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => {
        const { ref, onChange, value } = field;
        return (
          <TextField
            fullWidth
            label={label}
            variant={variant}
            placeholder={placeholder}
            size={size}
            onChange={onChange}
            value={value}
            ref={ref}
          />
        );
      }}
    />
  );
};
