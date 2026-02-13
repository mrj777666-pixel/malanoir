import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ambient from "./assets/audio/ambient.mp3";
import world from "./assets/map/world-dark.png";
import originImage from "./assets/images/origin.png";
import originVideo from "./assets/videos/origin.mp4";
import whiskey from "./assets/products/whiskey.png";
import irish from "./assets/products/irish.png";
import rum from "./assets/products/rum.png";



// Luxury Parallax Particles
function Particles(){
  const ref = useRef(null);
  useEffect(()=>{
    const el = ref.current;
    if(!el) return;
    const handler = (e)=>{
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', handler);
    return ()=> window.removeEventListener('mousemove', handler);
  },[]);

  const dots = new Array(35).fill(0);
  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none">
      {dots.map((_,i)=> (
        <div key={i}
          className="absolute w-[2px] h-[2px] rounded-full bg-[#e7c98b]/70"
          style={{
            top:`${Math.random()*100}%`,
            left:`${Math.random()*100}%`,
            opacity:Math.random()*0.8+0.2
          }}
        />
      ))}
    </div>
  );
}

function Smoke(){
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
      <div className="absolute w-[120%] h-[120%] -left-10 -top-10 bg-[radial-gradient(circle_at_50%_60%,rgba(200,160,80,0.12),transparent_60%)] animate-[spin_120s_linear_infinite]" />
      <div className="absolute w-[120%] h-[120%] -right-10 -bottom-10 bg-[radial-gradient(circle_at_40%_40%,rgba(255,210,120,0.10),transparent_60%)] animate-[spin_180s_linear_infinite_reverse]" />
    </div>
  );
}

function Gate({ onEnter }) {
  return (
    <motion.div
      className="relative h-screen text-neutral-200 flex flex-col items-center justify-center text-center gap-8 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 1.2 }}
    >
      <div className="absolute inset-0" style={{
        background:`radial-gradient(circle at 30% 40%, rgba(201,162,84,0.18), transparent 40%), radial-gradient(circle at 70% 60%, rgba(255,200,120,0.12), transparent 45%), linear-gradient(to bottom, #050505, #0a0a0a 40%, #000000)`
      }}/>

      <motion.div
        className="absolute inset-0 opacity-40 bg-gradient-to-r from-transparent via-[#c9a254]/20 to-transparent"
        initial={{ x: "-120%" }}
        animate={{ x: "120%" }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      <Particles />
      <Smoke />

      <div className="relative z-10">
        <motion.div
          className="text-4xl md:text-5xl tracking-[0.25em] uppercase text-[#e8d8a8]"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
        >
          YOU ARE NOT HERE BY ACCIDENT
        </motion.div>

        <motion.button
          onClick={onEnter}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.97 }}
          className="mt-12 border border-[#c9a254] text-[#e8d8a8] px-12 py-3 tracking-[0.35em] uppercase backdrop-blur-md bg-black/30 hover:bg-[#c9a254] hover:text-black transition-all duration-500"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          Enter Malanoir
        </motion.button>

        <div className="text-base mt-8 tracking-[0.4em] italic text-[#c9a254]/90" style={{ fontFamily: '"Cormorant Garamond", serif' }}>
          THE BLACK GOLD OF MALENADU
        </div>
      </div>
    </motion.div>
  );
}

function Stars({ onComplete }) {
  const stars = new Array(40).fill(0);

  useEffect(() => {
    // last star arrives ~5.5s + stagger
    const t = setTimeout(() => {
      onComplete && onComplete();
    }, 6400);
    return () => clearTimeout(t);
  }, []);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
    >
      {stars.map((_, i) => {
        const startX = Math.random() * 1920;
        const startY = Math.random() * 1080;

        return (
          <motion.circle
            key={i}
            cx={startX}
            cy={startY}
            r="1.5"
            fill="#ffd27a"
            initial={{ opacity: 0 }}
            animate={{
              cx: 1332,
              cy: 528,
              opacity: [0, 1, 0],
              scale: [1, 2, 0.1]
            }}
            transition={{
              duration: 5.5,
              delay: i * 0.08,
              ease: "easeInOut"
            }}
          />
        );
      })}
    </svg>
  );
}


