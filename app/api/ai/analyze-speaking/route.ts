import { NextRequest, NextResponse } from "next/server";
import { transcribeAudio, analyzeSpeaking } from "@/lib/ai/service";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const formData = await request.formData();
        const audioFile = formData.get("audio") as File;
        const prompt = formData.get("prompt") as string;
        const part = formData.get("part") as "part1" | "part2" | "part3";
        const testId = formData.get("testId") as string;

        if (!audioFile || !prompt || !part) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Transcribe the audio using Whisper
        const transcript = await transcribeAudio(audioFile);

        // Analyze the transcript using GPT-4o
        const feedback = await analyzeSpeaking(transcript, prompt, part);

        // Save the test attempt if testId is provided
        if (testId) {
            await supabase.from("test_attempts").insert({
                user_id: user.id,
                test_id: testId,
                answers_json: { transcript },
                score: feedback.bandScore,
                band_score: feedback.bandScore,
                ai_feedback: feedback,
            });
        }

        return NextResponse.json({ feedback, transcript });
    } catch (error: any) {
        console.error("Error analyzing speaking:", error);
        return NextResponse.json(
            { error: error.message || "Failed to analyze speaking" },
            { status: 500 }
        );
    }
}
