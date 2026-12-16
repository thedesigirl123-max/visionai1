module.exports = (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Please use POST"
    });
  }

  const { prompt } = req.body || {};

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({
      error: "Please enter a video prompt"
    });
  }

  return res.status(501).json({
    message: "Vision AI backend is ready for AI model integration.",
    prompt: prompt,
    status: "waiting_for_ai_model"
  });
};
