import { Button } from "../UI/Button";
import { Select } from "../UI/Select";
import basket from "../../assets/basket.svg";
import s from "./Users.module.css";
import type { CommonType, UsersType } from "../../types";
import { useState } from "react";
import { MultiSelect } from "../UI/MultiSelect";
import { Modal } from "./Modal";

type PropsType = {
    users: UsersType[];
    countries: CommonType[];
    departments: CommonType[];
    addUser: (user: UsersType) => void;
    removeUser: (userName: string) => void;
};

export const Users: React.FC<PropsType> = ({
    users,
    countries,
    departments,
    addUser,
    removeUser,
}) => {
    const [selected, setSelected] = useState({
        departments: [] as string[],
        country: "",
        status: "",
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const tables = ["Full Name", "Department", "Country", "Status"];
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
    let sortedUsers: UsersType[];
    if (selected.departments.length) {
        sortedUsers = users.filter((e) => {
            if (
                selected.departments.includes(e.department.value) &&
                selected.country == e.country.value &&
                selected.status == e.status.value
            ) {
                return true;
            } else return false;
        });
    } else {
        sortedUsers = users;
    }
    function changeModalState() {
        setIsModalOpen((prev) => !prev);
    }
    function handleChange(name: string, value: string) {
        if (name == "departments") {
            const currentDepartments = selected.departments;
            let newDepartments;

            if (currentDepartments.includes(value)) {
                newDepartments = currentDepartments.filter(
                    (dep) => dep !== value
                );
            } else {
                newDepartments = [...currentDepartments, value];
            }
            setSelected({ ...selected, departments: newDepartments });
        } else {
            setSelected({ ...selected, [name]: value });
        }
    }

    return (
        <>
            <h1 className={s.usersTitle + " title"}>USERS</h1>
            <div className={s.fields}>
                <div className={s.fieldsSelect}>
                    {!(selected.departments.length >= 3) && (
                        <p className={s.warning}>
                            Please add at least 3 departmetns to be able to
                            proceed next steps.
                        </p>
                    )}
                    <div className={s.field}>
                        <MultiSelect
                            options={departments}
                            selectedValues={selected.departments}
                            name="departments"
                            handleChange={handleChange}
                        />
                    </div>
                    <div className={s.field}>
                        <Select
                            options={countries}
                            defaultValue="Select country"
                            selectedValues={selected.country}
                            disabled={selected.departments.length >= 3}
                            name="country"
                            handleChange={handleChange}
                        />
                    </div>
                    <div className={s.field}>
                        <Select
                            options={statuses}
                            defaultValue="Select status"
                            disabled={selected.departments.length >= 3}
                            selectedValues={selected.status}
                            name="status"
                            handleChange={handleChange}
                        />
                    </div>
                    <Button
                        padding={[10, 10]}
                        handleClick={() =>
                            setSelected({
                                departments: [],
                                country: "",
                                status: "",
                            })
                        }
                    >
                        <img width="20px" height="20px" src={basket} />
                    </Button>
                </div>
                <Button padding={[14, 45]} handleClick={changeModalState}>
                    Add User
                </Button>
                <Modal
                    departments={departments}
                    countries={countries}
                    isOpen={isModalOpen}
                    setIsModalOpen={changeModalState}
                    addUser={addUser}
                />
            </div>
            <table>
                <thead>
                    <tr>
                        {tables.map((e) => {
                            return (
                                <th key={e} className={s.th}>
                                    {e}
                                </th>
                            );
                        })}
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {sortedUsers.map((user) => (
                        <tr key={user.name}>
                            <td className={s.fullName}>{user.name}</td>
                            <td className={s.subInfo}>
                                {user.department.name}
                            </td>
                            <td className={s.subInfo}>{user.country.name}</td>
                            <td className={s.subInfo}>{user.status.name}</td>
                            <td>
                                <button
                                    style={{
                                        background: "transparent",
                                        border: "none",
                                    }}
                                    onClick={() => removeUser(user.name)}
                                >
                                    <img src={basket} alt="" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};
