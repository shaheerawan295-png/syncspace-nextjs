"use client";

import { useEffect, useRef, useState } from "react";
import { getPusherClient } from "@/lib/pusher.client";
import { sendChatMessage } from "@/actions/chatActions";

export default function ChatBox({ initialMessages, workSpaceId, currentUserId, canWrite }) {
  const [messages, setMessages] = useState(Array.isArray(initialMessages) ? initialMessages : []);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const chatEndRef = useRef(null);
  const pusherClient=getPusherClient();

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!pusherClient) return undefined;

    const channelName = `workspace-${workSpaceId}`;
    const channel = pusherClient.subscribe(channelName);
    const receiveMessage = (newMessage) => {
      setMessages((previousMessages) => {
        if (previousMessages.some((message) => message._id === newMessage._id)) return previousMessages;
        return [...previousMessages, newMessage];
      });
    };
    channel.bind("new-message", receiveMessage);

    return () => {
      channel.unbind("new-message", receiveMessage);
      pusherClient.unsubscribe(channelName);
    };
  }, [workSpaceId]);

  async function handleSend(event) {
    event.preventDefault();
    const currentText = text.trim();
    if (!currentText || sending || !canWrite) return;

    setSending(true);
    setError("");
    setText("");
    const result = await sendChatMessage(workSpaceId, currentText);
    setSending(false);

    if (result?.error) {
      setText(currentText);
      setError(result.error);
      return;
    }
    if (result?.message) {
      setMessages((previousMessages) => {
        if (previousMessages.some((message) => message._id === result.message._id)) return previousMessages;
        return [...previousMessages, result.message];
      });
    }
  }

  return (
    <section className="flex h-112.5 flex-col overflow-hidden rounded-xl border border-[#271b36] bg-[#0e0914] shadow-[inset_0_1px_0_rgba(247,245,255,0.04)]">
      <div className="border-b border-[#271b36] bg-[#150e1f] p-3">
        <h4 className="text-xs font-bold uppercase tracking-[0.13em] text-[#d9d2e7]">Workspace chat</h4>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-xs text-[#a99dba]">No messages yet. Start the conversation.</p>
          </div>
        ) : (
          messages.map((message) => {
            const isMe = message.senderId === currentUserId;
            return (
              <div key={message._id} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                <span className="mb-1 px-1 text-[10px] text-[#a99dba]">{message.senderName}</span>
                <div className={`max-w-[80%] wrap-break-word rounded-lg px-3 py-2 text-sm ${isMe ? "rounded-tr-none bg-[#8cb800] text-[#0e0914]" : "rounded-tl-none bg-[#21162b] text-[#f7f5ff]"}`}>
                  {message.text}
                </div>
              </div>
            );
          })
        )}
        <div ref={chatEndRef} />
      </div>

      {error && <p className="border-t border-[#754b86] bg-[#25152f] px-3 py-2 text-xs text-[#f3c4ff]">{error}</p>}
      <form onSubmit={handleSend} className="flex gap-2 border-t border-[#271b36] bg-[#150e1f] p-3">
        <input
          type="text"
          value={text}
          disabled={!canWrite || sending}
          onChange={(event) => setText(event.target.value)}
          maxLength={2000}
          placeholder={canWrite ? "Type your team message..." : "Viewer access is read only"}
          className="flex-1 rounded-lg border border-[#271b36] bg-[#0e0914] px-3 py-2 text-sm text-[#f7f5ff] placeholder:text-[#7d708c] focus:border-[#baff29] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={!canWrite || sending || !text.trim()}
          className="rounded-lg bg-[#8cb800] px-4 py-2 text-sm font-bold text-[#0e0914] transition hover:bg-[#769c00] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {sending ? "Sending..." : "Send"}
        </button>
      </form>
    </section>
  );
}
