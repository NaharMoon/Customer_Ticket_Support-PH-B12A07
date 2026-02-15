import React from 'react';
import ResolvedStatusCard from './ResolvedStatusCard';

const ResolvedStatusContainer = ({ resolvedArray,handleAfterResolved }) => {
    return (
        <div className='my-10 flex-1'>
            <h1 className='font-semibold text-2xl mb-5'>Resolved Task</h1>
            <div className='space-y-2'>
                {
                    resolvedArray.map(eachResolved =>
                        <ResolvedStatusCard
                            eachResolved={eachResolved}
                            handleAfterResolved={handleAfterResolved}
                        >
                        </ResolvedStatusCard>
                    )
                }
            </div>
        </div>
    );
};

export default ResolvedStatusContainer;