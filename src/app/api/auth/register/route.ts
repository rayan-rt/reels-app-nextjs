import { connectToDatabase } from "@/lib/dbconnection";
import { User } from "@/models/user";
import { NextRequest, NextResponse } from "next/server";

async function POST(req: NextRequest) {
  try {
    let { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email or Password is missing!" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    let isUserexists = await User.findOne({ email });
    if (isUserexists) {
      return NextResponse.json(
        { error: "Email already exists!" },
        { status: 400 }
      );
    }

    await User.create({ email, password });

    return NextResponse.json(
      { message: "User registered successfully!" },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to register user. Try Again!" },
      { status: 500 }
    );
  }
}

export { POST };
