"use client"
import Link from 'next/link';
import { useEffect, useState } from 'react';
const PostPage = () => {
    /*  await ConnectDB()
     const posts = await Post.find().lean() */

    //  2nd approch for fetching data
    const [posts, setPosts] = useState([])
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [description, setDescription] = useState('')

    const fetchPosts = async () => {
        return fetch("/api/posts")
            .then(res => res.json())
            .then(data => setPosts(data))
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    const createPost = async (e) => {
        e.preventDefault()
        const postData = {
            title, author, description
        }
        try {
            await fetch("/api/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(postData)
            })
            // alert("post create successfully")
            fetchPosts()
        } catch (error) {
            alert("post error")
        }
        setTitle("")
        setAuthor("")
        setDescription("")
    }

    const deletePost = async (id) => {
        try {
            await fetch(`/api/posts/${id}`, {
                method: "DELETE"
            })
            fetchPosts()
        } catch (error) {
            alert("Deleted error")
        }

    }
    return (
        <div>
            <h1 className='text-xl font-bold mb-2'>Post page:{posts.length}</h1>
            <form onSubmit={createPost} className='p-4 mb-2 border space-y-2 flex flex-col'>
                <input type='text' name='title' value={title} onChange={(e) => setTitle(e.target.value)} placeholder='Post title' className='border border-gray-100 p-1' required></input>
                <input type='text' name='author' value={author} onChange={(e) => setAuthor(e.target.value)} placeholder='Post author' className='border border-gray-100 p-1'></input>
                <textarea rows={4} name='description' value={description} onChange={(e) => setDescription(e.target.value)} placeholder='Post description' className='border border-gray-100 p-1'></textarea>
                <button type='submit' className='bg-amber-600 p-2 cursor-pointer'>Add Post</button>
            </form>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                {
                    posts.map((post) => <div key={post._id}>
                        <Link href={`/db-post/${post._id}`}><h1>Title: {post.title}</h1></Link>
                        <h1>Author: {post.author}</h1>
                        <h1>Description: {post.description}</h1>
                        <div className='flex gap-2'>
                            <Link href={`/db-post/${post._id}/edit`} className='bg-green-600 px-2 py-1 text-white text-sm cursor-pointer'>Edit</Link>
                            <button onClick={() => deletePost(post._id)} className='bg-red-600 px-2 py-1 text-white text-sm cursor-pointer'>Delete</button>
                        </div>
                    </div>)
                }
            </div>
        </div>
    );
};

export default PostPage;
