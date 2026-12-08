import HorizontalNavBar from './HorizontalNavBar';
import SideViewList from './SideViewList';
import MainPanel from './MainPanel';
import SideNavBar from './SideNavBar';
import { useLocation} from 'react-router-dom';

export default function PageWrapper(){
const currentLocation = useLocation();
const isDashboard = currentLocation.pathname === "/";
//Tickets View Data
const ticketsView = [{id: 1, name: 'All My Tickets'}, {id: 2, name: 'New'}];
const closedTicketsView = [{id: 1, name: 'My Tickets'}, {id: 2, name: 'All Tickets'}];
const allOpenTIckets = [{id: 1, name: 'All Tickets'}, {id: 2, name: 'Unassigned'}];

//Update View based on location
const renderTicketView = () => {
    switch (currentLocation.pathname){
        case "/tickets":
            return ticketsView;
        case "/closed-tickets":
            return closedTicketsView;
        case "/open-tickets":
            return allOpenTIckets;
    }
} 
    return(
        <>
        <SideNavBar/>
        <div className="page-wrapper">
            <div className="page-header d-print-none">
                <div className="container-fluid">
                    <HorizontalNavBar/>
                </div>
            </div>
            <main className="page-body">
                <div className="container-fluid">
                <div className="row">
                    {isDashboard ? <MainPanel className="col-12"/> : <><SideViewList Allviews={renderTicketView()}/> <MainPanel className="col-10"/></>}           
                </div>
                </div>
            </main>
        </div>

        </>
    )
}
