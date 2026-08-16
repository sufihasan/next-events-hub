import { mongoConnect } from "@/lib/mongoConnect";
import { NextRequest, NextResponse } from "next/server";
import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET as string;
if (!JWT_SECRET) {
    throw new Error('no jwt secret found');
}

export async function POST(req: NextRequest, res: NextResponse) {
    try {
        const { client, db } = mongoConnect();
        const { email, password } = await req.json();

        // find user
        const user = await db.collection("users").findOne({
            email
        })

        // if we didnot found any user in data base for email
        if (!user) {
            return NextResponse.json({ error: 'invalide credentials' },
                { status: 401 }
            )
        }

        // compare password
        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (isPasswordValid) {
            return NextResponse.json(
                { error: 'invalid credentials' },
                { status: 401 })
        }

        // generate jwt
        const token = jwt.sign({
            id: user._id.toString(), email: user.email, role: user.role
        }, JWT_SECRET,
            {
                expiresIn: "7d"
            })

        const res = NextResponse.json({
            message: "login successfull",
            token,
            id: user._id,
            userName: user.Username,
            email
        })

        client.close();

        return res;

    } catch (err) {
        console.log(err);
    }
}