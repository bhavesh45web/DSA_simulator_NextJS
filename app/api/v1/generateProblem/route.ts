import {NextRequest, NextResponse} from "next/server";
import {GoogleGenAI} from "@google/genai"

const ai = new GoogleGenAI({});

import {authMiddleware} from "@/lib/authMiddleware";
import {inputSchema, problemResponseSchema, generatedProblemSchema} from "@/lib/types";

export async function POST(req: NextRequest) {
    const payload = authMiddleware(req);

    if(payload instanceof NextResponse) {
        return payload;
    }

try {
    const parsed = inputSchema.safeParse(await req.json());

    if (!parsed.success) {
        return NextResponse.json({ msg: "Invalid or missing inputs" }, { status: 400 });
    }

    const {difficulty, topics} = parsed.data;

    const systemPrompt = "You are a expert dsa problem generator.Generate a problem with given difficulty level and topics.";
    const userPrompt = `Difficulty ${difficulty}, Topics: ${topics.join(", ")}.Please generate a problem statement based on the provided difficulty level and topics.`;

        const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents : userPrompt,
        config : {
            systemInstruction : systemPrompt,
            responseMimeType : "application/json",
            responseSchema : generatedProblemSchema,
        },
    });

    let raw: any;

    try{
        raw = JSON.parse(response.text ?? "");
    } catch{
        return NextResponse.json({ msg: "Model returned invalid JSON resoonse" }, { status: 502 });
    }

    const result = problemResponseSchema.safeParse(raw);

    if(!result.success) {
        return NextResponse.json({ msg: "Model output failed zod validation" }, { status: 502 });
    }



    return NextResponse.json({
        msg : "problem generation succeed",
        output : result
    },
        {status : 200}
    );
}
    catch(err: any) {
        console.error("Error message : " + err);
         console.error("Error message : " + err?.meta);
         console.error("Error message : " + err?.code);
        
        return NextResponse.json({
            msg : "Unknown server problem"
        },
            {status : 500}
        );
    }

}