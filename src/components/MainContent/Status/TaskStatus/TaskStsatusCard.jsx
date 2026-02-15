import React from 'react';

const TaskStsatusCard = ({ eachProgress,handleResolved}) => {
    return (
        <div className='bg-white p-4 shadow-md rounded-[6px] text-center space-y-3'>
            <h1 className='text-xl font-medium'>{eachProgress.title}</h1>
            <button
                onClick={() => handleResolved(eachProgress)}
                className='bg-[#02A53B] text-white font-semibold w-full rounded-[6px] py-2.5'>
                Complete
            </button>
        </div>
    );
};

export default TaskStsatusCard;