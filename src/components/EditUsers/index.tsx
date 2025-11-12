import { useEffect, useState } from "react";
import type { CommonType, UsersType } from "../../types";
import { Button } from "../UI/Button";
import { Input } from "../UI/Input";
import { InputField } from "../UI/InputField";
import { Select } from "../UI/Select";
import s from "./EditUsers.module.css";

type PropsType = {
    users: UsersType[];
    countries: CommonType[];
    departments: CommonType[];
    updateUser: (updatedUsers: UsersType[]) => void;
};

export const EditUsers: React.FC<PropsType> = ({
    users,
    countries,
    departments,
    updateUser,
}) => {
    const [selectedUser, setSelectedUser] = useState({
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
    const [userInSelect, setUserInSelect] = useState("");
    const [selected, setSelected] = useState({
        fullName: "",
        department: "",
        country: "",
        status: "",
    });

    const formattedUsers = users.map((user) => ({
        value: user.name.toUpperCase().replace(/ /g, ""),
        name: user.name,
    }));
    useEffect(() => {
        const newSelectedUser = users.find(
            (user) => user.name.toUpperCase().replace(/ /g, "") == userInSelect
        );

        if (newSelectedUser) {
            setSelectedUser(newSelectedUser);
            setSelected({
                fullName: newSelectedUser.name,
                department: newSelectedUser.department.value,
                country: newSelectedUser.country.value,
                status: newSelectedUser.status.value,
            });
        }
    }, [userInSelect]);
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
    function unsetData() {
        setSelected({
            fullName: "",
            department: "",
            country: "",
            status: "",
        });
        setUserInSelect("");
        setSelectedUser({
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
    }

    function handleChange(name: string, value: string) {
        setSelected({ ...selected, [name]: value });
    }
    return (
        <>
            <h1 className={s.usersTitle}>EDIT USER</h1>
            <div className={s.field}>
                <InputField label="User">
                    <Select
                        options={formattedUsers}
                        defaultValue="Select user"
                        selectedValues={userInSelect}
                        name="fullName"
                        handleChange={(e, value) => {
                            setUserInSelect(value);
                        }}
                    />
                </InputField>
            </div>
            <section className={s.fieldsContainer}>
                <h2 className={s.sectionTitle + " title"}>User Information</h2>
                <div className={s.fields}>
                    <div className={s.field}>
                        <InputField label="Full Name">
                            <Input
                                name="fullName"
                                value={selected.fullName}
                                placeholder="Enter new name"
                                onChange={(e) => {
                                    const inputName = e.target.name;
                                    handleChange(inputName, e.target.value);
                                }}
                            />
                        </InputField>
                    </div>
                    <div className={s.field}>
                        <InputField label="Department">
                            <Select
                                options={departments}
                                defaultValue="Select department"
                                selectedValues={selected.department}
                                name="department"
                                handleChange={handleChange}
                            />
                        </InputField>
                    </div>
                    <div className={s.field}>
                        <InputField label="Country">
                            <Select
                                options={countries}
                                defaultValue="Select country"
                                selectedValues={selected.country}
                                name="country"
                                handleChange={handleChange}
                            />
                        </InputField>
                    </div>
                    <div className={s.field}>
                        <InputField label="Status">
                            <Select
                                options={statuses}
                                defaultValue="Select status"
                                selectedValues={selected.status}
                                name="status"
                                handleChange={handleChange}
                            />
                        </InputField>
                    </div>
                </div>
            </section>
            <div className={s.buttons}>
                {(selected.fullName !== "" ||
                    selected.department !== "" ||
                    selected.country !== "" ||
                    selected.status !== "") && (
                    <Button
                        padding={[14, 32.5]}
                        handleClick={() => {
                            unsetData();
                        }}
                    >
                        Undo
                    </Button>
                )}

                <Button
                    padding={[14, 84]}
                    handleClick={() => {
                        const newDepartment = departments.find((e) => {
                            return selected.department == e.value;
                        });
                        const newCountry = countries.find((e) => {
                            return selected.country == e.value;
                        });
                        const newStatus = statuses.find((e) => {
                            return selected.status == e.value;
                        });
                        const updatedUsers = users.map((user) => {
                            if (user.name === selectedUser.name) {
                                return {
                                    ...user,
                                    name: selected.fullName,
                                    department: newDepartment,
                                    country: newCountry,
                                    status: newStatus,
                                };
                            } else return user;
                        });
                        // @ts-ignore
                        updateUser(updatedUsers);
                        unsetData();
                    }}
                >
                    Save
                </Button>
            </div>
        </>
    );
};
