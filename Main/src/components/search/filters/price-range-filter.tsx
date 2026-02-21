import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";

interface PriceRangeFilterProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  currency: string;
}

export function PriceRangeFilter({
  min,
  max,
  value,
  onChange,
  currency,
}: PriceRangeFilterProps) {
  const handleSliderChange = (newValue: number[]) => {
    onChange([newValue[0], newValue[1]]);
  };

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = Number(e.target.value);
    if (!isNaN(newMin) && newMin <= value[1]) {
      onChange([newMin, value[1]]);
    }
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Number(e.target.value);
    if (!isNaN(newMax) && newMax >= value[0]) {
      onChange([value[0], newMax]);
    }
  };

  return (
    <div className="space-y-4">
      <Slider
        min={min}
        max={max}
        step={10}
        value={value}
        onValueChange={handleSliderChange}
        className="w-full"
      />
      <div className="flex items-center gap-2">
        <div className="flex-1">
          <label className="text-xs text-muted-foreground block mb-1">
            Min
          </label>
          <div className="flex items-center gap-1">
            <Input
              type="number"
              value={value[0]}
              onChange={handleMinChange}
              className="h-8 text-sm"
              min={min}
              max={value[1]}
            />
            <span className="text-xs text-muted-foreground">{currency}</span>
          </div>
        </div>
        <div className="flex-1">
          <label className="text-xs text-muted-foreground block mb-1">
            Max
          </label>
          <div className="flex items-center gap-1">
            <Input
              type="number"
              value={value[1]}
              onChange={handleMaxChange}
              className="h-8 text-sm"
              min={value[0]}
              max={max}
            />
            <span className="text-xs text-muted-foreground">{currency}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

