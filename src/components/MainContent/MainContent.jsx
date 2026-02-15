import React, { use } from 'react';
import CustomerTicketsContainer from './CustomerTickets/CustomerTicketsContainer';
import Status from './Status/Status';


const MainContent = ({dataPromise,handleProgress,progressArray,handleResolved,resolvedArray,handleAfterResolved}) => {
    const dataArray = use(dataPromise);

    return (
        <div>
            
            <div className='flex flex-col lg:flex-row justify-between gap-x-8'>
                <CustomerTicketsContainer 
                dataArray={dataArray} 
                handleProgress={handleProgress}
                >
                </CustomerTicketsContainer>
                
                <Status 
                progressArray={progressArray}
                handleResolved={handleResolved}
                resolvedArray={resolvedArray}
                handleAfterResolved={handleAfterResolved}
                >
                </Status>
            </div>
        </div>
    );
};

export default MainContent;