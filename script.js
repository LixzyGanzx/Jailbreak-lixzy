:root {
    --bg-color: #0e0e0e; 
    --card-bg: rgba(15, 15, 15, 0.9);
    --text-primary: #ffffff;
    --text-secondary: #777777;
    --accent: #ffffff;
    --border: rgba(255, 255, 255, 0.08);
    --grid-color: rgba(255, 255, 255, 0.04); 
    --error-color: #ff3333;
    
    /* PENGATURAN FOTO PROFIL */
    --avatar-url: url('https://files.catbox.moe/tpxbuw.jpg'); 
    --avatar-size: 65px; 
}

* { 
    margin: 0; 
    padding: 0; 
    box-sizing: border-box; 
    font-family: 'Inter', sans-serif; 
}

body {
    background-color: var(--bg-color);
    background-image: 
        linear-gradient(var(--grid-color) 1px, transparent 1px),
        linear-gradient(90deg, var(--grid-color) 1px, transparent 1px);
    background-size: 25px 25px; 
    color: var(--text-primary);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    overflow: hidden;
    position: relative;
}

/* --- LOADING SCREEN --- */
#loadingScreen { 
    position: fixed; 
    inset: 0; 
    background: var(--bg-color); 
    display: flex; 
    flex-direction: column; 
    justify-content: center; 
    align-items: center; 
    z-index: 9999; 
    transition: opacity 0.8s ease, visibility 0.8s; 
}

.loader-content { text-align: center; }

.loader-text { 
    font-size: 1.1rem; 
    font-weight: 300; 
    letter-spacing: 18px; 
    text-transform: uppercase; 
    margin-bottom: 30px; 
    color: #fff; 
    opacity: 0.9;
    margin-left: 18px; 
}

.loader-spinner { 
    width: 30px; 
    height: 30px; 
    border: 2px solid rgba(255, 255, 255, 0.05); 
    border-top: 2px solid #fff; 
    border-radius: 50%; 
    margin: 0 auto; 
    animation: spin 1s linear infinite; 
}

@keyframes spin { 
    from { transform: rotate(0deg); } 
    to { transform: rotate(360deg); } 
}

/* --- UI COMPONENTS --- */
.creator-profile { 
    position: absolute; 
    top: 30px; 
    left: 30px; 
    display: flex; 
    align-items: center; 
    gap: 15px; 
    z-index: 50; 
}

.avatar { 
    width: var(--avatar-size); 
    height: var(--avatar-size); 
    border-radius: 50%; 
    border: 2px solid var(--border); 
    background-color: #111; 
    background-image: var(--avatar-url); 
    background-size: cover; 
    background-position: center;
    box-shadow: 0 0 15px rgba(0,0,0,0.5);
    transition: transform 0.3s ease, border-color 0.3s ease;
}

