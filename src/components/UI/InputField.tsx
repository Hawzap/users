import type { ReactNode } from "react";

type PropsType = {
    children: ReactNode;
    label?: string;
};

export const InputField: React.FC<PropsType> = ({ children, label }) => {
    return (
        <>
            <p className="label">{label}</p>
            {children}
        </>
    );
};
