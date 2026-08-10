import { mongoConnect } from "@/lib/mongoConnect";
import { NextRequest, NextResponse } from "next/server";
import * as bcrypt from "bcrypt";

async function POST(req: NextRequest, res: NextResponse) {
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

    } catch (err) {
        console.log(err);
    }
}