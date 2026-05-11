import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import Tilt from 'react-parallax-tilt';
import { Video, Camera, Radio, Trophy, ArrowDown, Terminal, Send, Code, Play } from 'lucide-react';
import { ErrorBoundary } from './ErrorBoundary';
import './index.css';
import './marquee.css';
import './camera.css';
import './temp_utils.css';

const experiences = [
  {
    id: 0,
    role: "Camera Op & Live Gigs",
    company: "MINE AGH & Juwenalia",
    date: "2023 - Present",
    stack: ["Camera Operation", "Live Broadcast", "Team Sync"],
    desc: "Shot the main stage from the photo pit at Juwenalia. Also did a 2-hour continuous studio shoot for the band 'betton' (guitars, synths)—just me holding the camera, taking live cues from my buddy on OBS. Pure live energy."
  },
  {
    id: 1,
    role: "Creative Content Creator",
    company: "Centrum Mediów AGH & Personal",
    date: "2023 - Present",
    stack: ["Video Editing", "Trend Analysis", "Set Design"],
    desc: "I shoot social media content for uni events and science clubs at MINE, but I also do my own film projects just for fun. I love playing with set design, coordinating the chaos, and catching viral trends before they peak."
  },
  {
    id: 2,
    role: "CS Student & Developer",
    company: "Hackathon Winner",
    date: "2024",
    stack: ["React", "Analytical Thinking", "APIs"],
    desc: "Won a Special Recognition at a Hackathon for a 3D AI game. I coded this portfolio from scratch because I prefer creating my own style over using templates. I have the analytical brain of a dev, but the eye of a creator."
  }
];

const jobTitles = [
  "Creative Technologist",
  "Video Producer & Editor",
  "Live Ops",
  "CS Student @ AGH",
  "Digital Content Creator"
];


