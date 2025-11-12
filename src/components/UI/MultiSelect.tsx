import { useState } from "react";

type PropsType = {
    options: { value: string; name: string }[];
    selectedValues: string[];
    name: string;
    handleChange?: (name: string, value: string) => void;
};

export const MultiSelect: React.FC<PropsType> = ({
    options,
    selectedValues,
    name,
    handleChange,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div
            className="multiSection"
            onClick={() => {
                setIsOpen((prev) => {
                    return !prev;
                });
            }}
            data-name={name}
        >
            <h3 className="multiSectionTitle">
                Selected ({selectedValues.length})
            </h3>
            <div
                className={
                    isOpen
                        ? "selectedOptionsOpen selectedOptions"
                        : "selectedOptions"
                }
                onClick={(e) => {
                    e.stopPropagation();
                }}
            >
                {options.map((e) => {
                    return (
                        <div key={e.value}>
                            <label>
                                <input
                                    type="checkbox"
                                    value={e.value}
                                    checked={selectedValues.includes(e.value)}
                                    // @ts-ignore
                                    onChange={() => handleChange(name, e.value)}
                                />
                                {e.name}
                            </label>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
