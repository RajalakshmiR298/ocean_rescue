/**
 * Ocean Rescue Summit 2026 - Interactive Application Script
 * Core features: State management, sound synthesis, game logic, animations, and transitions.
 */

// Global State
const state = {
  progress: 0,
  trashCleared: 0,
  totalTrash: 100,
  coralPiecesPlaced: 0,
  totalCoralPieces: 5,
  unlockedCreatures: new Set(),
  unlockedAchievements: new Set(),
  factsUnlocked: new Set(),
  deepSeaUnlocked: false,
  registrationSubmitted: false
};

// 20 Educational Facts
const oceanFacts = [
  "Over 8 million tons of plastic enter our oceans every single year.",
  "A single plastic bottle can take over 450 years to decompose in water.",
  "By 2050, there could be more plastic in the oceans than fish by weight.",
  "Coral reefs support over 25% of all marine life, despite covering under 0.1% of the seabed.",
  "Ocean plankton produce more than 50% of the Earth's oxygen.",
  "More than 70% of our planet's surface is covered by oceans.",
  "The Great Pacific Garbage Patch is now twice the size of Texas.",
  "Marine plastic debris kills over 100,000 marine mammals and 1 million seabirds annually.",
  "Over half of all coral reefs worldwide have already been lost or severely damaged.",
  "Plastic waste has been found in the Mariana Trench, 11 kilometers deep.",
  "Sea turtles mistake drifting plastic bags for jellyfish, their main prey.",
  "Microplastics have been detected in drinking water, table salt, and human tissue.",
  "Over 90% of the world's large fish stocks are currently depleted or overexploited.",
  "A plastic grocery bag is used for an average of 12 minutes but lasts 20 years in nature.",
  "Abandoned or lost fishing gear (ghost nets) makes up 10% of all marine litter.",
  "Ocean acidity has surged by 30% since the onset of the industrial era.",
  "The Blue Whale is the largest animal ever, reaching lengths up to 30 meters.",
  "Bioluminescence is used by nearly 90% of deep-sea organisms for survival.",
  "Sea anemones are predatory animals, not plants, despite their floral shapes.",
  "Restoring coastal wetlands captures carbon up to 10 times faster than land forests."
];

