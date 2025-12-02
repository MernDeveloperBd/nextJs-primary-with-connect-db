"use client"
import React, { useEffect, useState } from 'react';

const ClientPosts = () => {
    const [post, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true)
                const response = await fetch('https://jsonplaceholder.typicode.com/posts')
                if (!response.ok) {
                    throw new Error("data fetch failed")
                }
                const data = await response.json()
                setPosts(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        fetchPosts()
    }, [])

    if (loading) {
        return <div>Loading....</div>
    }
    if (error) {
        return <div>Error: {error}</div>
    }
    return (
        <div>
            <h1>Posts here</h1>
            <div>
                <ul>
                    {
                        post.map((post) => (
                            <li key={post.id} className='p-1 bg-gray-100 m-2'>
                                <h2>{post.title}</h2>
                                <h2>{post.body}</h2>
                            </li>
                        ))
                    }
                </ul>

            </div>
        </div>
    );
};

export default ClientPosts;