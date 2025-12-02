import React from 'react';

const ServerPosts = async() => {
    // await new Promise((resolve)=> setTimeout(resolve, 1000))
    const res = await fetch('https://jsonplaceholder.typicode.com/posts',{
        next:{
            revalidate: 60
        }
    })
    const posts = await res.json()
    console.log(posts);
    
    return (
          <div>
            <h1>Posts here</h1>
            <div>
                <ul>
                    {
                        posts.map((post) => (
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

export default ServerPosts;