// Marine Life Database
const marineLifeData = {
  clownfish: {
    name: "Clownfish",
    type: "Reef Dweller",
    status: "Secure",
    desc: "Famous for their symbiotic relationship with sea anemones. Anemones provide shelter, while clownfish protect them from predators and clean off debris.",
    danger: "Bleached corals destroy their anemone homes, leaving them unprotected against predators.",
    svg: `<svg viewBox="0 0 120 80" width="100" height="66">
            <path fill="#FF7F27" d="M15,40 C40,15 70,20 95,35 C105,28 115,22 120,30 C120,42 115,58 120,50 C115,58 105,52 95,45 C70,60 40,65 15,40 Z" />
            <path fill="#FFFFFF" stroke="#000000" stroke-width="1.5" d="M38,26 C35,32 35,48 38,54 C45,56 46,24 38,26 Z M72,32 C68,36 68,44 72,48 C76,49 78,31 72,32 Z" />
            <circle cx="25" cy="39" r="3" fill="#000000" />
            <path fill="#FF7F27" stroke="#000000" d="M50,22 C48,12 58,15 62,24 Z M52,58 C50,68 60,65 64,56 Z" />
          </svg>`
  },
  seahorse: {
    name: "Seahorse",
    type: "Shallow Bay Dweller",
    status: "Vulnerable",
    desc: "A unique fish species where males carry eggs in a brood pouch. They use prehensile tails to anchor onto sea grasses.",
    danger: "Destruction of coastal estuaries and marine litter entanglement.",
    svg: `<svg viewBox="0 0 100 80" width="80" height="64">
            <path fill="#FFB90F" stroke="#B8860B" stroke-width="1" d="M50,5 C58,5 64,12 60,22 C58,26 52,28 50,30 C58,35 60,48 50,58 C42,66 46,75 52,80 C42,82 35,76 38,68 C40,62 38,54 42,46 C44,40 40,32 44,24 L38,20 C38,15 44,5 50,5 Z" />
            <circle cx="48" cy="12" r="2.5" fill="#000000" />
            <path fill="none" stroke="#B8860B" stroke-width="2" d="M40,24 Q30,28 38,34 Q32,40 42,44" />
          </svg>`
  },
  turtle: {
    name: "Green Sea Turtle",
    type: "Migratory Reptile",
    status: "Endangered",
    desc: "Ancient mariners that migrate thousands of miles. They act as grazing lawns for sea grass beds, keeping them healthy.",
    danger: "They consume plastic bags mistaking them for jellyfish, creating fatal blockages in their digestion.",
    svg: `<svg viewBox="0 0 100 80" width="100" height="80">
            <path fill="#2E8B57" stroke="#1E5C3A" stroke-width="1.5" d="M30,40 C30,22 40,15 50,15 C60,15 70,22 70,40 C70,55 60,65 50,65 C40,65 30,55 30,40 Z" />
            <path fill="#8FBC8F" d="M50,5 C54,5 56,10 50,15 C44,10 46,5 50,5 Z" />
            <path fill="#3CB371" d="M32,25 C18,15 10,20 18,32 C23,38 30,35 32,30 Z M68,25 C82,15 90,20 82,32 C77,38 70,35 68,30 Z" />
            <path fill="#3CB371" d="M35,55 C25,62 20,68 28,72 C32,74 38,65 37,60 Z M65,55 C75,62 80,68 72,72 C68,74 62,65 63,60 Z" />
            <path fill="none" stroke="#1E5C3A" stroke-width="1" d="M50,22 L50,58 M36,32 L64,32 M34,46 L66,46" />
          </svg>`
  },
  dolphin: {
    name: "Bottlenose Dolphin",
    type: "Marine Mammal",
    status: "Protected",
    desc: "Highly intelligent creatures using echolocation to navigate and hunt in social pods.",
    danger: "Acoustic pollution, getting caught in commercial ghost nets, and toxic chemical buildup.",
    svg: `<svg viewBox="0 0 100 60" width="100" height="60">
            <path fill="#4facfe" d="M5,42 C25,25 50,15 72,15 C82,15 90,20 98,25 C88,27 82,34 78,40 C63,44 45,46 25,48 C15,48 5,46 5,42 Z" />
            <path fill="#00f2fe" d="M58,23 C50,20 30,22 18,35 C28,26 48,24 58,23 Z" opacity="0.4" />
            <path fill="#4facfe" d="M60,16 L68,6 L70,16 Z" />
            <circle cx="85" cy="22" r="2" fill="#000000" />
          </svg>`
  },
  mantaray: {
    name: "Manta Ray",
    type: "Elasmobranch Filter-feeder",
    status: "Vulnerable",
    desc: "Possess the largest brain-to-body ratio of any fish. They are gentle filter feeders gliding through open waters.",
    danger: "Ingestion of microplastics during filter feeding and strike risks from maritime traffic.",
    svg: `<svg viewBox="0 0 100 70" width="100" height="70">
            <path fill="#2c3e50" d="M5,32 C28,26 40,15 50,15 C60,15 72,26 95,32 C78,40 64,44 50,44 C36,44 22,40 5,32 Z" />
            <path fill="#ecf0f1" d="M40,15 C45,15 47,24 50,24 C53,24 55,15 60,15 C57,17 56,22 50,22 C44,22 43,17 40,15 Z" />
            <path fill="none" stroke="#2c3e50" stroke-width="2" d="M50,44 L50,65" />
            <path fill="#2c3e50" d="M43,15 C42,11 45,9 46,12 Z M57,15 C58,11 55,9 54,12 Z" />
          </svg>`
  },
  whaleshark: {
    name: "Whale Shark",
    type: "Filter-feeding Shark",
    status: "Endangered",
    desc: "The largest living fish species, identifiable by beautiful patterns of white spots. They migrate massive distances.",
    danger: "Plagued by climate shifts altering plankton locations and microplastics entering their giant mouths.",
    svg: `<svg viewBox="0 0 100 50" width="120" height="60">
            <path fill="#1b2a47" d="M5,25 C20,20 45,10 70,12 C80,14 88,18 95,22 C88,25 82,30 75,32 C60,34 30,33 5,25 Z" />
            <path fill="#1b2a47" d="M62,11 L68,3 L70,11 Z" />
            <circle cx="30" cy="22" r="0.8" fill="#ffffff" /><circle cx="35" cy="24" r="0.8" fill="#ffffff" /><circle cx="40" cy="20" r="0.8" fill="#ffffff" />
            <circle cx="45" cy="22" r="0.8" fill="#ffffff" /><circle cx="50" cy="25" r="0.8" fill="#ffffff" /><circle cx="55" cy="21" r="0.8" fill="#ffffff" />
            <circle cx="60" cy="23" r="0.8" fill="#ffffff" /><circle cx="65" cy="18" r="0.8" fill="#ffffff" /><circle cx="70" cy="20" r="0.8" fill="#ffffff" />
            <circle cx="75" cy="22" r="0.8" fill="#ffffff" />
          </svg>`
  }
};

