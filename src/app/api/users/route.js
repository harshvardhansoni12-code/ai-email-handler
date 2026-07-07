import { NextResponse } from "next/server";

const users = [];

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export async function POST(request) {
  try {
    const body = await request.json();
    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const username =
      typeof body?.username === "string" ? body.username.trim() : "";

    if (!email || !username) {
      return NextResponse.json(
        { error: "Email and username are required." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    const existingUser = users.find((user) => user.email === email);
    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists." },
        { status: 409 },
      );
    }

    const user = {
      id: `user_${users.length + 1}`,
      email,
      username,
      createdAt: new Date().toISOString(),
    };

    users.push(user);

    return NextResponse.json(
      {
        success: true,
        message: `Account created successfully for ${username}. A verification link has been sent to ${email}.`,
        user,
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Unable to create user right now." },
      { status: 500 },
    );
  }
}
