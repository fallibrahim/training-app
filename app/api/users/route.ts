import { NextResponse } from "next/server";
const users = [
  { "id": 1, "name": "Ali" },
  { "id": 2, "name": "Fatou" }
]
export  async function GET(){
    return NextResponse.json(users)
}

export async function POST(request:Request) {
    const body = await request.json();
   const newUser = {
    id : users.length + 1,
    name : body.name
   }
   users.push(newUser);
    return NextResponse.json( newUser)
}