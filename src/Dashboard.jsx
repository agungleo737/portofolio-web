import { useState, useEffect, useRef } from 'react'
import bgdash from './assets/bg_dash.png'
import KucingAnimasi from "./animasi/animasi"
import AnimasiKucing from "./animasi/animasikucing"
import KucingPortofolio from "./animasi/KucingPortofolio"
import karakter from './assets/Leo.png'
import ChatBot from './chatbot.jsx'

// icon kontak
import githubIcon from './assets/github.png'
import teleponIcon from './assets/telepon.png'
import emailIcon from './assets/email.png'
import alamatIcon from './assets/alamat.png'

// Import png skill
import mlIcon from './assets/machine_learning.png'
import dlIcon from './assets/deep_learning.png'
import htmlIcon from './assets/html.png'
import cssIcon from './assets/css.png'
import jsIcon from './assets/javascript.png'
import reactIcon from './assets/react.png'
import tailwindIcon from './assets/tailwind.png'
import phpIcon from './assets/php.png'
import laravelIcon from './assets/laravel.png'
import pythonIcon from './assets/python.png'
import mysqlIcon from './assets/mysql.png'
import chromaIcon from './assets/chromadb.png'
import fineIcon from './assets/fine.png'
import scikitIcon from './assets/scikit.png'
import tensorflowIcon from './assets/tensorflow.png'
import huggingfaceIcon from './assets/huggingface.png'
import metasploitIcon from './assets/metasploit.png'
import databasevectorIcon from './assets/database.png'
import ragIcon from './assets/rag.png'
import linuxIcon from './assets/linux.png'
import vscodeIcon from './assets/vscode.png'
import wiresharkIcon from './assets/wireshark.png'
import burpsuiteIcon from './assets/burpsuite.jpeg'
import pytorchIcon from './assets/pytorch.png'
import nmapIcon from './assets/nmap.png'
import wazuhIcon from './assets/wazuh.png'
import fail2banIcon from './assets/fail2ban.png'

// data
const nama = 'Leo Agung Christian'
const tentang = 'Halo! ini adalah website yang aku bikin mengenai diriku.'
const menuItems = ['About', 'Skills', 'Experience', 'Contact'];

// skill
const frontendSkills = [
  { nama: 'HTML', deskripsi: 'Struktur markup standar untuk halaman web.', icon: htmlIcon },
  { nama: 'CSS', deskripsi: 'Desain layout dan gaya visual antarmuka web.', icon: cssIcon },
  { nama: 'JavaScript', deskripsi: 'Logika interaktif dan manipulasi DOM client-side.', icon: jsIcon },
  { nama: 'React', deskripsi: 'Library berbasis komponen untuk SPA yang efisien.', icon: reactIcon },
  { nama: 'Tailwind CSS', deskripsi: 'Framework utility-first untuk styling super cepat.', icon: tailwindIcon }
];

const backendSkills = [
  { nama: 'PHP', deskripsi: 'Bahasa skrip server-side untuk web dinamis.', icon: phpIcon },
  { nama: 'Laravel', deskripsi: 'Framework PHP dengan arsitektur MVC yang elegan.', icon: laravelIcon },
  { nama: 'Python', deskripsi: 'Pemrograman serbaguna untuk backend dan skrip data.', icon: pythonIcon },
  { nama: 'MySQL', deskripsi: 'Manajemen sistem basis data relasional (RDBMS).', icon: mysqlIcon }
];
const aiSkills = [
  { nama: 'RAG', deskripsi: 'Sistem pencarian informasi eksternal untuk LLM.', icon: ragIcon },
  { nama: 'Fine-Tuning', deskripsi: 'Melatih ulang model AI agar spesifik pada suatu domain.', icon: fineIcon },
  { nama: 'Scikit-Learn', deskripsi: 'Library Python untuk algoritma Machine Learning & analisis data.', icon: scikitIcon },
  { nama: 'TensorFlow', deskripsi: 'Framework Deep Learning untuk melatih jaringan saraf tiruan.', icon: tensorflowIcon },
  { nama: 'Hugging Face', deskripsi: 'Pustaka model AI open-source untuk NLP & LLM.', icon: huggingfaceIcon },
  { nama: 'PyTorch', deskripsi: 'Framework utama untuk riset dan pengembangan Deep Learning.', icon: pytorchIcon },
  { nama: 'ChromaDB', deskripsi: 'Vector database open-source khusus aplikasi AI.', icon: chromaIcon },
  { nama: 'Vector Databases', deskripsi: 'Penyimpanan embedding data untuk pencarian semantik.', icon: databasevectorIcon },
  { nama: 'Machine Learning', deskripsi: 'Pengembangan model prediktif & algoritma pemrosesan data.', icon: mlIcon },
  { nama: 'Deep Learning', deskripsi: 'Arsitektur jaringan saraf tiruan & pengenalan pola.', icon: dlIcon }
];

const tambahanSkills = [
  { nama: 'Linux', icon: linuxIcon },
  { nama: 'VS Code', icon: vscodeIcon },
  { nama: 'nmap', icon: nmapIcon },
  { nama: 'Wireshark', icon: wiresharkIcon },
  { nama: 'Burp Suite', icon: burpsuiteIcon },
  { nama: 'Metasploit', icon: metasploitIcon },
  { nama: 'Wazuh', icon: wazuhIcon },
  { nama: 'Fail2Ban', icon: fail2banIcon },
];

