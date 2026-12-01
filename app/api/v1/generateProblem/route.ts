import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

import { authMiddleware } from "@/lib/authMiddleware";

const GROQ_KEY = process.env.GROQ_KEY;

const client = new Groq({
    apiKey : GROQ_KEY
});

export async function POST(req: NextRequest) {

  const payload : any = authMiddleware(req);

  if(payload instanceof NextResponse) return payload;


  try{

    const body = await req.json();

    const {topics, difficulty} = body;

    const systemPrompt = `You are a expert DSA question generator.Your role is to generate 1 DSA problem with given topics, difficulty .Your output will be a object containing key value pairs of ProblemTitle,ProblemStatement,ReturnType, Constraints, 2 testcases`;
    const userprompt = `Topics are : ${topics.join(", ")} and difficulty level is ${difficulty} and response should be a json object only`;
    const response = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [{ role: "system", content: systemPrompt },{role: "user", content : userprompt}
      ],
    });

    const reply = response.choices[0]?.message?.content ?? "No response";

    console.log(reply);
    
    return NextResponse.json({ succeed: true, data: reply });

  } catch (error) {
    console.error("Groq API Error:", error);
    return NextResponse.json({ msg: error }, {status: 500});
  
};
}