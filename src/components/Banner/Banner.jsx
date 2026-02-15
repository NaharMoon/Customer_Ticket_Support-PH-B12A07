import React from 'react';
import Progress from './Progress';
import Resolved from './Resolved';

const Banner = ({progressArray,resolvedArray}) => {
    return (
        <div className='space-y-6 md:space-y-0 md:flex justify-between items-center gap-x-6 py-16'>
            <Progress progressArray={progressArray}></Progress>
            <Resolved resolvedArray={resolvedArray}></Resolved>
        </div>
    );
};

export default Banner;