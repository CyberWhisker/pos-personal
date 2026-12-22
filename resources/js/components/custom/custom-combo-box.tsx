import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "../ui/combobox";

export type ComboboxOption = {
    value: string;
    label: string;
};

type CustomComboBoxProps = {
    items: ComboboxOption[];
    placeholder?: string;
    value?: string;
    name?: string; // Added name prop
    onValueChange?: (value: string | null) => void;
};

export default function CustomComboBox({
    items,
    placeholder = "Select an option...",
    value,
    name,
    onValueChange,
}: CustomComboBoxProps) {
    return (
        <Combobox
            items={items}
            value={value}
            name={name} // Passed down to the combobox root
            onValueChange={onValueChange}
        >
            <ComboboxInput placeholder={placeholder} />
            <ComboboxContent>
                <ComboboxEmpty>No items found.</ComboboxEmpty>
                <ComboboxList>
                    {(item: ComboboxOption) => (
                        <ComboboxItem key={item.value} value={item.value}>
                            {item.label}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
        </Combobox>
    );
}
