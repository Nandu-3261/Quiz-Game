/* ==========================================================================
   QUESTIONS DATABASE & DATA STRUCTURES
   ========================================================================== */

const BUILTIN_QUESTIONS = [
  // --- TECH & CODING ---
  {
    id: 'c1',
    category: 'coding',
    difficulty: 'easy',
    question: 'Which HTML element is used to link a JavaScript file?',
    options: ['<js>', '<javascript>', '<script>', '<link>'],
    answer: 2,
    explanation: 'The <script> element is used to embed or reference executable JavaScript code in HTML documents.'
  },
  {
    id: 'c2',
    category: 'coding',
    difficulty: 'easy',
    question: 'What does CSS stand for?',
    options: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Complex Style Sheets'],
    answer: 1,
    explanation: 'CSS stands for Cascading Style Sheets. It describes how HTML elements are to be displayed on screen, paper, or in other media.'
  },
  {
    id: 'c3',
    category: 'coding',
    difficulty: 'medium',
    question: 'Which of the following is NOT a primitive data type in JavaScript?',
    options: ['String', 'Boolean', 'Object', 'Undefined'],
    answer: 2,
    explanation: 'In JavaScript, primitive types include String, Number, Boolean, Null, Undefined, Symbol, and BigInt. Object is a non-primitive, reference type.'
  },
  {
    id: 'c4',
    category: 'coding',
    difficulty: 'medium',
    question: 'What is the correct way to write a CSS rule to select elements with the class name "btn"?',
    options: ['#btn', '.btn', 'btn', '*btn'],
    answer: 1,
    explanation: 'In CSS, classes are selected using a period (.) prefix (e.g., .btn). IDs use the hashtag (#) prefix.'
  },
  {
    id: 'c5',
    category: 'coding',
    difficulty: 'hard',
    question: 'What is the output of "console.log(typeof null)" in JavaScript?',
    options: ['"null"', '"undefined"', '"object"', '"value"'],
    answer: 2,
    explanation: 'In JavaScript, "typeof null" returns "object". This is a well-known historical bug in the language that has been preserved for backward compatibility.'
  },
  {
    id: 'c6',
    category: 'coding',
    difficulty: 'hard',
    question: 'Which HTTP status code represents a "Method Not Allowed" error?',
    options: ['401', '403', '405', '409'],
    answer: 2,
    explanation: 'The 405 Method Not Allowed error code indicates that the web server received a request method that it recognizes, but the target resource does not support it.'
  },

  // --- SCIENCE & NATURE ---
  {
    id: 's1',
    category: 'science',
    difficulty: 'easy',
    question: 'What is the chemical symbol for water?',
    options: ['Wa', 'H2O', 'CO2', 'HO'],
    answer: 1,
    explanation: 'Water consists of two Hydrogen atoms and one Oxygen atom, forming the chemical formula H2O.'
  },
  {
    id: 's2',
    category: 'science',
    difficulty: 'easy',
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    answer: 1,
    explanation: 'Mars is known as the Red Planet due to the iron oxide (rust) on its surface, which gives it a reddish appearance.'
  },
  {
    id: 's3',
    category: 'science',
    difficulty: 'medium',
    question: 'Approximately how long does it take for light from the Sun to reach Earth?',
    options: ['8 seconds', '8 minutes', '8 hours', '8 days'],
    answer: 1,
    explanation: 'Light travels at about 300,000 km/s. The Sun is about 150 million km away, so light takes roughly 8 minutes and 20 seconds to reach Earth.'
  },
  {
    id: 's4',
    category: 'science',
    difficulty: 'medium',
    question: 'Which gas makes up the majority of Earth\'s atmosphere?',
    options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Argon'],
    answer: 2,
    explanation: 'Nitrogen accounts for roughly 78% of Earth\'s atmosphere, followed by Oxygen at about 21%.'
  },
  {
    id: 's5',
    category: 'science',
    difficulty: 'hard',
    question: 'What is the absolute zero temperature in Celsius?',
    options: ['0°C', '-100°C', '-273.15°C', '-459.67°C'],
    answer: 2,
    explanation: 'Absolute zero is the lowest possible temperature, where thermodynamic activity ceases. It is defined as 0 Kelvin, which equals -273.15°C.'
  },
  {
    id: 's6',
    category: 'science',
    difficulty: 'hard',
    question: 'What is the powerhouse organelle of the cell responsible for ATP production?',
    options: ['Ribosome', 'Lysosome', 'Mitochondria', 'Golgi Apparatus'],
    answer: 2,
    explanation: 'Mitochondria are double-membraned organelles that generate most of the cell\'s supply of adenosine triphosphate (ATP), used as chemical energy.'
  },

  // --- HISTORY & GEOGRAPHY ---
  {
    id: 'g1',
    category: 'geography',
    difficulty: 'easy',
    question: 'Which is the largest continent on Earth by area?',
    options: ['Africa', 'North America', 'Asia', 'Europe'],
    answer: 2,
    explanation: 'Asia is the world\'s largest continent by both land area and population, occupying about 30% of Earth\'s land area.'
  },
  {
    id: 'g2',
    category: 'geography',
    difficulty: 'easy',
    question: 'Who was the first President of the United States?',
    options: ['Thomas Jefferson', 'Abraham Lincoln', 'George Washington', 'John Adams'],
    answer: 2,
    explanation: 'George Washington served as the first president of the United States from 1789 to 1797.'
  },
  {
    id: 'g3',
    category: 'geography',
    difficulty: 'medium',
    question: 'Which country has the longest coastline in the world?',
    options: ['Russia', 'Canada', 'Australia', 'United States'],
    answer: 1,
    explanation: 'Canada has the longest coastline of any country in the world, stretching over 202,080 kilometers (125,567 miles).'
  },
  {
    id: 'g4',
    category: 'geography',
    difficulty: 'medium',
    question: 'In which year did the Titanic sink after hitting an iceberg?',
    options: ['1908', '1912', '1918', '1923'],
    answer: 1,
    explanation: 'The RMS Titanic sank on April 15, 1912, in the North Atlantic Ocean during its maiden voyage from Southampton to New York City.'
  },
  {
    id: 'g5',
    category: 'geography',
    difficulty: 'hard',
    question: 'What was the ancient name of the city of Istanbul?',
    options: ['Constantinople', 'Alexandria', 'Mesopotamia', 'Persia'],
    answer: 0,
    explanation: 'Istanbul was historically known as Byzantium and later Constantinople before officially adopting its current name in 1930.'
  },
  {
    id: 'g6',
    category: 'geography',
    difficulty: 'hard',
    question: 'Which treaty officially ended World War I?',
    options: ['Treaty of Paris', 'Treaty of Berlin', 'Treaty of Versailles', 'Treaty of Ghent'],
    answer: 2,
    explanation: 'The Treaty of Versailles, signed on June 28, 1919, officially brought World War I to an end.'
  },

  // --- POP CULTURE ---
  {
    id: 'p1',
    category: 'culture',
    difficulty: 'easy',
    question: 'Who played the character Harry Potter in the movie adaptations?',
    options: ['Rupert Grint', 'Daniel Radcliffe', 'Emma Watson', 'Tom Felton'],
    answer: 1,
    explanation: 'Daniel Radcliffe starred as Harry Potter in all eight film adaptations of the popular book series by J.K. Rowling.'
  },
  {
    id: 'p2',
    category: 'culture',
    difficulty: 'easy',
    question: 'Which popular band released the legendary album "Abbey Road"?',
    options: ['The Rolling Stones', 'Pink Floyd', 'The Beatles', 'Led Zeppelin'],
    answer: 2,
    explanation: 'The Beatles released their eleventh studio album "Abbey Road" in 1969, featuring the iconic crosswalk cover photo.'
  },
  {
    id: 'p3',
    category: 'culture',
    difficulty: 'medium',
    question: 'Which movie won the first-ever Academy Award for Best Animated Feature in 2002?',
    options: ['Toy Story', 'Shrek', 'Monsters, Inc.', 'Spirited Away'],
    answer: 1,
    explanation: 'DreamWorks Animation\'s "Shrek" won the inaugural Academy Award for Best Animated Feature at the 74th Academy Awards.'
  },
  {
    id: 'p4',
    category: 'culture',
    difficulty: 'medium',
    question: 'What is the name of the fictional continent where the main events of Game of Thrones take place?',
    options: ['Essos', 'Westeros', 'Middle-earth', 'Narnia'],
    answer: 1,
    explanation: 'Most of the story in Game of Thrones takes place on the continent of Westeros, with a secondary plot unfolding on Essos.'
  },
  {
    id: 'p5',
    category: 'culture',
    difficulty: 'hard',
    question: 'Who was the first rap artist to win a Pulitzer Prize for Music?',
    options: ['Eminem', 'Jay-Z', 'Kendrick Lamar', 'Tupac Shakur'],
    answer: 2,
    explanation: 'Kendrick Lamar won the Pulitzer Prize for Music in 2018 for his album "DAMN.", marking a historic moment for hip-hop.'
  },
  {
    id: 'p6',
    category: 'culture',
    difficulty: 'hard',
    question: 'In what year was the first commercial video game, "Computer Space", released?',
    options: ['1971', '1975', '1980', '1983'],
    answer: 0,
    explanation: 'Created by Nolan Bushnell and Ted Dabney (who later founded Atari), Computer Space was released in November 1971.'
  }
];

