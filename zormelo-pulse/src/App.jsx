import React, { useState, useRef, useEffect } from 'react';
import { io } from 'socket.io-client';
import { ALL_COUNTRIES } from './countries';
import {
  Phone, Video, VideoOff, Mic, MicOff, Settings, Search, Send, Paperclip,
  Shield, EyeOff, Eye, Check, CheckCheck, Sparkles, BellOff, DollarSign,
  Monitor, Captions, Wifi, X, Lock, ChevronLeft, Radio, ArrowLeft,
  Smile, Edit3, Trash2, RefreshCw
} from 'lucide-react';

const SOCKET_URL = import.meta.env.VITE_BACKEND_URL || `http://${window.location.hostname}:3001`;
const socket = io(SOCKET_URL, { autoConnect: true });

const EMOJI_LIST = ['😀', '😂', '😍', '🔥', '❤️', '👏', '🙌', '🎉', '🚀', '💯', '🤝', '✨', '🇬🇭', '💡', '😎', '🙏'];
const QUICK_REACTIONS = ['❤️', '👍', '😂', '🔥', '😮'];

const INITIAL_STORIES = [
  { id: 'me', name: 'My Story', avatar: 'https://unsplash.com', hasStory: false },
  { id: 's1', name: 'Sarah J.', avatar: 'https://unsplash.com', hasStory: true, storyText: 'Launching ZorMeLo Pulse v4.0 in Accra! 🚀🇬🇭' },
  { id: 's2', name: 'Kwame M.', avatar: 'https://unsplash.com', hasStory: true, storyText: 'Live Edit, Delete for Everyone & HD Video Calls!' },
];

