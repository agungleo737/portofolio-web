import { useState, useEffect, useRef } from "react";
import senang from "./assets/senang-removebg-preview.png";
import sedih from "./assets/sedih-removebg-preview.png";
import ngiler from "./assets/ngiiler-removebg-preview.png";

const getApiBase = () => {
  const envUrl = import.meta.env.VITE_API_URL;
  if (envUrl && !envUrl.includes("localhost")) {
    return envUrl;
  }
  if (typeof window !== "undefined" && window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
    return `http://${window.location.hostname}:8000/api`;
  }
  return "http://localhost:8000/api";
};

const API_BASE = getApiBase();
const API_CHAT = `${API_BASE}/chat`;
const API_SESSIONS = `${API_BASE}/sessions`;
const WAJAH = [senang, sedih, ngiler];
function bersih(teks = "") {
  return teks
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/`(.*?)`/g, "$1")
    .trim();
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [face, setFace] = useState(0);
  const [warping, setWarping] = useState(false);
  const [pos, setPos] = useState({ x: 40, y: 140 });
  const sideRef = useRef("right");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [chatSessions, setChatSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const bawahRef = useRef(null);

  // auto scroll ke bawah
  useEffect(() => {
    bawahRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // posisi panel
  const [panelPos, setPanelPos] = useState(null);
  const drag = useRef({ active: false, dx: 0, dy: 0 });

  function mulaiDrag(e) {
    if (window.innerWidth < 768) return;
    const p = panelPos ?? { x: Math.max(12, window.innerWidth - 780), y: Math.max(12, window.innerHeight - 630) };
    const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
    const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);
    if (clientX == null || clientY == null) return;
    drag.current = { active: true, dx: clientX - p.x, dy: clientY - p.y };
  }
  useEffect(() => {
    const geser = (e) => {
      if (!drag.current.active) return;
      const clientX = e.clientX ?? (e.touches && e.touches[0].clientX);
      const clientY = e.clientY ?? (e.touches && e.touches[0].clientY);
      if (clientX == null || clientY == null) return;
      const panelW = Math.min(768, window.innerWidth - 24);
      const panelH = Math.min(608, window.innerHeight - 24);
      const nextX = Math.min(Math.max(12, clientX - drag.current.dx), Math.max(12, window.innerWidth - panelW - 12));
      const nextY = Math.min(Math.max(12, clientY - drag.current.dy), Math.max(12, window.innerHeight - panelH - 12));
      setPanelPos({ x: nextX, y: nextY });
    };
    const lepas = () => (drag.current.active = false);
    
    window.addEventListener("mousemove", geser);
    window.addEventListener("mouseup", lepas);
    window.addEventListener("touchmove", geser);
    window.addEventListener("touchend", lepas);
    return () => {
      window.removeEventListener("mousemove", geser);
      window.removeEventListener("mouseup", lepas);
      window.removeEventListener("touchmove", geser);
      window.removeEventListener("touchend", lepas);
    };
  }, []);

  // Bikin sesi baru
  const createNewChat = async (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    setMessages([]);
    setInput("");
    setSidebarOpen(false);

    try {
      const res = await fetch(API_SESSIONS, { method: "POST" });
      if (res.ok) {
        const newSession = await res.json();
        setChatSessions(prev => [newSession, ...prev]);
        setActiveSessionId(newSession.id);
        return;
      }
    } catch (error) {
      console.error("Gagal bikin sesi di DB", error);
    }

    // Fallback
    const localId = Date.now();
    const localSession = { id: localId, title: "New Chat" };
    setChatSessions(prev => [localSession, ...prev]);
    setActiveSessionId(localId);
  };

  const pilihSesi = async (id) => {
    setActiveSessionId(id);
    setSidebarOpen(false);
    try {
      const res = await fetch(`${API_SESSIONS}/${id}`);
      if (res.ok) {
        const data = await res.json();  
        setMessages(data.messages || []); 
        return;
      }
    } catch (error) {
      console.error("Gagal buka sesi", error);
    }
  };

  // Muat daftar sesi
  const initDone = useRef(false);
  useEffect(() => {
    if (initDone.current) return;
    initDone.current = true;

    const loadInitialSessions = async () => {
      try {
        const res = await fetch(API_SESSIONS);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setChatSessions(data);
            pilihSesi(data[0].id);
            return;
          }
        }
      } catch (error) {
        console.error("Gagal load sesi dari DB", error);
      }
      createNewChat();
    };
    loadInitialSessions();
  }, []);

  // gerak kucing kanan-kiri layar
  useEffect(() => {
    if (open) return;
    let warpTimeout;

    const hitungPosisi = (sisi) => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const kucing = W < 768 ? 96 : 144;
      const margin = W < 768 ? 2 : -4;

      if (W < 1024) {
        const x = sisi === "right" ? Math.max(2, W - kucing - 2) : 2;
        const y = Math.max(92, H - kucing - 8 - Math.random() * 50);
        return { x, y };
      }

      const x = sisi === "right" ? W - kucing - margin : margin;
      const y = 84 + Math.random() * Math.max(60, H - kucing - 100);
      return { x, y };
    };

    const pindah = (instant = false) => {
      const gantiSisi = !instant && Math.random() < 0.45;
      const nextSide = gantiSisi
        ? sideRef.current === "right" ? "left" : "right"
        : sideRef.current;

      const nextFace = Math.floor(Math.random() * WAJAH.length);

      if (gantiSisi) {
        // teleport kilau saat pindah sisi biar tidak melintas tengah
        setWarping(true);
        clearTimeout(warpTimeout);
        warpTimeout = setTimeout(() => {
          sideRef.current = nextSide;
          setPos(hitungPosisi(nextSide));
          setFace(nextFace);
          setWarping(false);
        }, 280);
      } else {
        sideRef.current = nextSide;
        setPos(hitungPosisi(nextSide));
        setFace(nextFace);
      }
    };

    pindah(true);
    const timer = setInterval(() => pindah(false), 5200);
    const onResize = () => setPos(hitungPosisi(sideRef.current));
    window.addEventListener("resize", onResize);
    return () => {
      clearInterval(timer);
      clearTimeout(warpTimeout);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Kirim Pesan
  async function kirimPesan(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const teks = input.trim();
    if (!teks || loading) return;

    let currentSessionId = activeSessionId;
    if (!currentSessionId) {
      currentSessionId = Date.now();
      setActiveSessionId(currentSessionId);
    }

    const isFirstMessage = messages.length === 0;
    const userMsg = { role: "user", text: teks };
    const tempBotMsg = { role: "chatbot", text: "" };
    const historyForApi = [...messages]; // Simpan history
    setMessages(prev => [...prev, userMsg, tempBotMsg]);
    setInput("");
    setLoading(true);
    setFace(2);

    // Update judul
    if (isFirstMessage) {
      const newTitle = teks.length > 20 ? teks.substring(0, 20) + "..." : teks;
      setChatSessions(prev => prev.map(s => 
        s.id === currentSessionId ? { ...s, title: newTitle } : s
      ));
    }

    const controller = new AbortController();
    const timutId = setTimeout(() => { controller.abort(); }, 45000);
    
    try {
      const res = await fetch(API_CHAT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: teks, 
          history: historyForApi.slice(-10),
          session_id: currentSessionId
        }),
        signal: controller.signal
      });

      clearTimeout(timutId);

      if (!res.ok) throw new Error("Server Error");

      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let fullText = "";
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        fullText += chunk;

        const teksSaatIni = fullText;
        setMessages(prev =>
          prev.map((m, i) => (i === prev.length - 1 ? { ...m, text: teksSaatIni } : m))
        );
      }

      setMessages(prev =>
        prev.map((m, i) => (i === prev.length - 1 ? { ...m, text: bersih(fullText) } : m))
      );

      setFace(0);

    } catch (error) {
      if(error.name === "AbortError") {
        setMessages(prev => {
          const msgs = [...prev];
          if (msgs.length > 0) msgs[msgs.length - 1].text = "Maaf, Server sedang sibuk.";
          return msgs;
        });
      } else {
        setMessages(prev => {
          const msgs = [...prev];
          if (msgs.length > 0) msgs[msgs.length - 1].text = "Terjadi kesalahan. Koneksi terputus.";
          return msgs;
        });
      } 
      setFace(1);

    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* kucing chatbot */}
      {!open && (
        <button
          type="button"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          onClick={() => setOpen(true)}
          title="Chat dengan Twinkle"
          aria-label="Buka chatbot Twinkle"
          className="group fixed top-0 left-0 z-[100] w-24 h-24 md:w-36 md:h-36 touch-none select-none cursor-pointer will-change-transform"
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            transition: warping
              ? "none"
              : "transform 1900ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}>
          {/* label hover */}
          <span className="hidden md:block absolute top-4 left-1/2 -translate-x-1/2 bg-black text-amber-400 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md border border-amber-400/35 pointer-events-none z-10">
            Tanya Twinkle ✦
          </span>

          {/* kilau bintang */}
          <span className="animate-spark-orbit absolute top-7 right-3.5 text-amber-400 text-xs pointer-events-none select-none z-10">✦</span>
          <span className="animate-spark-orbit absolute bottom-11 left-3 text-amber-400/90 text-[11px] pointer-events-none select-none z-10" style={{ animationDelay: "0.9s" }}>✦</span>
          <span className="animate-spark-orbit absolute top-11 left-3.5 text-amber-300/80 text-[9px] pointer-events-none select-none z-10" style={{ animationDelay: "1.7s" }}>✦</span>

          {/* animasi melayang & teleport */}
          <div
            className="w-full h-full animate-float-bob transition-all duration-300 ease-out group-hover:scale-110 group-active:scale-95"
            style={{
              opacity: warping ? 0 : 1,
              transform: warping ? "scale(0.35) rotate(16deg)" : undefined,
            }}
          >
            <img
              key={face}
              src={WAJAH[face]}
              alt="Twinkle"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className="w-full h-full object-contain scale-115 drop-shadow-[0_10px_14px_rgba(0,0,0,0.22)] animate-face-pop select-none pointer-events-none"
            />
          </div>

          {/* bayangan */}
          <span
            className="animate-float-shadow block mx-auto -mt-8 md:-mt-9 w-12 md:w-18 h-2 rounded-full bg-black/25 blur-[2px] pointer-events-none transition-opacity duration-200"
            style={{ opacity: warping ? 0 : undefined }}
          />
        </button>
      )}

      {/* panel */}
      {open && (
        <div
          className="animate-panel-in fixed right-3 bottom-3 left-3 h-[84vh] ml-auto md:left-auto md:w-[46rem] md:h-[37rem] bg-white rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-black flex overflow-hidden z-[100] font-['poppins']"
          style={
            panelPos && window.innerWidth >= 768
              ? { left: panelPos.x, top: panelPos.y, right: "auto", bottom: "auto" }
              : undefined
          }>
          
          {/* Sidebar */}
          <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 flex flex-col w-4/5 md:w-[32%] bg-[#0d0d0f] text-white border-r border-white/10 absolute md:relative z-30 h-full transition-transform duration-300 ease-in-out`}>
            <div className="p-4 flex items-center justify-between border-b border-white/10">
              <button 
                type="button"
                onClick={createNewChat} 
                onTouchEnd={createNewChat}
                className="flex items-center justify-center gap-2 w-full bg-white/10 hover:bg-white/15 active:bg-white/20 border border-white/10 text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors cursor-pointer touch-manipulation">
                <span className="text-amber-400 text-base leading-none">+</span> Chat Baru
              </button>
              <button type="button" onClick={() => setSidebarOpen(false)} className="md:hidden text-white/50 hover:text-white p-2 ml-1">✕</button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-3 py-3">
              <p className="text-[10px] font-mono tracking-widest uppercase text-white/40 px-2 mb-2">Riwayat</p>
              {chatSessions.map(session => (
                <button 
                  key={session.id}
                  type="button"
                  onClick={() => pilihSesi(session.id)}
                  className={`w-full text-left text-xs py-2.5 px-3 rounded-xl truncate transition-colors my-0.5 cursor-pointer ${
                    activeSessionId === session.id
                      ? 'bg-white/15 text-amber-400 font-semibold border border-amber-400/25'
                      : 'text-white/70 hover:bg-white/8 hover:text-white'
                  }`}>
                  {session.title || "New Chat"}
                </button>
              ))}
            </div>
          </div>

          {/* Area Chat */}
          <div className="flex-1 flex flex-col w-full relative z-10 bg-[#fafafa] h-full">
            {sidebarOpen && <div className="absolute inset-0 bg-black/50 md:hidden z-20" onClick={() => setSidebarOpen(false)}></div>}

            {/* header */}
            <div onMouseDown={mulaiDrag} className="bg-black text-white px-4 py-3 flex items-center justify-between cursor-move select-none shrink-0 z-10 border-b border-white/10">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden bg-white/10 px-2.5 py-1.5 rounded-lg text-white text-xs font-medium flex items-center gap-1.5">
                  <span>☰</span>
                  <span>Histori</span>
                </button>
                <div className="flex items-center gap-2.5">
                  <div className="relative w-9 h-9 rounded-xl bg-white/10 border border-white/15 p-1 flex items-center justify-center shrink-0">
                    <img src={WAJAH[face]} alt="Twinkle" draggable={false} className="w-full h-full object-contain select-none pointer-events-none" />
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-black" />
                  </div>
                  <div>
                    <p className="font-bold text-sm leading-tight flex items-center gap-1.5">
                      Twinkle <span className="text-amber-400 text-[10px]">✦</span>
                    </p>
                    <p className="text-white/50 text-[10px] font-mono">Asisten AI Leo</p>
                  </div>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="w-8 h-8 rounded-lg hover:bg-white/10 text-white/60 hover:text-white flex items-center justify-center transition-colors cursor-pointer" aria-label="Tutup">✕</button>
            </div>

            {/* isi chat */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center px-4 gap-3">
                  <img src={senang} alt="Twinkle" draggable={false} className="w-22 h-22 object-contain opacity-90 animate-float-bob select-none pointer-events-none" />
                  <div>
                    <p className="text-sm font-bold text-black">Halo! Aku Twinkle ✦</p>
                    <p className="text-xs text-black/50 mt-1">Tanya apa aja tentang Leo, skill, atau pengalamannya.</p>
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[84%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed break-words ${
                    m.role === "user"
                      ? "bg-black text-white rounded-br-sm shadow-sm"
                      : "bg-white border border-black/10 text-zinc-800 rounded-bl-sm shadow-sm"
                  }`}>
                    {m.text === "" && loading ? <span className="animate-pulse text-black/50">Mengetik...</span> : m.text}
                  </div>
                </div>
              ))}
              <div ref={bawahRef} />
            </div>

            {/* input form */}
            <form onSubmit={kirimPesan} className="p-3 bg-white border-t border-black/10 flex gap-2 shrink-0 z-10">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik pertanyaan buat Twinkle..."
                className="flex-1 min-w-0 bg-zinc-50 border border-black/15 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-black focus:bg-white transition-colors"/>
              <button
                type="submit"
                disabled={loading || !input.trim()}
                onClick={kirimPesan}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  kirimPesan(e);
                }}
                className="bg-black text-white rounded-xl px-5 py-2.5 text-xs font-semibold hover:bg-zinc-800 active:scale-95 disabled:bg-zinc-300 transition-all shrink-0 cursor-pointer touch-manipulation">
                Kirim
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}