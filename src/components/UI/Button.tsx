export const Button: React.FC<{
    children: React.ReactNode;
    padding: number[];
    isDisabled?: boolean;
    handleClick?: () => void;
}> = ({ children, padding, isDisabled, handleClick }) => {
    return (
        <button
            disabled={isDisabled}
            className="stylizedBtn"
            style={{
                padding: `${padding[0]}px ${padding[1]}px`,
            }}
            // @ts-ignore
            onClick={() => handleClick()}
        >
            {children}
        </button>
    );
};