export default function ZorMeLoPulseApp() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(ALL_COUNTRIES[0]);
  const [phoneInput, setPhoneInput] = useState('55 123 4567');
  const [usernameInput, setUsernameInput] = useState('@alex_pulse');

  const [activeTab, setActiveTab] = useState('chats');
  const [activeFolder, setActiveFolder] = useState('All');
  const [chats, setChats] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState('c1');
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [serverConnected, setServerConnected] = useState(false);

  const [messageText, setMessageText] = useState('');
  const [editingMsgId, setEditingMsgId] = useState(null);
  const [selectedMsgActions, setSelectedMsgActions] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isSilentMsg, setIsSilentMsg] = useState(false);
  const [ghostMode, setGhostMode] = useState(false);
  const [typingUser, setTypingUser] = useState(null);
  const [aiSummary, setAiSummary] = useState(null);
  const [showMomoModal, setShowMomoModal] = useState(false);
  const [momoAmount, setMomoAmount] = useState('150');

  const [activeStory, setActiveStory] = useState(null);
  const [inVideoCall, setInVideoCall] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isCamOff, setIsCamOff] = useState(false);
  const [facingMode, setFacingMode] = useState('user');
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(false);
  const [liveCaptions, setLiveCaptions] = useState(true);
  const [callReaction, setCallReaction] = useState(null);
  const [cameraError, setCameraError] = useState(null);

  const [publicAvatarMode, setPublicAvatarMode] = useState('contacts_only');
  const [focusStatus, setFocusStatus] = useState('Available');
  const [accentTheme, setAccentTheme] = useState('emerald');
  const [largeText, setLargeText] = useState(false);
  const [readReceipts, setReadReceipts] = useState(true);

  const chatEndRef = useRef(null);
  const localVideoRef = useRef(null);
  const localStreamRef = useRef(null);

  const activeChat = chats.find((c) => c.id === selectedChatId);

  useEffect(() => {
    socket.on('connect', () => setServerConnected(true));
    socket.on('disconnect', () => setServerConnected(false));
    socket.on('init_chats', (serverChats) => setChats(serverChats));
    socket.on('receive_message', ({ chatId, message }) => {
      setChats((prev) =>
        prev.map((chat) => {
          if (chat.id !== chatId || chat.messages.some((m) => m.id === message.id)) return chat;
          return { ...chat, messages: [...chat.messages, message], lastTime: message.time };
        })
      );
    });
    socket.on('message_edited', ({ chatId, messageId, newText }) => {
      setChats((prev) =>
        prev.map((c) => c.id === chatId ? {
          ...c,
          messages: c.messages.map((m) => m.id === messageId ? { ...m, text: newText, edited: true } : m)
        } : c)
      );
    });
    socket.on('message_deleted', ({ chatId, messageId, mode }) => {
      setChats((prev) =>
        prev.map((c) => c.id === chatId ? {
          ...c,
          messages: mode === 'everyone'
            ? c.messages.map((m) => m.id === messageId ? { ...m, text: '🚫 This message was deleted', deleted: true, attachment: null } : m)
            : c.messages.filter((m) => m.id !== messageId)
        } : c)
      );
    });
    socket.on('message_reacted', ({ chatId, messageId, emoji }) => {
      setChats((prev) =>
        prev.map((c) => c.id === chatId ? {
          ...c,
          messages: c.messages.map((m) => {
            if (m.id !== messageId) return m;
            const list = m.reactions || [];
            const updated = list.includes(emoji) ? list.filter((e) => e !== emoji) : [...list, emoji];
            return { ...m, reactions: updated };
          })
        } : c)
      );
    });
    socket.on('user_typing', ({ chatId, username, isTyping }) => {
      if (chatId === selectedChatId) setTypingUser(isTyping ? username : null);
    });
    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('init_chats');
      socket.off('receive_message');
      socket.off('message_edited');
      socket.off('message_deleted');
      socket.off('message_reacted');
      socket.off('user_typing');
    };
  }, [selectedChatId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    setAiSummary(null);
    setSelectedMsgActions(null);
  }, [selectedChatId]);

  useEffect(() => {
    async function startMedia() {
      if (!inVideoCall) {
        if (localStreamRef.current) {
          localStreamRef.current.getTracks().forEach((t) => t.stop());
          localStreamRef.current = null;
        }
        return;
      }
      try {
        setCameraError(null);
        if (localStreamRef.current) {
          localStreamRef.current.getTracks().forEach((t) => t.stop());
        }
        const stream = isScreenSharing
          ? await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
          : await navigator.mediaDevices.getUserMedia({ video: { facingMode }, audio: true });
        localStreamRef.current = stream;
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      } catch {
        setCameraError('Camera/Screen permission unavailable in browser.');
      }
    }
    startMedia();
  }, [inVideoCall, isScreenSharing, facingMode]);

  useEffect(() => {
    if (localStreamRef.current) {
      localStreamRef.current.getAudioTracks().forEach((t) => (t.enabled = !isMicMuted));
      localStreamRef.current.getVideoTracks().forEach((t) => (t.enabled = !isCamOff));
    }
  }, [isMicMuted, isCamOff]);

  const handleTyping = (val) => {
    setMessageText(val);
    socket.emit('typing', { chatId: selectedChatId, username: usernameInput, isTyping: val.length > 0, ghostMode });
  };

  const handleSendOrEdit = (customPayload = null) => {
    if (!messageText.trim() && !customPayload) return;

    if (editingMsgId) {
      setChats((prev) =>
        prev.map((c) => c.id === selectedChatId ? {
          ...c,
          messages: c.messages.map((m) => m.id === editingMsgId ? { ...m, text: messageText, edited: true } : m)
        } : c)
      );
      socket.emit('edit_message', { chatId: selectedChatId, messageId: editingMsgId, newText: messageText });
      setEditingMsgId(null);
      setMessageText('');
      return;
    }

    const newMsg = {
      id: Date.now().toString(),
      sender: 'me',
      senderName: usernameInput,
      text: customPayload ? customPayload.text : messageText,
      attachment: customPayload?.attachment || null,
      isSilent: isSilentMsg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: !ghostMode && readReceipts,
      reactions: [],
    };
    setChats((prev) =>
      prev.map((chat) => (chat.id === selectedChatId ? { ...chat, messages: [...chat.messages, newMsg], lastTime: newMsg.time, unread: 0 } : chat))
    );
    socket.emit('send_message', { chatId: selectedChatId, message: newMsg });
    socket.emit('typing', { chatId: selectedChatId, username: usernameInput, isTyping: false, ghostMode });
    setMessageText('');
    setIsSilentMsg(false);
    setShowEmojiPicker(false);
  };

  const handleDeleteMessage = (msgId, mode) => {
    setChats((prev) =>
      prev.map((c) => c.id === selectedChatId ? {
        ...c,
        messages: mode === 'everyone'
          ? c.messages.map((m) => m.id === msgId ? { ...m, text: '🚫 This message was deleted', deleted: true, attachment: null } : m)
          : c.messages.filter((m) => m.id !== msgId)
      } : c)
    );
    socket.emit('delete_message', { chatId: selectedChatId, messageId: msgId, mode });
    setSelectedMsgActions(null);
  };

  const handleReactMessage = (msgId, emoji) => {
    setChats((prev) =>
      prev.map((c) => c.id === selectedChatId ? {
        ...c,
        messages: c.messages.map((m) => {
          if (m.id !== msgId) return m;
          const list = m.reactions || [];
          const updated = list.includes(emoji) ? list.filter((e) => e !== emoji) : [...list, emoji];
          return { ...m, reactions: updated };
        })
      } : c)
    );
    socket.emit('react_message', { chatId: selectedChatId, messageId: msgId, emoji });
    setSelectedMsgActions(null);
  };

  const accentBg = accentTheme === 'sky' ? 'bg-sky-500' : accentTheme === 'purple' ? 'bg-purple-500' : 'bg-emerald-500';
  const accentBubble = accentTheme === 'sky' ? 'from-sky-600 to-blue-700' : accentTheme === 'purple' ? 'from-purple-600 to-indigo-700' : 'from-emerald-600 to-teal-700';

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-7 shadow-2xl">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-sky-500 mx-auto mb-5">
            <Radio className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-center">ZorMeLo Pulse</h1>
          <p className="text-slate-400 text-xs text-center mt-1 mb-6">All 196 Countries • Edit & Delete • Emoji • HD Video</p>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 uppercase font-semibold">Country (196 Supported)</label>
              <select
                value={selectedCountry.iso}
                onChange={(e) => setSelectedCountry(ALL_COUNTRIES.find((c) => c.iso === e.target.value))}
                className="w-full mt-1.5 bg-slate-800 border border-slate-700 rounded-xl px-3 py-3 text-sm"
              >
                {ALL_COUNTRIES.map((c) => (
                  <option key={c.iso} value={c.iso}>{c.name} ({c.code})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-semibold">Phone Number</label>
              <div className="flex gap-2 mt-1.5">
                <span className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-3 text-sm text-emerald-400 font-semibold">{selectedCountry.code}</span>
                <input type="tel" value={phoneInput} onChange={(e) => setPhoneInput(e.target.value)} className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm" />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-semibold">Public @Username</label>
              <input type="text" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} className="w-full mt-1.5 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm" />
            </div>
            <button onClick={() => setIsAuthenticated(true)} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-500 font-bold text-slate-950 mt-2">
              Launch ZorMeLo Pulse
            </button>
          </div>
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>{serverConnected ? '🟢 Live Backend Connected' : '🟡 Start server.js for live sync'}</span>
          </div>
        </div>
      </div>
    );
  }

  const filteredChats = chats.filter((c) => (activeFolder === 'All' || c.folder === activeFolder) && (c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.username.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <div className={`h-screen bg-slate-950 text-slate-100 flex overflow-hidden font-sans ${largeText ? 'text-base' : 'text-sm'}`}>
      <div className={`${mobileShowChat ? 'hidden md:flex' : 'flex'} w-full md:w-96 bg-slate-900 border-r border-slate-800 flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-xl ${accentBg} flex items-center justify-center`}>
              <Radio className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight">ZorMeLo Pulse</h1>
              <span className="text-[11px] text-emerald-400">{ghostMode ? '👻 Ghost Mode' : `${serverConnected ? '🟢 Live' : '🟡 Offline'} • ${focusStatus}`}</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setGhostMode(!ghostMode)} className={`p-2 rounded-xl ${ghostMode ? 'bg-purple-500/20 text-purple-300' : 'bg-slate-800 text-slate-400'}`}>
              {ghostMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
            <button onClick={() => setActiveTab(activeTab === 'profile' ? 'chats' : 'profile')} className={`p-2 rounded-xl ${activeTab === 'profile' ? `${accentBg} text-slate-950` : 'bg-slate-800 text-slate-400'}`}>
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {activeTab === 'profile' ? (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setActiveTab('chats')} className="p-1.5 rounded-lg bg-slate-800"><ChevronLeft className="w-5 h-5" /></button>
              <h2 className="font-bold text-lg">Settings & Privacy</h2>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4 text-center">
              <img src="https://unsplash.com" alt="Avatar" className="w-20 h-20 rounded-full object-cover ring-2 ring-emerald-500 mx-auto" />
              <h3 className="font-bold mt-3">{usernameInput}</h3>
              <p className="text-xs text-sky-400">{selectedCountry.name} ({selectedCountry.code}) {phoneInput}</p>
            </div>

            <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-800">
              <label className="text-xs text-slate-400 block mb-2">Theme Accent Color</label>
              <div className="flex gap-2">
                {['emerald', 'sky', 'purple'].map((t) => (
                  <button key={t} onClick={() => setAccentTheme(t)} className={`flex-1 py-2 rounded-lg text-xs font-bold capitalize border ${accentTheme === t ? 'border-white bg-slate-700' : 'border-slate-700 bg-slate-900'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-800">
              <label className="text-xs text-slate-400 block mb-1">Profile Picture Privacy</label>
              <select value={publicAvatarMode} onChange={(e) => setPublicAvatarMode(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs">
                <option value="contacts_only">Real Photo for Contacts / Monogram for Public</option>
                <option value="everyone">Everyone</option>
                <option value="nobody">Nobody (Stealth Avatar)</option>
              </select>
            </div>

            <div className="bg-slate-800/40 p-3.5 rounded-xl border border-slate-800">
              <label className="text-xs text-slate-400 block mb-1">Focus Presence Badge</label>
              <select value={focusStatus} onChange={(e) => setFocusStatus(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs">
                <option value="Available">🟢 Available</option>
                <option value="At Work">💼 At Work</option>
                <option value="In a Meeting">📅 In a Meeting</option>
                <option value="Driving">🚗 Driving</option>
              </select>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between bg-slate-800/40 p-3.5 rounded-xl border border-slate-800">
                <div><p className="font-medium text-xs">Ghost Mode</p><p className="text-[11px] text-slate-400">Freeze Last Seen & hide typing</p></div>
                <input type="checkbox" checked={ghostMode} onChange={(e) => setGhostMode(e.target.checked)} className="accent-emerald-500 w-4 h-4" />
              </div>
              <div className="flex items-center justify-between bg-slate-800/40 p-3.5 rounded-xl border border-slate-800">
                <div><p className="font-medium text-xs">Read Receipts (Blue Ticks)</p><p className="text-[11px] text-slate-400">Show when messages are read</p></div>
                <input type="checkbox" checked={readReceipts} onChange={(e) => setReadReceipts(e.target.checked)} className="accent-emerald-500 w-4 h-4" />
              </div>
              <div className="flex items-center justify-between bg-slate-800/40 p-3.5 rounded-xl border border-slate-800">
                <div><p className="font-medium text-xs">Large Accessibility Text</p><p className="text-[11px] text-slate-400">Increase chat font size</p></div>
                <input type="checkbox" checked={largeText} onChange={(e) => setLargeText(e.target.checked)} className="accent-emerald-500 w-4 h-4" />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="p-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search chats or @usernames..." className="w-full bg-slate-800/80 border border-slate-700/60 rounded-xl pl-10 pr-4 py-2 text-sm" />
              </div>
            </div>
            <div className="px-3 pb-3 flex gap-3 overflow-x-auto border-b border-slate-800/80">
              {INITIAL_STORIES.map((story) => (
                <button key={story.id} onClick={() => story.hasStory && setActiveStory(story)} className="flex flex-col items-center shrink-0">
                  <div className={`p-0.5 rounded-full ${story.hasStory ? 'bg-gradient-to-tr from-emerald-400 to-sky-400' : 'border border-dashed border-slate-600'}`}>
                    <img src={story.avatar} alt={story.name} className="w-12 h-12 rounded-full object-cover border-2 border-slate-900" />
                  </div>
                  <span className="text-[11px] text-slate-300 mt-1">{story.name}</span>
                </button>
              ))}
            </div>
            <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-b border-slate-800">
              {['All', 'Personal', 'Work', 'Channels'].map((folder) => (
                <button key={folder} onClick={() => setActiveFolder(folder)} className={`px-3 py-1 rounded-full text-xs font-medium ${activeFolder === folder ? `${accentBg} text-slate-950` : 'bg-slate-800 text-slate-400'}`}>{folder}</button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-slate-800/50">
              {filteredChats.map((chat) => {
                const lastMsg = chat.messages[chat.messages.length - 1];
                return (
                  <button key={chat.id} onClick={() => { setSelectedChatId(chat.id); setMobileShowChat(true); setChats((prev) => prev.map((c) => (c.id === chat.id ? { ...c, unread: 0 } : c))); }} className={`w-full p-3.5 flex items-center gap-3 text-left ${selectedChatId === chat.id ? 'bg-slate-800/90' : 'hover:bg-slate-800/40'}`}>
                    <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline">
                        <span className="font-semibold text-sm truncate flex items-center gap-1">{chat.name} {chat.verified && <Check className="w-3.5 h-3.5 text-sky-400" />}</span>
                        <span className="text-[11px] text-slate-400">{chat.lastTime}</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">{lastMsg ? lastMsg.text : 'No messages yet'}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {activeChat && (
        <div className={`${mobileShowChat ? 'flex' : 'hidden md:flex'} flex-1 flex-col bg-slate-950 relative`}>
          <div className="h-16 px-3 md:px-5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <button onClick={() => setMobileShowChat(false)} className="md:hidden p-2 rounded-xl bg-slate-800 text-slate-200"><ArrowLeft className="w-4 h-4" /></button>
              <img src={activeChat.avatar} alt={activeChat.name} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <h2 className="font-bold text-sm">{activeChat.name}</h2>
                <p className="text-[11px] text-emerald-400">{typingUser ? `${typingUser} is typing...` : activeChat.members || 'online • E2EE'}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={() => setAiSummary(`✨ AI Catch-Up (${activeChat.messages.length} messages): Live sync, message editing, emoji reactions, and MoMo transfers.`)} className="px-2.5 py-1.5 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" /> AI</button>
              <button onClick={() => setInVideoCall(true)} className="p-2.5 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950"><Video className="w-4 h-4" /></button>
              <button onClick={() => setInVideoCall(true)} className="p-2.5 rounded-xl bg-slate-800 hover:bg-emerald-500 hover:text-slate-950"><Phone className="w-4 h-4" /></button>
            </div>
          </div>

          {aiSummary && (
            <div className="mx-4 mt-3 p-3 rounded-2xl bg-sky-950/60 border border-sky-500/40 text-xs text-sky-200 flex items-start justify-between gap-3">
              <span>{aiSummary}</span>
              <button onClick={() => setAiSummary(null)}><X className="w-4 h-4 text-sky-400" /></button>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeChat.messages.map((msg) => {
              const isMe = msg.sender === 'me';
              const isSelected = selectedMsgActions === msg.id;
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  {isSelected && !msg.deleted && (
                    <div className="mb-1.5 p-1.5 rounded-2xl bg-slate-800 border border-slate-700 shadow-xl flex items-center gap-1.5 z-10">
                      {QUICK_REACTIONS.map((emoji) => (
                        <button key={emoji} onClick={() => handleReactMessage(msg.id, emoji)} className="p-1.5 hover:bg-slate-700 rounded-xl text-base">
                          {emoji}
                        </button>
                      ))}
                      {isMe && !msg.attachment && (
                        <button
                          onClick={() => { setEditingMsgId(msg.id); setMessageText(msg.text); setSelectedMsgActions(null); }}
                          className="px-2.5 py-1 rounded-xl bg-sky-500/20 text-sky-300 text-xs font-semibold flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteMessage(msg.id, isMe ? 'everyone' : 'me')}
                        className="px-2.5 py-1 rounded-xl bg-red-500/20 text-red-300 text-xs font-semibold flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> {isMe ? 'Delete All' : 'Delete'}
                      </button>
                    </div>
                  )}

                  <div
                    onClick={() => setSelectedMsgActions(isSelected ? null : msg.id)}
                    className={`cursor-pointer max-w-[82%] md:max-w-md rounded-2xl px-4 py-2.5 transition ${
                      msg.deleted
                        ? 'bg-slate-900 border border-slate-800 text-slate-400 italic'
                        : isMe
                        ? `bg-gradient-to-br ${accentBubble} text-white`
                        : 'bg-slate-800 text-slate-100'
                    }`}
                  >
                    {msg.attachment?.type === 'file' && (
                      <div className="mb-1.5 p-2.5 rounded-xl bg-black/25 flex items-center gap-2.5">
                        <Paperclip className="w-5 h-5 text-sky-300 shrink-0" />
                        <div><p className="font-semibold text-xs">{msg.text}</p><p className="text-[10px] text-slate-300">{msg.attachment.size}</p></div>
                      </div>
                    )}
                    {msg.attachment?.type === 'payment' && (
                      <div className="mb-1.5 p-3 rounded-xl bg-emerald-950/70 border border-emerald-400/40">
                        <p className="text-xs text-emerald-300 font-semibold">💸 Pulse Instant MoMo</p>
                        <p className="text-lg font-bold mt-0.5">{msg.attachment.amount}</p>
                        <p className="text-[10px] text-emerald-200/80">{msg.attachment.status}</p>
                      </div>
                    )}
                    {!msg.attachment && <p>{msg.text}</p>}

                    <div className="flex items-center justify-end gap-1 mt-1 text-[10px] opacity-75">
                      {msg.edited && !msg.deleted && <span>(edited) •</span>}
                      {msg.isSilent && <span>🔕 •</span>}
                      <span>{msg.time}</span>
                      {isMe && !msg.deleted && (msg.read ? <CheckCheck className="w-3.5 h-3.5 text-sky-300" /> : <Check className="w-3.5 h-3.5" />)}
                    </div>
                  </div>

                  {msg.reactions && msg.reactions.length > 0 && (
                    <div className="flex gap-1 mt-1 px-1">
                      {msg.reactions.map((r, i) => (
                        <button key={i} onClick={() => handleReactMessage(msg.id, r)} className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-xs">
                          {r}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          {editingMsgId && (
            <div className="px-4 py-2 bg-sky-950/80 border-t border-sky-500/40 flex items-center justify-between text-xs text-sky-300">
              <span className="flex items-center gap-1.5"><Edit3 className="w-3.5 h-3.5" /> Editing message...</span>
              <button onClick={() => { setEditingMsgId(null); setMessageText(''); }}><X className="w-4 h-4" /></button>
            </div>
          )}

          {showEmojiPicker && (
            <div className="p-3 bg-slate-900 border-t border-slate-800 grid grid-cols-8 gap-2">
              {EMOJI_LIST.map((e) => (
                <button key={e} onClick={() => setMessageText((prev) => prev + e)} className="text-xl p-1.5 hover:bg-slate-800 rounded-xl text-center">
                  {e}
                </button>
              ))}
            </div>
          )}

          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-1.5">
            <button onClick={() => setShowEmojiPicker(!showEmojiPicker)} className={`p-2.5 rounded-xl ${showEmojiPicker ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300'}`}>
              <Smile className="w-4 h-4" />
            </button>
            <button onClick={() => handleSendOrEdit({ text: 'ZorMeLo_Pulse_4K_Assets.zip', attachment: { type: 'file', size: '1.42 GB • Uncompressed' } })} className="p-2.5 rounded-xl bg-slate-800 text-slate-300">
              <Paperclip className="w-4 h-4" />
            </button>
            <button onClick={() => setShowMomoModal(true)} className="p-2.5 rounded-xl bg-slate-800 text-emerald-400">
              <DollarSign className="w-4 h-4" />
            </button>
            <button onClick={() => setIsSilentMsg(!isSilentMsg)} className={`p-2.5 rounded-xl ${isSilentMsg ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'}`}>
              <BellOff className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={messageText}
              onChange={(e) => handleTyping(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendOrEdit()}
              placeholder={editingMsgId ? 'Update message...' : 'Message...'}
              className="flex-1 min-w-0 bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm"
            />
            <button onClick={() => handleSendOrEdit()} className={`p-3 rounded-xl ${accentBg} text-slate-950 font-bold`}>
              {editingMsgId ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}

      {activeStory && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-slate-900 border border-slate-700 rounded-3xl p-6 relative">
            <button onClick={() => setActiveStory(null)} className="absolute top-4 right-4 p-2 bg-slate-800 rounded-full"><X className="w-4 h-4" /></button>
            <p className="font-bold text-sm mb-3">{activeStory.name} • 24h Status</p>
            <div className="h-60 rounded-2xl bg-gradient-to-br from-emerald-600 to-sky-800 flex items-center justify-center p-6 text-center font-bold">{activeStory.storyText}</div>
          </div>
        </div>
      )}

      {showMomoModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-slate-900 border border-slate-700 rounded-3xl p-6">
            <div className="flex justify-between items-center mb-4"><h3 className="font-bold">Pulse Instant MoMo</h3><button onClick={() => setShowMomoModal(false)}><X className="w-4 h-4" /></button></div>
            <input type="number" value={momoAmount} onChange={(e) => setMomoAmount(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-lg font-bold mb-4" />
            <button onClick={() => { handleSendOrEdit({ text: `Sent GHS ${momoAmount}.00`, attachment: { type: 'payment', amount: `GHS ${momoAmount}.00`, status: 'Completed • Zero Fee' } }); setShowMomoModal(false); }} className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold">Send GHS {momoAmount}.00</button>
          </div>
        </div>
      )}

      {inVideoCall && (
        <div className="fixed inset-0 bg-slate-950/95 z-50 flex flex-col justify-between p-4">
          <div className="flex justify-between items-center">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1.5"><Lock className="w-3.5 h-3.5" /> E2EE HD Video</span>
            <button onClick={() => { setInVideoCall(false); setIsScreenSharing(false); }} className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold">End Call</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4 flex-1 max-w-5xl w-full mx-auto">
            <div className="bg-slate-900 rounded-3xl relative overflow-hidden flex items-center justify-center">
              <img src={activeChat?.avatar} alt="Caller" className="w-full h-full object-cover opacity-80" />
              <span className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded-lg text-xs font-semibold">{activeChat?.name}</span>
              {callReaction && <div className="absolute inset-0 flex items-center justify-center text-7xl animate-bounce">{callReaction}</div>}
            </div>
            <div className="bg-slate-900 rounded-3xl relative overflow-hidden flex flex-col items-center justify-center">
              <video ref={localVideoRef} autoPlay playsInline muted className={`w-full h-full object-cover ${isCamOff ? 'hidden' : 'block'}`} />
              {isCamOff && <p className="text-sm text-slate-400">📷 Camera Paused</p>}
              {cameraError && <p className="absolute text-xs text-amber-300 bg-black/80 px-4 py-2 rounded-xl text-center mx-4">{cameraError}</p>}
              <span className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded-lg text-xs font-semibold">You ({isScreenSharing ? 'Screen' : facingMode === 'user' ? 'Front Cam' : 'Back Cam'})</span>
            </div>
          </div>
          {liveCaptions && <div className="max-w-xl mx-auto mb-3 px-4 py-2 rounded-xl bg-black/70 text-xs text-center"><span className="text-emerald-400 font-bold">{activeChat?.name}:</span> "WebRTC video, mic mute & camera flip active!"</div>}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button onClick={() => setIsMicMuted(!isMicMuted)} className={`p-3 rounded-2xl ${isMicMuted ? 'bg-red-600 text-white' : 'bg-slate-800 text-white'}`}>{isMicMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}</button>
            <button onClick={() => setIsCamOff(!isCamOff)} className={`p-3 rounded-2xl ${isCamOff ? 'bg-red-600 text-white' : 'bg-slate-800 text-white'}`}>{isCamOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}</button>
            <button onClick={() => setFacingMode(facingMode === 'user' ? 'environment' : 'user')} className="p-3 rounded-2xl bg-slate-800 text-white" title="Flip Camera"><RefreshCw className="w-4 h-4" /></button>
            <button onClick={() => setIsScreenSharing(!isScreenSharing)} className={`px-3 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-1 ${isScreenSharing ? 'bg-sky-500 text-slate-950' : 'bg-slate-800'}`}><Monitor className="w-4 h-4" /> Share</button>
            <button onClick={() => setLiveCaptions(!liveCaptions)} className={`px-3 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-1 ${liveCaptions ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800'}`}><Captions className="w-4 h-4" /> CC</button>
            <button onClick={() => setLowDataMode(!lowDataMode)} className={`px-3 py-2.5 rounded-2xl text-xs font-semibold flex items-center gap-1 ${lowDataMode ? 'bg-amber-500 text-slate-950' : 'bg-slate-800'}`}><Wifi className="w-4 h-4" /> 3G/4G</button>
            {['🔥', '👏', '❤️'].map((e) => <button key={e} onClick={() => { setCallReaction(e); setTimeout(() => setCallReaction(null), 2000); }} className="p-2.5 rounded-2xl bg-slate-800">{e}</button>)}
          </div>
        </div>
      )}
    </div>
  );
}