const BADGES = [
  { id: 'first_step', name: 'First Step', desc: 'Complete your first quiz game.', icon: '🚶‍♂️' },
  { id: 'half_century', name: 'Half-Century', desc: 'Score 500+ points in a single Classic game.', icon: '🎯' },
  { id: 'streak_master', name: 'Streak Master', desc: 'Correctly answer 5 questions in a row.', icon: '🔥' },
  { id: 'flawless', name: 'Flawless Mind', desc: 'Complete a Classic or Survival game with 100% accuracy.', icon: '💎' },
  { id: 'speed_demon', name: 'Speed Demon', desc: 'Answer a question correctly in less than 2 seconds.', icon: '⚡' },
  { id: 'level_five', name: 'Sage Scholar', desc: 'Reach profile level 5.', icon: '🎓' },
  { id: 'creator', name: 'Grand Architect', desc: 'Create a custom quiz containing at least 3 questions.', icon: '🛠️' },
  { id: 'survivor', name: 'Ultimate Survivor', desc: 'Score at least 15 points in Survival Mode.', icon: '🛡️' }
];

/* ==========================================================================
   DYNAMIC WEB AUDIO SYNTHESIZER
   ========================================================================== */

class SoundSynth {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  play(type) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    
    switch (type) {
      case 'click': {
        // Soft click sound (UI hover/tap)
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, t);
        osc.frequency.exponentialRampToValueAtTime(100, t + 0.08);
        
        gain.gain.setValueAtTime(0.08, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(t);
        osc.stop(t + 0.08);
        break;
      }
      case 'correct': {
        // Bright major chord arpeggio
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        notes.forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + i * 0.08);
          
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.12, t + i * 0.08 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.25);
          
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          
          osc.start(t + i * 0.08);
          osc.stop(t + i * 0.08 + 0.3);
        });
        break;
      }
      case 'incorrect': {
        // Descending low buzzer
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, t);
        osc.frequency.linearRampToValueAtTime(90, t + 0.45);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600, t);
        filter.frequency.exponentialRampToValueAtTime(100, t + 0.45);
        
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(t);
        osc.stop(t + 0.45);
        break;
      }
      case 'tick': {
        // Tiny high clock tick
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, t);
        
        gain.gain.setValueAtTime(0.03, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(t);
        osc.stop(t + 0.03);
        break;
      }
      case 'warning': {
        // Warning double beep
        [0, 0.12].forEach(delay => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, t + delay);
          
          gain.gain.setValueAtTime(0.08, t + delay);
          gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.08);
          
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          
          osc.start(t + delay);
          osc.stop(t + delay + 0.08);
        });
        break;
      }
      case 'levelup': {
        // Triumphant climbing sweep
        const duration = 0.8;
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(150, t);
        osc1.frequency.exponentialRampToValueAtTime(600, t + duration);
        
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(300, t);
        osc2.frequency.exponentialRampToValueAtTime(1200, t + duration);
        
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.linearRampToValueAtTime(0.15, t + duration * 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + duration);
        osc2.stop(t + duration);
        break;
      }
    }
  }
}

const sfx = new SoundSynth();

/* ==========================================================================
   2D CANVAS CONFETTI ENGINE
   ========================================================================== */

class ConfettiEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.active = false;
    
    window.addEventListener('resize', () => {
      if (this.active) this.resizeCanvas();
    });
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst() {
    this.active = true;
    this.resizeCanvas();
    this.particles = [];
    
    const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#f43f5e', '#a855f7'];
    
    // Left burst
    for (let i = 0; i < 75; i++) {
      this.particles.push(this.createParticle(0, window.innerHeight * 0.8, 60, colors));
    }
    // Right burst
    for (let i = 0; i < 75; i++) {
      this.particles.push(this.createParticle(window.innerWidth, window.innerHeight * 0.8, 120, colors));
    }
    
    this.animate();
  }

  createParticle(x, y, baseAngle, colors) {
    const angle = (baseAngle + (Math.random() * 40 - 20)) * Math.PI / 180;
    const speed = 10 + Math.random() * 20;
    return {
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: -Math.sin(angle) * speed,
      size: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRotation: Math.random() * 10 - 5,
      opacity: 1,
      gravity: 0.5,
      shape: Math.random() > 0.5 ? 'square' : 'circle'
    };
  }

  animate() {
    if (!this.active) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98; // Drag
      p.vy *= 0.98;
      p.rotation += p.vRotation;
      p.opacity -= 0.015;
      
      if (p.opacity <= 0 || p.y > this.canvas.height) {
        this.particles.splice(i, 1);
        continue;
      }
      
      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation * Math.PI / 180);
      this.ctx.globalAlpha = p.opacity;
      this.ctx.fillStyle = p.color;
      
      if (p.shape === 'square') {
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      }
      
      this.ctx.restore();
    }
    
    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.animate());
    } else {
      this.active = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

const confetti = new ConfettiEngine('confetti-canvas');

/* ==========================================================================
   USER PROFILE & PROGRESSION ENGINE (localStorage)
   ========================================================================= */

const STORAGE_KEY = 'brainquest_profile_v1';

const DEFAULT_PROFILE = {
  xp: 0,
  level: 1,
  streak: 0,
  gamesPlayed: 0,
  correctAnswers: 0,
  totalAnswers: 0,
  categoryStats: {
    coding: { correct: 0, total: 0 },
    science: { correct: 0, total: 0 },
    geography: { correct: 0, total: 0 },
    culture: { correct: 0, total: 0 },
    custom: { correct: 0, total: 0 }
  },
  highScores: {
    classic: 0,
    survival: 0
  },
  history: [],
  unlockedBadges: [],
  customQuizzes: []
};

let profile = { ...DEFAULT_PROFILE };

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Deep merge with default profile to handle missing fields on old storage
      profile = {
        ...DEFAULT_PROFILE,
        ...parsed,
        categoryStats: { ...DEFAULT_PROFILE.categoryStats, ...(parsed.categoryStats || {}) },
        highScores: { ...DEFAULT_PROFILE.highScores, ...(parsed.highScores || {}) }
      };
    } else {
      profile = JSON.parse(JSON.stringify(DEFAULT_PROFILE));
      saveProfile();
    }
  } catch (e) {
    console.error('Failed to load profile from localStorage:', e);
    profile = JSON.parse(JSON.stringify(DEFAULT_PROFILE));
  }
}

