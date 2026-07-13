import Pusher from "pusher-js";

let pusherClient = null;

export function getPusherClient() {
  if (typeof window === "undefined") return null; // server par mat chalao

  if (!pusherClient) {
    pusherClient = new Pusher(
      process.env.NEXT_PUBLIC_PUSHER_APP_KEY || "dummy-key",
      {
        cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER || "ap2",
      }
    );
  }

  return pusherClient;
}