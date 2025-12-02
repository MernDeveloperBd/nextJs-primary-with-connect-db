import { ConnectDB } from "@/lib/mongoose";
import { Post } from "@/models/Post";
import { NextResponse } from "next/server";

export async function GET() {
    await ConnectDB()
    const posts = await Post.find().lean()
    return NextResponse.json(posts)
}

export async function POST(req) {
    await ConnectDB()
    const body = await req.json()
    const newPost = await Post.create(body)
    return NextResponse.json({ message: "Post create successfully", post: newPost })
}