import React from 'react';
import CustomerTicketsCard from './CustomerTicketsCard';

const CustomerTicketsContainer = ({ dataArray,handleProgress }) => {
    return (
        <div className='lg:w-8/12'>
            <h1 className='text-2xl font-semibold mb-5'>Customer Tickets</h1>
            <div className='grid md:grid-cols-2 gap-x-6 gap-y-4'>
                {
                    dataArray.map(data => 
                    <CustomerTicketsCard 
                    key={data.id} data={data}
                    handleProgress={handleProgress}
                    >
                    </CustomerTicketsCard>)
                }
            </div>
        </div>
    );
};

export default CustomerTicketsContainer;