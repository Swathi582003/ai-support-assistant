const BASE_URL = "http://localhost:5000/api";

export const sendChatMessage = async (sessionId, message) => {
  const response = await fetch(`${BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ sessionId, message }),
  });

  if (!response.ok) {
    throw new Error("Failed to send message");
  }

  return response.json();
};

export const fetchConversation = async (sessionId) => {
  const response = await fetch(
    `${BASE_URL}/conversations/${sessionId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch conversation");
  }

  return response.json();
};