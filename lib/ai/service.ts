// OpenAI AI Service Layer
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export interface WritingFeedback {
    bandScore: number;
    taskAchievement: {
        score: number;
        feedback: string;
    };
    coherenceCohesion: {
        score: number;
        feedback: string;
    };
    lexicalResource: {
        score: number;
        feedback: string;
    };
    grammaticalRange: {
        score: number;
        feedback: string;
    };
    corrections: Array<{
        original: string;
        corrected: string;
        explanation: string;
    }>;
    suggestions: string[];
    overallFeedback: string;
}

export interface SpeakingFeedback {
    bandScore: number;
    fluency: {
        score: number;
        feedback: string;
    };
    pronunciation: {
        score: number;
        feedback: string;
    };
    grammar: {
        score: number;
        feedback: string;
    };
    vocabulary: {
        score: number;
        feedback: string;
    };
    transcript: string;
    suggestions: string[];
    overallFeedback: string;
}

export async function analyzeWriting(
    essay: string,
    prompt: string,
    taskType: "task1" | "task2"
): Promise<WritingFeedback> {
    const systemPrompt = `You are an expert IELTS Writing examiner. Analyze the essay and provide detailed feedback following the official IELTS Writing band descriptors.

For ${taskType === "task1" ? "Task 1 (Academic Writing)" : "Task 2 (Essay Writing)"}, evaluate:
1. Task Achievement/Response (0-9)
2. Coherence and Cohesion (0-9)
3. Lexical Resource (0-9)
4. Grammatical Range and Accuracy (0-9)

Provide specific corrections and actionable suggestions.`;

    const userPrompt = `Prompt: ${prompt}

Essay:
${essay}

Analyze this essay and return a JSON object with the following structure:
{
  "bandScore": <overall band score 0-9>,
  "taskAchievement": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "coherenceCohesion": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "lexicalResource": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "grammaticalRange": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "corrections": [
    {
      "original": "<incorrect phrase>",
      "corrected": "<corrected phrase>",
      "explanation": "<why this is better>"
    }
  ],
  "suggestions": ["<suggestion 1>", "<suggestion 2>"],
  "overallFeedback": "<summary of strengths and areas for improvement>"
}`;

    const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.3,
    });

    const feedback = JSON.parse(completion.choices[0].message.content || "{}");
    return feedback as WritingFeedback;
}

export async function transcribeAudio(audioFile: File): Promise<string> {
    const transcription = await openai.audio.transcriptions.create({
        file: audioFile,
        model: "whisper-1",
        language: "en",
    });

    return transcription.text;
}

export async function analyzeSpeaking(
    transcript: string,
    prompt: string,
    part: "part1" | "part2" | "part3"
): Promise<SpeakingFeedback> {
    const systemPrompt = `You are an expert IELTS Speaking examiner. Analyze the speaking response and provide detailed feedback following the official IELTS Speaking band descriptors.

For ${part === "part1" ? "Part 1 (Introduction)" : part === "part2" ? "Part 2 (Long Turn)" : "Part 3 (Discussion)"}, evaluate:
1. Fluency and Coherence (0-9)
2. Lexical Resource (0-9)
3. Grammatical Range and Accuracy (0-9)
4. Pronunciation (0-9)

Provide specific suggestions for improvement.`;

    const userPrompt = `Prompt: ${prompt}

Transcript:
${transcript}

Analyze this speaking response and return a JSON object with the following structure:
{
  "bandScore": <overall band score 0-9>,
  "fluency": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "pronunciation": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "grammar": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "vocabulary": {
    "score": <0-9>,
    "feedback": "<detailed feedback>"
  },
  "transcript": "${transcript}",
  "suggestions": ["<suggestion 1>", "<suggestion 2>"],
  "overallFeedback": "<summary of strengths and areas for improvement>"
}`;

    const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.3,
    });

    const feedback = JSON.parse(completion.choices[0].message.content || "{}");
    return feedback as SpeakingFeedback;
}
