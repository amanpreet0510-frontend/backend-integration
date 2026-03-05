import { NextResponse,NextRequest } from "next/server";

const URL =
  "https://699d4d9783e60a406a45c2fc.mockapi.io/api/dummy-project/users";

export async function GET() {
  const res = await fetch(URL);
  const data = await res.json();
  return NextResponse.json(data);
}

export async function POST(req:NextRequest) {

  const body=await req.json();
  const res = await fetch(URL,
     {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
        },
  );
  const data = await res.json();
  return NextResponse.json(data);
}

