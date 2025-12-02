import { getUser, getUserPosts } from '@/lib/userData';
import React from 'react';

const UserDetails =async ({params}) => {
    const{id} =await params;
    const user = await getUser(id)
    const posts = await getUserPosts(user.id)
    console.log(posts);
    return (
        <div>
           <h2> users details{user.name}</h2>
           <h2> {user.email}</h2>

           <div>
          <ul>
             {
            posts.map((post) =>(
                <li key={post.id} className='border p-2 mb-2'>
                    <h2>{post.title}</h2>
                   <h2> {post.body}</h2>
                </li>
            ))
           }
          </ul>
           </div>
        </div>
    );
};

export default UserDetails;