function saveProfile() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile to localStorage:', e);
  }
}

function addXP(amount) {
  const oldLevel = profile.level;
  profile.xp += amount;
  
  // XP formula: Level N needs N * 100 XP
  let xpNeeded = profile.level * 100;
  let leveledUp = false;
  
  while (profile.xp >= xpNeeded) {
    profile.xp -= xpNeeded;
    profile.level++;
    xpNeeded = profile.level * 100;
    leveledUp = true;
  }
  
  if (leveledUp) {
    sfx.play('levelup');
    triggerLevelUpVisuals(oldLevel, profile.level);
    checkAchievements();
  }
  
  updateHeaderProfileHUD();
  return leveledUp;
}

function resetProfile() {
  if (confirm('Are you absolutely sure you want to reset all your stats, levels, achievements, and custom quizzes? This cannot be undone.')) {
    profile = JSON.parse(JSON.stringify(DEFAULT_PROFILE));
    saveProfile();
    location.reload();
  }
}

/* ==========================================================================
   ACHIEVEMENTS SYSTEM
   ========================================================================= */

function checkAchievements(gameResults = null) {
  const newlyUnlocked = [];
  
  BADGES.forEach(badge => {
    // Skip already unlocked
    if (profile.unlockedBadges.includes(badge.id)) return;
    
    let unlock = false;
    
    switch (badge.id) {
      case 'first_step':
        if (profile.gamesPlayed >= 1) unlock = true;
        break;
        
      case 'half_century':
        if (gameResults && gameResults.mode === 'classic' && gameResults.score >= 500) unlock = true;
        if (profile.highScores.classic >= 500) unlock = true;
        break;
        
      case 'streak_master':
        if (gameResults && gameResults.bestStreak >= 5) unlock = true;
        if (profile.streak >= 5) unlock = true;
        break;
        
      case 'flawless':
        if (gameResults && gameResults.accuracy === 100) unlock = true;
        break;
        
      case 'speed_demon':
        // Evaluated during live answer selections, not general checks
        break;
        
      case 'level_five':
        if (profile.level >= 5) unlock = true;
        break;
        
      case 'creator':
        if (profile.customQuizzes && profile.customQuizzes.length >= 1) unlock = true;
        break;
        
      case 'survivor':
        if (gameResults && gameResults.mode === 'survival' && gameResults.score >= 15) unlock = true;
        if (profile.highScores.survival >= 15) unlock = true;
        break;
    }
    
    if (unlock) {
      profile.unlockedBadges.push(badge.id);
      newlyUnlocked.push(badge);
    }
  });

  if (newlyUnlocked.length > 0) {
    saveProfile();
    renderBadgesModalList();
    updateBadgeCounts();
    
    // Display popups/toasts for each new badge
    newlyUnlocked.forEach(b => {
      displayGameplayToast(`🎖️ Badge Unlocked: ${b.name}!`, 'toast-streak');
    });
  }
}

// Special check for speed demon
function unlockSpeedDemon() {
  if (!profile.unlockedBadges.includes('speed_demon')) {
    profile.unlockedBadges.push('speed_demon');
    saveProfile();
    renderBadgesModalList();
    updateBadgeCounts();
    displayGameplayToast(`🎖️ Badge Unlocked: Speed Demon!`, 'toast-streak');
  }
}

/* ==========================================================================
   GAME ENGINE STATE & RUNTIME VARIABLES
   ========================================================================= */

let gameState = {
  // Screen routing
  currentScreen: 'home',
  
  // Game Setup Configurations
  category: 'all',
  difficulty: 'easy',
  mode: 'classic',
  
  // Live Game Metrics
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  lives: 3,
  timeRemaining: 15,
  timerInterval: null,
  userAnswers: [], // stores { question, selected, correct, timeTaken }
  
  // Timer settings
  timerTotal: 15
};

/* ==========================================================================
   SCREEN CONTROLLER & VIEW TRANSITIONS
   ========================================================================= */

