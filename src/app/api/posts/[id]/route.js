import { ConnectDB } from "@/lib/mongoose";
import { Post } from "@/models/Post";
import { NextResponse } from "next/server";

    export async function GET(_id, {params}){
        await ConnectDB()
        const id = await params.id;
        const post = await Post.findById(id).lean()
        if(!post){
            return new Response("Post not found", {status: 404})
        }
        return NextResponse.json(post)
    }

    export async function DELETE(_, {params}){
        await ConnectDB()
        const {id} =await params;
        const post = await Post.findByIdAndDelete(id)
        if(!post){
            return new Response("Post not found", {status: 404})
        }
        return NextResponse.json({message: "Post deleted successfully"})
    }

    export async function PUT(req, {params}){
        await ConnectDB()
        const {id} = await params;
        const body = await req.json();
        const updatedPost = await Post.findByIdAndUpdate(id, body, {new: true});
        return NextResponse.json({message: "Post update successfully", post: updatedPost})
    }