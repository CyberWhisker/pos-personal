import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select';

export interface SelectType {
    label: string;
    value: string;
}

interface DataSelectProps {
    name: string;
    items: SelectType[];
    defaultValue?: string;
    value?: string;
    placeholder?: string;
    required?: boolean;
    onValueChange?: (value: string) => void;
}

export function CustomSelect({
    name,
    items,
    value,
    defaultValue,
    placeholder = 'Select an option',
    onValueChange,
    required = false,
}: DataSelectProps) {
    return (
        <Select
            name={name}
            value={value}
            defaultValue={defaultValue}
            onValueChange={onValueChange}
            required={required}
        >
            <SelectTrigger className="w-full">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
                <SelectGroup>
                    {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
