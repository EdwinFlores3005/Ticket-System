import TableTicketContainer from './TableTicketContainer';

export default function MainPanel({className}){
    return(
        <>
        <div className={`${className}`}>
            <div className="card">
                <div className="card-body">
                   <TableTicketContainer/> 
                </div>
            </div>
        </div>
        </>
    )
}