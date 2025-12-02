import { getPosts, getUsers } from '@/lib/data';
import React from 'react';

const ParallerData = async() => {
   const [users, posts] = await Promise.all([
    getUsers(),
    getPosts()
   ])
    console.log(users);
    
    
    return (
        <div>
            <h1>Paraller Data</h1>
            <p>Total user: {users.length}</p>
            <p>Total Posts: {posts.length}</p>
        </div>
    );
};

export default ParallerData;