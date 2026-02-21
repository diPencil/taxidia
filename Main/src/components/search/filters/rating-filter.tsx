import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export interface RatingOption {
  value: string;
  label: string;
  count: number;
}

interface RatingFilterProps {
  options: RatingOption[];
  selected: string;
  onChange: (value: string) => void;
}

export function RatingFilter({
  options,
  selected,
  onChange,
}: RatingFilterProps) {
  return (
    <RadioGroup value={selected} onValueChange={onChange} className="space-y-2">
      {options.map((option) => (
        <div
          key={option.value}
          className="flex items-center justify-between space-x-2"
        >
          <div className="flex items-center space-x-2 flex-1">
            <RadioGroupItem value={option.value} id={`rating-${option.value}`} />
            <Label
              htmlFor={`rating-${option.value}`}
              className="text-sm cursor-pointer flex-1"
            >
              {option.label}
            </Label>
          </div>
          <span className="text-xs text-muted-foreground">{option.count}</span>
        </div>
      ))}
    </RadioGroup>
  );
}

