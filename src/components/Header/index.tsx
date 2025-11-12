import { NavLink } from "react-router";
import s from "./Header.module.css";

export const Header = () => {
    const links = [
        { title: "Edit Users", link: "/editUsers" },
        { title: "Users", link: "/users" },
    ];
    return (
        <header>
            {links.map((e) => {
                return (
                    <NavLink
                        key={e.link}
                        to={e.link}
                        className={({ isActive }) =>
                            isActive
                                ? [s.headerLinkActive, s.headerLink].join(" ")
                                : s.headerLink
                        }
                    >
                        {e.title}
                    </NavLink>
                );
            })}
        </header>
    );
};
