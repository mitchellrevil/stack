import type { ComponentProps } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "@/components/ui/combobox";

type Choice = { value: string; label: string };
type Props = Pick<
  ComponentProps<typeof ComboboxInput>,
  "id" | "aria-label" | "aria-labelledby" | "aria-describedby" | "aria-invalid"
> & {
  options: Choice[];
  value: string | number;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  className?: string;
};

// Keep the stored value separate from the label and the search text.
export function ChoiceCombobox({
  options,
  value,
  onValueChange,
  disabled,
  required,
  name,
  className,
  ...inputProps
}: Props) {
  const selected =
    options.find((option) => option.value === String(value)) ?? null;
  return (
    <Combobox
      items={options}
      value={selected}
      onValueChange={(option) => {
        if (option) onValueChange(option.value);
      }}
      isItemEqualToValue={(a, b) => a.value === b.value}
      disabled={disabled}
      required={required}
      name={name}
    >
      <ComboboxInput
        {...inputProps}
        disabled={disabled}
        className={className}
        placeholder="Select an option"
      />
      <ComboboxContent>
        <ComboboxEmpty>No options found.</ComboboxEmpty>
        <ComboboxList>
          {(option: Choice) => (
            <ComboboxItem key={option.value} value={option}>
              {option.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
