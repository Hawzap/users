import "./App.css";
import { Header } from "./components/Header";
import { EditUsers } from "./components/EditUsers";
import { Users } from "./components/Users";
import { Navigate, Route, Routes } from "react-router";
import { useEffect, useState } from "react";
import type { CommonType, UsersType } from "./types";
import { getCountries, getDepartments, getUsers } from "./api/api";

const App = () => {
    const [users, setUsers] = useState<UsersType[] | null>(null);
    const [countries, setCountries] = useState<CommonType[] | null>(null);
    const [departments, setDepartments] = useState<CommonType[] | null>(null);
    // @ts-ignore
    async function loadData(func, setFunc) {
        const data = await func();
        setFunc(data);
    }
    function removeUser(userName: string) {
        const newUsers = users?.filter((e) => {
            if (e.name == userName) {
                return false;
            } else return true;
        });
        if (newUsers) setUsers(newUsers);
    }
    function addUser(user: UsersType) {
        if (users) setUsers([...users, user]);
    }
    function updateUser(newUsers: UsersType[]) {
        if (users) setUsers(newUsers);
    }

    useEffect(() => {
        loadData(getUsers, setUsers);
        loadData(getCountries, setCountries);
        loadData(getDepartments, setDepartments);
    }, []);
    return (
        <>
            <Header />
            <div className="container">
                {users && countries && departments ? (
                    <Routes>
                        <Route
                            path="/users"
                            element={
                                <Users
                                    users={users}
                                    countries={countries}
                                    departments={departments}
                                    addUser={addUser}
                                    removeUser={removeUser}
                                />
                            }
                        />
                        <Route
                            path="/editUsers"
                            element={
                                <EditUsers
                                    users={users}
                                    countries={countries}
                                    departments={departments}
                                    updateUser={updateUser}
                                />
                            }
                        />
                        <Route
                            path="*"
                            element={<Navigate to="/editUsers" replace />}
                        />
                    </Routes>
                ) : (
                    <p>Дані завантажуються</p>
                )}
            </div>
        </>
    );
};

export default App;