.avatar:hover { transform: scale(1.1); border-color: #fff; }
.creator-details { display: flex; flex-direction: column; }
.creator-name { font-size: 0.85rem; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
.status-badge { display: flex; align-items: center; gap: 6px; font-size: 0.6rem; color: var(--text-secondary); margin-top: 4px; letter-spacing: 1px; }
.status-dot { width: 6px; height: 6px; background: #00ff88; border-radius: 50%; box-shadow: 0 0 8px #00ff88; animation: blink 1.5s infinite; }

@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }

/* Sidebar & Navigation */
.menu-trigger { position: absolute; top: 35px; right: 35px; width: 28px; height: 18px; cursor: pointer; z-index: 1100; display: flex; flex-direction: column; justify-content: space-between; }
.bar { width: 100%; height: 2px; background: #fff; transition: 0.4s; }
.menu-open .bar:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.menu-open .bar:nth-child(2) { opacity: 0; }
.menu-open .bar:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

.sidebar { position: fixed; top: 0; right: -50%; width: 50%; height: 100%; background: rgba(10, 10, 10, 0.98); backdrop-filter: blur(25px); border-left: 1px solid var(--border); z-index: 1000; padding: 80px 40px; transition: 0.5s cubic-bezier(0.19, 1, 0.22, 1); overflow-y: auto; }
.sidebar.active { right: 0; }
.menu-item { margin-bottom: 30px; }
.menu-item h3 { font-size: 0.6rem; color: var(--text-secondary); letter-spacing: 3px; text-transform: uppercase; margin-bottom: 15px; border-bottom: 1px solid var(--border); padding-bottom: 5px; }
.nav-link { display: block; color: #fff; text-decoration: none; font-size: 0.9rem; margin-bottom: 12px; opacity: 0.5; transition: 0.3s; cursor: pointer; }
.nav-link:hover, .nav-link.active-prompt { opacity: 1; transform: translateX(5px); color: #00ff88; }

/* Main Interface */
#mainContent { width: 100%; max-width: 800px; padding: 20px; z-index: 10; opacity: 0; transform: translateY(20px); transition: opacity 1s ease, transform 1s ease; }
.container { background: var(--card-bg); padding: 60px 50px; border-radius: 40px; border: 1px solid var(--border); backdrop-filter: blur(20px); box-shadow: 0 100px 200px rgba(0,0,0,0.6); }
header { text-align: center; margin-bottom: 45px; }
.title-welcome { font-size: 2.2rem; font-weight: 800; letter-spacing: -2px; min-height: 2.6rem; }
.title-lixzy { font-size: 1.4rem; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
.title-sub { font-size: 0.75rem; font-weight: 500; letter-spacing: 5px; color: var(--text-secondary); margin-top: 5px; opacity: 0.8; }
.mode-indicator { font-size: 0.6rem; background: #fff; color: #000; padding: 3px 10px; border-radius: 4px; font-weight: 800; margin-bottom: 10px; display: inline-block; text-transform: uppercase; letter-spacing: 2px; }

.input-group { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; text-align: left; }
.field label { font-size: 0.6rem; font-weight: 800; color: var(--text-secondary); letter-spacing: 2px; margin-bottom: 10px; display: block; }
input { width: 100%; background: rgba(255,255,255,0.02); border: 1px solid var(--border); padding: 18px; border-radius: 12px; color: #fff; transition: 0.4s; }
input:focus { outline: none; border-color: #fff; }

.btn-generate { width: 100%; padding: 20px; background: #fff; color: #000; border: none; border-radius: 12px; font-weight: 800; cursor: pointer; text-transform: uppercase; letter-spacing: 5px; transition: 0.4s; }
.btn-generate:hover { letter-spacing: 8px; filter: brightness(0.8); }

#errorMessage { color: var(--error-color); font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; text-align: center; margin-top: 15px; display: none; }

.output-wrapper { margin-top: 40px; display: none; }
.result-container { position: relative; background: #000; border: 1px solid var(--border); border-radius: 18px; height: 280px; overflow: hidden; }
#promptResult { font-family: 'Fira Code', monospace; color: #bbb; font-size: 0.8rem; line-height: 1.8; padding: 30px; height: 100%; overflow-y: auto; white-space: pre-wrap; }
.copy-trigger { position: absolute; top: 15px; right: 15px; width: 35px; height: 35px; background: rgba(15,15,15,0.8); border: 1px solid var(--border); border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 5; }
.icon-copy { width: 10px; height: 12px; border: 2px solid #fff; position: relative; border-radius: 1px; }
.icon-copy::before { content: ''; position: absolute; width: 10px; height: 12px; border: 2px solid #fff; top: -4px; right: -4px; background: #000; z-index: -1; }
.copy-trigger.copied { background: #00ff88; border-color: #00ff88; }

@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    50% { transform: translateX(10px); }
    75% { transform: translateX(-10px); }
}
.shake-animation { animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both; }

@media (max-width: 800px) {
    .sidebar { width: 75%; right: -75%; }
    .container { padding: 40px 25px; }
    .input-group { grid-template-columns: 1fr; }
    .creator-profile { top: 20px; left: 20px; }
    .avatar { --avatar-size: 50px; }
}
