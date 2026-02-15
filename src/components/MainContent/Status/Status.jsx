import React from 'react';
import TaskStatusContainer from './TaskStatus/TaskStatusContainer';
import ResolvedStatusContainer from './ResolvedStatus/ResolvedStatusContainer';

const Status = ({progressArray,handleResolved,resolvedArray,handleAfterResolved}) => {
    return (
        <div className='lg:w-4/12 flex-1'>
            <div className='md:flex md:justify-between gap-x-6 lg:flex-col '>
                <TaskStatusContainer
                progressArray={progressArray}
                handleResolved={handleResolved}
                >
                </TaskStatusContainer>

                <ResolvedStatusContainer
                resolvedArray={resolvedArray}
                handleAfterResolved={handleAfterResolved}
                >
                </ResolvedStatusContainer>
            </div>
        </div>
    );
};

export default Status;