const bintangPositions = [
  // top strip
  { top: '3%', left: '14%', opacity: 20, size: 6 },
  { top: '7%', left: '23%', opacity: 30, size: 8 },
  { top: '1%', left: '32%', opacity: 25, size: 6 },
  { top: '10%', left: '41%', opacity: 40, size: 12 },
  { top: '3%', left: '55%', opacity: 35, size: 8 },
  { top: '9%', left: '62%', opacity: 50, size: 14 },
  { top: '1%', left: '70%', opacity: 45, size: 12 },
  { top: '3%', left: '80%', opacity: 30, size: 8 },

  // tengah-kiri cluster
  { top: '22%', left: '38%', opacity: 20, size: 6 },
  { top: '18%', left: '46%', opacity: 35, size: 8 },
  { top: '25%', left: '52%', opacity: 25, size: 6 },
  { top: '15%', left: '60%', opacity: 45, size: 12 },
  { top: '28%', left: '66%', opacity: 30, size: 8 },
  { top: '40%', left: '35%', opacity: 15, size: 6 },
  { top: '45%', left: '44%', opacity: 25, size: 8 },
  { top: '38%', left: '53%', opacity: 40, size: 12 },
  { top: '50%', left: '60%', opacity: 30, size: 6 },

  // pinggir kiri
  { top: '8%', left: '5%', opacity: 20, size: 6 },
  { top: '35%', left: '2%', opacity: 15, size: 6 },
  { top: '55%', left: '6%', opacity: 20, size: 8 },

  // kanan atas
  { top: '12%', left: '73%', opacity: 55, size: 14 },
  { top: '22%', left: '79%', opacity: 40, size: 12 },
  { top: '18%', left: '85%', opacity: 50, size: 16 },
  { top: '30%', left: '90%', opacity: 30, size: 8 },
  { top: '10%', left: '93%', opacity: 35, size: 6 },

  // kanan tengah
  { top: '42%', left: '68%', opacity: 50, size: 14 },
  { top: '36%', left: '82%', opacity: 55, size: 16 },
  { top: '52%', left: '88%', opacity: 25, size: 8 },
  { top: '44%', left: '94%', opacity: 45, size: 14 },

  // bottom band
  { bottom: '23%', left: '30%', opacity: 20, size: 6 },
  { bottom: '17%', left: '40%', opacity: 30, size: 8 },
  { bottom: '11%', left: '50%', opacity: 25, size: 6 },
  { bottom: '20%', left: '58%', opacity: 40, size: 12 },
  { bottom: '9%', left: '65%', opacity: 10, size: 14 },
  { bottom: '14%', left: '72%', opacity: 35, size: 8 },
  { bottom: '5%', left: '79%', opacity: 55, size: 16 },
  { bottom: '23%', left: '85%', opacity: 30, size: 6 },
  { bottom: '11%', left: '90%', opacity: 45, size: 12 },
  { bottom: '4%', left: '94%', opacity: 50, size: 14 },
];

const extraBintangPositions = [
  { top: '5%', left: '10%', opacity: 25, size: 5, delay: 0.2 },
  { top: '14%', left: '19%', opacity: 40, size: 10, delay: 1.1 },
  { top: '2%', left: '27%', opacity: 20, size: 6, delay: 0.6 },
  { top: '19%', left: '35%', opacity: 35, size: 8, delay: 1.8 },
  { top: '6%', left: '48%', opacity: 45, size: 12, delay: 0.9 },
  { top: '16%', left: '58%', opacity: 30, size: 7, delay: 1.4 },
  { top: '4%', left: '66%', opacity: 50, size: 14, delay: 0.3 },
  { top: '20%', left: '76%', opacity: 25, size: 6, delay: 2.1 },
  { top: '9%', left: '88%', opacity: 40, size: 10, delay: 0.7 },
  { top: '30%', left: '8%', opacity: 20, size: 6, delay: 1.6 },
  { top: '48%', left: '15%', opacity: 30, size: 8, delay: 0.4 },
  { top: '60%', left: '25%', opacity: 25, size: 6, delay: 2.0 },
  { top: '33%', left: '92%', opacity: 45, size: 12, delay: 1.2 },
  { top: '58%', left: '95%', opacity: 30, size: 8, delay: 0.8 },
  { bottom: '30%', left: '18%', opacity: 25, size: 6, delay: 1.5 },
  { bottom: '35%', left: '46%', opacity: 40, size: 10, delay: 0.5 },
  { bottom: '28%', left: '62%', opacity: 20, size: 6, delay: 1.9 },
  { bottom: '15%', left: '10%', opacity: 35, size: 8, delay: 1.0 },
  { bottom: '8%', left: '38%', opacity: 45, size: 12, delay: 0.2 },
  { bottom: '2%', left: '58%', opacity: 25, size: 6, delay: 1.7 },
];

// bintang di sekitar karakter
const karakterBintang = [
  { top: '4%', left: '8%', opacity: 55, size: 14, delay: 0.2 },
  { top: '10%', left: '78%', opacity: 45, size: 12, delay: 1.1 },
  { top: '2%', left: '45%', opacity: 35, size: 8, delay: 0.6 },
  { top: '20%', left: '92%', opacity: 50, size: 16, delay: 1.5 },
  { top: '30%', left: '4%', opacity: 40, size: 10, delay: 0.9 },
  { top: '48%', left: '88%', opacity: 30, size: 8, delay: 1.8 },
  { top: '55%', left: '2%', opacity: 45, size: 12, delay: 0.4 },
  { top: '68%', left: '80%', opacity: 55, size: 14, delay: 1.2 },
  { top: '75%', left: '15%', opacity: 35, size: 8, delay: 0.7 },
  { bottom: '4%', left: '55%', opacity: 50, size: 12, delay: 1.6 },
  { bottom: '8%', left: '90%', opacity: 40, size: 10, delay: 0.3 },
  { bottom: '2%', left: '30%', opacity: 45, size: 14, delay: 2.0 },
  { top: '38%', left: '50%', opacity: 25, size: 6, delay: 1.0 },
  { top: '15%', left: '25%', opacity: 30, size: 8, delay: 0.5 },
];

