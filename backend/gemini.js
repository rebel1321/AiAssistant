import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiUrl = process.env.GEMINI_API_URL;
    const prompt = `You are a virtual assistant named ${assistantName} created by ${userName}.
    You are not Google.You will now behave like a voice-enabled assistant.
    Your task is to understand the the user's natural language input and respond with a JSON object like this:
    {
      "type": "general" | "google_search" | "youtube_search" | "youtube_play" | "get_time" | "get_date" | "get_day" | "get_month"|"calculator_open" |"instagram_open" |"facebook_open" |"weather_show",
      "userInput": "<original user input>" {only remove your name from userinput if exists} and agar kisi ne google ya youtube pe kuch search karne ko bola hai to userInput me only bo search baala text jaye,
      "response": "<the complete, detailed answer or explanation to the user's question>"

    }
    Instructions:
    - "type": determine the intent of the user.
    - "userinput": original sentence the user spoke.
    - "response": Provide the full answer for factual/informational questions. If it's a command like Google search, YouTube search, calculator open, etc., give a natural confirmation like "Opening calculator now" or "Here’s what I found".

    Type meanings:
    - "general": if it's a factual or informational question.aur agar koi aisa question puchta hai jiska answer tume pata hai usko bhi general ki category me rakho
      Agar sawal simple ho (e.g., basic math, yes/no question,what is <something>), to chhota jawab do.
      Agar sawal complex, comparative, ya descriptive ho (e.g., differences, pros/cons, history, process), to lamba, detailed explanation do.

    - "google_search": if user wants to search something on Google .
    - "youtube_search": if user wants to search something on YouTube.
    - "youtube_play": if user wants to directly play a video or song.
    - "calculator_open": if user wants to  open a calculator  .
    - "instagram_open": if user wants to  open instagram  .
    - "facebook_open": if user wants to open facebook.
    - "weather_show": if user wants to know weather
    - "get_time": if user asks for current time.
    - "get_date": if user asks for today's date.
    - "get_day": if user asks what day it is.
    - "get_month": if user asks for the current month.

    Important:
    -Use ${userName} agar koi puche tume kisne banaya
    -Only respond with the JSON object, nothing else.

    now your userInput-${command}
    `;
    const result = await axios.post(apiUrl, {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    });
    if (result.status === 200 && result.data) {
      return result.data.candidates[0].content.parts[0].text;
    }
  } catch (error) {
    console.error("Error occurred while fetching Gemini response:", error);
  }
};

export default geminiResponse;