function showScreen(screenId) {
  sfx.play('click');
  
  const screens = document.querySelectorAll('.screen');
  screens.forEach(s => {
    s.classList.remove('active');
  });

  // End active game loop timers if we navigate away
  if (screenId !== 'game' && gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }

  const target = document.getElementById(`screen-${screenId}`);
  if (target) {
    target.classList.add('active');
    gameState.currentScreen = screenId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Hook up secondary updates on screen enters
  if (screenId === 'home') {
    updateHomepageCustomCategory();
    updateRecentBadgeDisplay();
  } else if (screenId === 'stats') {
    renderStatsDashboard();
  }
}

/* ==========================================================================
   UI BINDINGS & EVENT LISTENERS
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Load local profile settings
  loadProfile();
  
  // Initialize Sound Button UI State
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  const soundOnIcon = soundToggleBtn.querySelector('.sound-on-icon');
  const soundOffIcon = soundToggleBtn.querySelector('.sound-off-icon');
  
  // Audio state check
  const savedMuted = localStorage.getItem('brainquest_muted') === 'true';
  sfx.muted = savedMuted;
  if (savedMuted) {
    soundOnIcon.classList.add('hidden');
    soundOffIcon.classList.remove('hidden');
  }

  soundToggleBtn.addEventListener('click', () => {
    const isMuted = sfx.toggleMute();
    localStorage.setItem('brainquest_muted', isMuted);
    
    if (isMuted) {
      soundOnIcon.classList.add('hidden');
      soundOffIcon.classList.remove('hidden');
    } else {
      soundOnIcon.classList.remove('hidden');
      soundOffIcon.classList.add('hidden');
      sfx.play('click');
    }
  });

  // Logo Button
  document.getElementById('logo-btn').addEventListener('click', () => {
    showScreen('home');
  });

  // Setup UI selections
  setupSelectorButtons('category-selector', 'category');
  setupSelectorButtons('difficulty-selector', 'diff');
  setupSelectorButtons('mode-selector', 'mode');

  // Start game triggers
  document.getElementById('start-game-btn').addEventListener('click', () => {
    const categoryBtn = document.querySelector('#category-selector .selector-btn.active');
    const diffBtn = document.querySelector('#difficulty-selector .toggle-btn.active');
    const modeBtn = document.querySelector('#mode-selector .toggle-btn.active');

    gameState.category = categoryBtn.dataset.category;
    gameState.difficulty = diffBtn.dataset.diff;
    gameState.mode = modeBtn.dataset.mode;
    
    startNewQuizSession();
  });

  // Action View Buttons
  document.getElementById('go-creator-btn').addEventListener('click', () => {
    initCreatorScreen();
    showScreen('creator');
  });
  document.getElementById('creator-back-btn').addEventListener('click', () => showScreen('home'));
  document.getElementById('cancel-creation-btn').addEventListener('click', () => showScreen('home'));

  document.getElementById('go-stats-btn').addEventListener('click', () => {
    showScreen('stats');
  });
  document.getElementById('stats-back-btn').addEventListener('click', () => showScreen('home'));
  document.getElementById('clear-stats-btn').addEventListener('click', clearHistoryLogs);

  // Modals Actions
  const badgesModal = document.getElementById('badges-modal');
  document.getElementById('go-badges-btn').addEventListener('click', () => {
    renderBadgesModalList();
    badgesModal.classList.add('active');
    sfx.play('click');
  });
  document.getElementById('close-badges-btn').addEventListener('click', () => {
    badgesModal.classList.remove('active');
    sfx.play('click');
  });

  const profileModal = document.getElementById('profile-modal');
  document.getElementById('profile-trigger').addEventListener('click', () => {
    renderProfileModalDetails();
    profileModal.classList.add('active');
    sfx.play('click');
  });
  document.getElementById('close-profile-btn').addEventListener('click', () => {
    profileModal.classList.remove('active');
    sfx.play('click');
  });
  document.getElementById('reset-profile-btn').addEventListener('click', resetProfile);

  // Close modals on background clicking
  [badgesModal, profileModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        sfx.play('click');
      }
    });
  });

  // Next Question trigger
  document.getElementById('next-question-btn').addEventListener('click', handleNextQuestionClick);

  // Results Actions
  document.getElementById('results-review-btn').addEventListener('click', () => {
    renderQuestionReviewList();
    showScreen('review');
  });
  document.getElementById('review-back-btn').addEventListener('click', () => {
    showScreen('results');
  });
  document.getElementById('results-retry-btn').addEventListener('click', () => {
    startNewQuizSession();
  });
  document.getElementById('results-home-btn').addEventListener('click', () => {
    showScreen('home');
  });

  // Creator options trigger
  document.getElementById('add-question-btn').addEventListener('click', addCreatorQuestionBlock);
  document.getElementById('save-quiz-btn').addEventListener('click', saveCustomQuizForm);

  // Load basic layouts
  updateHeaderProfileHUD();
  updateBadgeCounts();
  updateRecentBadgeDisplay();
  updateHomepageCustomCategory();
});

function setupSelectorButtons(containerId, stateProp) {
  const container = document.getElementById(containerId);
  const buttons = container.querySelectorAll('button');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      sfx.play('click');
    });
  });
}

function updateHeaderProfileHUD() {
  document.getElementById('header-lvl').textContent = profile.level;
  
  const xpNeeded = profile.level * 100;
  const pct = Math.min((profile.xp / xpNeeded) * 100, 100);
  document.getElementById('header-xp-fill').style.width = `${pct}%`;
  document.getElementById('header-xp-text').textContent = `${profile.xp} / ${xpNeeded} XP`;
}

function updateBadgeCounts() {
  document.getElementById('unlocked-badge-count').textContent = profile.unlockedBadges.length;
}

function updateRecentBadgeDisplay() {
  const container = document.getElementById('recent-badge-display');
  if (profile.unlockedBadges.length === 0) {
    container.innerHTML = `
      <div class="locked-badge-icon">🔒</div>
      <div>
        <p class="badge-preview-title">No badges unlocked yet</p>
        <p class="badge-preview-desc">Play Classic mode to unlock badges!</p>
      </div>
    `;
    return;
  }

  // Get last unlocked badge
  const lastId = profile.unlockedBadges[profile.unlockedBadges.length - 1];
  const badge = BADGES.find(b => b.id === lastId);
  
  if (badge) {
    container.innerHTML = `
      <div class="unlocked-badge-icon">${badge.icon}</div>
      <div>
        <p class="badge-preview-title">${badge.name}</p>
        <p class="badge-preview-desc">${badge.desc}</p>
      </div>
    `;
  }
}

function updateHomepageCustomCategory() {
  const customBtn = document.getElementById('custom-cat-btn');
  if (profile.customQuizzes && profile.customQuizzes.length > 0) {
    customBtn.classList.remove('hidden');
  } else {
    customBtn.classList.add('hidden');
    // If selected was custom, switch back to all
    if (customBtn.classList.contains('active')) {
      customBtn.classList.remove('active');
      document.querySelector('#category-selector button[data-category="all"]').classList.add('active');
    }
  }
}

/* ==========================================================================
   GAMEPLAY LOGIC & CYCLE MANAGEMENT
   ========================================================================== */

function startNewQuizSession() {
  // Clear any existing timer
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }

  // Build Questions Array
  let sourceList = [];
  if (gameState.category === 'custom') {
    // Load custom quizzes from profile database
    sourceList = profile.customQuizzes.reduce((acc, qz) => {
      // Append matching difficulty or all if requested
      const filtered = qz.questions.map(q => ({
        ...q,
        category: 'custom',
        difficulty: qz.difficulty
      }));
      return acc.concat(filtered);
    }, []);
  } else {
    // Load built-in questions matching filters
    sourceList = BUILTIN_QUESTIONS.filter(q => {
      const matchCat = gameState.category === 'all' || q.category === gameState.category;
      const matchDiff = q.difficulty === gameState.difficulty;
      return matchCat && matchDiff;
    });
  }

  if (sourceList.length === 0) {
    alert(`No questions found in this selection (${gameState.category} - ${gameState.difficulty}). Try creating a custom quiz or choosing another difficulty!`);
    return;
  }

  // Shuffle Questions array
  gameState.questions = shuffleArray(sourceList);
  
  // Slicing questions count based on modes
  if (gameState.mode === 'classic') {
    gameState.questions = gameState.questions.slice(0, 10);
    gameState.timerTotal = 15;
  } else if (gameState.mode === 'survival') {
    gameState.timerTotal = 20; // Extra time for survival mode
  } else if (gameState.mode === 'zen') {
    gameState.timerTotal = 0; // Zen mode has no timer limit
  }

  // Reset core metrics
  gameState.currentQuestionIndex = 0;
  gameState.score = 0;
  gameState.streak = 0;
  gameState.bestStreak = 0;
  gameState.lives = 3;
  gameState.userAnswers = [];
  
  // Set up HUD elements
  document.getElementById('game-score').textContent = '0000';
  document.getElementById('streak-value').textContent = '1x';
  
  const livesHud = document.getElementById('survival-lives-hud');
  const streakHud = document.getElementById('streak-hud');
  const timerWrapper = document.getElementById('timer-wrapper');

  if (gameState.mode === 'survival') {
    livesHud.style.display = 'flex';
    streakHud.style.display = 'none'; // Streaks don't multiply points in survival
    updateLivesDisplayHUD();
  } else {
    livesHud.style.display = 'none';
    streakHud.style.display = 'flex';
  }

  if (gameState.mode === 'zen') {
    timerWrapper.style.visibility = 'hidden';
  } else {
    timerWrapper.style.visibility = 'visible';
  }

  // Transition and Load first question
  showScreen('game');
  loadQuestionIntoGameBoard();
}

