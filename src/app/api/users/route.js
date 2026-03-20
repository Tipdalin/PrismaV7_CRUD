import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
import { Prisma } from "../../generated/prisma/client";

export async function GET(res){
    const {searchParams} =  new URL (res.url);
    const name = await searchParams.get("name");
    const searchByName = await prisma.user.findMany({
        where:{
            name:{
                contains: name,
                mode: "insensitive"
            }
        }
    });
    return NextResponse.json({
        status : 200,
        message: "Get All Users Successfully.",
        payload: searchByName,
    });
}

export async function POST(request){
    const {name,email} = await request.json();
    const addUser = await prisma.user.create({
        data:{
            name,
            email,
        }
    });
    return NextResponse.json({
        status : 201,
        message: "Add New User Successfully.",
        payload: addUser,
    });
}