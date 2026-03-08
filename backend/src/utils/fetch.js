const axios = require("axios");

const fetchData = async (url, options = {}) => {
  try {
    const response = await axios(url, options);
    return response.data;
  } catch (error) {
    console.error("Fetch Error:", error.message);
    throw new Error("API request failed");
  }
};

module.exports = fetchData;