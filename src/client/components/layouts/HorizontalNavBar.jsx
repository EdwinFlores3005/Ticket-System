import { useLocation } from "react-router-dom";

export default function HorizontalNavBar() {
    const currentPath = useLocation().pathname;

    //Update View based on location
    const renderView = () => {
        switch (currentPath){
            case "/":
            return "Home";
            case "/tickets":
                return "Tickets";
            case "/closed-tickets":
                return "Closed Tickets";
            case "/open-tickets":
                return "Open Tickets";
        }
    } 
    return(
        <>

        <div className="row g-2 align-items-center">
            <div className="row justify-content-between">
                <p className="text-gray-600"> <span>TicketDesk /</span> <span><b>{renderView()}</b></span></p>
                {/*<a className="btn btn-animate-icon btn-animate-icon-rotate col-auto">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                        className="icon"
                    >
                        <path d="M12 5l0 14" />
                        <path d="M5 12l14 0" />
                    </svg>{" "}
                    Add
                </a>*/}
                <div className="input-icon col-6">
                    <input
                        type="search"
                        className="form-control"
                        placeholder="Search…"
                        aria-label="Search"
                    />
                    <span className="input-icon-addon">
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                        className="icon"
                        >
                        <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                        <path d="M21 21l-6 -6" />
                        </svg>
                    </span>
                </div>
                <div className="col-auto dropdown">
                    <button
                        href="#"
                        className="btn btn-icon dropdown-toggle"
                        data-bs-toggle="dropdown"
                        aria-label="Button"
                    >
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={24}
                        height={24}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                        className="icon"
                        >
                        <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
                        <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
                        </svg>
                    </button>
                    <div className="dropdown-menu dropdown-menu-end">
                        <a className="dropdown-item" href="#">
                        Profile
                        </a>
                        <a
                        className="dropdown-item"
                        data-bs-toggle="modal"
                        data-bs-target="#Settings"
                        >
                        Settings
                        </a>
                        <a className="dropdown-item" href="#">
                        Log Out
                        </a>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}