import React from 'react';

const Progress = ({progressArray}) => {
    return (
        <div className="rounded-xl py-10 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex-1">
            <div className="card-body items-center text-center text-white">
                <h2 className="text-2xl">In-Progress</h2>
                <p className='font-semibold text-6xl'>{progressArray.length}</p>
            </div>
        </div>
    );
};

export default Progress;