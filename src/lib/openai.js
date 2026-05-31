import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const summarizeAndExtractTasks = async (emailContent) => {
  const prompt = `
    Analyze the following email content and return a JSON object containing:
    1. A short summary of the email (max 2 sentences).
    2. A list of actionable tasks extracted from the email.

    For each task, include:
    - title (concise)
    - description (optional)
    - deadline (YYYY-MM-DD format, if detected)
    - priority (low, medium, high)
    - confidence (0.0 to 1.0)

    If no tasks are found, return an empty array for tasks.
    Return ONLY valid JSON.

    Email Content:
    ${emailContent}
  `;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo-0125', // Using a fast and capable model for MVP
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Error with OpenAI extraction:', error);
    return { summary: 'Error processing email.', tasks: [] };
  }
};