function OriginMap({ onEnterOrigin }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [impact, setImpact] = useState(false);

  const fullText = "The first coffee seed was planted here over 350 years ago";

  // auto open after second pulse (about 8s after mount)
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 8000);
    return () => clearTimeout(t);
  }, []);

  // typing effect
  useEffect(() => {
    if (!open) return;
    let i = 0;
    const id = setInterval(() => {
      setTyped(fullText.slice(0, i++));
      if (i > fullText.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [open]);

  return (
    <motion.div
      className="fixed inset-0 bg-black overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
    >
      {/* cinematic zoom */}
        <motion.img
          src={world}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"

          style={{ transformOrigin: "71.77% 48.88%" }}

          initial={{ scale: 1.12, x: -40, y: 20 }}

          animate={{
            scale: open ? 1.35 : [1.12, 1.12, 1.18],
            x: open ? 0 : [-40, -10, 0],
            y: open ? 0 : [20, 8, 0]
          }}

          transition={{
            duration: open ? 6 : 4,
            ease: "easeInOut",
            times: open ? undefined : [0, 0.5, 1]
          }}
        />



      {/* light sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)" }}
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ duration: 7, repeat: 0, ease: "linear" }}
      />

      <Stars onComplete={() => setImpact(true)} />

      {/* responsive SVG dot */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <g className="cursor-default">
          {/* core light */}
          <motion.circle cx="1332" cy="528" r="6" fill="#ffd27a"
            animate={{ opacity: [1, 0.85, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ filter: "drop-shadow(0 0 8px #ffb347) drop-shadow(0 0 22px #ff8c00) drop-shadow(0 0 60px #ff6a00)" }}
          />

          {/* sparkle flare */}
          <motion.circle cx="1332" cy="528" r="2" fill="white"
            animate={{ opacity: [0,1,0], scale:[0.5,2,0.5] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.6 }}
            style={{ filter: "blur(1px)" }}
          />
        </g>
       
        {impact && (
  <motion.circle
    cx="1332"
    cy="528"
    r="10"
    fill="transparent"
    stroke="#ffd27a"
    strokeWidth="1.6"
    initial={{ opacity: 0.9, scale: 0.3 }}
    animate={{ opacity: 0, scale: 18 }}
    transition={{ duration: 2.6, ease: "easeOut" }}
    style={{
      filter: "drop-shadow(0 0 25px #ffb347)"
    }}
  />
)}

        {/* signal ripple */}
        <motion.circle cx="1332" cy="528" r="12" fill="transparent" stroke="#fbbf24" strokeWidth="1.5"
          initial={{ opacity: 0.6, scale: 0.6 }}
          animate={{ opacity: 0, scale: 6 }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeOut", repeatDelay: 4 }}
        />
      </svg>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 1 }}
            className="absolute right-12 top-1/2 -translate-y-1/2 w-[360px] bg-black/90 border border-amber-500/40 p-5 space-y-3 backdrop-blur-md"
          >
            <div className="text-[10px] tracking-[0.35em] text-neutral-400">
  BIRTHPLACE OF INDIAN COFFEE
</div>

<div className="text-2xl font-serif tracking-wide">
  CHIKMAGALURU, INDIA
</div>

{/* ORIGIN IMAGE */}
<motion.img
  src={originImage}
  alt="Coffee Origin"
  className="w-full h-[50px] object-cover object-center rounded-md border border-amber-500/20 shadow-[0_0_30px_rgba(255,180,80,0.15)]"
  initial={{ opacity: 0, scale: 1.08, filter: "blur(10px) brightness(0.6)" }}
  animate={{ opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }}
  transition={{ duration: 1.8, ease: "easeOut" }}
/>

<div className="text-neutral-400 leading-relaxed min-h-[48px]">
  {typed}
</div>
            <button onClick={() => onEnterOrigin("video")} className="mt-2 border border-amber-500 text-amber-400 px-6 py-2 hover:bg-amber-500 hover:text-black transition-all tracking-widest">
              ENTER THE ORIGIN
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function VideoTransition({ onFinish }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const ended = () => onFinish();
    video.addEventListener("ended", ended);

    return () => video.removeEventListener("ended", ended);
  }, [onFinish]);

  return (
    <motion.div
      className="fixed inset-0 bg-black z-[999]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.4, ease: "easeInOut" }}
    >
      {/* cinematic fade */}
      <motion.div
        className="absolute inset-0 bg-black z-10"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
      />

      {/* cinematic video */}
      <motion.video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.25, filter: "brightness(0.5) contrast(1.3)" }}
        animate={{ scale: 1, filter: "brightness(1) contrast(1)" }}
        transition={{ duration: 6, ease: "easeOut" }}
      >
        <source src={originVideo} type="video/mp4" />
      </motion.video>

      {/* premium vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)]" />
    </motion.div>
  );
}

function HomeHero() {
  return (
    <motion.div
      className="relative min-h-screen overflow-hidden text-[#e8d8a8]"
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #3a2a12 0%, #0b0b0b 55%, #000000 100%)"
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2.5, ease: "easeOut" }}
    >
      {/* slow cinematic glow */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "linear-gradient(120deg, transparent, rgba(255,210,120,0.25), transparent)"
        }}
        animate={{ x: ["-120%", "120%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* floating particles */}
      <Particles />
      <Smoke />

      {/* hero content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          className="text-5xl md:text-7xl tracking-[0.28em]"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
          initial={{ opacity: 0, y: 80, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 2.4, ease: "easeOut", delay: 0.8 }}
        >
          MALANOIR
        </motion.h1>

        <motion.p
          className="mt-6 text-lg tracking-[0.45em] text-[#c9a254]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 1.8 }}
        >
          THE BLACK GOLD OF MALENADU
        </motion.p>

        {/* subtle divider */}
        <motion.div
          className="mt-10 w-40 h-[1px] bg-gradient-to-r from-transparent via-[#c9a254] to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, delay: 2.5 }}
        />
      </div>
    </motion.div>
  );
}

const PRODUCTS = [
  { title: "No.01", note: "Whiskey", img: whiskey },
  { title: "No.02", note: "Irish Cream", img: irish },
  { title: "No.03", note: "Rum", img: rum }
];


function ProductCard({ product }) {
  return (
    <motion.div
      className="relative w-[260px] h-[360px] perspective-[1400px] cursor-pointer"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <motion.div
        variants={{
          rest: { rotateY: 0, rotateX: 0 },
          hover: { rotateY: -18, rotateX: 8 }
        }}
        transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
        className="relative w-full h-full rounded-xl bg-black border border-amber-500/30 shadow-[0_40px_80px_rgba(0,0,0,0.9)] overflow-hidden"
      >

        {/* glow */}
        <div className="absolute -inset-20 bg-[radial-gradient(circle,rgba(255,200,120,0.25),transparent_60%)] opacity-0 group-hover:opacity-100 transition duration-700" />

        {/* pack image */}
        <motion.img
          src={product.img}
          className="absolute inset-0 w-full h-full object-contain p-10"
          variants={{
            rest: { scale: 1, filter: "brightness(0.7)" },
            hover: { scale: 1.08, filter: "brightness(1)" }
          }}
          transition={{ duration: 0.6 }}
        />

        {/* name reveal */}
        <motion.div
          variants={{
            rest: { opacity: 0, y: 20 },
            hover: { opacity: 1, y: 0 }
          }}
          transition={{ duration: 0.5 }}
          className="absolute bottom-0 w-full text-center pb-6 text-[#e8d8a8] tracking-[0.35em] text-sm"
        >
          {product.note}
        </motion.div>

        {/* luxury light sweep */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ffd27a]/40 to-transparent mix-blend-screen"
          variants={{
            rest: { x: "-120%", opacity: 0 },
            hover: { x: "120%", opacity: 1 }
          }}
          transition={{ duration: 1.4 }}
        />
      </motion.div>
    </motion.div>
  );
}

function ProductsSection() {
  return (
    <section className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center gap-20 py-32">
      
      <motion.h2
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="text-4xl tracking-[0.4em] text-[#e8d8a8]"
        style={{ fontFamily: '"Cormorant Garamond", serif' }}
      >
        COLLECTION
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-20">
        {PRODUCTS.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 120 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, delay: i * 0.2 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function UnderDevelopment() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden text-[#e8d8a8]">

      {/* soft radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,84,0.18),transparent_65%)]" />

      {/* floating particles */}
      <Particles />
      <Smoke />

      {/* slow cinematic light sweep */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "linear-gradient(120deg, transparent, rgba(255,210,120,0.25), transparent)"
        }}
        animate={{ x: ["-120%", "120%"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />

      {/* text content */}
      <div className="relative text-center space-y-10 px-6">

        <motion.div
          initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.8 }}
          className="tracking-[0.45em] text-sm text-[#c9a254]"
        >
          THE JOURNEY CONTINUES
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 80, letterSpacing: "0.8em" }}
          whileInView={{ opacity: 1, y: 0, letterSpacing: "0.35em" }}
          viewport={{ once: true }}
          transition={{ duration: 2.2 }}
          className="text-4xl md:text-6xl"
          style={{ fontFamily: '"Cormorant Garamond", serif' }}
        >
          MALANOIR EXPERIENCE
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 2 }}
          className="space-y-2 tracking-[0.4em] text-sm text-neutral-400"
        >
          <div>CURRENTLY BEING CRAFTED</div>
          <div>COMING SOON</div>
        </motion.div>

        {/* divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, delay: 1 }}
          className="mx-auto w-48 h-[1px] bg-gradient-to-r from-transparent via-[#c9a254] to-transparent"
        />
      </div>
    </section>
  );
}

export default function App() {
  const [stage, setStage] = useState("gate");
  const audioRef = useRef(null);
  const [soundOn] = useState(() => localStorage.getItem("malanoir-sound") === "on");

  useEffect(()=>{
    if(!audioRef.current || !soundOn) return;
    audioRef.current.volume = 0;
    let v=0;
    const id=setInterval(()=>{
      v+=0.05;
      if(v>=1){v=1;clearInterval(id);} 
      audioRef.current.volume=v;
    },120);
    return ()=>clearInterval(id);
  },[soundOn,stage]);

return (
  <AnimatePresence mode="wait">

    {stage === "gate" && (
      <Gate key="gate" onEnter={() => setStage("map")} />
    )}

    {stage === "map" && (
      <OriginMap key="map" onEnterOrigin={() => setStage("video")} />
    )}

    {stage === "video" && (
      <VideoTransition key="video" onFinish={() => setStage("site")} />
    )}

    {stage === "site" && (
      <motion.div
        key="site"
        className="bg-black text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        {/* HERO */}
        <HomeHero />

        {/* SCROLL → PRODUCTS */}
        <ProductsSection />

        {/* FINAL SECTION */}
        <UnderDevelopment />

        {/* AMBIENT AUDIO */}
        <audio
          ref={audioRef}
          autoPlay={soundOn}
          loop
          src={ambient}
          className="hidden"
        />
      </motion.div>
    )}

  </AnimatePresence>
);
}
