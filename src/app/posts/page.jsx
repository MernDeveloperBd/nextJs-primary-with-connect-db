import React from 'react';
import ServerPosts from '../components/ServerPosts';

const Posts = () => {
    return (
        <div>
            <h1>This is posts page</h1>
            {/* <ClientPosts/> */}
            <ServerPosts/>
        </div>
    );
};

export default Posts;