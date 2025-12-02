import { ConnectDB } from '@/lib/mongoose';
import { Post } from '@/models/Post';
import React from 'react';

const PostDetails = async({params}) => {
    await ConnectDB()
    const {id} = await params;
    const data = await Post.findById(id).lean()
    const post = JSON.parse(JSON.stringify(data))
    return (
        <div>
            <h1>Post details</h1>
            <div>
                <h2>Post Title:{post.title}</h2>
                <h2>Post Author:{post.author}</h2>
                <h2>Post Description:{post.description}</h2>
                <p>Post created: {new Date(post.createdAt).toLocaleString()}</p>
            </div>
        </div>
    );
};

export default PostDetails;