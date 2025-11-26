export function getLandingPageHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Express TS Boilerplate | Production-Ready API Starter</title>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        :root {
            --bg-primary: #0a0a0f;
            --bg-secondary: #12121a;
            --bg-card: #1a1a24;
            --text-primary: #e4e4e7;
            --text-secondary: #a1a1aa;
            --accent: #22c55e;
            --accent-glow: rgba(34, 197, 94, 0.3);
            --border: #27272a;
        }
        
        body {
            font-family: 'Inter', sans-serif;
            background: var(--bg-primary);
            color: var(--text-primary);
            min-height: 100vh;
            overflow-x: hidden;
        }
        
        .mono { font-family: 'JetBrains Mono', monospace; }
        
        .gradient-text {
            background: linear-gradient(135deg, #22c55e 0%, #14b8a6 50%, #0ea5e9 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .glow-border {
            border: 1px solid var(--border);
            box-shadow: 0 0 20px var(--accent-glow), inset 0 0 20px rgba(34, 197, 94, 0.05);
        }
        
        nav {
            position: fixed;
            top: 0;
            width: 100%;
            padding: 1rem 2rem;
            background: rgba(10, 10, 15, 0.8);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--border);
            z-index: 100;
        }
        
        .nav-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            text-decoration: none;
        }
        
        .logo-icon {
            width: 36px;
            height: 36px;
            background: linear-gradient(135deg, #22c55e, #14b8a6);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 1.1rem;
            color: #0a0a0f;
        }
        
        .logo-text {
            font-weight: 700;
            font-size: 1.25rem;
            color: var(--text-primary);
        }
        
        .nav-links {
            display: flex;
            gap: 2rem;
            align-items: center;
        }
        
        .nav-links a {
            color: var(--text-secondary);
            text-decoration: none;
            font-size: 0.9rem;
            transition: color 0.2s;
        }
        
        .nav-links a:hover { color: var(--accent); }
        
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 6rem 2rem 4rem;
            position: relative;
        }
        
        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
            pointer-events: none;
        }
        
        .hero-content {
            max-width: 900px;
            text-align: center;
            position: relative;
            z-index: 1;
        }
        
        .badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1rem;
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 100px;
            font-size: 0.85rem;
            color: var(--text-secondary);
            margin-bottom: 2rem;
        }
        
        .badge-dot {
            width: 8px;
            height: 8px;
            background: var(--accent);
            border-radius: 50%;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }
        
        h1 {
            font-size: clamp(2.5rem, 6vw, 4rem);
            font-weight: 700;
            line-height: 1.1;
            margin-bottom: 1.5rem;
        }
        
        .hero p {
            font-size: 1.25rem;
            color: var(--text-secondary);
            max-width: 600px;
            margin: 0 auto 2.5rem;
            line-height: 1.7;
        }
        
        .cta-group {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .btn {
            padding: 0.875rem 1.75rem;
            border-radius: 8px;
            font-weight: 600;
            font-size: 0.95rem;
            text-decoration: none;
            transition: all 0.2s;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .btn-primary {
            background: var(--accent);
            color: #0a0a0f;
        }
        
        .btn-primary:hover {
            background: #16a34a;
            transform: translateY(-2px);
        }
        
        .btn-secondary {
            background: var(--bg-card);
            color: var(--text-primary);
            border: 1px solid var(--border);
        }
        
        .btn-secondary:hover {
            border-color: var(--accent);
            background: var(--bg-secondary);
        }
        
        .status-card {
            margin-top: 3rem;
            padding: 1.5rem 2rem;
            background: var(--bg-card);
            border-radius: 12px;
            display: inline-flex;
            align-items: center;
            gap: 1rem;
        }
        
        .status-indicator {
            width: 12px;
            height: 12px;
            background: var(--accent);
            border-radius: 50%;
            box-shadow: 0 0 12px var(--accent);
        }
        
        .features {
            padding: 6rem 2rem;
            background: var(--bg-secondary);
        }
        
        .features-grid {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
        }
        
        .feature-card {
            padding: 2rem;
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 12px;
            transition: all 0.3s;
        }
        
        .feature-card:hover {
            border-color: var(--accent);
            transform: translateY(-4px);
        }
        
        .feature-icon {
            width: 48px;
            height: 48px;
            background: linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(20, 184, 166, 0.2));
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1.25rem;
            font-size: 1.5rem;
        }
        
        .feature-card h3 {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
        }
        
        .feature-card p {
            color: var(--text-secondary);
            font-size: 0.95rem;
            line-height: 1.6;
        }
        
        .tech-stack {
            padding: 5rem 2rem;
            text-align: center;
        }
        
        .tech-stack h2 {
            font-size: 1.75rem;
            margin-bottom: 3rem;
        }
        
        .tech-grid {
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1rem;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .tech-badge {
            padding: 0.75rem 1.25rem;
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 8px;
            font-size: 0.9rem;
            color: var(--text-secondary);
            transition: all 0.2s;
        }
        
        .tech-badge:hover {
            border-color: var(--accent);
            color: var(--text-primary);
        }
        
        .team {
            padding: 5rem 2rem;
            background: var(--bg-secondary);
        }
        
        .team h2 {
            text-align: center;
            font-size: 1.75rem;
            margin-bottom: 3rem;
        }
        
        .team-grid {
            max-width: 900px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
        }
        
        .team-card {
            padding: 2rem;
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 12px;
            text-align: center;
            transition: all 0.3s;
        }
        
        .team-card:hover {
            border-color: var(--accent);
            transform: translateY(-4px);
        }
        
        .avatar {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #22c55e, #14b8a6);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            font-weight: 700;
            color: #0a0a0f;
            margin: 0 auto 1.25rem;
        }
        
        .team-card h3 {
            font-size: 1.1rem;
            margin-bottom: 0.25rem;
        }
        
        .team-card .role {
            color: var(--accent);
            font-size: 0.85rem;
            margin-bottom: 1rem;
        }
        
        .team-card a {
            color: var(--text-secondary);
            text-decoration: none;
            font-size: 0.9rem;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            transition: color 0.2s;
        }
        
        .team-card a:hover { color: var(--text-primary); }
        
        footer {
            padding: 3rem 2rem;
            border-top: 1px solid var(--border);
            text-align: center;
        }
        
        footer p {
            color: var(--text-secondary);
            font-size: 0.9rem;
        }
        
        footer a {
            color: var(--accent);
            text-decoration: none;
        }
        
        @media (max-width: 640px) {
            .nav-links { display: none; }
            .cta-group { flex-direction: column; align-items: center; }
            .btn { width: 100%; max-width: 280px; justify-content: center; }
        }
    </style>
</head>
<body>
    <nav>
        <div class="nav-content">
            <a href="/" class="logo">
                <div class="logo-icon">TS</div>
                <span class="logo-text">Express Boilerplate</span>
            </a>
            <div class="nav-links">
                <a href="#features">Features</a>
                <a href="#tech">Tech Stack</a>
                <a href="#team">Team</a>
                <a href="/health" class="btn btn-secondary">Health Check</a>
            </div>
        </div>
    </nav>

    <section class="hero">
        <div class="hero-content">
            <div class="badge">
                <span class="badge-dot"></span>
                <span class="mono">v1.0.0</span>
                <span>Production Ready</span>
            </div>
            <h1>
                <span class="gradient-text">Express + TypeScript</span><br>
                API Boilerplate
            </h1>
            <p>
                A production-grade starter template with Prisma, Socket.IO, Redis, 
                Firebase, Zod validation, and more. Start building faster.
            </p>
            <div class="cta-group">
                <a href="https://github.com/baf-03" target="_blank" class="btn btn-primary">
                    <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    View on GitHub
                </a>
                <a href="/api" class="btn btn-secondary">
                    <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                    API Endpoints
                </a>
            </div>
            <div class="status-card glow-border">
                <div class="status-indicator"></div>
                <span class="mono" style="color: var(--accent);">Server Running</span>
                <span style="color: var(--text-secondary);">All systems operational</span>
            </div>
        </div>
    </section>

    <section class="features" id="features">
        <div class="features-grid">
            <div class="feature-card">
                <div class="feature-icon">🔐</div>
                <h3>JWT Authentication</h3>
                <p>Complete auth system with signup, login, OTP verification, password reset, and Google OAuth.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">✅</div>
                <h3>Zod Validation</h3>
                <p>Type-safe request validation with auto-generated TypeScript types and detailed error messages.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🗄️</div>
                <h3>Prisma ORM</h3>
                <p>Type-safe database access with migrations, multi-schema support, and PostgreSQL integration.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">⚡</div>
                <h3>Socket.IO</h3>
                <p>Real-time communication with Redis adapter for horizontal scaling and room management.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🔥</div>
                <h3>Firebase Admin</h3>
                <p>Push notifications, user management, and cloud messaging integration out of the box.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🐳</div>
                <h3>Docker Ready</h3>
                <p>Containerized setup with Docker Compose for PostgreSQL, Redis, and the Node.js app.</p>
            </div>
        </div>
    </section>

    <section class="tech-stack" id="tech">
        <h2>Built With Modern <span class="gradient-text">Technologies</span></h2>
        <div class="tech-grid">
            <span class="tech-badge">Express 5</span>
            <span class="tech-badge">TypeScript</span>
            <span class="tech-badge">Prisma 7</span>
            <span class="tech-badge">PostgreSQL</span>
            <span class="tech-badge">Socket.IO</span>
            <span class="tech-badge">Redis</span>
            <span class="tech-badge">Zod</span>
            <span class="tech-badge">Firebase Admin</span>
            <span class="tech-badge">Stripe</span>
            <span class="tech-badge">Cloudinary</span>
            <span class="tech-badge">Docker</span>
            <span class="tech-badge">PM2</span>
        </div>
    </section>

    <section class="team" id="team">
        <h2>Built by <span class="gradient-text">Developers</span></h2>
        <div class="team-grid">
            <div class="team-card">
                <div class="avatar">B</div>
                <h3>Bilal Ahmed</h3>
                <p class="role">Backend Developer</p>
                <a href="https://github.com/baf-03" target="_blank">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    @baf-03
                </a>
            </div>
            <div class="team-card">
                <div class="avatar">S</div>
                <h3>Saif Ul llah</h3>
                <p class="role">MERN Stack Developer</p>
                <a href="https://github.com/Saif-Ul-llah" target="_blank">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    @Saif-Ul-llah
                </a>
            </div>
            <div class="team-card">
                <div class="avatar">A</div>
                <h3>Ayaan Mughal</h3>
                <p class="role">Developer</p>
                <a href="https://github.com/ayaan5210" target="_blank">
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    @ayaan5210
                </a>
            </div>
        </div>
    </section>

    <footer>
        <p>
            Made with 💚 by <a href="https://github.com/baf-03">Bilal</a>, 
            <a href="https://github.com/Saif-Ul-llah">Saif</a> & 
            <a href="https://github.com/ayaan5210">Ayaan</a> · 
            © ${new Date().getFullYear()} Express TS Boilerplate
        </p>
    </footer>
</body>
</html>`;
}
