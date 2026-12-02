import {z} from "zod";
import {Type} from "@google/genai"

export const inputSchema = z.object({
    difficulty : z.enum(["Easy", "Medium", "Hard"]),
    topics : z.array(z.string().min(1)).min(1).max(3)
})

export const problemResponseSchema = z.object({
    title : z.string().min(3),
    description : z.string().min(20),
    constraints : z.string().min(1),
    testCases : z.array(z.object({
        input : z.string(),
        output : z.string()
    })).min(2),
    referenceSolution : z.string().min(10),
    optimalBigO : z.string().min(2)
})

export const generatedProblemSchema = {
    type : Type.OBJECT,

    properties : {
        title : {
            type : Type.STRING,
            description : "The generated problem title based on the provided difficulty level and topics."
        },
        description : {
            type : Type.STRING,
            description : "desciption about the problem overview."
        },
        constraints : {
            type : Type.STRING,
            description : "constraints for generated problem"
        },
        testCases : {
            type : Type.ARRAY,
            description : "2 example testCases containing input and output fields",
            items : {
                type : Type.OBJECT,
                properties : {
                    input : { type : Type.STRING},                    
                    output : { type : Type.STRING},
                },
                    required : ["input", "output"],
            },
        },
        referenceSolution : {
            type : Type.STRING,
            description : "Reference solution in python 3 that reads from stdin and prints to stdout"
        },
        optimalBigO : {
            type : Type.STRING,
            description : "Time complexity for generated reference solution in big O"
        },
    },
    required : ["title", "description", "constraints", "testCases", "referenceSolution", "optimalBigO"] 
}