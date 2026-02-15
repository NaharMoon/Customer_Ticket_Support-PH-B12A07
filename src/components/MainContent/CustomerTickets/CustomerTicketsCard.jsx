import React from 'react';
import calenderIcon from '../../../assets/ri_calendar-line.png'

const conditionalPriorityColor = (priority) => {

    let textColor = '';

    if (priority === 'HIGH') {
        textColor = 'text-red-500';
    }
    else if (priority === 'LOW') {
        textColor = 'text-green-500';
    }
    else {
        textColor = 'text-yellow-500';
    }
    return textColor;
}
const CustomerTicketsCard = ({ data,handleProgress }) => {
    const { id, title, description, customer, priority, status, createdAt } = data;

    return (

        <div onClick={()=>handleProgress(data)} className=" bg-white shadow-md rounded-lg p-4 flex flex-col gap-2 ">
            <div className='flex justify-between'>
                {/* Title */}
                <h2 className="text-lg font-semibold text-gray-900">
                    {title}
                </h2>
                {/* Status Badge */}
                <div className="">
                    <span className={`${status===`Open`? `bg-green-100 text-green-700`:`bg-[#F8F3B9] text-[#9C7700] `}  text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1`}>
                        <span className={`w-2 h-2 ${status===`Open`? `bg-green-600`:`bg-[#FEBB0C]`} rounded-full`}></span>
                        {status}
                    </span>
                </div>

            </div>
            {/* Description */}
            <p className="text-sm text-gray-600">
                {description}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
                <div className="flex items-center gap-4">
                    <span className="text-gray-400">#{id}</span>
                    <span className={`${conditionalPriorityColor(priority)} font-semibold`}>{priority} PRIORITY</span>
                </div>

                <div className="flex items-center gap-4">
                    <span>{customer}</span>
                    <div className="flex items-center gap-1">
                        <img src={calenderIcon} alt="" />
                        <span>{createdAt}</span>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default CustomerTicketsCard;