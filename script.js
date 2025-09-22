// A simple async function to handle the API call
async function setWebAppMenuButton(botToken, webAppUrl) {
  // Construct the API endpoint URL
  const apiUrl = `https://api.telegram.org/bot${botToken}/setChatMenuButton`;

  // Define the data to be sent in the request body
  const requestBody = {
    menu_button: {
      type: "web_app",
      text: "Open My App",
      web_app: {
        url: webAppUrl,
      },
    },
  };

  try {
    // Use the fetch API to make a POST request
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    // Check if the request was successful
    if (response.ok) {
      const data = await response.json();
      console.log("Success! Menu button has been updated.", data);
      return data;
    } else {
      const errorData = await response.json();
      console.error("Error setting menu button:", errorData);
      throw new Error(`API returned an error: ${errorData.description}`);
    }
  } catch (error) {
    console.error("Failed to make the API call:", error);
  }
}

// ------------------- USAGE -------------------

// Replace with your actual bot token
const BOT_TOKEN = "7167719336:AAE0kqxSo0M3dCSeE9eHKHZQuLb2xvqCIwI";

// Replace with your Mini App's URL
const WEB_APP_URL = "https://6skq5k-5173.csb.app";

// Call the function to set the menu button
setWebAppMenuButton(BOT_TOKEN, WEB_APP_URL);