// SVG templates for Trash Items
const trashSVGs = {
  bottle: `<svg viewBox="0 0 24 48" width="24" height="48">
            <path d="M8,10 L16,10 L16,14 L19,17 L19,44 L5,44 L5,17 L8,14 Z" fill="rgba(255, 255, 255, 0.4)" stroke="rgba(255, 255, 255, 0.6)" stroke-width="2" />
            <path d="M10,2 L14,2 L14,6 L10,6 Z" fill="#3b82f6" />
            <path d="M7,24 H17 V28 H7 Z" fill="#ef4444" opacity="0.6"/>
          </svg>`,
  bag: `<svg viewBox="0 0 40 40" width="40" height="40">
          <path d="M10,12 Q6,20 10,38 L30,38 Q34,20 30,12 Z" fill="rgba(255, 255, 255, 0.3)" stroke="rgba(255, 255, 255, 0.5)" stroke-width="2" />
          <path d="M10,12 C10,6 15,4 18,12 M30,12 C30,6 25,4 22,12" fill="none" stroke="rgba(255, 255, 255, 0.5)" stroke-width="2" />
        </svg>`,
  can: `<svg viewBox="0 0 24 36" width="24" height="36">
          <rect x="3" y="4" width="18" height="28" rx="3" fill="#9ca3af" stroke="#4b5563" stroke-width="2" />
          <ellipse cx="12" cy="4" rx="9" ry="2" fill="#d1d5db" stroke="#4b5563" stroke-width="1.5" />
          <ellipse cx="12" cy="32" rx="9" ry="2" fill="#4b5563" />
          <path d="M6,14 Q12,18 18,14" stroke="#e11d48" stroke-width="2" fill="none" opacity="0.8" />
        </svg>`,
  net: `<svg viewBox="0 0 50 50" width="50" height="50">
          <path d="M5,5 L45,45 M5,15 L35,45 M15,5 L45,35 M5,25 L25,45 M25,5 L45,25 M5,35 L15,45 M35,5 L45,15" stroke="#78350f" stroke-width="2" opacity="0.6" />
          <path d="M45,5 L5,45 M35,5 L5,35 M45,15 L15,45 M25,5 L5,25 M45,25 L25,45 M15,5 L5,15 M45,35 L35,45" stroke="#78350f" stroke-width="2" opacity="0.6" />
        </svg>`,
  cup: `<svg viewBox="0 0 30 40" width="30" height="40">
          <path d="M5,5 L8,35 Q15,38 22,35 L25,5 Z" fill="rgba(255, 255, 255, 0.35)" stroke="rgba(255, 255, 255, 0.6)" stroke-width="2" />
          <line x1="2" y1="5" x2="28" y2="5" stroke="rgba(255, 255, 255, 0.6)" stroke-width="3" />
          <path d="M8,18 H22 V22 H8 Z" fill="#eab308" opacity="0.5" />
        </svg>`,
  wrapper: `<svg viewBox="0 0 40 24" width="40" height="24">
              <path d="M4,12 L10,6 L30,6 L36,12 L30,18 L10,18 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5" />
              <path d="M10,6 L10,18 M30,6 L30,18" stroke="#78350f" stroke-width="1.5" />
              <path d="M5,12 H35" stroke="rgba(255, 255, 255, 0.2)" stroke-width="2" />
            </svg>`,
  cap: `<svg viewBox="0 0 24 24" width="20" height="20">
          <circle cx="12" cy="12" r="10" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2" />
          <circle cx="12" cy="12" r="7" fill="none" stroke="#1d4ed8" stroke-dasharray="2,2" stroke-width="1.5" />
        </svg>`,
  straw: `<svg viewBox="0 0 8 40" width="8" height="40">
            <line x1="4" y1="2" x2="4" y2="38" stroke="#f43f5e" stroke-width="4" stroke-linecap="round" />
            <line x1="4" y1="12" x2="4" y2="18" stroke="#ffffff" stroke-width="4" stroke-dasharray="2,2" />
          </svg>`,
  container: `<svg viewBox="0 0 36 30" width="36" height="30">
                <rect x="4" y="6" width="28" height="20" rx="4" fill="rgba(255, 255, 255, 0.25)" stroke="rgba(255, 255, 255, 0.5)" stroke-width="2" />
                <ellipse cx="18" cy="6" rx="10" ry="3" fill="rgba(255, 255, 255, 0.4)" stroke="rgba(255, 255, 255, 0.5)" stroke-width="1.5" />
              </svg>`
};

// Sound effects removed completely
function playSound(type) {
  // Sound disabled
}

// Particle Emitters
function spawnSplashParticles(x, y, container = document.body) {
  const particleCount = 12;
  const containerRect = container.getBoundingClientRect();
  const absoluteX = x - containerRect.left;
  const absoluteY = y - containerRect.top;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'splash-particle';
    particle.style.left = `${absoluteX}px`;
    particle.style.top = `${absoluteY}px`;
    
    // Spread direction
    const angle = Math.random() * Math.PI * 2;
    const distance = 20 + Math.random() * 60;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 10; // bias upward
    
    particle.style.setProperty('--dx', `${dx}px`);
    particle.style.setProperty('--dy', `${dy}px`);
    
    // Randomize aqua/greenish-cyan hues
    const colors = ['#00f2fe', '#00f260', '#a8ff78', '#fff'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    container.appendChild(particle);
    
    setTimeout(() => {
      particle.remove();
    }, 600);
  }
}

// ambient bubbles generator
function initAmbientBubbles() {
  const container = document.getElementById('ambient-bubbles');
  if (!container) return;

  setInterval(() => {
    // Generate bubble
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    
    const size = 5 + Math.random() * 25;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    
    bubble.style.left = `${Math.random() * 100}vw`;
    
    // speed
    const duration = 5 + Math.random() * 10;
    bubble.style.animationDuration = `${duration}s`;
    
    // drift
    const drift = -50 + Math.random() * 100;
    bubble.style.setProperty('--drift', `${drift}px`);
    
    container.appendChild(bubble);
    
    setTimeout(() => {
      bubble.remove();
    }, duration * 1000);
  }, 800);
}

// Knowledge Bubbles: floating bubbles containing facts
function spawnKnowledgeBubble() {
  const container = document.getElementById('ambient-bubbles');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = 'bubble knowledge-bubble';
  
  // Style knowledge bubbles as glowing yellow/cyan
  bubble.style.border = '2px solid var(--color-primary)';
  bubble.style.background = 'rgba(0, 242, 254, 0.15)';
  bubble.style.boxShadow = '0 0 10px rgba(0, 242, 254, 0.4)';
  bubble.style.cursor = 'pointer';
  
  const size = 30;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.left = `${10 + Math.random() * 80}vw`;

  const duration = 10 + Math.random() * 8;
  bubble.style.animationDuration = `${duration}s`;
  const drift = -80 + Math.random() * 160;
  bubble.style.setProperty('--drift', `${drift}px`);

  bubble.addEventListener('click', (e) => {
    e.stopPropagation();
    playSound('pop');
    spawnSplashParticles(e.clientX, e.clientY);
    triggerFactToast();
    bubble.remove();
  });

  container.appendChild(bubble);

  setTimeout(() => {
    if (bubble.parentNode) bubble.remove();
  }, duration * 1000);
}

// Trigger sliding fact toast
function triggerFactToast(customText = null) {
  const toast = document.getElementById('fact-card-toast');
  const textEl = document.getElementById('fact-toast-text');
  
  // select random fact
  const fact = customText || oceanFacts[Math.floor(Math.random() * oceanFacts.length)];
  textEl.innerText = fact;
  
  toast.classList.add('open');
  
  // Record fact discovery count
  state.factsUnlocked.add(fact);
  
  // Update Live metrics of facts cleared if applicable, or just let users view it
  // Close automatically after 8 seconds
  if (window.factToastTimer) clearTimeout(window.factToastTimer);
  window.factToastTimer = setTimeout(() => {
    toast.classList.remove('open');
  }, 8000);
}

