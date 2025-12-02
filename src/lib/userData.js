export async function getUser(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if(!res.ok){
        throw new Error("Failed to fetch data")
    }
    return res.json()
}

export async function getUserPosts(userId) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    if(!res.ok){
        throw new Error("Failed to users post data")
    }
    return res.json()
}