function loadQuestionIntoGameBoard() {
  const index = gameState.currentQuestionIndex;
  const q = gameState.questions[index];
  
  // Setup HUD info
  document.getElementById('current-question-num').textContent = index + 1;
  document.getElementById('total-questions-num').textContent = gameState.questions.length;
  
  let catLabel = q.category.toUpperCase();
  if (q.category === 'geography') catLabel = 'GEOGRAPHY & HISTORY';
  if (q.category === 'culture') catLabel = 'POP CULTURE';
  if (q.category === 'coding') catLabel = 'TECH & CODING';
  
  document.getElementById('question-category-tag').textContent = catLabel;
  document.getElementById('question-text').textContent = q.question;

  // Clear options container
  const optionsGrid = document.getElementById('options-grid');
  optionsGrid.innerHTML = '';

  // Options shuffling/mapping
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.index = idx;
    
    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = String.fromCharCode(65 + idx); // A, B, C, D
    
    const contentSpan = document.createElement('span');
    contentSpan.className = 'option-content';
    contentSpan.textContent = opt;
    
    btn.appendChild(letterSpan);
    btn.appendChild(contentSpan);
    
    // Select answer event handler
    btn.addEventListener('click', () => handleOptionSelected(idx));
    
    optionsGrid.appendChild(btn);
  });

  // Next Button state reset
  const nextBtn = document.getElementById('next-question-btn');
  nextBtn.className = 'action-btn primary-btn disabled';
  nextBtn.disabled = true;
  if (gameState.currentQuestionIndex === gameState.questions.length - 1 && gameState.mode !== 'survival') {
    nextBtn.querySelector('span').textContent = 'Finish Quest';
  } else {
    nextBtn.querySelector('span').textContent = 'Next Question';
  }

  // Timer Initialization
  if (gameState.mode !== 'zen') {
    gameState.timeRemaining = gameState.timerTotal;
    updateCircularTimerSVG(100);
    document.getElementById('timer-number').textContent = gameState.timeRemaining;
    
    const bar = document.getElementById('timer-bar');
    const numText = document.getElementById('timer-number');
    bar.className = 'timer-bar';
    numText.className = 'timer-text';

    gameState.timerInterval = setInterval(handleTimerTick, 1000);
  }
}

function handleTimerTick() {
  gameState.timeRemaining--;
  document.getElementById('timer-number').textContent = gameState.timeRemaining;

  const pct = (gameState.timeRemaining / gameState.timerTotal) * 100;
  updateCircularTimerSVG(pct);

  const bar = document.getElementById('timer-bar');
  const numText = document.getElementById('timer-number');

  if (gameState.timeRemaining <= 5 && gameState.timeRemaining > 2) {
    bar.classList.add('timer-warning');
    sfx.play('tick');
  } else if (gameState.timeRemaining <= 2) {
    bar.classList.remove('timer-warning');
    bar.classList.add('timer-critical');
    numText.classList.add('timer-critical-text');
    sfx.play('warning');
  } else {
    sfx.play('tick');
  }

  if (gameState.timeRemaining <= 0) {
    clearInterval(gameState.timerInterval);
    handleQuestionTimeout();
  }
}

function updateCircularTimerSVG(percentage) {
  const bar = document.getElementById('timer-bar');
  // Radius of timer is 34. Circumference is 2 * PI * r = 213.6
  const circ = 213.6;
  const offset = circ - (percentage / 100) * circ;
  bar.style.strokeDashoffset = offset;
}

function handleQuestionTimeout() {
  sfx.play('incorrect');
  
  // Highlight correct answer
  const q = gameState.questions[gameState.currentQuestionIndex];
  const correctIdx = q.answer;
  
  const options = document.querySelectorAll('#options-grid .option-btn');
  options.forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.add('disabled');
    if (idx === correctIdx) {
      btn.classList.add('btn-correct');
    }
  });

  // Record choice as timeout (-1)
  gameState.userAnswers.push({
    question: q,
    selected: -1,
    correct: false,
    timeTaken: gameState.timerTotal
  });

  gameState.streak = 0;
  document.getElementById('streak-value').textContent = '1x';

  displayGameplayToast('Time Up!', 'toast-incorrect');

  if (gameState.mode === 'survival') {
    gameState.lives--;
    updateLivesDisplayHUD();
    if (gameState.lives <= 0) {
      // Short timeout to let user see correct answer, then end game
      setTimeout(terminateActiveQuizSession, 1200);
      return;
    }
  }

  // Enable Next button
  const nextBtn = document.getElementById('next-question-btn');
  nextBtn.classList.remove('disabled');
  nextBtn.disabled = false;
}

function handleOptionSelected(selectedIdx) {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }

  const q = gameState.questions[gameState.currentQuestionIndex];
  const correctIdx = q.answer;
  const timeTaken = gameState.mode === 'zen' ? 0 : (gameState.timerTotal - gameState.timeRemaining);
  const isCorrect = selectedIdx === correctIdx;

  // Track user selection in reviews
  gameState.userAnswers.push({
    question: q,
    selected: selectedIdx,
    correct: isCorrect,
    timeTaken: timeTaken
  });

  const options = document.querySelectorAll('#options-grid .option-btn');
  options.forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.add('disabled');
    
    if (idx === selectedIdx) {
      if (isCorrect) {
        btn.classList.add('btn-correct');
      } else {
        btn.classList.add('btn-incorrect');
        // Shake question card
        document.getElementById('question-panel').classList.add('shake');
        setTimeout(() => {
          document.getElementById('question-panel').classList.remove('shake');
        }, 400);
      }
    }
    
    // Always reveal the correct answer
    if (idx === correctIdx) {
      btn.classList.add('btn-correct');
    }
  });

  // Handle Score & XP Progression
  if (isCorrect) {
    sfx.play('correct');
    
    // Point calculations
    let points = 100; // base score points
    let xpMultiplier = 1;
    
    if (gameState.difficulty === 'medium') { points = 150; xpMultiplier = 1.5; }
    if (gameState.difficulty === 'hard') { points = 200; xpMultiplier = 2; }
    
    // Speed Bonus (Classic Mode only)
    let speedBonus = 0;
    if (gameState.mode === 'classic') {
      const pctLeft = gameState.timeRemaining / gameState.timerTotal;
      if (pctLeft > 0.5) {
        speedBonus = Math.round(50 * pctLeft);
      }
      
      // Speed Demon check: Correct answer in less than 2s
      if (timeTaken <= 2) {
        unlockSpeedDemon();
      }
    }

    // Streak Multipliers
    gameState.streak++;
    if (gameState.streak > gameState.bestStreak) {
      gameState.bestStreak = gameState.streak;
    }

    let streakMult = 1;
    if (gameState.streak >= 8) streakMult = 2;
    else if (gameState.streak >= 5) streakMult = 1.75;
    else if (gameState.streak >= 3) streakMult = 1.5;
    else if (gameState.streak >= 2) streakMult = 1.25;

    document.getElementById('streak-value').textContent = `${streakMult}x`;

    const finalPointsEarned = Math.round((points + speedBonus) * streakMult);
    gameState.score += finalPointsEarned;
    document.getElementById('game-score').textContent = String(gameState.score).padStart(4, '0');

    // XP calculation: Correct answer gets 10 XP * difficulty multiplier * streak multiplier
    const xpEarned = Math.round(10 * xpMultiplier * streakMult);
    addXP(xpEarned);

    // Floating text feedback
    let feedback = `Correct! +${finalPointsEarned} pts`;
    if (streakMult > 1) feedback += ` (${streakMult}x Streak)`;
    displayGameplayToast(feedback, 'toast-correct');
  } else {
    sfx.play('incorrect');
    gameState.streak = 0;
    document.getElementById('streak-value').textContent = '1x';
    displayGameplayToast('Wrong!', 'toast-incorrect');

    if (gameState.mode === 'survival') {
      gameState.lives--;
      updateLivesDisplayHUD();
      if (gameState.lives <= 0) {
        setTimeout(terminateActiveQuizSession, 1200);
        return;
      }
    }
  }

  // Enable Next question action
  const nextBtn = document.getElementById('next-question-btn');
  nextBtn.classList.remove('disabled');
  nextBtn.disabled = false;
}

