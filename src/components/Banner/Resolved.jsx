import React from 'react';

const Resolved = ({resolvedArray}) => {
    return (
        <div className="rounded-xl py-10 bg-gradient-to-r from-[#54CF68] to-[#00827A] flex-1">
            <div className="card-body items-center text-center text-white">
                <h2 className="text-2xl">Resolved</h2>
                <p className='font-semibold text-6xl'>{resolvedArray.length}</p>
            </div>
        </div>
    );
};

export default Resolved;