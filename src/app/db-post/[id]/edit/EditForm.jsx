"use client"

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

const EditForm = ({post}) => {
    const [title, setTitle] = useState(post.title)
    const [author, setAuthor] = useState(post.author)
    const [description, setDescription] = useState(post.description)

    const router = useRouter()
    const handleUpdate = async (e) => {
        e.preventDefault()
        const updatedPostData = {
            title, author, description
        }
        try {
            await fetch(`/api/posts/${post._id}`,{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(updatedPostData)
            })
            alert("post updated successfully")
            router.push('/db-post')
        } catch (error) {
            alert("error updating post")
        }

    }
    return (
        <div>
            <form onSubmit={handleUpdate} className='p-4 mb-2 border space-y-2 flex flex-col'>
                <input type='text' name='title' value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Post title' className='border border-gray-100 p-1' required></input>
                <input type='text' name='author' value={author} onChange={(e) => setAuthor(e.target.value)} placeholder='Post author' className='border border-gray-100 p-1'></input>
                <textarea rows={4} name='description' value={description} onChange={(e) => setDescription(e.target.value)} placeholder='Post description' className='border border-gray-100 p-1'></textarea>
                <button type='submit' className='bg-amber-600 p-2 cursor-pointer'>update post</button>
            </form>
        </div>
    );
};

export default EditForm;