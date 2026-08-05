import { mongoConnect } from "@/lib/mongoConnect";
import { NextRequest, NextResponse } from "next/server";

function POST(req: NextRequest, res: NextResponse) {
    try {
        const { client, db } = mongoConnect();
    } catch (err) {
        console.log(err);
    }
}