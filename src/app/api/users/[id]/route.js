import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

//Get user by ID 
export async function GET(_, {params}){
    const {id} = await params;
    const getById = await prisma.user.findUnique({
        where : {
            id : +id 
        }
    });
    return NextResponse.json({
        status : 200,
        message : `Get User by ID : ${id} Successfully.`,
        payload : getById
    });
}
export async function DELETE(_,{params}){
    const {id} = await params;
    await prisma.user.delete({
        where: {
            id : +id,
        }
    });
    return NextResponse.json({
        status : 200,
        message : `ID ${id} Deleted Successfully.`,
    });
}
//put = add  + delete logic 
export async function PUT(request,{params}){
    const {name, email} = await request.json();
    const {id} = await params;
    const updateUser = await prisma.user.update({
        data:{
            name,
            email,
        },
        where:{
            id : +id,
        }
    });
    return NextResponse.json({
        status : 201,
        message : `Update ID ${id} Successfully.`,
        payload : updateUser
    });
}