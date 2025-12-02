import { ConnectDB } from "@/lib/mongoose";
import { Post } from "@/models/Post";
import EditForm from "./EditForm";

const EditPost = async({params}) => {
    const {id} = await params
    await ConnectDB()
    const data = await Post.findById(id).lean()
    const post = JSON.parse(JSON.stringify(data))
    if(!post){
        return <div>Post not found</div>
    }

       
    return (
        <div>
            <h1>Edit post</h1>
               <EditForm post={post}/>
        </div>
    );
};

export default EditPost;