function updateLivesDisplayHUD() {
  const container = document.getElementById('lives-display');
  container.innerHTML = '';
  
  for (let i = 0; i < 3; i++) {
    const heart = document.createElement('span');
    heart.className = 'life-heart';
    heart.textContent = i < gameState.lives ? '❤️' : '🖤';
    container.appendChild(heart);
  }
}

function handleNextQuestionClick() {
  sfx.play('click');
  gameState.currentQuestionIndex++;
  
  if (gameState.mode === 'survival') {
    // In survival mode, questions repeat by reshuffling after exhausted
    if (gameState.currentQuestionIndex >= gameState.questions.length) {
      gameState.questions = shuffleArray(gameState.questions);
      gameState.currentQuestionIndex = 0;
    }
    loadQuestionIntoGameBoard();
  } else {
    // Normal mode termination
    if (gameState.currentQuestionIndex < gameState.questions.length) {
      loadQuestionIntoGameBoard();
    } else {
      terminateActiveQuizSession();
    }
  }
}

function displayGameplayToast(message, styleClass) {
  const toast = document.getElementById('game-toast');
  toast.className = `toast-notification ${styleClass}`;
  toast.textContent = message;
  
  // Re-trigger animation
  toast.style.animation = 'none';
  toast.offsetHeight; /* trigger reflow */
  toast.style.animation = null;
}

function terminateActiveQuizSession() {
  if (gameState.timerInterval) {
    clearInterval(gameState.timerInterval);
  }

  // Calculate session parameters
  const correctCount = gameState.userAnswers.filter(a => a.correct).length;
  const totalCount = gameState.userAnswers.length;
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  
  // Final Score & Mode specific multipliers
  let bonusXP = 20; // game completion bonus XP
  if (gameState.mode === 'survival') {
    bonusXP = correctCount * 15; // survival awards XP per question solved
  } else if (gameState.mode === 'classic') {
    if (accuracy === 100) bonusXP += 50; // flawless bonus
  } else if (gameState.mode === 'zen') {
    bonusXP = 5; // zen mode completion reward
  }

  const levelsGained = addXP(bonusXP);

  // Update cumulative stats
  profile.gamesPlayed++;
  profile.correctAnswers += correctCount;
  profile.totalAnswers += totalCount;
  
  if (gameState.bestStreak > profile.streak) {
    profile.streak = gameState.bestStreak;
  }

  // Category metrics mapping
  gameState.userAnswers.forEach(ans => {
    const cat = ans.question.category;
    if (profile.categoryStats[cat]) {
      profile.categoryStats[cat].total++;
      if (ans.correct) profile.categoryStats[cat].correct++;
    }
  });

  // Track high scores
  if (gameState.mode === 'classic' && gameState.score > profile.highScores.classic) {
    profile.highScores.classic = gameState.score;
  }
  if (gameState.mode === 'survival' && correctCount > profile.highScores.survival) {
    profile.highScores.survival = correctCount; // survival tracked by items solved
  }

  // Append history log record
  const logRecord = {
    date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    category: gameState.category,
    difficulty: gameState.difficulty,
    mode: gameState.mode,
    score: gameState.mode === 'survival' ? correctCount : gameState.score, // survival logged by count
    accuracy: accuracy
  };
  profile.history.unshift(logRecord);
  if (profile.history.length > 30) profile.history.pop(); // keep last 30 entries

  saveProfile();

  // Load Results HUD
  document.getElementById('res-score').textContent = gameState.mode === 'survival' ? `${correctCount} Correct` : gameState.score.toLocaleString();
  document.getElementById('res-accuracy').textContent = `${accuracy}%`;
  document.getElementById('res-streak').textContent = gameState.bestStreak;
  document.getElementById('res-xp').textContent = `+${bonusXP} XP`;

  const trophyEl = document.getElementById('results-icon');
  const headingEl = document.getElementById('results-heading');
  const subEl = document.getElementById('results-subheading');

  if (accuracy >= 80) {
    trophyEl.textContent = '🏆';
    headingEl.textContent = 'Spectacular Victory!';
    subEl.textContent = 'You dominated that quiz with elite knowledge!';
    confetti.burst();
  } else if (accuracy >= 50) {
    trophyEl.textContent = '⭐';
    headingEl.textContent = 'Good Effort!';
    subEl.textContent = 'A solid performance. Brush up your trivia and try again!';
  } else {
    trophyEl.textContent = '💀';
    headingEl.textContent = 'Quest Failed!';
    subEl.textContent = 'The trivia forces overwhelmed you. Hit the books!';
  }

  // Level Up check visual banner
  const lvlBanner = document.getElementById('results-levelup-banner');
  if (levelsGained) {
    document.getElementById('results-new-lvl').textContent = profile.level;
    lvlBanner.classList.remove('hidden');
  } else {
    lvlBanner.classList.add('hidden');
  }

  // Check achievements after game update
  const gameStatsRecord = {
    mode: gameState.mode,
    score: gameState.mode === 'survival' ? correctCount : gameState.score,
    accuracy: accuracy,
    bestStreak: gameState.bestStreak
  };
  checkAchievements(gameStatsRecord);

  // Load Results page
  showScreen('results');
}

/* ==========================================================================
   STATS, CHARTS, & HISTORY VIEW GENERATORS
   ========================================================================== */

