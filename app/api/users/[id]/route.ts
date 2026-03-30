import { NextResponse, NextRequest } from "next/server";

const URL =
  "https://699d4d9783e60a406a45c2fc.mockapi.io/api/dummy-project/users";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
    const {id} = await params;
  try {
   
    console.log('id', id)
    const res = await fetch(URL, {
      method: "DELETE",
    });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params:Promise< { id: string }> },
) {
    const {id} = await params;
  try {
    const body=await req.json();
    const res = await fetch(URL, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  const data = await res.json();
  return NextResponse.json(data);
    //return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
