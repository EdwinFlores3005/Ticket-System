import LinkButtonSideBar from '../LinkButtonSideBar';
import { Link, useLocation } from "react-router-dom";

export default function SideNavBar(){

    const currentPath = useLocation().pathname;

    return(
        <>
        <aside className="navbar navbar-vertical navbar-expand-sm position-absolute backg-nav-bar">
            <div className="container-fluid">
                <div className="collapse navbar-collapse" id="sidebar-folded">
                    <ul className="navbar-nav pt-lg-3">
                        <li className="nav-item mt-1 mb-1">
                            <a className="nav-link no-hover" aria-current="page">
                                <span className="nav-link-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#0A2942" className="icon icon-tabler icons-tabler-filled icon-tabler-square-letter-t">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                            <path d="M19 2a3 3 0 0 1 3 3v14a3 3 0 0 1 -3 3h-14a3 3 0 0 1 -3 -3v-14a3 3 0 0 1 3 -3zm-5 5h-4a1 1 0 1 0 0 2h1v7a1 1 0 0 0 .883 .993l.117 .007a1 1 0 0 0 1 -1v-7h1a1 1 0 0 0 .993 -.883l.007 -.117a1 1 0 0 0 -1 -1" />
                                    </svg>
                                </span>
                                <span className="text-gray-600 nav-link-title">          
                                    <h1><span>Ticket</span><span className="text-blue">Desk</span></h1>
                                </span>
                            </a>
                        </li>
                        <li
                        className="nav-item mt-1 mb-1"
                        data-bs-toggle="tooltip"
                        data-bs-placement="right"
                        data-bs-trigger="hover"
                        title="Home"
                        >
                            <LinkButtonSideBar
                            link="/"
                            className="icon-tabler-home-2"
                            activeLink={currentPath}
                            name="Home"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M12.707 2.293l9 9c.63 .63 .184 1.707 -.707 1.707h-1v6a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3v-6h-1c-.89 0-1.337-1.077-.707-1.707l9-9a1 1 0 0 1 1.414 0m.793 8.707h-3a1.5 1.5 0 0 0 -1.5 1.5v3a1.5 1.5 0 0 0 1.5 1.5h3a1.5 1.5 0 0 0 1.5 -1.5v-3a1.5 1.5 0 0 0 -1.5 -1.5" />
                                
                            </LinkButtonSideBar>
                        </li>
                        <li
                        className="nav-item mt-1 mb-1"
                        data-bs-toggle="tooltip"
                        data-bs-placement="right"
                        data-bs-trigger="hover"
                        title="My Tickets"
                        >
                            <LinkButtonSideBar
                            link="/tickets"
                            className="icon-tabler-brand-bitbucket"
                            activeLink={currentPath}
                            name="My Tickets"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M3.661 3l16.68 .007c.484 -.005 .946 .203 1.262 .57c.316 .368 .454 .856 .364 1.396l-3.338 14.651a1.64 1.64 0 0 1 -1.629 1.376h-10.01c-.906 -.009 -1.678 -.668 -1.82 -1.517l-3.148 -14.576a1.64 1.64 0 0 1 1.639 -1.907m11.339 5h-6a1 1 0 0 0 -.986 1.164l1 6a1 1 0 0 0 .986 .836h4a1 1 0 0 0 .986 -.836l1 -6a1 1 0 0 0 -.986 -1.164" />
                           </LinkButtonSideBar>      
                        </li>
                        <li
                        className="nav-item mt-1 mb-1"
                        data-bs-toggle="tooltip"
                        data-bs-placement="right"
                        data-bs-trigger="hover"
                        title="Closed Tickets"
                        >
                            <LinkButtonSideBar
                            link="/closed-tickets"
                            className="icon-tabler-folder-open"
                            activeLink={currentPath}
                            name="Closed Tickets"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M2 6c0 -.796 .316 -1.558 .879 -2.121c.563 -.563 1.325 -.879 2.121 -.879h4l.099 .005c.229 .023 .444 .124 .608 .288l2.707 2.707h6.586c.796 0 1.558 .316 2.121 .879c.319 .319 .559 .703 .707 1.121l-14.523 0c-.407 0 -.805 .125 -1.14 .356c-.292 .203 -.525 .48 -.674 .801l-.058 .141l-1.379 3.676c-.194 .517 .068 1.093 .585 1.287c.517 .194 1.094 -.068 1.288 -.585l1.134 -3.027c.146 -.39 .519 -.649 .937 -.649h13.002l.217 .012c.216 .024 .426 .082 .624 .173c.054 .025 .107 .053 .159 .083c.199 .115 .377 .263 .525 .439c.188 .222 .325 .482 .403 .762c.077 .28 .092 .573 .045 .859c-.001 .008 -.003 .016 -.005 .024l-.995 5.21c-.131 .686 -.497 1.304 -1.036 1.749c-.47 .389 -1.046 .624 -1.65 .677l-.261 .012h-14.026c-.796 0 -1.558 -.316 -2.121 -.879c-.563 -.563 -.879 -1.325 -.879 -2.121v-11z" />
                            </LinkButtonSideBar>     
                        </li>
                        <li
                        className="nav-item mt-1 mb-1"
                        data-bs-toggle="tooltip"
                        data-bs-placement="right"
                        data-bs-trigger="hover"
                        title="Open Tickets"
                        >
                            <LinkButtonSideBar
                            link="/open-tickets"
                            className=" icon-tabler-mail-opened"
                            activeLink={currentPath}
                            name="Open Tickets"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M14.872 14.287l6.522 6.52a2.996 2.996 0 0 1 -2.218 1.188l-.176 .005h-14a2.995 2.995 0 0 1 -2.394 -1.191l6.521 -6.522l2.318 1.545l.116 .066a1 1 0 0 0 .878 0l.116 -.066l2.317 -1.545z" />
                                <path d="M2 9.535l5.429 3.62l-5.429 5.43z" />
                                <path d="M22 9.535v9.05l-5.43 -5.43z" />
                                <path d="M12.44 2.102l.115 .066l8.444 5.629l-8.999 6l-9 -6l8.445 -5.63a1 1 0 0 1 .994 -.065z" />
                            </LinkButtonSideBar>     
                        </li>
                    </ul>
                </div>
            </div>
        </aside>

        </>
    )
}