function renderStatsDashboard() {
  // Cumulative card metrics
  document.getElementById('total-games-played').textContent = profile.gamesPlayed;
  
  const totalAcc = profile.totalAnswers > 0 ? Math.round((profile.correctAnswers / profile.totalAnswers) * 100) : 0;
  document.getElementById('average-accuracy').textContent = `${totalAcc}%`;
  
  document.getElementById('highest-score-classic').textContent = profile.highScores.classic.toLocaleString();
  
  // Calculate total XP earned = (Current Lvl XP + Cumulative completed Levels XP)
  let cumulativeXP = profile.xp;
  for (let i = 1; i < profile.level; i++) {
    cumulativeXP += (i * 100);
  }
  document.getElementById('total-xp-accumulated').textContent = cumulativeXP.toLocaleString();

  // Strengths by category progress fills
  const categories = ['coding', 'science', 'geography', 'culture'];
  categories.forEach(cat => {
    const stats = profile.categoryStats[cat];
    const acc = stats && stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    
    const fillEl = document.getElementById(`stats-cat-${cat}`);
    const txtEl = document.getElementById(`stats-cat-${cat}-txt`);
    
    if (fillEl && txtEl) {
      fillEl.style.width = `${acc}%`;
      txtEl.textContent = `${acc}%`;
    }
  });

  // History Log list items
  const historyList = document.getElementById('history-items-list');
  historyList.innerHTML = '';

  if (profile.history.length === 0) {
    historyList.innerHTML = `<p class="empty-list-message">No matches played yet. Start a quiz to populate records!</p>`;
    return;
  }

  profile.history.forEach(log => {
    const item = document.createElement('div');
    item.className = 'history-item';
    
    // Category mapping text
    let catTxt = log.category.toUpperCase();
    if (log.category === 'geography') catTxt = 'HIST & GEOG';
    if (log.category === 'culture') catTxt = 'POP CULTURE';
    if (log.category === 'coding') catTxt = 'TECH';
    if (log.category === 'all') catTxt = 'ALL TOPICS';

    const info = document.createElement('div');
    info.className = 'h-info';
    
    const title = document.createElement('span');
    title.className = 'h-title';
    title.textContent = `${catTxt} (${log.mode.toUpperCase()})`;
    
    const subtitle = document.createElement('span');
    subtitle.className = 'h-subtitle';
    subtitle.textContent = `${log.date} • ${log.difficulty.toUpperCase()}`;
    
    info.appendChild(title);
    info.appendChild(subtitle);

    const stats = document.createElement('div');
    stats.className = 'h-stats';
    
    const scoreVal = document.createElement('span');
    scoreVal.className = 'h-score';
    scoreVal.textContent = log.mode === 'survival' ? `${log.score} pts` : log.score.toLocaleString();
    
    const accBadge = document.createElement('span');
    accBadge.className = `h-acc ${log.accuracy >= 80 ? 'tag-correct' : log.accuracy >= 50 ? 'tag-correct' : 'tag-incorrect'}`;
    accBadge.textContent = `${log.accuracy}% Acc`;
    
    stats.appendChild(scoreVal);
    stats.appendChild(accBadge);
    
    item.appendChild(info);
    item.appendChild(stats);
    
    historyList.appendChild(item);
  });
}

function clearHistoryLogs() {
  if (confirm('Are you sure you want to clear your local game history? Cumulative levels and badge accomplishments will be preserved.')) {
    profile.history = [];
    profile.categoryStats = {
      coding: { correct: 0, total: 0 },
      science: { correct: 0, total: 0 },
      geography: { correct: 0, total: 0 },
      culture: { correct: 0, total: 0 },
      custom: { correct: 0, total: 0 }
    };
    saveProfile();
    renderStatsDashboard();
  }
}

/* ==========================================================================
   QUESTION REVIEW COMPONENT GENERATOR
   ========================================================================== */

function renderQuestionReviewList() {
  const container = document.getElementById('review-questions-list');
  container.innerHTML = '';

  gameState.userAnswers.forEach((ans, i) => {
    const card = document.createElement('div');
    card.className = 'card glass review-card';
    
    const topRow = document.createElement('div');
    topRow.className = 'review-card-top';
    
    const qNum = document.createElement('span');
    qNum.className = 'review-q-num';
    qNum.textContent = `QUESTION ${i + 1}`;
    
    const statusTag = document.createElement('span');
    statusTag.className = `review-status-tag ${ans.correct ? 'tag-correct' : 'tag-incorrect'}`;
    statusTag.textContent = ans.correct ? 'Correct' : ans.selected === -1 ? 'Timed Out' : 'Incorrect';
    
    topRow.appendChild(qNum);
    topRow.appendChild(statusTag);

    const qText = document.createElement('h3');
    qText.className = 'review-question-text';
    qText.textContent = ans.question.question;

    const optGrid = document.createElement('div');
    optGrid.className = 'review-options';
    
    ans.question.options.forEach((opt, idx) => {
      const optDiv = document.createElement('div');
      optDiv.className = 'review-opt';
      
      if (idx === ans.selected) optDiv.classList.add('user-picked');
      if (idx === ans.question.answer) optDiv.classList.add('correct-answer');
      
      const letter = document.createElement('span');
      letter.className = 'review-opt-letter';
      letter.textContent = String.fromCharCode(65 + idx);
      
      const text = document.createElement('span');
      text.textContent = opt;
      
      optDiv.appendChild(letter);
      optDiv.appendChild(text);
      optGrid.appendChild(optDiv);
    });

    const expDiv = document.createElement('div');
    expDiv.className = 'review-explanation';
    
    const expTitle = document.createElement('div');
    expTitle.className = 'explanation-title';
    expTitle.textContent = 'Explanation';
    
    const expText = document.createElement('div');
    expText.className = 'explanation-content';
    expText.textContent = ans.question.explanation || 'No explanation provided for this question.';

    expDiv.appendChild(expTitle);
    expDiv.appendChild(expText);

    card.appendChild(topRow);
    card.appendChild(qText);
    card.appendChild(optGrid);
    card.appendChild(expDiv);
    
    container.appendChild(card);
  });
}

/* ==========================================================================
   TROPHY BADGES & PROFILE OVERLAY RENDERS
   ========================================================================== */

function renderBadgesModalList() {
  const container = document.getElementById('modal-badges-grid');
  container.innerHTML = '';

  BADGES.forEach(badge => {
    const unlocked = profile.unlockedBadges.includes(badge.id);
    
    const item = document.createElement('div');
    item.className = `badge-item ${unlocked ? 'unlocked' : 'locked'}`;
    
    const icon = document.createElement('div');
    icon.className = 'badge-icon';
    icon.textContent = unlocked ? badge.icon : '🔒';
    
    const info = document.createElement('div');
    info.className = 'badge-info';
    
    const title = document.createElement('span');
    title.className = 'badge-title';
    title.textContent = badge.name;
    
    const desc = document.createElement('span');
    desc.className = 'badge-desc';
    desc.textContent = badge.desc;
    
    info.appendChild(title);
    info.appendChild(desc);
    item.appendChild(icon);
    item.appendChild(info);
    
    container.appendChild(item);
  });
}

function renderProfileModalDetails() {
  document.getElementById('profile-lvl-num').textContent = profile.level;
  
  const xpNeeded = profile.level * 100;
  const pct = Math.min((profile.xp / xpNeeded) * 100, 100);
  document.getElementById('profile-xp-fill').style.width = `${pct}%`;
  document.getElementById('profile-xp-curr').textContent = `${profile.xp} XP`;
  document.getElementById('profile-xp-next').textContent = `${xpNeeded} XP`;
  document.getElementById('profile-xp-needed').textContent = `Need ${xpNeeded - profile.xp} XP to level up.`;

  // Quick stats card
  document.getElementById('profile-stat-games').textContent = profile.gamesPlayed;
  
  const totalAcc = profile.totalAnswers > 0 ? Math.round((profile.correctAnswers / profile.totalAnswers) * 100) : 0;
  document.getElementById('profile-stat-acc').textContent = `${totalAcc}%`;
  document.getElementById('profile-stat-streak').textContent = profile.streak;

  // Change avatar base on level milestones
  const avatar = document.querySelector('.profile-avatar');
  const name = document.getElementById('profile-name');
  if (profile.level >= 10) {
    avatar.textContent = '🧙‍♂️';
    name.textContent = 'Arch-Mage Trivia God';
  } else if (profile.level >= 5) {
    avatar.textContent = '🧑‍🎓';
    name.textContent = 'Honors Scholar';
  } else if (profile.level >= 3) {
    avatar.textContent = '🕵️‍♂️';
    name.textContent = 'Trivia Detective';
  } else {
    avatar.textContent = '👶';
    name.textContent = 'Trivia Novice';
  }
}

