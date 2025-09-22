import { postEvent, on, off } from "@telegram-apps/sdk";
import { useEffect } from "react";

function ButtonTest() {
  // Setup the event listener when the component mounts
  useEffect(() => {
    // This function will be called when any popup is closed
    const handlePopupClose = (data) => {
      // Check if the button with our specific ID was clicked
      if (data.button_id === "open_whatsapp") {
        postEvent("web_app_open_link", {
          url: "https://whatsapp.com/channel/your_channel_link", // <-- Your link here
        });
      }
    };

    // Add the event listener for 'popup_closed'
    on("popup_closed", handlePopupClose);

    // Clean up the event listener when the component unmounts
    return () => {
      off("popup_closed", handlePopupClose);
    };
  }, []); // The empty array [] ensures this effect runs only once

  const handleFullScreen = () => {
    postEvent("web_app_request_fullscreen");
  };

  const exitFullScreen = () => {
    postEvent("web_app_exit_fullscreen");
  };

  const handleClose = () => {
    postEvent("web_app_close");
  };

  const handleNotify = () => {
    postEvent("web_app_open_popup", {
      title: "Open WhatsApp",
      message: "Do you want to join our WhatsApp channel?",
      buttons: [
        {
          id: "open_whatsapp", // Use a descriptive string ID
          type: "default",
          text: "Yes, join!",
        },
        {
          type: "cancel", // This is a pre-defined button type
        },
      ],
    });
  };

  return (
    <div className="vertical">
      <button onClick={handleFullScreen}>Full Screen</button>
      <button onClick={exitFullScreen}>Exit Full Screen</button>
      <button onClick={handleClose}>Close</button>
      <button onClick={handleNotify}>Join</button>
    </div>
  );
}

export default ButtonTest;
