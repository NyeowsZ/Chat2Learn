"use server";

import axios from "axios";

const getTogetherResponse = async (prompt: string) => {
  const payload = {
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "ServiceNow-AI/Apriel-1.6-15b-Thinker",
  };

  const response = await axios.post(
    "https://api.together.xyz/v1/chat/completions",
    payload,
    {
      headers: {
        Authorization: `Bearer ${process.env.TOGETHER_API_KEY}`,
      },
    },
  );
  return response.data.choices[0].message.content;
};

export default getTogetherResponse;
