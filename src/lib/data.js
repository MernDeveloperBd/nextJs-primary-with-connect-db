export const getUsers = async() =>{
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
     if(!res.ok){
        throw new Error("Failed to fetch data")
    }
    return res.json()
}

export const getPosts = async() =>{
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`)
    if(!res.ok){
        throw new Error("Failed to users post data")
    }
    return res.json()
}