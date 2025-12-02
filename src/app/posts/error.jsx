"use client"
import React from 'react';

const Error = ({error, reset}) => {
    return (
        <div>
            <h2 className='mb-4'>Somethins went wrong.</h2>
            <h3>{error?.message}</h3>
            <button onClick={()=>reset()} className='border rounmd p-3'>Reset</button>
        </div>
    );
};

export default Error;