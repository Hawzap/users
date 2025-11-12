import { useState } from "react";
import type { CommonType, UsersType } from "../../../types";
import { Button } from "../../UI/Button";
import { Input } from "../../UI/Input";
import { InputField } from "../../UI/InputField";
import { Select } from "../../UI/Select";
import s from "./Modal.module.css";
import { createPortal } from "react-dom";

const container = document.getElementById("pop-up");

type PropsType = {
    departments: CommonType[];
    countries: CommonType[];
    isOpen: boolean;
    setIsModalOpen: () => void;
    addUser: (user: UsersType) => void;
};

export const Modal: React.FC<PropsType> = ({
    departments,
    countries,
    isOpen,
    setIsModalOpen,
    addUser,
}) => {
    const statuses = [
        {
            name: "All statuses",
            value: "ALL",
        },
        {
            name: "Active",
            value: "ACTIVE",
        },
        {
            name: "Disabled",
            value: "DISABLED",
        },
    ];
    const [modalData, setModalData] = useState({
        name: "",
        status: {
            name: "",
            value: "",
        },
        department: {
            name: "",
            value: "",
        },
        country: {
            name: "",
            value: "",
        },
    });
    function handleChange(
        name: keyof typeof modalData,
        value: string,
        valueSelect?: string
    ) {
        const fieldIsObject =
            modalData[name] &&
            typeof modalData[name] === "object" &&
            modalData[name] !== null;

        let updatedValue: string | { name: string; value: string };

        if (fieldIsObject) {
            updatedValue = {
                name: valueSelect as string,
                value: value,
            };
        } else {
            updatedValue = value;
        }
        setModalData({
            ...modalData,
            [name]: updatedValue,
        });
    }
    if (!container) return null;

    return createPortal(
        <div
            className={
                isOpen
                    ? [s.activeModalContainer, s.modalContainer].join(" ")
                    : s.modalContainer
            }
        >
            <div className={s.modal}>
                <h2 className={s.modalTitle + " title"}>ADD USER</h2>
                <div className={s.modalFields}>
                    <div className={s.field}>
                        <InputField label="Full name">
                            <Input
                                name="name"
                                value={modalData.name}
                                placeholder="Enter full name"
                                onChange={(e) => {
                                    const inputName = e.target
                                        .name as keyof typeof modalData;
                                    handleChange(inputName, e.target.value);
                                }}
                            />
                        </InputField>
                    </div>
                    <div className={s.field}>
                        <InputField label="Department">
                            <Select
                                name="department"
                                options={departments}
                                selectedValues={modalData.department.value}
                                defaultValue="Select department"
                                handleChange={handleChange}
                            />
                        </InputField>
                    </div>
                    <div className={s.field}>
                        <InputField label="Country">
                            <Select
                                name="country"
                                options={countries}
                                selectedValues={modalData.country.value}
                                defaultValue="Select country"
                                handleChange={handleChange}
                            />
                        </InputField>
                    </div>
                    <div className={s.field}>
                        <InputField label="Status">
                            <Select
                                name="status"
                                options={statuses}
                                selectedValues={modalData.status.name}
                                defaultValue="Select status"
                                handleChange={handleChange}
                            />
                        </InputField>
                    </div>
                </div>
                <div className={s.modalButtons}>
                    <Button
                        padding={[14, 27.5]}
                        handleClick={() => {
                            setIsModalOpen();
                            setModalData({
                                name: "",
                                status: {
                                    name: "",
                                    value: "",
                                },
                                department: {
                                    name: "",
                                    value: "",
                                },
                                country: {
                                    name: "",
                                    value: "",
                                },
                            });
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        padding={[14, 62]}
                        handleClick={() => {
                            addUser(modalData);
                            setIsModalOpen();
                        }}
                    >
                        Add
                    </Button>
                </div>
            </div>
        </div>,
        container
    );
};