// Dynamic Ocean Transformation
function updateOceanTheme() {
  const body = document.body;
  const murkyOverlay = document.getElementById('murky-overlay');
  const lightRays = document.getElementById('light-rays');
  const levelText = document.getElementById('status-level');

  // Change CSS variables dynamically based on progress
  if (state.progress < 20) {
    // 0 - 20%: Murky State
    document.documentElement.style.setProperty('--water-top', '#09151e');
    document.documentElement.style.setProperty('--water-mid', '#102120');
    document.documentElement.style.setProperty('--water-bottom', '#050b0f');
    if (murkyOverlay) murkyOverlay.style.opacity = '1';
    if (lightRays) lightRays.style.opacity = '0';
    if (levelText) {
      levelText.innerText = "Murky & Polluted";
      levelText.style.color = "var(--color-accent)";
    }
  } else if (state.progress >= 20 && state.progress < 40) {
    // 20 - 40%: Transitional teal
    document.documentElement.style.setProperty('--water-top', '#0b2638');
    document.documentElement.style.setProperty('--water-mid', '#0e3a47');
    document.documentElement.style.setProperty('--water-bottom', '#061320');
    if (murkyOverlay) murkyOverlay.style.opacity = '0.6';
    if (lightRays) lightRays.style.opacity = '0.2';
    if (levelText) {
      levelText.innerText = "Partially Restored";
      levelText.style.color = "rgba(0, 242, 254, 0.8)";
    }
  } else if (state.progress >= 40 && state.progress < 60) {
    // 40 - 60%: Cleaner water, spawn fish
    document.documentElement.style.setProperty('--water-top', '#0c3852');
    document.documentElement.style.setProperty('--water-mid', '#0e556e');
    document.documentElement.style.setProperty('--water-bottom', '#071829');
    if (murkyOverlay) murkyOverlay.style.opacity = '0.4';
    if (lightRays) lightRays.style.opacity = '0.4';
    if (levelText) {
      levelText.innerText = "Rebounding Ecosystem";
      levelText.style.color = "var(--color-primary)";
    }
  } else if (state.progress >= 60 && state.progress < 80) {
    // 60 - 80%: Coral blooming
    document.documentElement.style.setProperty('--water-top', '#09476b');
    document.documentElement.style.setProperty('--water-mid', '#0d6f8f');
    document.documentElement.style.setProperty('--water-bottom', '#051f38');
    if (murkyOverlay) murkyOverlay.style.opacity = '0.2';
    if (lightRays) lightRays.style.opacity = '0.6';
    if (levelText) {
      levelText.innerText = "Thriving Coral Bed";
      levelText.style.color = "var(--color-secondary)";
    }
  } else {
    // 80 - 100%: Crystal clear water
    document.documentElement.style.setProperty('--water-top', '#004c77');
    document.documentElement.style.setProperty('--water-mid', '#007ca8');
    document.documentElement.style.setProperty('--water-bottom', '#061f36');
    if (murkyOverlay) murkyOverlay.style.opacity = '0';
    if (lightRays) lightRays.style.opacity = '0.9';
    if (levelText) {
      levelText.innerText = "Pristine Aquatic Haven";
      levelText.style.color = "var(--color-secondary)";
    }
  }

  // Adjust Deep Sea portal locks based on progress
  updateDeepSeaLock();
}



// Scatter Trash items dynamically
function scatterTrash(count, targetContainerId, areaClass) {
  state.totalTrash = 100;
  const container = document.getElementById(targetContainerId);
  if (!container) return;

  const types = ['bottle', 'bag', 'can', 'net', 'cup', 'wrapper', 'cap', 'straw', 'container'];

  for (let i = 0; i < count; i++) {
    const trash = document.createElement('div');
    trash.className = `trash-item ${areaClass}`;
    
    const type = types[Math.floor(Math.random() * types.length)];
    trash.innerHTML = trashSVGs[type];
    trash.dataset.type = type;
    
    // Randomize properties to place items at different depths, sizes, rotation angles, speeds, and drift distances
    const scale = 0.5 + Math.random() * 0.9; // 0.5 to 1.4 scale
    const rotation = Math.random() * 360;
    const zIndex = Math.floor(10 + Math.random() * 11); // Depth representation: z-index 10 to 20
    const opacity = 0.45 + (zIndex - 10) * 0.045; // Deeper items (lower zIndex) are slightly more faded
    const duration = 5 + Math.random() * 7; // Moving speeds: 5s to 12s
    const driftX = -15 + Math.random() * 30; // Horizontal drift: -15px to +15px
    const bobY = -12 - Math.random() * 18; // Vertical bobbing height: -12px to -30px
    const driftAngle = -10 + Math.random() * 20; // Rotation shift during bob: -10 to +10 degrees
    
    trash.style.setProperty('--scale', scale);
    trash.style.setProperty('--rotation', `${rotation}deg`);
    trash.style.setProperty('--z-index', zIndex);
    trash.style.setProperty('--opacity', opacity);
    trash.style.setProperty('--anim-duration', `${duration}s`);
    trash.style.setProperty('--drift-x', `${driftX}px`);
    trash.style.setProperty('--bob-y', `${bobY}px`);
    trash.style.setProperty('--drift-angle', `${driftAngle}deg`);
    
    // Scatter coordinates (spread across the entire area)
    const left = Math.random() * 92;
    const top = Math.random() * 88;
    
    trash.style.left = `${left}%`;
    trash.style.top = `${top}%`;
    
    // speed bobbing delay
    trash.style.animationDelay = `${-Math.random() * duration}s`;
    
    // Add Click listener
    trash.addEventListener('click', (e) => {
      e.stopPropagation();
      clearTrashItem(trash, e.clientX, e.clientY);
    });

    container.appendChild(trash);
  }
}