function Bintang({ top, bottom, left, opacity, size, delay, twinkle, desktopOnly, gold }) {
  return (
    <div
      className={`absolute z-0 pointer-events-none select-none ${desktopOnly ? 'hidden md:block' : ''} ${twinkle ? 'animate-twinkle' : ''}`}
      style={{
        top,
        bottom,
        left,
        color: gold
          ? `rgba(251,191,36,${Math.min(1, (opacity + 25) / 100)})`
          : `rgba(255,255,255,${opacity / 100})`,
        fontSize: `${size}px`,
        lineHeight: 1,
        animationDelay: twinkle ? `${delay || 0}s` : undefined,
        textShadow: gold ? '0 0 8px rgba(245,158,11,0.45)' : undefined,
      }}>
      ✦
    </div>
  );
}

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [skillOffset, setSkillOffset] = useState({ fe: 0, be: 0, ai: 0 });

  const pilihSkill = (kat, idx, len) => {
    setSkillOffset((prev) => ({
      ...prev,
      [kat]: ((idx - (currentSkillIndex % len)) + len) % len,
    }));
  };

  // Preload seluruh gambar
  useEffect(() => {
    const allSkills = [...frontendSkills, ...backendSkills, ...aiSkills, ...tambahanSkills];
    allSkills.forEach((skill) => {
      if (skill.icon) {
        const img = new Image();
        img.src = skill.icon;
      }
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSkillIndex((prevIndex) => (prevIndex + 1) % 1000);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  // muncul saat discroll
  const skillsRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);
  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // scroll-spy
  const [activeIdx, setActiveIdx] = useState(0);
  const linkRefs = useRef([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const ids = menuItems.map((i) => i.toLowerCase());
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = ids.indexOf(e.target.id);
            if (idx !== -1) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // geser garis
  useEffect(() => {
    const move = () => {
      const el = linkRefs.current[activeIdx];
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    move();
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [activeIdx]);
  const activeFeIdx = (currentSkillIndex + skillOffset.fe) % frontendSkills.length;
  const activeBeIdx = (currentSkillIndex + skillOffset.be) % backendSkills.length;
  const activeAiIdx = (currentSkillIndex + skillOffset.ai) % aiSkills.length;

  return (
    <div
      className="dashboard min-h-screen overflow-x-hidden bg-[#fafafa]"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)',
        backgroundSize: '26px 26px',
      }}
    >

      {/* navbar */}
      <nav className="w-[90%] md:w-[82%] max-w-6xl mx-auto left-1/2 -translate-x-1/2 fixed top-4 flex items-center justify-between z-50 bg-white/85 backdrop-blur-md border border-black/10 rounded-2xl px-5 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
        <a href="#about" className="flex items-center gap-3 group">
          <div className="w-10 h-9 px-1 bg-black rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
            <span className="text-amber-400 text-xs font-black font-['poppins'] tracking-tight">LAC</span>
          </div>
          <span className="text-black font-bold text-sm md:text-base font-['poppins'] tracking-wide">Leo Agung Christian</span>
        </a>

        {/* menu desktop */}
        <ul className="hidden md:flex items-center gap-9 relative">
          {menuItems.map((item, i) => (
            <li key={item}>
              <a
                ref={(el) => (linkRefs.current[i] = el)}
                href={`#${item.toLowerCase()}`}
                className={`text-sm md:text-[15px] font-['poppins'] font-medium tracking-wide transition-colors duration-200 ${
                  activeIdx === i ? "text-black" : "text-black/50 hover:text-black"
                }`}>
                {item}
              </a>
            </li>
          ))}
          {/* garis indikator */}
          <span
            className="absolute -bottom-1.5 h-0.5 bg-black rounded-full transition-all duration-300 ease-out"
            style={{ left: indicator.left, width: indicator.width }}
          ></span>
        </ul>
        <a href="#contact" className="hidden md:inline-flex items-center gap-1.5 bg-black text-white text-xs md:text-sm font-['poppins'] font-semibold px-5 py-2.5 rounded-xl hover:bg-black/85 transition-all duration-200 tracking-wide shadow-sm">
          <span className="text-amber-400">✦</span> Hire Me
        </a>

        {/* mobile */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="flex md:hidden flex-col gap-1.5 p-2" aria-label="Toggle menu">
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>

        {/* dropdown mobile */}
        {menuOpen && (
          <ul className="md:hidden absolute top-14 right-0 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border border-black rounded-xl p-4 flex flex-col gap-3 w-48">
            {menuItems.map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="text-black/70 hover:text-black text-sm font-['poppins'] font-medium tracking-wide block">{item}</a>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {/* hero */}
      <header className="w-[90%] md:w-[78%] max-w-5xl mx-auto min-h-[calc(100svh-1rem)] pt-22 md:pt-24 pb-5 md:pb-6 flex flex-col justify-between relative">
        <div className="h-[2.5px] w-full bg-black rounded-full" />

        <div className="flex flex-col items-center text-center relative my-auto py-3">
          {/* badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-black/15 rounded-full px-4 py-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.08)] mb-2 md:mb-3">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono tracking-[0.18em] uppercase text-black/75 font-semibold">
              Informatics · Cyber AI · Fullstack Web
            </span>
          </div>

          {/* judul & kucing */}
          <div className="relative inline-block max-w-full">
            <KucingPortofolio />
            <h1 className="text-[11.5vw] sm:text-7xl md:text-[5.75rem] lg:text-[7rem] font-black font-['poppins'] leading-[0.92] tracking-tight whitespace-nowrap select-none inline-flex items-baseline">
              <span className="text-black">P</span>
              <span className="relative inline-block text-black">
                {/* telinga kucing menyatu di huruf O */}
                <svg
                  viewBox="0 0 100 50"
                  className="absolute -top-[0.13em] left-1/2 -translate-x-1/2 w-[0.86em] h-[0.43em] pointer-events-none overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M14 48 C10 34, 12 12, 20 8 C27 5, 39 18, 46 34 C36 33, 24 37, 14 48 Z"
                    fill="#000000"
                  />
                  <path
                    d="M86 48 C90 34, 88 12, 80 8 C73 5, 61 18, 54 34 C64 33, 76 37, 86 48 Z"
                    fill="#000000"
                  />
                </svg>
                O
              </span>
              <span className="text-black">
                RTOFOLIO
              </span>
            </h1>
          </div>

          {/* nama */}
          <div className="mt-4 md:mt-5 flex items-center justify-center gap-3">
            <span className="hidden sm:inline-block text-amber-500 text-lg animate-twinkle">✦</span>
            <p className="bg-black rounded-2xl shadow-[5px_5px_0px_0px_rgba(245,158,11,0.45)] w-fit text-white text-lg md:text-3xl font-bold px-6 py-2 md:px-8 md:py-2.5 font-['poppins'] tracking-tight border border-black">
              {nama}
            </p>
            <span className="hidden sm:inline-block text-amber-500 text-lg animate-twinkle" style={{ animationDelay: '1.2s' }}>✦</span>
          </div>

          {/* deskripsi */}
          <p className="mt-3.5 md:mt-4 max-w-xl text-black/65 text-xs md:text-sm font-['poppins'] leading-relaxed px-2">
            Mahasiswa Informatika yang membangun aplikasi web modern, sistem chatbot AI, dan solusi keamanan siber berbasis Machine Learning.
          </p>

          <div className="mt-4 md:mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#experience"
              className="bg-black text-white text-xs md:text-sm font-['poppins'] font-semibold px-5 py-2 rounded-xl shadow-[4px_4px_0px_0px_rgba(245,158,11,0.5)] hover:-translate-y-0.5 transition-all duration-200 inline-flex items-center gap-2"
            >
              <span className="text-amber-400">✦</span> Lihat Pengalaman
            </a>
            <a
              href="#contact"
              className="bg-white text-black text-xs md:text-sm font-['poppins'] font-semibold px-5 py-2 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 transition-all duration-200"
            >
              Hubungi Saya →
            </a>
          </div>
        </div>

        <div className="h-[2.5px] w-full bg-black rounded-full" />
      </header>

      {/* main content */}
      <div className="w-[90%] md:w-[78%] max-w-5xl mx-auto shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] p-4 md:p-5 flex border border-black flex-col md:flex-row items-stretch justify-between gap-5 md:gap-6 bg-black rounded-3xl">
        
        {/* tentang saya */}
        <div id="about" className="w-full md:w-3/5 flex flex-col justify-between py-3 md:py-5 px-3.5 md:px-5 rounded-3xl relative overflow-hidden min-h-60 scroll-mt-24">
          <div className="absolute inset-0 z-0" style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}/>

          {/* dekorasi sudut */}
          <div className="absolute top-0 left-0 w-14 h-14 z-0">
            <div className="absolute top-3.5 left-0 w-7 h-px bg-amber-400/50"></div>
            <div className="absolute top-0 left-3.5 w-px h-7 bg-amber-400/50"></div>
          </div>
          <div className="absolute bottom-0 right-0 w-14 h-14 z-0 hidden md:block">
            <div className="absolute bottom-3.5 right-0 w-7 h-px bg-amber-400/50"></div>
            <div className="absolute bottom-0 right-3.5 w-px h-7 bg-amber-400/50"></div>
          </div>

          {/* lingkaran dekoratif */}
          <div className="absolute top-5 right-20 w-20 h-20 border border-white/10 rounded-full z-0 hidden md:block"></div>
          <div className="absolute top-9 right-24 w-10 h-10 border border-amber-400/15 rounded-full z-0 hidden md:block"></div>
          <div className="absolute bottom-5 left-1/2 w-14 h-14 border border-white/8 rounded-full z-0 hidden md:block"></div>
          <div className="absolute top-0 right-14 w-px h-full bg-linear-to-b from-transparent via-white/10 to-transparent z-0 hidden md:block"></div>
          <div className="relative z-10">
            <div className="mb-3">
              <p className="text-white/50 text-[10px] font-mono tracking-[0.28em] uppercase mb-1">— Tentang Saya</p>
              <div className="w-28 h-px bg-linear-to-r from-amber-400 via-white/60 to-transparent shadow-[0_0_10px_2px_rgba(245,158,11,0.35)]"></div>
            </div>
            <h2 className="text-white font-black text-lg md:text-xl font-['poppins'] leading-tight mb-0.5">Universitas Budi Luhur</h2>
            <p className="text-white/55 text-[11px] md:text-xs font-['poppins'] tracking-wide">Fakultas Teknologi Informasi</p>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row gap-5 items-start mt-3">

            {/* fokus akademik */}
            <ul className="flex-1 space-y-2 text-white/80 text-xs md:text-[13px] font-['poppins']">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-0.5 text-[11px] shrink-0">✦</span>
                <span>Pengembangan <span className="text-amber-400 font-medium">aplikasi web</span> & sistem <span className="text-amber-400 font-medium">chatbot</span></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-0.5 text-[11px] shrink-0">✦</span>
                <span>Sistem basis data & <span className="text-amber-400 font-medium">keamanan data</span></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 mt-0.5 text-[11px] shrink-0">✦</span>
                <span><span className="text-amber-400 font-medium">Laravel</span> · <span className="text-amber-400 font-medium">PHP</span> · <span className="text-amber-400 font-medium">React</span></span>
              </li>
            </ul>

            {/* nilai akademik */}
            <div className="flex flex-row md:flex-col gap-2.5 items-center md:items-end shrink-0 md:-mt-14 w-full md:w-auto justify-between md:justify-start pt-3 md:pt-0">
              <div className="bg-white/10 border border-amber-400/30 rounded-2xl px-3.5 py-2 text-center shadow-[0_0_16px_2px_rgba(245,158,11,0.12)]">
                <p className="text-amber-400 font-black text-lg font-mono leading-none">3.77</p>
                <p className="text-white/55 text-[9px] tracking-widest uppercase mt-1">IPS</p>
              </div>
              <span className="bg-white/10 border border-amber-400/35 text-white text-[10px] md:text-[11px] px-3 py-1 rounded-full font-mono shadow-[0_0_12px_2px_rgba(245,158,11,0.14)] inline-flex items-center gap-1.5">
                <span className="text-amber-400">✦</span> Mahasiswa Aktif
              </span>
            </div>
          </div>

          {/* bintang */}
          {bintangPositions
            .filter((b) => !(b.top && parseInt(b.top) < 32 && b.left && parseInt(b.left) > 72))
            .map((b, i) => (
              <Bintang key={i} {...b} delay={(i % 6) * 0.5} desktopOnly={i % 2 === 1} twinkle gold={i % 4 === 0} />
            ))}

          {/* label kategori */}
          <div className="relative z-10 mt-4">
            <div className="w-full h-px bg-white/10 mb-2.5"></div>
            <p className="text-white/45 text-[10px] font-mono tracking-widest">INFORMATIKA · WEB · BACKEND · AI</p>
          </div>
        </div>

        {/* sambutan */}
        <div
          className="flex w-full md:w-2/5 relative overflow-hidden bg-white rounded-3xl flex-row items-center justify-between p-5 gap-4 min-h-52 md:h-62 border border-white/20"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <div className="relative z-10 w-[62%] md:w-[60%] -mt-12 md:-mt-14 text-left">
            <span className="inline-block text-[9px] font-mono uppercase tracking-[0.2em] text-amber-600 font-bold mb-1">✦ Welcome</span>
            <p className="text-black text-sm md:text-[15px] font-medium leading-snug font-['poppins']">{tentang}</p>
          </div>
          <div>
            <div className="absolute inset-y-0 left-3 z-0 pointer-events-none">
              <KucingAnimasi/>
            </div>
            <img src={bgdash} alt="Background" draggable={false} className="absolute bottom-0 -right-5 h-[62%] z-0 w-auto select-none pointer-events-none"/>
          </div>
        </div>
      </div>

      {/* skill */}
      <div id="skills" className="w-[90%] md:w-[78%] max-w-5xl mx-auto mt-16 md:mt-20 mb-6 md:mb-8 text-center scroll-mt-24">
        <p className="text-black/45 text-[10px] font-mono tracking-[0.28em] uppercase mb-1.5">— Keahlian Utama</p>
        <h2 className="text-black font-black text-2xl md:text-4xl font-['poppins'] tracking-tight">Skill Saya</h2>
      </div>
      <div ref={skillsRef} className="w-[90%] md:w-[78%] max-w-5xl mx-auto flex flex-col md:flex-row items-stretch justify-between gap-5 mb-16">
        
        {/* frontend */}
        <div className={`hidden md:flex bg-black w-full md:w-1/3 h-[28.5rem] rounded-3xl relative overflow-hidden p-1.5 shadow-[5px_5px_0px_0px_rgba(0,0,0,0.18)] ${skillsVisible ? 'animate-card-in card-delay-1' : 'opacity-0'}`}>
          <div className="bg-white rounded-[1.25rem] w-full h-full relative z-10 p-5 flex flex-col items-center text-center">
            <div className="h-14 flex flex-col items-center justify-start shrink-0">
              <h3 className="text-black font-black text-xl font-['poppins']">Frontend Dev</h3>
              <p className="text-black/50 text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 bg-amber-50 border border-amber-200/80 rounded-full inline-block mt-1">Client Side</p>
            </div>

            {/* Animasi */}
            <div key={`fe-${activeFeIdx}`} className="animate-skill-swap flex-1 w-full flex flex-col items-center justify-center gap-2">
              <div className="h-18 flex items-center justify-center">
                <img 
                  src={frontendSkills[activeFeIdx].icon} 
                  alt={frontendSkills[activeFeIdx].nama} 
                  draggable={false}
                  className={`w-16 h-16 object-contain drop-shadow-md transition-transform duration-300 ${
                    ['React', 'Tailwind CSS'].includes(frontendSkills[activeFeIdx].nama)
                      ? 'scale-115'
                      : 'scale-100'
                  }`}/>
              </div>
              <span className="text-black font-black text-2xl md:text-[1.7rem] font-['poppins'] tracking-tight leading-tight min-h-9 flex items-center">{frontendSkills[activeFeIdx].nama}</span>
              <p className="text-black/70 text-xs md:text-[13px] font-['poppins'] leading-snug h-12 flex items-center justify-center font-medium px-2">{frontendSkills[activeFeIdx].deskripsi}</p>
            </div>

            {/* pilih skill */}
            <div className="h-28 shrink-0 flex flex-wrap items-start content-center justify-center gap-1.5 pt-2.5 border-t border-gray-100 w-full">
              {frontendSkills.map((s, idx) => (
                <button
                  key={s.nama}
                  type="button"
                  onClick={() => pilihSkill('fe', idx, frontendSkills.length)}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                    activeFeIdx === idx
                      ? 'bg-black text-amber-400 font-bold'
                      : 'bg-gray-100 text-black/65 hover:bg-gray-200'
                  }`}
                >
                  {s.nama}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* backend */}
        <div className={`hidden md:flex bg-black w-full md:w-1/3 h-[28.5rem] rounded-3xl relative overflow-hidden p-1.5 shadow-[5px_5px_0px_0px_rgba(0,0,0,0.18)] ${skillsVisible ? 'animate-card-in card-delay-2' : 'opacity-0'}`}>
          <div className="bg-white rounded-[1.25rem] w-full h-full relative z-10 p-5 flex flex-col items-center text-center">
            <div className="h-14 flex flex-col items-center justify-start shrink-0">
              <h3 className="text-black font-black text-xl font-['poppins']">Backend Dev</h3>
              <p className="text-black/50 text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 bg-amber-50 border border-amber-200/80 rounded-full inline-block mt-1">Server & API</p>
            </div>

            {/* Animasi */}
            <div key={`be-${activeBeIdx}`} className="animate-skill-swap flex-1 w-full flex flex-col items-center justify-center gap-2">
              <div className="h-18 flex items-center justify-center">
                <img 
                  src={backendSkills[activeBeIdx].icon} 
                  alt={backendSkills[activeBeIdx].nama} 
                  draggable={false}
                  className={`w-16 h-16 object-contain drop-shadow-md transition-transform duration-300 ${
                    ['PHP', 'MySQL'].includes(backendSkills[activeBeIdx].nama)
                      ? 'scale-115'
                      : 'scale-100'
                  }`}/>
              </div>
              <span className="text-black font-black text-2xl md:text-[1.7rem] font-['poppins'] tracking-tight leading-tight min-h-9 flex items-center">{backendSkills[activeBeIdx].nama}</span>
              <p className="text-black/70 text-xs md:text-[13px] font-['poppins'] leading-snug h-12 flex items-center justify-center font-medium px-2">{backendSkills[activeBeIdx].deskripsi}</p>
            </div>

            {/* pilih skill */}
            <div className="h-28 shrink-0 flex flex-wrap items-start content-center justify-center gap-1.5 pt-2.5 border-t border-gray-100 w-full">
              {backendSkills.map((s, idx) => (
                <button
                  key={s.nama}
                  type="button"
                  onClick={() => pilihSkill('be', idx, backendSkills.length)}
                  className={`text-[10px] font-mono px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                    activeBeIdx === idx
                      ? 'bg-black text-amber-400 font-bold'
                      : 'bg-gray-100 text-black/65 hover:bg-gray-200'
                  }`}
                >
                  {s.nama}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI & ML */}
        <div className={`hidden md:flex bg-black w-full md:w-1/3 h-[28.5rem] rounded-3xl relative overflow-hidden p-1.5 shadow-[5px_5px_0px_0px_rgba(0,0,0,0.18)] ${skillsVisible ? 'animate-card-in card-delay-3' : 'opacity-0'}`}>
          <div className="bg-white rounded-[1.25rem] w-full h-full relative z-10 p-5 flex flex-col items-center text-center">
            <div className="h-14 flex flex-col items-center justify-start shrink-0">
              <h3 className="text-black font-black text-xl font-['poppins']">AI & ML</h3>
              <p className="text-black/50 text-[10px] font-mono tracking-widest uppercase px-2.5 py-0.5 bg-amber-50 border border-amber-200/80 rounded-full inline-block mt-1">Intelligent System</p>
            </div>

            {/* Animasi */}
            <div key={`ai-${activeAiIdx}`} className="animate-skill-swap flex-1 w-full flex flex-col items-center justify-center gap-2">
              <div className="h-18 flex items-center justify-center">
                <img 
                  src={aiSkills[activeAiIdx].icon} 
                  alt={aiSkills[activeAiIdx].nama} 
                  draggable={false}
                  className={`w-16 h-16 object-contain drop-shadow-md transition-transform duration-300 ${
                    aiSkills[activeAiIdx].nama === 'Hugging Face'
                      ? 'scale-120'
                      : ['Scikit-Learn', 'TensorFlow', 'Machine Learning', 'Deep Learning'].includes(
                          aiSkills[activeAiIdx].nama
                        )
                      ? 'scale-130'
                      : 'scale-100'
                  }`}/>
              </div>
              <span className="text-black font-black text-2xl md:text-[1.7rem] font-['poppins'] tracking-tight leading-tight min-h-9 flex items-center">{aiSkills[activeAiIdx].nama}</span>
              <p className="text-black/70 text-xs md:text-[13px] font-['poppins'] leading-snug h-12 flex items-center justify-center font-medium px-2">{aiSkills[activeAiIdx].deskripsi}</p>
            </div>

            {/* pilih skill */}
            <div className="h-28 shrink-0 flex flex-wrap items-start content-center justify-center gap-1 pt-2.5 border-t border-gray-100 w-full">
              {aiSkills.map((s, idx) => (
                <button
                  key={s.nama}
                  type="button"
                  onClick={() => pilihSkill('ai', idx, aiSkills.length)}
                  className={`text-[9.5px] font-mono px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                    activeAiIdx === idx
                      ? 'bg-black text-amber-400 font-bold'
                      : 'bg-gray-100 text-black/65 hover:bg-gray-200'
                  }`}
                >
                  {s.nama}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* versi mobile */}
        <div className="block md:hidden bg-black w-full h-auto rounded-4xl p-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.15)]">
          <div className="bg-white rounded-3xl p-5 flex flex-col gap-5 text-center">
            <div className="border-b border-gray-100 pb-3 flex flex-col items-center">
              <p className="text-black/40 text-[9px] font-mono tracking-widest uppercase mb-1">FRONTEND</p>
              <div key={`mob-fe-${currentSkillIndex}`} className="flex items-center gap-2">
                <img 
                  src={frontendSkills[currentSkillIndex % frontendSkills.length].icon} 
                  alt="" 
                  className={`w-6 h-6 object-contain ${
                    ['React', 'Tailwind CSS'].includes(frontendSkills[currentSkillIndex % frontendSkills.length].nama)
                      ? 'scale-120'
                      : 'scale-100'
                  }`}/>
                <span className="text-black font-black text-lg font-['poppins']">{frontendSkills[currentSkillIndex % frontendSkills.length].nama}</span>
              </div>
            </div>
            <div className="border-b border-gray-100 pb-3 flex flex-col items-center">
              <p className="text-black/40 text-[9px] font-mono tracking-widest uppercase mb-1">BACKEND</p>
              <div key={`mob-be-${currentSkillIndex}`} className="flex items-center gap-2">
                <img 
                  src={backendSkills[currentSkillIndex % backendSkills.length].icon} 
                  alt="" 
                  className={`w-6 h-6 object-contain ${
                    ['PHP', 'MySQL'].includes(backendSkills[currentSkillIndex % backendSkills.length].nama)
                      ? 'scale-140'
                      : 'scale-100'
                  }`} />
                <span className="text-black font-black text-lg font-['poppins']">{backendSkills[currentSkillIndex % backendSkills.length].nama}</span>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-black/40 text-[9px] font-mono tracking-widest uppercase mb-1">AI & ML</p>
              <div key={`mob-ai-${currentSkillIndex}`} className="flex items-center gap-2">
                <img 
                  src={aiSkills[currentSkillIndex % aiSkills.length].icon} 
                  alt="" 
                  className={`w-6 h-6 object-contain ${
                    aiSkills[currentSkillIndex % aiSkills.length].nama === 'Hugging Face'
                      ? 'scale-130'
                      : ['Scikit-Learn', 'TensorFlow', 'Machine Learning', 'Deep Learning'].includes(
                          aiSkills[currentSkillIndex % aiSkills.length].nama
                        )
                      ? 'scale-140'
                      : 'scale-100'
                  }`}/>
                <span className="text-black font-black text-lg font-['poppins']">{aiSkills[currentSkillIndex % aiSkills.length].nama}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* experience */}
      <div id='experience' className="bg-black w-[90%] md:w-[78%] max-w-5xl mx-auto h-auto flex flex-col md:flex-row items-stretch justify-start rounded-3xl overflow-hidden p-5 md:p-7 gap-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] border border-black relative scroll-mt-24">
        {bintangPositions.map((b, i) => <Bintang key={`exp-star-${i}`} {...b} delay={(i % 6) * 0.5} desktopOnly={i % 2 === 1} twinkle gold={i % 5 === 0} />)}
        {extraBintangPositions.map((b, i) => <Bintang key={`exp-extra-star-${i}`} {...b} desktopOnly={i % 2 === 1} twinkle gold={i % 4 === 0} />)}
        {/* background titik */}
        <div className="absolute inset-0 z-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '20px 20px'}}/>

       {/* foto */}
        <div className="w-full md:w-auto flex justify-center items-center shrink-0 relative z-10 min-w-56 md:min-w-80">
          {/* bintang */}
          {karakterBintang.map((b, i) => (
            <Bintang key={`kar-star-${i}`} {...b} desktopOnly={i % 2 === 1} twinkle gold={i % 3 === 0} />
          ))}
          <img src={karakter} alt="foto gw" draggable={false} className="h-76 md:h-104 w-auto object-contain px-2 drop-shadow-[0_0_20px_rgba(245,158,11,0.12)] relative z-10 select-none"/>
        </div>
        <div className="flex-1 w-full text-white font-['poppins'] flex flex-col justify-center gap-3 relative z-10">
          <div>
            <p className="text-white/50 text-[10px] font-mono tracking-[0.28em] uppercase mb-1">— Pengalaman</p>
            <div className="w-28 h-px bg-linear-to-r from-amber-400 via-white/40 to-transparent mb-2"></div>
            <h3 className="text-xl md:text-2xl font-black tracking-tight text-white">Cyber AI & Keamanan Web</h3>
          </div>
          <div className="space-y-3 text-xs md:text-[13px] leading-relaxed text-white/80">
            <div className="flex items-start gap-2.5 bg-white/5 p-3 rounded-2xl border border-white/10 hover:border-amber-400/35 hover:bg-white/[0.07] transition-all duration-200">
              <span className="text-amber-400 mt-0.5 shrink-0">✦</span>
              <p>
                <strong className="text-white">Noctua — AI Web Security Agent:</strong> Membuat agen AI berbasis <span className="text-amber-400 font-medium">Python & LLM</span> untuk pengecekan celah keamanan web otomatis (XSS, SQL Injection, Command Injection), dilengkapi <span className="text-amber-400 font-medium">policy engine</span> serta integrasi <span className="text-amber-400 font-medium">Nmap, Nuclei, & SQLMap</span>.
              </p>
            </div>
            <div className="flex items-start gap-2.5 bg-white/5 p-3 rounded-2xl border border-white/10 hover:border-amber-400/35 hover:bg-white/[0.07] transition-all duration-200">
              <span className="text-amber-400 mt-0.5 shrink-0">✦</span>
              <p>
                <strong className="text-white">Deteksi DoS/DDoS (Machine Learning):</strong> Membangun pipeline Machine Learning dengan <span className="text-amber-400 font-medium">Python & LightGBM</span> pada lebih dari 1 juta data trafik jaringan (CIC-IoT-2023) dengan hasil deteksi <span className="text-amber-400 font-medium">99,99%</span> dan false alarm rendah (0,0136%).
              </p>
            </div>
            <div className="flex items-start gap-2.5 bg-white/5 p-3 rounded-2xl border border-white/10 hover:border-amber-400/35 hover:bg-white/[0.07] transition-all duration-200">
              <span className="text-amber-400 mt-0.5 shrink-0">✦</span>
              <p>
                <strong className="text-white">Versi Kopi — Secure POS & Web App:</strong> Mengembangkan aplikasi kasir & manajemen stok real-time menggunakan <span className="text-amber-400 font-medium">Laravel, React, & Tailwind CSS</span> dengan fitur keamanan seperti autentikasi Sanctum, <span className="text-amber-400 font-medium">rate limiting</span>, dan validasi input anti-XSS.
              </p>
            </div>
          </div>

          {/* tags */}
          <div className="pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5 text-[9px] font-mono text-white/65">
            <span className="bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">CYBER AI</span>
            <span className="bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">PYTHON & LLM</span>
            <span className="bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">LIGHTGBM</span>
            <span className="bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">WEB SECURITY</span>
            <span className="bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">LARAVEL & REACT</span>
          </div>
        </div>
      </div>

      {/* skill tambahan */}
      <div className="w-[90%] md:w-[78%] max-w-5xl mx-auto mt-14 md:mt-16 mb-16">
        <div className="mb-6 text-center">
          <p className="text-black/45 text-[10px] font-mono tracking-[0.28em] uppercase mb-1.5">— Tools & Security</p>
          <h3 className="text-black font-black text-2xl md:text-4xl font-['poppins'] uppercase tracking-tight">
            Tambahan Skill
          </h3>
        </div>
        <div className="bg-black rounded-3xl p-5 md:p-7 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] border border-black relative overflow-hidden">
          <div className="absolute inset-0 z-0" style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '20px 20px'}}/>
          {extraBintangPositions.slice(0, 12).map((b, i) => (
            <Bintang key={`tool-star-${i}`} {...b} desktopOnly={i % 2 === 1} twinkle gold={i % 3 === 0} />
          ))}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 relative z-10">
            {tambahanSkills.map((item) => (
              <div key={item.nama} className="group flex flex-col items-center gap-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 rounded-2xl px-3 py-4 font-['poppins'] transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <img src={item.icon} alt={item.nama} draggable={false} className="w-10 h-10 md:w-12 md:h-12 object-contain group-hover:scale-110 transition-transform duration-300" />
                <span className="text-white font-bold text-xs text-center">{item.nama}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* jejak kaki kucing */}
      <div className="hidden md:block mt-1 -mb-2">
        <AnimasiKucing />
      </div>

      {/* Contact */}
      <div id="contact" className="w-[90%] md:w-[78%] max-w-5xl mx-auto mt-16 mb-16 scroll-mt-24">
        <div className="bg-black rounded-3xl p-6 md:p-10 flex flex-col gap-7 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] border border-black relative overflow-hidden">
          <div className="absolute inset-0 z-0" style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '20px 20px'}}/>
          {/* bintang berkedip */}
          {extraBintangPositions.map((b, i) => <Bintang key={`contact-star-${i}`} {...b} desktopOnly={i % 2 === 1} twinkle gold={i % 4 === 0} />)}

          {/* lingkaran dekoratif */}
          <div className="absolute -top-14 -right-14 w-48 h-48 border border-white/10 rounded-full z-0 hidden md:block"></div>
          <div className="absolute -top-7 -right-7 w-32 h-32 border border-amber-400/15 rounded-full z-0 hidden md:block"></div>

          {/* heading */}
          <div className="relative z-10 text-center md:text-left">
            <p className="text-white/50 text-[10px] font-mono tracking-[0.28em] uppercase mb-1.5">— Contact</p>
            <div className="w-28 h-px bg-linear-to-r from-amber-400 via-white/40 to-transparent mb-3 mx-auto md:mx-0"></div>
            <h3 className="text-white font-black text-2xl md:text-4xl font-['poppins']">Hubungi Saya</h3>
            <p className="text-white/60 text-xs md:text-sm font-['poppins'] mt-1.5 max-w-md mx-auto md:mx-0">
              Terbuka untuk kolaborasi proyek web, AI, maupun keamanan siber. Jangan ragu buat menyapa!
            </p>
          </div>

          {/* kartu kontak */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* email */}
            <a href="mailto:agungleo737@gmail.com"
              className="group flex items-center gap-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 rounded-2xl px-4 py-3 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-white group-hover:scale-110 transition-transform duration-300">
                <img src={emailIcon} alt="Email" draggable={false} className="w-8 h-8 object-contain" />
              </span>
              <div className="min-w-0 flex-1 text-left">
                <p className="text-white/40 text-[9px] font-mono tracking-widest uppercase">Email</p>
                <p className="text-white font-semibold text-xs md:text-sm font-['poppins'] truncate">agungleo737@gmail.com</p>
              </div>
              <span className="text-white/30 group-hover:text-amber-400 transition-colors text-base">↗</span>
            </a>

            {/* telepon */}
            <a href="https://wa.me/6281212856286"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 rounded-2xl px-4 py-3 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-white group-hover:scale-110 transition-transform duration-300">
                <img src={teleponIcon} alt="WhatsApp" draggable={false} className="w-8 h-8 object-contain" />
              </span>
              <div className="min-w-0 flex-1 text-left">
                <p className="text-white/40 text-[9px] font-mono tracking-widest uppercase">WhatsApp</p>
                <p className="text-white font-semibold text-xs md:text-sm font-['poppins'] truncate">0812-1285-6286</p>
              </div>
              <span className="text-white/30 group-hover:text-amber-400 transition-colors text-base">↗</span>
            </a>

            {/* github */}
            <a href="https://github.com/agungleo737"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/40 rounded-2xl px-4 py-3 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-white group-hover:scale-110 transition-transform duration-300">
                <img src={githubIcon} alt="GitHub" draggable={false} className="w-8 h-8 object-contain" />
              </span>
              <div className="min-w-0 flex-1 text-left">
                <p className="text-white/40 text-[9px] font-mono tracking-widest uppercase">GitHub</p>
                <p className="text-white font-semibold text-xs md:text-sm font-['poppins'] truncate">github.com/agungleo737</p>
              </div>
              <span className="text-white/30 group-hover:text-amber-400 transition-colors text-base">↗</span>
            </a>

            {/* alamat */}
            <div className="group flex items-center gap-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 rounded-2xl px-4 py-3 transition-all duration-300 hover:-translate-y-1">
              <span className="flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-white">
                <img src={alamatIcon} alt="Alamat" draggable={false} className="w-8 h-8 object-contain" />
              </span>
              <div className="min-w-0 text-left">
                <p className="text-white/40 text-[9px] font-mono tracking-widest uppercase">Alamat</p>
                <p className="text-white font-semibold text-xs md:text-sm font-['poppins'] leading-snug">Duren Village Blok C3 No.24, Sudimara Selatan, Ciledug, Kota Tangerang</p>
              </div>
            </div>
          </div>

          {/* footer */}
          <div className="relative z-10 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-white/45 text-[11px] font-mono tracking-wide">© 2026 Leo Agung Christian</p>
            <p className="text-white/35 text-[11px] font-mono tracking-wide">Built with <span className="text-amber-400">✦</span> React & Tailwind CSS</p>
          </div>
        </div>
      </div>
      <ChatBot/>
    </div>
  );
}

export default Dashboard;
