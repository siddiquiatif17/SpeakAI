import groq from "../config/groq.js";

// @desc Generate AI response for conversation
export const generateAIResponse = async (messages, systemPrompt) => {
  try {
    console.log("Generating AI response using Groq...");

    const formattedMessages = [
      {
        role: "system",
        content: systemPrompt,
      },

      ...messages.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      })),
    ];

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",

      messages: formattedMessages,

      temperature: 0.8,

      max_tokens: 500,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("Groq AI Error:", error.message);

    throw new Error("Failed to generate AI response");
  }
};

// @desc Generate session feedback
export const generateFeedback = async (
  messages,
  scenario,
  feedbackPrompt
) => {
  try {
    const conversationText = messages
      .filter((m) => m.role !== "system")
      .map(
        (m) =>
          `${m.role === "user" ? "User" : "AI"}: ${m.content}`
      )
      .join("\n");

    const promptText = `
Please analyze this ${scenario} conversation and provide detailed feedback in JSON format.

Conversation:
${conversationText}

Return response ONLY in valid JSON format like this:

{
  "scores": {
    "clarity": 8,
    "confidence": 7,
    "structure": 8,
    "relevance": 9,
    "vocabulary": 7,
    "overall": 8
  },
  "strengths": [
    "Good communication"
  ],
  "improvements": [
    "Need better confidence"
  ],
  "specificTips": [
    "Practice STAR method"
  ],
  "summary": "Good interview overall",
  "grade": "A"
}
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",

      messages: [
        {
          role: "system",
          content: feedbackPrompt,
        },
        {
          role: "user",
          content: promptText,
        },
      ],

      temperature: 0.4,

      max_tokens: 1500,

      response_format: {
        type: "json_object",
      },
    });

    const feedbackText =
      response.choices[0].message.content;

    const feedback = JSON.parse(feedbackText);

    return {
      scores: {
        clarity: Math.min(
          10,
          Math.max(0, feedback.scores?.clarity || 5)
        ),

        confidence: Math.min(
          10,
          Math.max(0, feedback.scores?.confidence || 5)
        ),

        structure: Math.min(
          10,
          Math.max(0, feedback.scores?.structure || 5)
        ),

        relevance: Math.min(
          10,
          Math.max(0, feedback.scores?.relevance || 5)
        ),

        vocabulary: Math.min(
          10,
          Math.max(0, feedback.scores?.vocabulary || 5)
        ),

        overall: Math.min(
          10,
          Math.max(0, feedback.scores?.overall || 5)
        ),
      },

      strengths:
        feedback.strengths || [
          "Good attempt at communication",
        ],

      improvements:
        feedback.improvements || [
          "Continue practicing regularly",
        ],

      specificTips:
        feedback.specificTips || [
          "Try to be more specific in your responses",
        ],

      summary:
        feedback.summary ||
        "Good practice session. Keep improving.",

      grade: feedback.grade || "B",
    };
  } catch (error) {
    console.error(
      "Feedback generation error:",
      error.message
    );

    return {
      scores: {
        clarity: 6,
        confidence: 6,
        structure: 6,
        relevance: 6,
        vocabulary: 6,
        overall: 6,
      },

      strengths: [
        "Participated in the conversation",
      ],

      improvements: [
        "Work on providing more detailed responses",
      ],

      specificTips: [
        "Try to elaborate on your points",
      ],

      summary:
        "Session completed. Continue practicing to improve your skills.",

      grade: "B",
    };
  }
};