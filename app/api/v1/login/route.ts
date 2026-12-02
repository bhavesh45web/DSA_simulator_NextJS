import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

import {prisma} from "@/lib/prisma";

const JWT_SECRET = process.env.JWT_SECRET as string;

export async function POST(req: NextRequest){

try {
    
    const {username, email, password} = await req.json();

    if(!email || !password){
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

    if(!ifExist) {
        return NextResponse.json({
            succeed : false,
            msg: "Incorrect credentials"
        },
            {status: 403}
        );
    }

    const checkPassword = await bcryptjs.compare(password, ifExist.passwordHash);

    if(!checkPassword) {
        return NextResponse.json({
            succeed : false,
            msg: "Incorrect credentials"
        },
            {status: 403}
        );
    }

    const token = jwt.sign({userId: ifExist.id, username: username}, JWT_SECRET, {expiresIn: "1h"});

    return NextResponse.json({
        succeed: true,
        username: username,
        token: token
    }, 
        {status: 201}
    );

}

    catch(err: any){
        console.error("Error message : " + err.message);
        console.error("Error message : " + err?.meta);
        console.error("Error message : " + err?.code);

        return NextResponse.json({
            msg: "Server problem"
        }, 
            {status: 500}
        );
    }
}