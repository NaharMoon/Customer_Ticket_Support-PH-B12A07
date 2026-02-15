import React from 'react';
import TaskStsatusCard from './TaskStsatusCard';

const TaskStatusContainer = ({ progressArray,handleResolved}) => {
    return (
        <div className='mt-10 lg:mt-0 flex-1'>
            <h1 className='font-semibold text-2xl mb-5 '>Task Status</h1>
            <div className='space-y-3'>
                {
                    progressArray.map(eachProgress =>
                        <TaskStsatusCard 
                        eachProgress={eachProgress}
                        handleResolved={handleResolved}
                        >
                        </TaskStsatusCard>)
                }
            </div>
        </div>
    );
};

export default TaskStatusContainer;