// Clear a specific piece of trash
function clearTrashItem(element, clickX, clickY) {
  if (element.classList.contains('clearing')) return;
  element.classList.add('clearing');
  
  playSound('pop');
  spawnSplashParticles(clickX, clickY);

  setTimeout(() => {
    element.remove();
  }, 500);

  // Update State
  state.trashCleared++;
  
  // Reward progress
  addProgress(0.85);
  
  // Triggers educational fact
  triggerFactToast();
  
  // Check achievements
  checkAchievements();
  
  // Update dashboard metrics directly
  updateStatsDashboard();
}

// Add progress with boundaries
function addProgress(amount) {
  state.progress = Math.min(100, state.progress + amount);
  // Round to 1 decimal place
  state.progress = Math.round(state.progress * 10) / 10;
  
  // Trigger animations & checks
  updateProgressUI();
  updateOceanTheme();
  checkMarineSpeciesDiscovery();
}

// Update Global Progress indicators
function updateProgressUI() {
  const pctString = `${Math.floor(state.progress)}%`;
  
  // Navbar widget
  const barNav = document.getElementById('progress-bar-nav');
  const textNav = document.getElementById('progress-text');
  if (barNav) barNav.style.width = pctString;
  if (textNav) textNav.innerText = pctString;

  // Cleanup Status board
  const barMission = document.getElementById('mission-bar-fill');
  const textMission = document.getElementById('mission-pct');
  const textCleared = document.getElementById('status-cleared');
  
  if (barMission) barMission.style.width = pctString;
  if (textMission) textMission.innerText = pctString;
  if (textCleared) textCleared.innerText = `${state.trashCleared} / ${state.totalTrash}`;
  
  // Drawer metrics
  const drawerCleared = document.getElementById('drawer-stat-cleared');
  const drawerProgress = document.getElementById('drawer-stat-progress');
  if (drawerCleared) drawerCleared.innerText = state.trashCleared;
  if (drawerProgress) drawerProgress.innerText = pctString;
}

// Hidden Marine Species Discovery Checking
function checkMarineSpeciesDiscovery() {
  Object.keys(marineLifeData).forEach((key) => {
    const data = marineLifeData[key];
    const card = document.getElementById(`species-${key}`);
    const threshold = parseInt(card.dataset.threshold, 10);
    
    if (state.progress >= threshold && !state.unlockedCreatures.has(key)) {
      // Unlock creature!
      state.unlockedCreatures.add(key);
      card.classList.remove('locked');
      card.classList.add('unlocked');
      
      // Update info text
      const factEl = card.querySelector('.spec-fact');
      if (factEl) factEl.innerText = data.desc;
      
      // Play Synthesized sound
      playSound('chime');
      
      // Launch custom Modal alert
      launchSpeciesModal(data);
      
      // Toast notification for achievement drawer
      triggerToastNotification("Marine Species Unlocked!", `Returned the ${data.name} to the bay.`);
      
      // Update achievements
      checkAchievements();
    }
  });
}

// Launch Creature discovery modal
function launchSpeciesModal(data) {
  const modal = document.getElementById('species-modal');
  const overlay = document.getElementById('species-modal-overlay');
  
  document.getElementById('modal-species-name').innerText = data.name;
  document.getElementById('modal-species-type').innerText = data.type;
  document.getElementById('modal-species-status').innerText = data.status;
  document.getElementById('modal-species-desc').innerText = data.desc;
  document.getElementById('modal-species-danger').innerText = data.danger;
  
  const imgContainer = document.getElementById('modal-species-img');
  imgContainer.innerHTML = data.svg;
  
  modal.classList.add('open');
  overlay.classList.add('open');
}

// Close Creature discovery modal
function closeSpeciesModal() {
  const modal = document.getElementById('species-modal');
  const overlay = document.getElementById('species-modal-overlay');
  if (modal) modal.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
}



// Achievements checker
function checkAchievements() {
  const alerts = [];
  
  // 1. First Cleanup
  if (state.trashCleared >= 1 && !state.unlockedAchievements.has('first-clean')) {
    state.unlockedAchievements.add('first-clean');
    unlockBadgeUI('badge-first-clean');
    alerts.push("First Cleanup");
  }
  
  // 2. Plastic Hunter
  if (state.trashCleared >= 10 && !state.unlockedAchievements.has('plastic-hunter')) {
    state.unlockedAchievements.add('plastic-hunter');
    unlockBadgeUI('badge-plastic-hunter');
    alerts.push("Plastic Hunter");
  }
  
  // 3. Coral Restorer
  if (state.coralPiecesPlaced >= 5 && !state.unlockedAchievements.has('coral-restorer')) {
    state.unlockedAchievements.add('coral-restorer');
    unlockBadgeUI('badge-coral-restorer');
    alerts.push("Coral Restorer");
  }
  
  // 4. Marine Explorer
  if (state.unlockedCreatures.size >= 6 && !state.unlockedAchievements.has('marine-explorer')) {
    state.unlockedAchievements.add('marine-explorer');
    unlockBadgeUI('badge-marine-explorer');
    alerts.push("Marine Explorer");
  }
  
  // 5. Ocean Guardian (Progress >= 70%)
  if (state.progress >= 70 && !state.unlockedAchievements.has('ocean-guardian')) {
    state.unlockedAchievements.add('ocean-guardian');
    unlockBadgeUI('badge-ocean-guardian');
    alerts.push("Ocean Guardian");
  }
  
  // 6. 100% Recovery Hero
  if (state.progress >= 100 && !state.unlockedAchievements.has('hero-100')) {
    state.unlockedAchievements.add('hero-100');
    unlockBadgeUI('badge-hero-100');
    alerts.push("100% Recovery Hero");
  }

  // Trigger toasts
  alerts.forEach(title => {
    triggerToastNotification("Achievement Unlocked!", title);
    playSound('chime');
  });

  // Update navbar alert bubble count
  const badgeAlert = document.getElementById('badge-count-alert');
  if (badgeAlert) {
    badgeAlert.innerText = state.unlockedAchievements.size;
  }
}

