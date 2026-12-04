import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import {
  FiArrowUpRight,
  FiMenu,
  FiX,
  FiCode,
  FiServer,
  FiZap,
  FiLayers,
} from "react-icons/fi";
import { FaDiscord } from "react-icons/fa";
import { SiMinecraft } from "react-icons/si";
import "./App.css";

const DISCORD_URL = "https://discord.com/users/1508009721758486649";

const nav = ["Home", "About", "Expertise", "Projects", "Services", "Contact"];

const projects = [
  {
    id: "01",
    name: "DRIFTMC",
    type: "Minecraft Server",
    desc: "A multiplayer world built around engaging gameplay, thoughtful systems and a polished player experience.",
    tags: ["Minecraft", "Server Design", "Configuration"],
    tone: "mint",
    mark: "D",
  },
  {
    id: "02",
    name: "CLOUDMC",
    type: "Minecraft Network",
    desc: "A network project focused on community, multiplayer gameplay and reliable server management.",
    tags: ["Paper", "Network", "Management"],
    tone: "blue",
    mark: "C",
  },
  {
    id: "03",
    name: "APEX",
    type: "Discord Bot",
    desc: "A feature-rich community bot built around moderation, automation and server management.",
    tags: ["Python", "discord.py", "Automation"],
    tone: "violet",
    mark: "A",
  },
];

const skills: {
  icon: ReactNode;
  title: string;
  desc: string;
  items: string[];
}[] = [
  {
    icon: <SiMinecraft />,
    title: "Minecraft Development",
    desc: "Building and configuring reliable, engaging Minecraft server experiences.",
    items: [
      "Paper · Spigot · Purpur",
      "Plugin configuration",
      "Skript development",
      "Server optimization",
    ],
  },
  {
    icon: <FaDiscord />,
    title: "Discord Development",
    desc: "Creating useful tools and well-structured communities around your server.",
    items: [
      "Discord bot development",
      "Python · JavaScript",
      "Server setup",
      "Bot configuration",
    ],
  },
  {
    icon: <FiServer />,
    title: "Server Management",
    desc: "Keeping infrastructure organized, maintainable and ready to scale.",
    items: [
      "Server setup",
      "Hosting management",
      "Performance tuning",
      "Clean configuration",
    ],
  },
];

const services: {
  icon: ReactNode;
  title: string;
  desc: string;
}[] = [
  {
    icon: <SiMinecraft />,
    title: "Minecraft Server Development",
    desc: "Custom server systems and polished gameplay experiences.",
  },
  {
    icon: <FiServer />,
    title: "Minecraft Server Setup",
    desc: "A clean, organized foundation with the right configuration.",
  },
  {
    icon: <FiLayers />,
    title: "Plugin Configuration",
    desc: "Carefully configured plugins that work together smoothly.",
  },
  {
    icon: <FiZap />,
    title: "Server Optimization",
    desc: "Performance-focused configuration and practical tuning.",
  },
  {
    icon: <FaDiscord />,
    title: "Discord Bot Development",
    desc: "Purpose-built bots for moderation, automation and utility.",
  },
  {
    icon: <FiCode />,
    title: "Discord Server Setup",
    desc: "Structured channels, roles and a professional community layout.",
  },
];

function Voxel({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} roughness={0.86} />
    </mesh>
  );
}

function World() {
  const group = useRef<THREE.Group>(null);

  const blocks = useMemo(() => {
    const arr: {
      p: [number, number, number];
      c: string;
      s: number;
    }[] = [];

    const palette = [
      "#657b65",
      "#84956e",
      "#465a50",
      "#6f7788",
      "#4a5265",
      "#8b78b9",
    ];

    for (let x = -5; x <= 5; x++) {
      for (let z = -3; z <= 2; z++) {
        const h = Math.max(
          0,
          Math.round(
            1.3 +
              Math.sin(x * 0.7) * 0.7 +
              Math.cos(z * 0.9) * 0.55
          )
        );

        for (let y = 0; y < h; y++) {
          arr.push({
            p: [x * 0.92, y - 1.1, z * 0.92],
            c:
              y === h - 1
                ? "#718d70"
                : palette[(x * x + z * z + y) % palette.length],
            s: 0.92,
          });
        }
      }
    }

    const extraBlocks: [number, number, number][] = [
      [-3, 2, -1],
      [3, 2, -1],
      [0, 2, -2],
      [4, 1, 1],
      [-4, 1, 1],
    ];

    extraBlocks.forEach(([x, y, z], i) => {
      arr.push({
        p: [x, y, z],
        c: ["#8b5cf6", "#00a6bd", "#7c8e78"][i % 3],
        s: 0.72,
      });
    });

    return arr;
  }, []);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        state.pointer.x * 0.13,
        2,
        delta
      );

      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        -state.pointer.y * 0.055,
        2,
        delta
      );
    }
  });

  return (
    <group ref={group} position={[0, -0.45, 0]}>
      {blocks.map((b, i) => (
        <Voxel key={i} position={b.p} color={b.c} scale={b.s} />
      ))}

      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.4}>
        <Voxel
          position={[-3.9, 2.8, 0.2]}
          color="#8b5cf6"
          scale={0.8}
        />
      </Float>

      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.55}>
        <Voxel
          position={[3.7, 3, 0.4]}
          color="#00b9d5"
          scale={0.62}
        />
      </Float>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.7, 0]}
        receiveShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#090b13" roughness={1} />
      </mesh>
    </group>
  );
}