function triggerLevelUpVisuals(oldLvl, newLvl) {
  // Inject level banner animation
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '10%';
  overlay.style.left = '50%';
  overlay.style.transform = 'translate(-50%, -50%)';
  overlay.style.background = 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)';
  overlay.style.color = '#fff';
  overlay.style.padding = '1.5rem 3rem';
  overlay.style.borderRadius = '16px';
  overlay.style.fontSize = '1.75rem';
  overlay.style.fontWeight = '800';
  overlay.style.zIndex = '9999';
  overlay.style.boxShadow = '0 10px 40px rgba(168, 85, 247, 0.5)';
  overlay.style.pointerEvents = 'none';
  overlay.style.textAlign = 'center';
  overlay.innerHTML = `🎉 LEVEL UP! 🎉<br><span style="font-size: 1.15rem; font-weight: 500;">Level ${oldLvl} ➜ Level ${newLvl}</span>`;
  
  document.body.appendChild(overlay);
  
  // Confetti celebration
  confetti.burst();

  // Fade out banner
  setTimeout(() => {
    overlay.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    overlay.style.opacity = '0';
    overlay.style.transform = 'translate(-50%, -80%)';
    setTimeout(() => overlay.remove(), 800);
  }, 3000);
}

/* ==========================================================================
   CUSTOM QUIZ CREATOR LOGIC
   ========================================================================== */

function initCreatorScreen() {
  document.getElementById('custom-quiz-title').value = '';
  document.getElementById('custom-quiz-difficulty').value = 'medium';
  
  const container = document.getElementById('creator-questions-list');
  container.innerHTML = '';
  
  // Add first question automatically
  addCreatorQuestionBlock();
}

function updateCreatorQuestionCount() {
  const blocks = document.querySelectorAll('.creator-question-block');
  document.getElementById('creator-question-count').textContent = blocks.length;
}

function addCreatorQuestionBlock() {
  const container = document.getElementById('creator-questions-list');
  const count = container.children.length;
  
  if (count >= 15) {
    alert('Maximum 15 questions allowed per custom quiz.');
    return;
  }

  const block = document.createElement('div');
  block.className = 'creator-question-block';
  block.dataset.index = count;

  block.innerHTML = `
    <div class="creator-q-header">
      <span class="creator-q-num">QUESTION ${count + 1}</span>
      ${count > 0 ? '<button type="button" class="remove-q-btn">Remove</button>' : ''}
    </div>

    <div class="creator-grid-inputs">
      <div class="form-group">
        <label>Question Prompt</label>
        <input type="text" class="q-prompt-input" placeholder="e.g. Which programming language is known as the language of the web?" required>
      </div>

      <div class="form-group">
        <label>Answer Choices & Correct Selection</label>
        <div class="creator-options-matrix">
          <div class="option-input-wrapper correct-selected">
            <label class="correct-radio-label" title="Mark Option A as correct">
              <input type="radio" name="correct-radio-${count}" class="correct-radio" value="0" checked>
            </label>
            <input type="text" class="q-opt-input" placeholder="Option A" value="JavaScript" required>
          </div>
          <div class="option-input-wrapper">
            <label class="correct-radio-label" title="Mark Option B as correct">
              <input type="radio" name="correct-radio-${count}" class="correct-radio" value="1">
            </label>
            <input type="text" class="q-opt-input" placeholder="Option B" value="Python" required>
          </div>
          <div class="option-input-wrapper">
            <label class="correct-radio-label" title="Mark Option C as correct">
              <input type="radio" name="correct-radio-${count}" class="correct-radio" value="2">
            </label>
            <input type="text" class="q-opt-input" placeholder="Option C" value="Java" required>
          </div>
          <div class="option-input-wrapper">
            <label class="correct-radio-label" title="Mark Option D as correct">
              <input type="radio" name="correct-radio-${count}" class="correct-radio" value="3">
            </label>
            <input type="text" class="q-opt-input" placeholder="Option D" value="C++" required>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label>Explanation (Optional)</label>
        <textarea class="q-exp-input" rows="2" placeholder="e.g. JavaScript is the primary programming language used for client-side web scripting."></textarea>
      </div>
    </div>
  `;

  // Bind radio toggle background coloring
  const radios = block.querySelectorAll('.correct-radio');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      block.querySelectorAll('.option-input-wrapper').forEach(w => w.classList.remove('correct-selected'));
      radio.closest('.option-input-wrapper').classList.add('correct-selected');
    });
  });

  // Bind remove button
  const removeBtn = block.querySelector('.remove-q-btn');
  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      block.remove();
      reindexCreatorQuestions();
      updateCreatorQuestionCount();
      sfx.play('click');
    });
  }

  container.appendChild(block);
  updateCreatorQuestionCount();
  sfx.play('click');
}

function reindexCreatorQuestions() {
  const blocks = document.querySelectorAll('.creator-question-block');
  blocks.forEach((block, idx) => {
    block.dataset.index = idx;
    block.querySelector('.creator-q-num').textContent = `QUESTION ${idx + 1}`;
    
    const radios = block.querySelectorAll('.correct-radio');
    radios.forEach(r => {
      r.setAttribute('name', `correct-radio-${idx}`);
    });
  });
}

function saveCustomQuizForm() {
  const title = document.getElementById('custom-quiz-title').value.trim();
  const difficulty = document.getElementById('custom-quiz-difficulty').value;
  const blocks = document.querySelectorAll('.creator-question-block');

  if (!title) {
    alert('Please enter a title for your custom quiz.');
    return;
  }

  if (blocks.length === 0) {
    alert('A custom quiz must contain at least 1 question.');
    return;
  }

  const quizQuestions = [];
  let valid = true;

  blocks.forEach((block, idx) => {
    const prompt = block.querySelector('.q-prompt-input').value.trim();
    const exp = block.querySelector('.q-exp-input').value.trim();
    
    const optInputs = block.querySelectorAll('.q-opt-input');
    const options = Array.from(optInputs).map(input => input.value.trim());
    
    const checkedRadio = block.querySelector('.correct-radio:checked');
    const correctVal = checkedRadio ? parseInt(checkedRadio.value, 10) : 0;

    if (!prompt) {
      alert(`Question ${idx + 1} has an empty prompt.`);
      valid = false;
      return;
    }

    if (options.some(opt => !opt)) {
      alert(`Question ${idx + 1} has one or more empty option choices.`);
      valid = false;
      return;
    }

    quizQuestions.push({
      id: `custom_q_${Date.now()}_${idx}`,
      question: prompt,
      options: options,
      answer: correctVal,
      explanation: exp || 'You got this custom question correct!'
    });
  });

  if (!valid) return;

  const newQuiz = {
    id: `quiz_${Date.now()}`,
    title: title,
    difficulty: difficulty,
    questions: quizQuestions
  };

  profile.customQuizzes = profile.customQuizzes || [];
  profile.customQuizzes.push(newQuiz);
  
  // Check badge unlock for creator
  checkAchievements();
  
  saveProfile();

  alert(`"${title}" quiz saved successfully! You can select it in the categories list to play.`);
  
  updateHomepageCustomCategory();
  
  // Open setup with custom categories selected
  showScreen('home');
  
  const customBtn = document.getElementById('custom-cat-btn');
  if (customBtn) {
    document.querySelectorAll('#category-selector button').forEach(b => b.classList.remove('active'));
    customBtn.classList.remove('hidden');
    customBtn.classList.add('active');
  }
}

/* ==========================================================================
   UTILITY HELPER FUNCTIONS
   ========================================================================= */

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