function unlockBadgeUI(id) {
  const badge = document.getElementById(id);
  if (badge) {
    badge.classList.remove('locked');
  }
}

// Toast alerts notifier
function triggerToastNotification(eyebrow, title) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = 'achievement-toast';
  
  toast.innerHTML = `
    <div class="toast-icon">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <polygon points="12,17.27 18.18,21 16.54,13.97 22,9.24 14.81,8.62 12,2 9.19,8.62 2,9.24 7.45,13.97 5.82,21" />
      </svg>
    </div>
    <div class="toast-info">
      <span class="toast-eyebrow">${eyebrow}</span>
      <span class="toast-title">${title}</span>
    </div>
  `;
  
  container.appendChild(toast);
  
  // Auto-remove after 4 seconds
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4000);
}

// Profile Drawer toggling
function initProfileDrawer() {
  const drawer = document.getElementById('profile-drawer');
  const overlay = document.getElementById('profile-drawer-overlay');
  const triggers = document.querySelectorAll('.profile-trigger');
  const closeBtn = document.getElementById('close-drawer');
  
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      drawer.classList.add('open');
      overlay.classList.add('open');
    });
  });
  
  const closeHandler = () => {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
  };
  
  if (closeBtn) closeBtn.addEventListener('click', closeHandler);
  if (overlay) overlay.addEventListener('click', closeHandler);
}

