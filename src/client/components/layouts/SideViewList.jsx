export default function SideViewList({Allviews}){
    const listViews = (Allviews ?? []).map(view  => 
    <div key={view.id} className="list-group-item list-group-item-action">{view.name}</div>
    );
    
    
    return(
        <>
        <div className="col-2">
             <div className="card">
                <div className="card-header">
                    <h3 className="card-title">Views</h3>
                </div>
                <div className="list-group list-group-flush">
                    {listViews}
                </div>
             </div>
        </div>
            {/*<div className="">
                <div className=" list-group list-group-transparent">
                {listViews}   
                </div>
            </div>
        </div>*/}

        </>
    )
}
