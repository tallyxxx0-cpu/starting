import { postEvent } from "@telegram-apps/sdk";
import { useEffect } from "react";
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    postEvent("web_app_request_fullscreen");
  }, []);
  return <div>{children}</div>;
};
export default RootLayout;
