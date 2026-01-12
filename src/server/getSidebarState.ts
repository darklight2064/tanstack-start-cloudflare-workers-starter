import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

export const getSidebarState = createServerFn({ method: "GET" }).handler(
  async () => {
    const request = getRequest();
    const cookies = request.headers.get("cookie");
    if (!cookies) return true;

    const sidebarCookie = cookies
      .split(";")
      .find((c) => c.trim().startsWith("sidebar_state="));
    
    if (!sidebarCookie) return true;

    const value = sidebarCookie.split("=")[1]?.trim();
    return value === "true";
  },
);
