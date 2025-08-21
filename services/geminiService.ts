import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface TaskIdea {
    title: string;
    description: string;
}

export const generateTaskIdeas = async (projectTopic: string): Promise<TaskIdea[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `برای یک پروژه با موضوع "${projectTopic}"، لیستی از 5 وظیفه کلیدی همراه با توضیحی کوتاه برای هر کدام پیشنهاد بده.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        tasks: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    title: {
                                        type: Type.STRING,
                                        description: "عنوان وظیفه",
                                    },
                                    description: {
                                        type: Type.STRING,
                                        description: "توضیح کوتاه برای وظیفه",
                                    },
                                },
                                required: ["title", "description"],
                            },
                        },
                    },
                    required: ["tasks"],
                },
            },
        });
        
        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText);

        if (parsedResponse && Array.isArray(parsedResponse.tasks)) {
            return parsedResponse.tasks;
        } else {
            console.error("Unexpected JSON structure:", parsedResponse);
            return [];
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate task ideas from Gemini.");
    }
};