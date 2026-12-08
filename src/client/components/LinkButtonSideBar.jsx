import { Link } from "react-router-dom";

export default function LinkButtonSideBar({ link, className, children, activeLink, name }) {

    return (
        <Link
            className={`nav-link ${activeLink === link ? "nav-link-active" : ""}`}
            to={link}
            aria-current={activeLink === link ? "page" : undefined}
        >
            <span className="nav-link-icon">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill={`${activeLink === link ? "#0A2942" : "#525252"}`}

                    className={`icon icon-tabler icons-tabler-filled ${className}`}
                >
                    {children}
                </svg>
                    
            </span>
            <span className={`nav-link-title ${activeLink === link ? "text-blue" : "text-gray-600"}`}>
                <b>{name}</b>
            </span>
        </Link>
    );
}
