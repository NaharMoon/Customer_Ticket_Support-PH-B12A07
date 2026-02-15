import React from 'react';

const ResolvedStatusCard = ({ eachResolved, handleAfterResolved }) => {
    return (
        <div>
            <div className="bg-green-50 hover:bg-green-100 border border-green-200 rounded-md p-4 flex justify-between items-center shadow-sm transition-colors duration-200">
                {/* Left side */}
                <div>
                    <h3 className="text-gray-800 font-medium">
                        {eachResolved.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-green-600 text-lg">✔</span>
                        <span className="text-green-700 font-semibold">Completed</span>
                    </div>
                </div>

                {/* Right side */}
                <button
                    onClick={() => handleAfterResolved(eachResolved)}
                    className="text-gray-400 text-sm hover:text-red-500 cursor-pointer">
                    Click to remove
                </button>
            </div>

        </div>
    );
};

export default ResolvedStatusCard;