function HeroScene() {
  return (
    <div className="scene-wrap">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [8, 7, 11], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        fallback={
          <div className="scene-fallback">
            3D WORLD · EXPLORE BELOW
          </div>
        }
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.05} />

          <directionalLight
            position={[5, 9, 5]}
            intensity={2.2}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />

          <pointLight
            position={[-5, 3, 3]}
            color="#8b5cf6"
            intensity={24}
          />

          <pointLight
            position={[4, 2, -4]}
            color="#00d4ff"
            intensity={15}
          />

          <Stars
            radius={35}
            depth={18}
            count={700}
            factor={1.5}
            fade
            speed={0.4}
          />

          <World />
        </Suspense>
      </Canvas>

      <div className="scene-label">
        <span className="pulse-dot" />
        INTERACTIVE VOXEL WORLD
        <span>01 / 06</span>
      </div>
    </div>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const reduce =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ??
    false;

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1250);
    return () => window.clearTimeout(timer);
  }, []);

  const go = (id: string) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

    setMenu(false);
  };

  return (
    <div className="site-shell">
      {!loaded && (
        <div className="loader">
          <div className="loader-mark">
            S<span>.</span>
          </div>
          <div className="loader-name">SCARDEV</div>
          <div className="loader-line">
            <i />
          </div>
          <small>CRAFTING DIGITAL WORLDS</small>
        </div>
      )}

      <header className="topbar">
        <a
          className="brand"
          href="#home"
          onClick={() => go("home")}
        >
          <span className="brand-icon">
            S<span>.</span>
          </span>
          <span>
            SCARDEV
            <small>INDEPENDENT DEVELOPER</small>
          </span>
        </a>

        <nav className={menu ? "nav-open" : ""}>
          {nav.map((n, i) => (
            <a
              key={n}
              href={`#${n.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                go(n);
              }}
            >
              <span>0{i + 1}</span>
              {n}
            </a>
          ))}
        </nav>

        <a
          className="nav-discord"
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaDiscord />
          <span>LET'S TALK</span>
          <FiArrowUpRight />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          {menu ? <FiX /> : <FiMenu />}
        </button>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse-dot" />
              AVAILABLE FOR SELECT PROJECTS
            </div>

            <p className="hero-kicker">
              INDEPENDENT CREATOR <b>·</b> INDIA
            </p>

            <h1>
              Hey, I'm
              <br />
              <span>ScarDev.</span>
            </h1>

            <div className="hero-role">
              MINECRAFT SERVER DEVELOPER <i /> DISCORD DEVELOPER
            </div>

            <p className="hero-desc">
              Building powerful Minecraft experiences and digital solutions —
              with a focus on performance, detail and the people who use them.
            </p>

            <div className="hero-actions">
              <button
                className="btn btn-primary"
                onClick={() => go("projects")}
              >
                EXPLORE MY WORK <FiArrowUpRight />
              </button>

              <a
                className="btn btn-ghost"
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                CONTACT ME <FiArrowUpRight />
              </a>
            </div>

            <div className="hero-foot">
              <span>SCROLL TO EXPLORE</span>
              <div className="scroll-line" />
            </div>
          </div>

          <HeroScene />

          <div className="hero-index">
            01 <span>—</span> 06
          </div>
        </section>

        <section className="intro-strip">
          <span>CRAFTING DIGITAL WORLDS.</span>
          <div />
          <span>MINECRAFT · DISCORD · DEVELOPMENT</span>
        </section>

        <section className="section about-section" id="about">
          <div className="section-head">
            <span className="eyebrow">
              01 / THE PERSON BEHIND THE PIXELS
            </span>
            <span className="section-count">ABOUT ME</span>
          </div>

          <div className="about-grid">
            <div>
              <h2 className="display-title">
                BEHIND THE
                <br />
                <em>DEVELOPER.</em>
              </h2>

              <div className="about-stamp">
                <span>S</span>
                <small>
                  CREATIVE
                  <br />
                  MINDSET
                </small>
              </div>
            </div>

            <div className="about-text">
              <p className="lead">
                Hey! I'm ScarDev — a passionate Minecraft Server Developer who
                loves creating powerful and engaging gaming experiences.
              </p>

              <p>
                I specialize in Minecraft server development, server
                configuration, plugin management, optimization, and Discord
                development. My goal is to transform creative ideas into
                professional, reliable, and memorable digital experiences.
              </p>

              <div className="about-meta">
                <div>
                  <b>01</b>
                  <span>
                    PLAYER-FOCUSED
                    <br />
                    EXPERIENCES
                  </span>
                </div>

                <div>
                  <b>02</b>
                  <span>
                    DETAIL-DRIVEN
                    <br />
                    DEVELOPMENT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="section-head">
            <span className="eyebrow">
              02 / WHAT I BRING TO THE TABLE
            </span>
            <span className="section-count">EXPERTISE</span>
          </div>

          <div className="title-row">
            <h2 className="display-title">
              MY <em>EXPERTISE.</em>
            </h2>
            <p>
              Tools, systems and skills
              <br />
              behind every build.
            </p>
          </div>

          <div className="skill-grid">
            {skills.map((s, i) => (
              <article className="skill-card" key={s.title}>
                <div className="card-top">
                  <span className="skill-icon">{s.icon}</span>
                  <span>0{i + 1}</span>
                </div>

                <h3>{s.title}</h3>
                <p>{s.desc}</p>

                <ul>
                  {s.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>

                <div className="card-orb" />
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-head">
            <span className="eyebrow">
              03 / SELECTED BUILDS & EXPERIMENTS
            </span>
            <span className="section-count">PROJECTS</span>
          </div>

          <div className="title-row">
            <h2 className="display-title">
              MADE IN
              <br />
              <em>MY WORLD.</em>
            </h2>
            <p>
              A selection of projects
              <br />
              I've worked on.
            </p>
          </div>

          <div className="project-list">
            {projects.map((p, i) => (
              <article
                className={`project-card ${p.tone}`}
                key={p.id}
              >
                <div className="project-visual">
                  <div className="project-gridlines" />
                  <div className="project-symbol">{p.mark}</div>
                  <div className="project-orbit orbit-one" />
                  <div className="project-orbit orbit-two" />
                  <span className="visual-caption">
                    SCARDEV / PROJECT {p.id}
                  </span>
                </div>

                <div className="project-info">
                  <div className="project-meta">
                    <span>{p.type}</span>
                    <span>0{i + 1} / 03</span>
                  </div>

                  <h3>
                    {p.name}
                    <sup>↗</sup>
                  </h3>

                  <p>{p.desc}</p>

                  <div className="tag-row">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                  <span className="project-note">
                    PROJECT DETAILS AVAILABLE ON REQUEST
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-head">
            <span className="eyebrow">04 / FROM IDEA TO ONLINE</span>
            <span className="section-count">SERVICES</span>
          </div>

          <div className="title-row">
            <h2 className="display-title">
              WHAT I CAN
              <br />
              <em>BUILD FOR YOU.</em>
            </h2>

            <p>
              Practical development.
              <br />
              Purposeful outcomes.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service, i) => (
              <div className="service-item" key={service.title}>
                <span className="service-icon">{service.icon}</span>

                <div>
                  <small>SERVICE / 0{i + 1}</small>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>

                <FiArrowUpRight className="service-arrow" />
              </div>
            ))}
          </div>
        </section>

        <section className="approach-band">
          <div className="approach-inner">
            <span className="eyebrow">05 / MY APPROACH</span>

            <h2>
              BUILT WITH PASSION.
              <br />
              <em>DESIGNED WITH PURPOSE.</em>
            </h2>

            <div className="principles">
              {[
                "Performance First",
                "Clean Configuration",
                "Reliable Systems",
                "Creative Development",
                "Professional Quality",
              ].map((x, i) => (
                <div key={x}>
                  <b>0{i + 1}</b>
                  <span>{x}</span>
                  <FiArrowUpRight />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-head">
            <span className="eyebrow">
              06 / HAVE SOMETHING IN MIND?
            </span>
            <span className="section-count">CONTACT</span>
          </div>

          <div className="contact-box">
            <div className="contact-glow" />

            <span className="eyebrow">YOUR NEXT IDEA STARTS HERE</span>

            <h2>
              LET'S BUILD
              <br />
              <em>SOMETHING AMAZING.</em>
            </h2>

            <p>
              Have an idea or project in mind? Let's connect and turn it into
              something extraordinary.
            </p>

            <a
              className="discord-card"
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="discord-icon">
                <FaDiscord />
              </span>

              <span>
                <small>PRIMARY CONTACT</small>
                <b>Connect with ScarDev</b>
                <em>Open my Discord profile</em>
              </span>

              <span className="discord-arrow">
                <FiArrowUpRight />
              </span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <a
            className="brand"
            href="#home"
            onClick={() => go("home")}
          >
            <span className="brand-icon">
              S<span>.</span>
            </span>

            <span>
              SCARDEV
              <small>CRAFTING DIGITAL WORLDS.
            </small>
          </span>
          </a>

          <p>
            Minecraft Server Developer
            <br />
            & Discord Developer.
          </p>

          <a
            className="footer-discord"
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaDiscord />
            FIND ME ON DISCORD
            <FiArrowUpRight />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SCARDEV. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED & BUILT WITH PURPOSE.</span>
          <button onClick={() => go("home")}>
            BACK TO TOP ↑
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
