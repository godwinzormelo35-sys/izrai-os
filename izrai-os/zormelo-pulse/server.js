import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });

app.get("/", (req, res) => res.send("🚀 ZorMeLo Pulse Global Backend Active"));

async function getFullChats() {
  const { data: chats } = await supabase.from("chats").select("*");
  const { data: messages } = await supabase.from("messages").select("*").order("created_at", { ascending: true });
  return (chats || []).map((c) => ({
    ...c,
    lastTime: c.last_time,
    messages: (messages || []).filter((m) => m.chat_id === c.id),
  }));
}

io.on("connection", async (socket) => {
  const initialChats = await getFullChats();
  socket.emit("init_chats", initialChats);

  socket.on("send_message", async ({ chatId, message }) => {
    await supabase.from("messages").insert({
      id: message.id,
      chat_id: chatId,
      sender: message.sender,
      sender_name: message.senderName,
      text: message.text,
      attachment: message.attachment,
      is_silent: message.isSilent,
      reactions: message.reactions || [],
      time: message.time,
    });
    await supabase.from("chats").update({ last_time: message.time }).eq("id", chatId);
    io.emit("receive_message", { chatId, message });
  });

  socket.on("edit_message", async ({ chatId, messageId, newText }) => {
    await supabase.from("messages").update({ text: newText, edited: true }).eq("id", messageId);
    io.emit("message_edited", { chatId, messageId, newText });
  });

  socket.on("delete_message", async ({ chatId, messageId, mode }) => {
    if (mode === "everyone") {
      await supabase.from("messages").update({ text: "🚫 This message was deleted", deleted: true, attachment: null }).eq("id", messageId);
    } else {
      await supabase.from("messages").delete().eq("id", messageId);
    }
    io.emit("message_deleted", { chatId, messageId, mode });
  });

  socket.on("react_message", async ({ chatId, messageId, emoji }) => {
    const { data } = await supabase.from("messages").select("reactions").eq("id", messageId).single();
    const list = data?.reactions || [];
    const updated = list.includes(emoji) ? list.filter((e) => e !== emoji) : [...list, emoji];
    await supabase.from("messages").update({ reactions: updated }).eq("id", messageId);
    io.emit("message_reacted", { chatId, messageId, emoji });
  });

  socket.on("typing", (data) => {
    if (!data.ghostMode) socket.broadcast.emit("user_typing", data);
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, "0.0.0.0", () => console.log("🚀 Global Pulse Server on :" + PORT));