function MainApp() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [expIndex, setExpIndex] = useState(0);

  const rollDice = () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * jobTitles.length);
    } while (nextIndex === titleIndex);
    setTitleIndex(nextIndex);
  };

  return (
    <div className="relative w-full overflow-x-hidden" style={{ minHeight: '100svh' }}>
      <div className="bg-stardust" />

      {/* NAVBAR */}
      <nav className="fixed navbar z-50 w-full box-border mix-blend-difference">
        <div className="flex items-center gap-2 font-mono font-black uppercase text-xl text-white cursor-crosshair">
          <Terminal color="var(--color-acid-green)" size={24} />
          KATARZYNA_PISKORZ
        </div>
        <a href="mailto:kassimma@icloud.com" className="nav-link hidden md:block">
          Init_Contact()
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section relative z-10 px-6">
        <div className="absolute inset-0 pointer-events-none z-10">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [5, -5, 5] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="badge badge-pink hidden xl:flex"
            style={{ top: '14%', left: '2%' }}
            drag dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }} whileDrag={{ scale: 1.1, zIndex: 50 }}
          >
            MINE_AGH_Energy
          </motion.div>

          <motion.div
            animate={{ y: [0, 25, 0], rotate: [-10, 0, -10] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="badge badge-mint text-xl hidden xl:flex"
            style={{ bottom: '16%', right: '2%' }}
            drag dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }} whileDrag={{ scale: 1.1, zIndex: 50 }}
          >
            <Video size={20} />
            Reels_Maxxing
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0], rotate: [12, 5, 12] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
            className="badge badge-yellow hidden xl:flex"
            style={{ top: '14%', right: '2%' }}
            drag dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }} whileDrag={{ scale: 1.1, zIndex: 50 }}
          >
            <Radio size={20} />
            Live_Ops_OBS
          </motion.div>

          <motion.div
            animate={{ y: [0, 40, 0], rotate: [12, 18, 12] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1.5 }}
            className="badge badge-dark hidden xl:flex"
            style={{ bottom: '16%', left: '2%' }}
            drag dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }} whileDrag={{ scale: 1.1, zIndex: 50 }}
          >
            Hackathon_Winner
          </motion.div>
        </div>

        <div className="container relative z-20 flex flex-col items-center pt-12">
          <h1 className="hero-title" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', textShadow: '4px 4px 0px var(--color-void-black)' }}>
            Katarzyna <br />
            <span style={{ color: 'var(--color-acid-green)', textShadow: '4px 4px 0px var(--color-acid-pink)' }}>Piskorz</span>
          </h1>

          <div className="font-mono font-black uppercase tracking-widest mb-12 px-6 py-2 shadow-lg text-center"
            style={{ backgroundColor: 'var(--color-void-black)', color: 'var(--color-mint-green)', border: '4px solid var(--color-mint-green)', fontSize: 'clamp(0.8rem, 2vw, 1.2rem)' }}>
            Content Creation // Live Ops // Tech
          </div>

          <a href="#about" className="brutalist-btn">
            Explore Profile_
          </a>
        </div>

        <div className="absolute z-0 pointer-events-none w-full" style={{ top: '80%', left: '-10%', width: '120%', transform: 'rotate(3deg)', opacity: 0.4 }}>
          <div className="marquee-wrapper">
            <div className="marquee-content">
              <span className="marquee-text">FILM • MODERATE • STREAM • CODE • FILM • MODERATE • STREAM • CODE • FILM • MODERATE • STREAM • CODE • FILM • MODERATE • STREAM • CODE • FILM • MODERATE • STREAM • CODE • FILM • MODERATE • STREAM • CODE •</span>
            </div>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute flex flex-col items-center gap-2 font-mono text-sm uppercase tracking-widest z-20"
          style={{ bottom: '2rem', color: 'rgba(255,255,255,0.7)' }}
        >
          <span style={{ backgroundColor: 'var(--color-dark-violet)', padding: '4px 12px', border: '1px solid #333' }}>Scroll to decrypt</span>
          <ArrowDown size={20} color="var(--color-acid-green)" />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <motion.section
        id="about"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        className="relative z-20 container py-32 flex flex-col gap-12"
        style={{ padding: '96px 24px' }}
      >


        <div className="w-full mx-auto mt-8" style={{ borderLeft: '8px solid var(--color-acid-pink)', paddingLeft: '32px', maxWidth: '1000px' }}>
          <h2 className="font-mono font-black uppercase text-xl mb-4 tracking-widest" style={{ color: 'var(--color-acid-green)' }}>// Player Profile</h2>
          <p className="font-black leading-tight mb-8" style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)' }}>
            I mix deep tech knowledge with viral video production and my own aesthetic.          </p>
          <div className="font-mono text-lg text-gray-300 space-y-6 flex flex-col gap-6">
            <p>
              I’m an analytical CS student, which means I know how the backend works. I actually coded this whole site from scratch because I prefer pulling inspiration from the internet and making it my own, rather than copying generic templates. But my real playground? Creative media.            </p>
            <p className="p-4 md:p-6 font-bold break-words w-full" style={{ backgroundColor: 'var(--color-acid-pink)', color: 'var(--color-chalk-white)', boxShadow: '6px 6px 0px var(--color-acid-green)' }}>
              "Whether I'm writing logic for an award-winning hackathon AI, playing around with set design for a fun short film, or holding a camera for a 2-hour live band stream—I thrive on creative energy."            </p>
            <p>
              I genuinely enjoy content creation. I get how internet trends work, I know how to answer online demand, and I want to put that aesthetic, creative vibe into real projects. I'm looking for a space where I can just make cool stuff.            </p>
          </div>
        </div>
      </motion.section>

      {/* TICKER */}
      <div className="relative z-30 py-6 border-y" style={{ backgroundColor: 'var(--color-acid-green)', borderTop: '6px solid var(--color-void-black)', borderBottom: '6px solid var(--color-void-black)', transform: 'rotate(-1deg)', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div className="flex items-center font-black uppercase tracking-tighter marquee-content" style={{ color: 'var(--color-void-black)', fontSize: 'clamp(2.25rem, 5vw, 3rem)' }}>
          <span style={{ margin: '0 48px' }}>MINE AGH</span> •
          <span style={{ margin: '0 48px' }}>OBS STUDIO</span> •
          <span style={{ margin: '0 48px' }}>HACKATHON WINNER</span> •
          <span style={{ margin: '0 48px' }}>CS STUDENT</span> •
          <span style={{ margin: '0 48px' }}>MINE AGH</span> •
          <span style={{ margin: '0 48px' }}>OBS STUDIO</span> •
          <span style={{ margin: '0 48px' }}>HACKATHON WINNER</span> •
          <span style={{ margin: '0 48px' }}>CS STUDENT</span> •
          <span style={{ margin: '0 48px' }}>MINE AGH</span> •
          <span style={{ margin: '0 48px' }}>OBS STUDIO</span> •
          <span style={{ margin: '0 48px' }}>HACKATHON WINNER</span> •
          <span style={{ margin: '0 48px' }}>CS STUDENT</span> •
          <span style={{ margin: '0 48px' }}>MINE AGH</span> •
          <span style={{ margin: '0 48px' }}>OBS STUDIO</span> •
          <span style={{ margin: '0 48px' }}>HACKATHON WINNER</span> •
          <span style={{ margin: '0 48px' }}>CS STUDENT</span> •
        </div>
      </div>

      {/* THE MINE (CAMERA VIEWFINDER) */}
      <section id="mine-experience" className="relative z-20 py-32 container" style={{ padding: '128px 24px' }}>
        <div style={{ marginBottom: '64px' }}>
          <h2 className="font-mono font-black uppercase text-xl mb-4 tracking-widest" style={{ color: 'var(--color-mint-green)' }}>// The MINE</h2>
          <h3 className="font-black uppercase tracking-tighter drop-shadow-brutal" style={{ fontSize: 'clamp(3rem, 7vw, 4.5rem)' }}>
            Director's <span style={{ color: 'var(--color-acid-pink)' }}>Monitor</span>
          </h3>
          <p className="font-mono mt-4 text-lg" style={{ color: '#aaa' }}>Select an input source to view the production feed.</p>
        </div>

        <div className="camera-wrapper">
          {/* SPINNING REELS */}
          <div className="camera-reels">
            <div className="camera-reel">
              <div className="camera-reel-spoke"></div>
            </div>
            <div className="camera-reel" style={{ animationDelay: '-2s' }}>
              <div className="camera-reel-spoke"></div>
            </div>
          </div>

          <div className="camera-body">
            <div className="camera-top-details hidden md:flex">
              <div className="font-mono text-xl" style={{ color: 'var(--color-mint-green)' }}>REC_SYS_ACTIVE</div>
              <div className="camera-flash"></div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
              {/* CAMERA BUTTONS */}
              <div className="flex flex-col gap-4 w-full md:w-1/3">
                {experiences.map((exp, index) => (
                  <button
                    key={exp.id}
                    onClick={() => setExpIndex(index)}
                    className={`cam-btn ${expIndex === index ? 'active' : ''}`}
                  >
                    <span>CH_0{index + 1}</span>
                    <span style={{ fontSize: '0.8rem' }}>{exp.company}</span>
                  </button>
                ))}
              </div>

              {/* VIEWFINDER MONITOR */}
              <div className="viewfinder-container w-full md:w-2/3">
                <div className="viewfinder-noise"></div>
                <div className="viewfinder-scanline"></div>
                <div className="viewfinder-crosshair"></div>
                <div className="viewfinder-overlay"></div>

                <div className="viewfinder-content">
                  <div className="flex justify-between items-center mb-8">
                    <div className="rec-indicator">
                      <div className="rec-dot"></div>
                      REC
                    </div>
                    <div className="font-mono font-bold" style={{ color: 'var(--color-mint-green)', backgroundColor: 'var(--color-void-black)', padding: '4px 8px' }}>
                      {experiences[expIndex].date}
                    </div>
                  </div>

                  <motion.div
                    key={expIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex-1 flex flex-col justify-center"
                  >
                    <h3 className="font-black uppercase tracking-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-acid-green)', textShadow: '4px 4px 0px var(--color-void-black)' }}>
                      {experiences[expIndex].role}
                    </h3>
                    <p className="font-mono text-lg leading-relaxed mb-8" style={{ color: 'var(--color-chalk-white)', backgroundColor: 'rgba(0,0,0,0.8)', padding: '16px', borderLeft: '4px solid var(--color-acid-pink)' }}>
                      {experiences[expIndex].desc}
                    </p>

                    <div className="flex flex-wrap gap-3 mt-auto">
                      {experiences[expIndex].stack.map((tech) => (
                        <span key={tech} className="font-black font-mono text-sm px-3 py-1 uppercase tracking-wider" style={{ backgroundColor: 'var(--color-void-black)', color: 'var(--color-mint-green)', border: '2px solid var(--color-mint-green)' }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* MASSIVE LENS ON THE BOTTOM RIGHT */}
            <div className="camera-lens hidden md:block"></div>
          </div>
        </div>
      </section>

      {/* SKILLS ARSENAL */}
      <section className="relative z-20 py-24 border-t-8 w-full" style={{ backgroundColor: 'var(--color-void-black)', borderTopColor: 'var(--color-acid-pink)' }}>
        <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
          <div style={{ marginBottom: '48px' }}>
            <h2 className="font-mono font-black uppercase text-lg md:text-xl mb-4 tracking-widest" style={{ color: 'var(--color-acid-green)' }}>// Skill Tree</h2>
            <h3 className="font-black uppercase tracking-tighter break-words" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              Core <span style={{ color: 'var(--color-mint-green)' }}>Arsenal</span>
            </h3>
          </div>

          <div className="arsenal-grid w-full">
            <div className="w-full box-border">
              <div className="arsenal-card w-full box-border">
                <div>
                  <Camera className="w-10 h-10 md:w-12 md:h-12 mb-6" color="var(--color-acid-green)" />
                  <h3 className="text-xl md:text-2xl font-black mb-4 uppercase break-words">Content & Set Design</h3>
                  
                  <ul className="font-mono text-sm md:text-base mb-6 space-y-3" style={{ color: '#aaa', listStyleType: 'none', padding: 0 }}>
                    <li><span style={{color: 'var(--color-acid-green)'}}>{'>'}</span> Directing & shooting high-engagement aesthetic reels.</li>
                    <li><span style={{color: 'var(--color-acid-green)'}}>{'>'}</span> Hands-on scenography and creative set styling.</li>
                    <li><span style={{color: 'var(--color-acid-green)'}}>{'>'}</span> Trend forecasting & delivering what the internet wants.</li>
                  </ul>

                </div>
                <div className="flex gap-2 font-mono font-bold text-xs flex-wrap w-full mt-auto">
                  <span className="px-2 py-1" style={{ backgroundColor: 'var(--color-acid-green)', color: 'var(--color-void-black)' }}>VIDEO EDITING</span>
                  <span className="px-2 py-1" style={{ backgroundColor: 'var(--color-acid-green)', color: 'var(--color-void-black)' }}>CREATIVE DIR.</span>
                </div>
              </div>
            </div>

            <div className="w-full box-border">
              <div className="arsenal-card w-full box-border">
                <div>
                  <Radio className="w-10 h-10 md:w-12 md:h-12 mb-6" color="var(--color-acid-pink)" />
                  <h3 className="text-xl md:text-2xl font-black mb-4 uppercase break-words">Live Gigs & Camera</h3>
                  
                  <ul className="font-mono text-sm md:text-base mb-6 space-y-3" style={{ color: '#aaa', listStyleType: 'none', padding: 0 }}>
                    <li><span style={{color: 'var(--color-acid-pink)'}}>{'>'}</span> Main stage camera operation from the Juwenalia pit.</li>
                    <li><span style={{color: 'var(--color-acid-pink)'}}>{'>'}</span> 2h continuous live studio tracking for bands.</li>
                    <li><span style={{color: 'var(--color-acid-pink)'}}>{'>'}</span> Seamless real-time sync with OBS directors under pressure.</li>
                  </ul>

                </div>
                <div className="flex gap-2 font-mono font-bold text-xs flex-wrap w-full mt-auto">
                  <span className="px-2 py-1" style={{ backgroundColor: 'var(--color-acid-pink)', color: 'white' }}>OBS STUDIO</span>
                  <span className="px-2 py-1" style={{ backgroundColor: 'var(--color-acid-pink)', color: 'white' }}>LIVE BROADCAST</span>
                </div>
              </div>
            </div>

            <div className="w-full box-border">
              <div className="arsenal-card w-full box-border">
                <div>
                  <Code className="w-10 h-10 md:w-12 md:h-12 mb-6" color="var(--color-mint-green)" />
                  <h3 className="text-xl md:text-2xl font-black mb-4 uppercase break-words">The "IT" Stuff</h3>
                  
                  <ul className="font-mono text-sm md:text-base mb-6 space-y-3" style={{ color: '#aaa', listStyleType: 'none', padding: 0 }}>
                    <li><span style={{color: 'var(--color-mint-green)'}}>{'>'}</span> Building custom web apps (React, Tailwind, APIs).</li>
                    <li><span style={{color: 'var(--color-mint-green)'}}>{'>'}</span> Analytical problem solving & working with data.</li>
                    <li><span style={{color: 'var(--color-mint-green)'}}>{'>'}</span> Translating pure dev-speak into creative vision.</li>
                  </ul>

                </div>
                <div className="flex gap-2 font-mono font-bold text-xs flex-wrap w-full mt-auto">
                  <span className="px-2 py-1" style={{ backgroundColor: 'var(--color-mint-green)', color: 'var(--color-void-black)' }}>REACT / WEB</span>
                  <span className="px-2 py-1" style={{ backgroundColor: 'var(--color-mint-green)', color: 'var(--color-void-black)' }}>PYTHON / APIS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative z-30 border-t-8 flex flex-col items-center justify-center text-center px-4 overflow-hidden"
        style={{ backgroundColor: 'var(--color-cyber-purple)', borderTopColor: 'var(--color-acid-green)', padding: '128px 24px' }}>
        <h2 className="font-black uppercase mb-12 tracking-tighter leading-tight drop-shadow-brutal" style={{ fontSize: 'clamp(3rem, 5vw, 4rem)' }}>
          Let's build <br /> <span style={{ color: 'var(--color-acid-green)' }}>the community.</span>
        </h2>

        <div>
          <a href="mailto:kassimma@icloud.com" className="font-black uppercase flex items-center gap-4 transition-all"
            style={{ backgroundColor: 'var(--color-void-black)', color: 'white', border: '6px solid var(--color-mint-green)', padding: '20px 48px', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', boxShadow: '12px 12px 0px var(--color-void-black)', textDecoration: 'none' }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'translate(4px, 4px)'; e.currentTarget.style.boxShadow = '4px 4px 0px var(--color-void-black)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '12px 12px 0px var(--color-void-black)'; }}>
            <Send size={32} color="var(--color-mint-green)" className="hidden md:block" />
            INITIATE_CONTACT
          </a>
        </div>
      </section>

      {/* FOOTER / CONTACT INFO */}
      <footer className="relative z-40 border-t-8" style={{ backgroundColor: 'var(--color-dark-violet)', borderTopColor: 'white' }}>
        <div className="container py-24 flex flex-col xl:flex-row justify-between items-start gap-32">

          <div className="flex flex-col gap-12 w-full xl:w-1/2">
            <div className="flex flex-col">
              <h3 className="font-black uppercase tracking-tighter" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--color-acid-green)', textShadow: '4px 4px 0px var(--color-acid-pink)', lineHeight: 1.2, marginBottom: '40px' }}>
                Katarzyna <br />Piskorz
              </h3>
              <div className="font-mono font-black uppercase p-4 shadow-lg w-fit"
                style={{ backgroundColor: 'white', color: 'var(--color-void-black)', border: '6px solid var(--color-void-black)', boxShadow: '8px 8px 0px var(--color-mint-green)', fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}>
                Creative Technologist <br />
                Live Ops & Content Creator
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-6 font-mono text-lg font-bold">
              <span className="flex items-center gap-4"><div style={{ width: '16px', height: '16px', backgroundColor: 'var(--color-acid-green)', border: '2px solid black', flexShrink: 0 }}></div> Kraków, Poland</span>
              <a href="mailto:kassimma@icloud.com" className="flex items-center gap-4" style={{ color: 'white', textDecoration: 'none' }}><div style={{ width: '16px', height: '16px', backgroundColor: 'var(--color-mint-green)', border: '2px solid black', flexShrink: 0 }}></div> kassimma@icloud.com</a>
              <span className="flex items-center gap-4"><div style={{ width: '16px', height: '16px', backgroundColor: 'var(--color-acid-pink)', border: '2px solid black', flexShrink: 0 }}></div> +48 608 148 287</span>
            </div>
          </div>

          <div className="flex flex-col items-start xl:items-end gap-8 w-full xl:w-1/2">
            <div className="flex flex-col items-start xl:items-end w-full">
              <h4 className="font-black uppercase pb-2 mb-4" style={{ fontSize: '2rem', borderBottom: '6px solid white' }}>
                Connect_
              </h4>
            </div>
            <div className="flex flex-col gap-4 w-full xl:w-3/4 max-w-md">
              <a href="https://www.linkedin.com/in/katarzyna-piskorz-2222093b8/?isSelfProfile=true" className="font-black uppercase px-6 py-4 flex justify-between items-center gap-4 transition-all w-full"
                style={{ backgroundColor: 'white', color: 'black', fontSize: '1.25rem', border: '4px solid black', boxShadow: '6px 6px 0px var(--color-cyber-purple)', textDecoration: 'none' }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translate(4px, 4px)'; e.currentTarget.style.boxShadow = 'none'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '6px 6px 0px var(--color-cyber-purple)'; }}>
                <span>LinkedIn</span>
                <span className="text-xl font-bold">↗</span>
              </a>
              <a href="https://github.com/kassimma" className="font-black uppercase px-6 py-4 flex justify-between items-center gap-4 transition-all w-full"
                style={{ backgroundColor: 'var(--color-acid-green)', color: 'black', fontSize: '1.25rem', border: '4px solid black', boxShadow: '6px 6px 0px var(--color-acid-pink)', textDecoration: 'none' }}
                onMouseOver={(e) => { e.currentTarget.style.transform = 'translate(4px, 4px)'; e.currentTarget.style.boxShadow = 'none'; }}
                onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '6px 6px 0px var(--color-acid-pink)'; }}>
                <span>GitHub</span>
                <span className="text-xl font-bold">↗</span>
              </a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}