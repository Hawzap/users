import type { UsersType } from "../../types";

type PropsType = {
    options: { value: string; name: string }[];
    defaultValue: string;
    selectedValues?: string;
    disabled?: boolean;
    name: string;
    handleChange?: (
        name: "name" | "status" | "department" | "country",
        value: string,
        valueSelect?: string
    ) => void;
};

export const Select: React.FC<PropsType> = ({
    options,
    defaultValue,
    name,
    disabled,
    selectedValues,
    handleChange,
}) => {
    return (
        <div className="sectionComponent">
            <select
                value={selectedValues}
                onChange={(e) => {
                    // @ts-ignore
                    const valueSelect = options.find((el) => {
                        return el.value == e.target.value;
                    }).name;
                    // @ts-ignore
                    handleChange(name, e.target.value, valueSelect);
                }}
                name={name}
                disabled={typeof disabled === "undefined" ? false : !disabled}
            >
                <option disabled value="">
                    {defaultValue}
                </option>
                {options.map((e) => {
                    return (
                        <option key={e.value} value={e.value}>
                            {e.name}
                        </option>
                    );
                })}
            </select>
        </div>
    );
};
