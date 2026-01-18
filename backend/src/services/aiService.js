const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");

const AI_BASE_URL = "http://127.0.0.1:8000";

// Send resume to Python AI
exports.parseResume = async (resumePath) => {
  const formData = new FormData();
  formData.append("file", fs.createReadStream(resumePath));

  const response = await axios.post(
    `${AI_BASE_URL}/parse-resume`,
    formData,
    {
      headers: formData.getHeaders(),
    }
  );

  return response.data;
};

// Get GitHub analysis
exports.githubAnalysis = async (username) => {
  const response = await axios.get(
    `${AI_BASE_URL}/github/${username}`
  );
  return response.data;
};
