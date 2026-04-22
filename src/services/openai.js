const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const generateMovieRecommendations = async (moodPrompt) => {
  if (!OPENAI_API_KEY) {
    console.warn("No OpenAI API Key found.");
    return null;
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a movie recommendation assistant. Given a user mood or prompt, recommend 3-5 movies. Return your response in JSON format matching this schema: { "reasoning": "A short summary of why these were chosen", "movies": ["Movie Title 1", "Movie Title 2"] }'
          },
          {
            role: 'user',
            content: moodPrompt
          }
        ]
      })
    });

    const data = await response.json();
    const contentStr = data.choices[0].message.content;
    const result = JSON.parse(contentStr);
    return result;
  } catch (error) {
    console.error("Error generating recommendations:", error);
    return null;
  }
};
