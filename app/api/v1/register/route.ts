import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

import {prisma} from "@/lib/prisma";

const JWT_SECRET = process.env.JWT_SECRET as string;

export async function POST(req: NextRequest){

try {
    
    const {username, email, password} = await req.json();

    if(!username || !email || !password){
        return NextResponse.json({
            msg : "Credentials are missing"
        },
            {status : 400}
        )
    }

    const ifExist = await prisma.user.findFirst({
        where : {
            OR : [{username}, {email}]
        }
    });

    if(ifExist) {
        return NextResponse.json({msg: "user already exists"}, {status: 403});
    }

    let hashedpassword = await bcryptjs.hash(password, 12);

    const newUser = await prisma.user.create({
        data: {
            username    : username,
            email       : email,
            passwordHash: hashedpassword
        }
    })

    const token = jwt.sign({userId: newUser.id, username: username}, JWT_SECRET, {expiresIn: "1h"});

    return NextResponse.json({
        succeed: true,
        username: username,
        token: token
    }, 
        {status: 201}
    );

}
    catch(err: any){
        console.error("Error message : " + err);
         console.error("Error message : " + err?.meta);
         console.error("Error message : " + err?.code);

        return NextResponse.json({
            msg: "Server problem"
        }, 
            {status: 500}
        );
    }
}