// Coral Restoration Mini-game Setup
function initCoralReefGame() {
  const fragments = document.querySelectorAll('.coral-fragment');
  const resetBtn = document.getElementById('btn-reset-coral');
  
  fragments.forEach(frag => {
    frag.addEventListener('click', (e) => {
      const idx = frag.dataset.index;
      placeCoralFragment(frag, idx);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', resetCoralReef);
  }
}

function placeCoralFragment(fragmentEl, index) {
  if (fragmentEl.classList.contains('placed')) return;
  
  fragmentEl.classList.add('placed');
  state.coralPiecesPlaced++;
  
  // Play sound
  playSound('pop');
  
  // grow coral branch inside bedrock SVG
  const path = document.getElementById(`coral-c${index}`);
  if (path) {
    path.classList.add('growing');
  }

  // Update mini progress
  const countEl = document.getElementById('coral-pieces-count');
  const bar = document.getElementById('coral-progress-bar');
  const pct = (state.coralPiecesPlaced / state.totalCoralPieces) * 100;
  
  if (countEl) countEl.innerText = `${state.coralPiecesPlaced} / ${state.totalCoralPieces}`;
  if (bar) bar.style.width = `${pct}%`;

  // Award progress bonus once completed
  if (state.coralPiecesPlaced === state.totalCoralPieces) {
    addProgress(15); // +15% bonus progress
    
    // Show banner
    const banner = document.getElementById('reef-complete-banner');
    if (banner) banner.classList.remove('hidden');
    
    // Unlock achievements
    checkAchievements();
    
    // show sound
    playSound('chime');
    
    const resetBtn = document.getElementById('btn-reset-coral');
    if (resetBtn) resetBtn.classList.remove('hidden');
  }
}

function resetCoralReef() {
  state.coralPiecesPlaced = 0;
  
  // Reset paths
  for (let i = 1; i <= 5; i++) {
    const path = document.getElementById(`coral-c${i}`);
    if (path) path.classList.remove('growing');
  }
  
  // Reset fragments UI
  document.querySelectorAll('.coral-fragment').forEach(frag => {
    frag.classList.remove('placed');
  });

  // Reset progress bars
  const countEl = document.getElementById('coral-pieces-count');
  const bar = document.getElementById('coral-progress-bar');
  if (countEl) countEl.innerText = `0 / ${state.totalCoralPieces}`;
  if (bar) bar.style.width = `0%`;

  // Hide banner
  const banner = document.getElementById('reef-complete-banner');
  if (banner) banner.classList.add('hidden');
  
  // Hide reset button
  const resetBtn = document.getElementById('btn-reset-coral');
  if (resetBtn) resetBtn.classList.add('hidden');
}

// Agenda Timeline horizontal expansion
function initTimeline() {
  const nodes = document.querySelectorAll('.timeline-node');
  
  nodes.forEach(node => {
    node.addEventListener('click', () => {
      // remove active class from all nodes
      nodes.forEach(n => n.classList.remove('active'));
      
      // activate selected node
      node.classList.add('active');
      playSound('pop');
    });
  });
}

// Live Dashboard counting metrics
function initDashboardCounters() {
  const counters = document.querySelectorAll('.stat-numberCounter');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        animateCounter(counter);
        observer.unobserve(counter); // only animate once
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(counterEl) {
  const target = parseInt(counterEl.dataset.target, 10);
  const duration = 2000; // 2 seconds
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out logic
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const currentValue = Math.floor(easeProgress * target);
    
    counterEl.innerText = currentValue.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counterEl.innerText = target.toLocaleString();
    }
  }

  requestAnimationFrame(update);
}

function updateStatsDashboard() {
  // Directly update counters based on cleanup achievements
  const dashboardTrash = document.getElementById('dashboard-trash');
  const dashboardSpecies = document.getElementById('dashboard-species');
  const dashboardProgress = document.getElementById('dashboard-progress');
  
  if (dashboardTrash) {
    // Current live cleared count + target start value
    const val = 15234 + state.trashCleared;
    dashboardTrash.innerText = val.toLocaleString();
  }
  
  if (dashboardSpecies) {
    dashboardSpecies.innerText = state.unlockedCreatures.size;
  }
  
  if (dashboardProgress) {
    dashboardProgress.innerText = Math.floor(state.progress);
  }
}

// Secret Deep Sea Zone Unlocking
function updateDeepSeaLock() {
  const portal = document.getElementById('deep-sea-portal');
  const section = document.getElementById('deep-sea-section');
  const lockText = document.getElementById('portal-lock-text');
  
  if (state.progress >= 70) {
    state.deepSeaUnlocked = true;
    section.classList.remove('hidden-deep-sea');
    if (lockText) {
      lockText.innerText = "Portal Active! Click to submerge into the Deep Sea.";
      lockText.classList.add('objective-unlocked-text');
    }
  } else {
    state.deepSeaUnlocked = false;
    section.classList.add('hidden-deep-sea');
    if (lockText) {
      lockText.innerText = "Requires 70% Ocean Recovery to unlock portal. Click to open once unlocked!";
      lockText.classList.remove('objective-unlocked-text');
    }
  }
}

function initDeepSeaPortal() {
  const portal = document.getElementById('deep-sea-portal');
  const exploration = document.getElementById('deep-sea-exploration');
  const closeBtn = document.getElementById('close-deep-sea');
  const section = document.getElementById('deep-sea-section');
  const badge = document.getElementById('abyss-badge-item');

  if (portal) {
    portal.addEventListener('click', () => {
      if (!state.deepSeaUnlocked) {
        // Shaking feedback
        portal.classList.add('has-error'); // we can reuse error shake styling
        playSound('pop'); // alert click
        setTimeout(() => portal.classList.remove('has-error'), 400);
        triggerToastNotification("Access Denied", "Clean up more ocean first (Requires 70% recovery).");
        return;
      }
      
      // Unlock portal!
      playSound('rumble');
      portal.classList.add('hidden');
      exploration.classList.remove('hidden');
      section.classList.add('explorer-active');
      
      // Award badge if not unlocked
      if (badge && badge.classList.contains('locked')) {
        badge.classList.remove('locked');
        triggerToastNotification("Badge Awarded!", "Deep Sea Abyss Voyager");
        playSound('chime');
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      exploration.classList.add('hidden');
      portal.classList.remove('hidden');
      section.classList.remove('explorer-active');
    });
  }
}

// FAQ Bubbles Interaction
function initFAQ() {
  const bubbles = document.querySelectorAll('.faq-bubble-item');
  const ansBox = document.getElementById('faq-answer-box');
  const ansContent = document.getElementById('answer-content');
  const placeholder = ansBox.querySelector('.answer-placeholder');
  const ansTitle = document.getElementById('faq-answer-title');
  const ansText = document.getElementById('faq-answer-text');

  const faqData = [
    {
      q: "What is the Ocean Rescue Summit?",
      a: "The Ocean Rescue Summit is an international environmental gathering bringing together marine scientists, conservationists, clean-tech engineers, and policymakers to align on a binding treaty to mitigate single-use plastic pollution and protect coastal biodiversity zones."
    },
    {
      q: "Who can attend the Summit?",
      a: "Registration is open globally to scientific delegates, environmental educators, and students. You can participate on-site in Svalbard or log in virtually to view keynotes, interact with technology presenters, and contribute during workshop panels."
    },
    {
      q: "Where is the event located?",
      a: "The summit is held physically at the state-of-the-art Svalbard Blue Center in Longyearbyen, Norway. Simultaneously, keynotes are streamed inside our interactive 3D virtual environment for global virtual delegates."
    },
    {
      q: "Is registration free?",
      a: "Yes! Ocean Rescue Summit is free for virtual delegates. On-site seats are subsidized by our global ocean alliance charity partners to ensure representation from developing nations and grassroots projects."
    }
  ];

  bubbles.forEach((bubble, idx) => {
    bubble.addEventListener('click', () => {
      // Bounce animation & Pop sound
      bubble.classList.add('clicked');
      playSound('pop');
      
      setTimeout(() => {
        // Swap content in answer box
        placeholder.classList.add('hidden');
        ansContent.classList.remove('hidden');
        
        ansTitle.innerText = faqData[idx].q;
        ansText.innerText = faqData[idx].a;
        
        // Remove class so bubble comes back or remains popped?
        // Let's reset the bubble after showing the answer so it can be reclicked
        bubble.classList.remove('clicked');
      }, 500);
    });
  });
}

// Confetti shower on registration submit
function triggerConfetti() {
  const container = document.getElementById('confetti-container');
  if (!container) return;

  const count = 100;
  const colors = ['#00f2fe', '#00f260', '#ff6b6b', '#ffd700', '#a8ff78', '#fff'];

  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    
    // Style configurations
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    const size = 5 + Math.random() * 8;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size * 1.5}px`;
    
    const duration = 2.5 + Math.random() * 2;
    confetti.style.animationDuration = `${duration}s`;
    confetti.style.animationDelay = `${Math.random() * 0.5}s`;
    
    container.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, (duration + 0.5) * 1000);
  }
}

// Registration Form Validation & Handlers
function initRegistrationForm() {
  const form = document.getElementById('summit-registration-form');
  const card = document.getElementById('registration-card');
  const successCard = document.getElementById('registration-success');
  
  // Real-time validations
  const inputs = {
    name: { el: document.getElementById('reg-name'), validator: val => val.trim().length >= 3 },
    email: { el: document.getElementById('reg-email'), validator: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
    country: { el: document.getElementById('reg-country'), validator: val => val.trim().length >= 2 }
  };

  Object.keys(inputs).forEach(key => {
    const input = inputs[key];
    
    input.el.addEventListener('input', () => {
      const parent = input.el.parentNode;
      const isValid = input.validator(input.el.value);
      
      if (isValid) {
        parent.classList.remove('invalid');
        parent.classList.add('valid');
        input.el.closest('.form-group').classList.remove('has-error');
      } else {
        parent.classList.remove('valid');
        parent.classList.add('invalid');
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    // Check all fields
    Object.keys(inputs).forEach(key => {
      const input = inputs[key];
      const isValid = input.validator(input.el.value);
      const group = input.el.closest('.form-group');
      const parent = input.el.parentNode;

      if (!isValid) {
        isFormValid = false;
        group.classList.add('has-error');
        parent.classList.add('invalid');
      } else {
        group.classList.remove('has-error');
      }
    });

    if (isFormValid) {
      state.registrationSubmitted = true;
      playSound('chime');
      triggerConfetti();

      // Set ticket delegate name
      document.getElementById('ticket-name').innerText = inputs.name.el.value;

      // Swap panel
      card.classList.add('hidden');
      successCard.classList.remove('hidden');

      // Update Dashboard Metric value of Delegates participating
      const delegatesCount = document.getElementById('dashboard-delegates');
      if (delegatesCount) {
        delegatesCount.innerText = "3,825"; // Incremented starting count
      }
    } else {
      playSound('pop'); // error noise
    }
  });

  // Reset form
  const resetBtn = document.getElementById('btn-reset-form');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      
      // Clear valid classes
      Object.keys(inputs).forEach(key => {
        const parent = inputs[key].el.parentNode;
        parent.classList.remove('valid', 'invalid');
      });

      card.classList.remove('hidden');
      successCard.classList.add('hidden');
    });
  }
}

// Parallax movement on Mouse move in Hero
function initParallaxHero() {
  const hero = document.getElementById('hero');
  const depthBack = hero ? hero.querySelector('.depth-back') : null;
  
  if (!hero || !depthBack) return;

  hero.addEventListener('mousemove', (e) => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // calculate offset
    const moveX = (e.clientX - width / 2) / 40;
    const moveY = (e.clientY - height / 2) / 40;
    
    depthBack.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
}

// Mobile Navbar Drawer toggle
function initMobileNav() {
  const burger = document.getElementById('hamburger-menu');
  const navLinks = document.getElementById('nav-links');
  
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      burger.classList.toggle('active');
    });

    // Close menu when link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.classList.remove('active');
      });
    });
  }
}

// Start Cleaning Button event triggers scatter trash and mission focus
function initStartCleaningCTA() {
  const ctaBtn = document.getElementById('btn-start-cleaning');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      // scroll to cleanup section
      const sec = document.getElementById('cleanup-section');
      if (sec) {
        sec.scrollIntoView({ behavior: 'smooth' });
      }
      
      // Scatter initial trash inside Direct Cleanup Bay
      scatterTrash(20, 'sandbox-aquarium', 'sandbox-trash');
      
      // Trigger a bubble pop audio
      playSound('pop');
    });
  }
}

// Respawn trash in direct cleanup bay sandbox
function initRespawnTrashControl() {
  const btn = document.getElementById('btn-respawn-trash');
  if (btn) {
    btn.addEventListener('click', () => {
      scatterTrash(10, 'sandbox-aquarium', 'sandbox-trash');
      playSound('pop');
    });
  }
}

// Set up fact pop close & details dialog closers
function initModalClosers() {
  const btnCloseSpecies = document.getElementById('btn-close-species-modal');
  const overlaySpecies = document.getElementById('species-modal-overlay');
  
  if (btnCloseSpecies) btnCloseSpecies.addEventListener('click', closeSpeciesModal);
  if (overlaySpecies) overlaySpecies.addEventListener('click', closeSpeciesModal);

  const btnCloseFactToast = document.getElementById('close-fact-toast');
  const toast = document.getElementById('fact-card-toast');
  if (btnCloseFactToast && toast) {
    btnCloseFactToast.addEventListener('click', () => {
      toast.classList.remove('open');
    });
  }
}

// Main initializer
window.addEventListener('DOMContentLoaded', () => {
  // 1. Particle floating bubble loop
  initAmbientBubbles();
  
  // 2. Navigation bar actions
  initMobileNav();
  
  // 3. CTAs
  initStartCleaningCTA();
  initRespawnTrashControl();
  
  // 4. Parallax
  initParallaxHero();
  
  // 5. Profiles and Achievements
  initProfileDrawer();
  
  // 6. Event Timeline
  initTimeline();
  
  // 7. Coral Reef Restore mini-game
  initCoralReefGame();
  
  // 8. Intersection Observer counts
  initDashboardCounters();
  
  // 9. Deep sea zone
  initDeepSeaPortal();
  
  // 10. FAQ expanded bubble pop
  initFAQ();
  
  // 11. Submit validators
  initRegistrationForm();
  
  // 12. modal clicks
  initModalClosers();
  
  // Pre-scatter trash across some random parts of the page for scroll-discovery
  scatterTrash(80, 'hero-trash-container', 'hero-trash');

  // Spawn Knowledge/Fact Bubbles every 15 seconds
  setInterval(spawnKnowledgeBubble, 12000);
});
