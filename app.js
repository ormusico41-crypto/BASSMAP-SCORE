const state = {
    mode: 'free', // 'free', 'notation', 'eval'
    currentScale: 'C_Major',
    evalScore: 0,
    evalAttempts: 0,
    maxEvalAttempts: 12,
    studentName: '',
    studentGrade: '',
    targetEvalNote: null,
    audioContext: null,
    timerInterval: null,
    timeRemaining: 9,
    language: 'es'
};

const translations = {
    es: {
        app_title: "BASSMAP-SCORE",
        subtitle: "El Rincón del Profe Orlando",
        mode_free: "Modo Libre",
        mode_notation: "Modo Notación",
        mode_eval: "Evaluación",
        scale_label: "Escala:",
        eval_time: "Tiempo: {0}s",
        eval_score: "Aciertos: {0}/{1}",
        eval_play: "Toca: {0}",
        reg_title: "¡Bienvenido!",
        reg_desc: "Ingresa tus datos para la evaluación:",
        reg_name: "Tu Nombre",
        reg_grade: "Tu Curso (ej. 2° Básico)",
        reg_start: "Comenzar Evaluación",
        rep_title: "¡Evaluación Completada!",
        rep_close: "Cerrar",
        
        // Dynamic Texts
        alert_no_name: "Por favor, ingresa tu nombre y curso.",
        level_adv: "¡Excelente! Nivel Avanzado",
        level_int: "¡Buen Trabajo! Nivel Intermedio",
        level_bas: "Sigue practicando. Nivel Básico",
        rep_name: "Nombre:",
        rep_grade: "Curso:",
        rep_hits: "Aciertos:",
        rep_of: "de",

        // Scales
        scale_C_Major: "Do Mayor",
        scale_G_Major: "Sol Mayor",
        scale_D_Major: "Re Mayor",
        scale_A_Major: "La Mayor",
        scale_E_Major: "Mi Mayor",
        scale_B_Major: "Si Mayor",
        scale_Fs_Major: "Fa# Mayor",
        scale_Cs_Major: "Do# Mayor",
        scale_F_Major: "Fa Mayor",
        scale_Bb_Major: "Sib Mayor",
        scale_Eb_Major: "Mib Mayor",
        scale_Ab_Major: "Lab Mayor",
        scale_Db_Major: "Reb Mayor",
        scale_Gb_Major: "Solb Mayor",
        scale_Cb_Major: "Dob Mayor"
    },
    en: {
        app_title: "BASSMAP-SCORE",
        subtitle: "Mr. Orlando's Corner",
        mode_free: "Free Play",
        mode_notation: "Notation Mode",
        mode_eval: "Assessment",
        scale_label: "Scale:",
        eval_time: "Time: {0}s",
        eval_score: "Score: {0}/{1}",
        eval_play: "Play: {0}",
        reg_title: "Welcome!",
        reg_desc: "Enter your details for the assessment:",
        reg_name: "Your Name",
        reg_grade: "Your Grade (e.g., 2nd Grade)",
        reg_start: "Start Assessment",
        rep_title: "Assessment Completed!",
        rep_close: "Close",

        // Dynamic Texts
        alert_no_name: "Please enter your name and grade.",
        level_adv: "Excellent! Advanced Level",
        level_int: "Good Job! Intermediate Level",
        level_bas: "Keep practicing. Basic Level",
        rep_name: "Name:",
        rep_grade: "Grade:",
        rep_hits: "Score:",
        rep_of: "out of",

        // Scales
        scale_C_Major: "C Major",
        scale_G_Major: "G Major",
        scale_D_Major: "D Major",
        scale_A_Major: "A Major",
        scale_E_Major: "E Major",
        scale_B_Major: "B Major",
        scale_Fs_Major: "F# Major",
        scale_Cs_Major: "C# Major",
        scale_F_Major: "F Major",
        scale_Bb_Major: "Bb Major",
        scale_Eb_Major: "Eb Major",
        scale_Ab_Major: "Ab Major",
        scale_Db_Major: "Db Major",
        scale_Gb_Major: "Gb Major",
        scale_Cb_Major: "Cb Major"
    }
};

// Scales Data
// Y-coords for Bass Clef lines: G=230, B=190, D=150, F=110, A=70. Spaces: A=210, C=170, E=130, G=90.
const scalesData = {
    'C_Major': { notes: ['C','D','E','F','G','A','B'], keySigHtml: '' },
    // Sostenidos
    'G_Major': { notes: ['G','A','B','C','D','E','F#'], keySigHtml: '<text x="130" y="125" font-size="50" font-family="serif" font-weight="bold">#</text>' },
    'D_Major': { notes: ['D','E','F#','G','A','B','C#'], keySigHtml: '<text x="130" y="125" font-size="50" font-family="serif" font-weight="bold">#</text><text x="160" y="185" font-size="50" font-family="serif" font-weight="bold">#</text>' },
    'A_Major': { notes: ['A','B','C#','D','E','F#','G#'], keySigHtml: '<text x="120" y="125" font-size="50" font-family="serif" font-weight="bold">#</text><text x="150" y="185" font-size="50" font-family="serif" font-weight="bold">#</text><text x="180" y="105" font-size="50" font-family="serif" font-weight="bold">#</text>' },
    'E_Major': { notes: ['E','F#','G#','A','B','C#','D#'], keySigHtml: '<text x="120" y="125" font-size="50" font-family="serif" font-weight="bold">#</text><text x="145" y="185" font-size="50" font-family="serif" font-weight="bold">#</text><text x="170" y="105" font-size="50" font-family="serif" font-weight="bold">#</text><text x="195" y="165" font-size="50" font-family="serif" font-weight="bold">#</text>' },
    'B_Major': { notes: ['B','C#','D#','E','F#','G#','A#'], keySigHtml: '<text x="110" y="125" font-size="50" font-family="serif" font-weight="bold">#</text><text x="135" y="185" font-size="50" font-family="serif" font-weight="bold">#</text><text x="160" y="105" font-size="50" font-family="serif" font-weight="bold">#</text><text x="185" y="165" font-size="50" font-family="serif" font-weight="bold">#</text><text x="210" y="225" font-size="50" font-family="serif" font-weight="bold">#</text>' },
    'Fs_Major': { notes: ['F#','G#','A#','B','C#','D#','E#'], keySigHtml: '<text x="100" y="125" font-size="50" font-family="serif" font-weight="bold">#</text><text x="125" y="185" font-size="50" font-family="serif" font-weight="bold">#</text><text x="150" y="105" font-size="50" font-family="serif" font-weight="bold">#</text><text x="175" y="165" font-size="50" font-family="serif" font-weight="bold">#</text><text x="200" y="225" font-size="50" font-family="serif" font-weight="bold">#</text><text x="225" y="145" font-size="50" font-family="serif" font-weight="bold">#</text>' },
    'Cs_Major': { notes: ['C#','D#','E#','F#','G#','A#','B#'], keySigHtml: '<text x="90" y="125" font-size="50" font-family="serif" font-weight="bold">#</text><text x="115" y="185" font-size="50" font-family="serif" font-weight="bold">#</text><text x="140" y="105" font-size="50" font-family="serif" font-weight="bold">#</text><text x="165" y="165" font-size="50" font-family="serif" font-weight="bold">#</text><text x="190" y="225" font-size="50" font-family="serif" font-weight="bold">#</text><text x="215" y="145" font-size="50" font-family="serif" font-weight="bold">#</text><text x="240" y="205" font-size="50" font-family="serif" font-weight="bold">#</text>' },
    // Bemoles
    'F_Major': { notes: ['F','G','A','A#','C','D','E'], keySigHtml: '<text x="130" y="200" font-size="55" font-family="serif" font-weight="bold">b</text>' },
    'Bb_Major': { notes: ['A#','C','D','D#','F','G','A'], keySigHtml: '<text x="130" y="200" font-size="55" font-family="serif" font-weight="bold">b</text><text x="160" y="140" font-size="55" font-family="serif" font-weight="bold">b</text>' },
    'Eb_Major': { notes: ['D#','F','G','G#','A#','C','D'], keySigHtml: '<text x="120" y="200" font-size="55" font-family="serif" font-weight="bold">b</text><text x="145" y="140" font-size="55" font-family="serif" font-weight="bold">b</text><text x="170" y="220" font-size="55" font-family="serif" font-weight="bold">b</text>' },
    'Ab_Major': { notes: ['G#','A#','C','C#','D#','F','G'], keySigHtml: '<text x="110" y="200" font-size="55" font-family="serif" font-weight="bold">b</text><text x="135" y="140" font-size="55" font-family="serif" font-weight="bold">b</text><text x="160" y="220" font-size="55" font-family="serif" font-weight="bold">b</text><text x="185" y="160" font-size="55" font-family="serif" font-weight="bold">b</text>' },
    'Db_Major': { notes: ['C#','D#','F','F#','G#','A#','C'], keySigHtml: '<text x="100" y="200" font-size="55" font-family="serif" font-weight="bold">b</text><text x="125" y="140" font-size="55" font-family="serif" font-weight="bold">b</text><text x="150" y="220" font-size="55" font-family="serif" font-weight="bold">b</text><text x="175" y="160" font-size="55" font-family="serif" font-weight="bold">b</text><text x="200" y="240" font-size="55" font-family="serif" font-weight="bold">b</text>' },
    'Gb_Major': { notes: ['F#','G#','A#','B','C#','D#','F'], keySigHtml: '<text x="90" y="200" font-size="55" font-family="serif" font-weight="bold">b</text><text x="115" y="140" font-size="55" font-family="serif" font-weight="bold">b</text><text x="140" y="220" font-size="55" font-family="serif" font-weight="bold">b</text><text x="165" y="160" font-size="55" font-family="serif" font-weight="bold">b</text><text x="190" y="240" font-size="55" font-family="serif" font-weight="bold">b</text><text x="215" y="180" font-size="55" font-family="serif" font-weight="bold">b</text>' },
    'Cb_Major': { notes: ['B','C#','D#','E','F#','G#','A#'], keySigHtml: '<text x="80" y="200" font-size="55" font-family="serif" font-weight="bold">b</text><text x="105" y="140" font-size="55" font-family="serif" font-weight="bold">b</text><text x="130" y="220" font-size="55" font-family="serif" font-weight="bold">b</text><text x="155" y="160" font-size="55" font-family="serif" font-weight="bold">b</text><text x="180" y="240" font-size="55" font-family="serif" font-weight="bold">b</text><text x="205" y="180" font-size="55" font-family="serif" font-weight="bold">b</text><text x="230" y="260" font-size="55" font-family="serif" font-weight="bold">b</text>' }
};

// Data Structure for Notes
const stringNotes = [
    // 1st String (G2) - Top visually on screen
    ['G2','G#2','A2','A#2','B2','C3','C#3','D3','D#3','E3','F3','F#3','G3'],
    // 2nd String (D2)
    ['D2','D#2','E2','F2','F#2','G2','G#2','A2','A#2','B2','C3','C#3','D3'],
    // 3rd String (A1)
    ['A1','A#1','B1','C2','C#2','D2','D#2','E2','F2','F#2','G2','G#2','A2'],
    // 4th String (E1) - Bottom visually on screen
    ['E1','F1','F#1','G1','G#1','A1','A#1','B1','C2','C#2','D2','D#2','E2']
];

function getNoteColor(noteStr) {
    const basenote = noteStr.charAt(0);
    return `var(--color-${basenote})`;
}

// Frequencies for synthesizing
const noteFreqs = {
    'E1': 41.20, 'F1': 43.65, 'F#1': 46.25, 'G1': 49.00, 'G#1': 51.91, 'A1': 55.00, 'A#1': 58.27, 'B1': 61.74, 
    'C2': 65.41, 'C#2': 69.30, 'D2': 73.42, 'D#2': 77.78, 'E2': 82.41, 'F2': 87.31, 'F#2': 92.50, 'G2': 98.00, 
    'G#2': 103.83, 'A2': 110.00, 'A#2': 116.54, 'B2': 123.47, 'C3': 130.81, 'C#3': 138.59, 'D3': 146.83, 
    'D#3': 155.56, 'E3': 164.81, 'F3': 174.61, 'F#3': 185.00, 'G3': 196.00
};

// DOM Elements
const modeBtns = {
    free: document.getElementById('btn-mode-free'),
    notation: document.getElementById('btn-mode-notation'),
    eval: document.getElementById('btn-mode-eval')
};
const notationControls = document.getElementById('notation-controls');
const evalControls = document.getElementById('eval-controls');
const regModal = document.getElementById('registration-modal');
const reportModal = document.getElementById('report-modal');

// Init
function init() {
    state.language = 'es';
    populateScaleSelect();
    setupEventListeners();
    renderFretboard();
    renderStaff();
    setLanguage(state.language);
    console.log("App Inicializada");
}

function populateScaleSelect() {
    const select = document.getElementById('scale-select');
    const oldVal = select.value; // Store previous selection to restore
    select.innerHTML = '';
    for (const [key, value] of Object.entries(scalesData)) {
        const option = document.createElement('option');
        option.value = key;
        option.innerText = translations[state.language][`scale_${key}`];
        select.appendChild(option);
    }
    if (oldVal) {
        select.value = oldVal;
    }
}

function setupEventListeners() {
    modeBtns.free.addEventListener('click', () => setMode('free'));
    modeBtns.notation.addEventListener('click', () => setMode('notation'));
    modeBtns.eval.addEventListener('click', () => setMode('eval'));

    document.getElementById('btn-lang-es').addEventListener('click', () => setLanguage('es'));
    document.getElementById('btn-lang-en').addEventListener('click', () => setLanguage('en'));

    document.getElementById('btn-start-eval').addEventListener('click', startEvaluation);
    document.getElementById('btn-close-report').addEventListener('click', closeReport);
    
    document.getElementById('scale-select').addEventListener('change', (e) => {
        state.currentScale = e.target.value;
        renderStaff();
        updateNotationMode();
    });
}

function setLanguage(lang) {
    state.language = lang;
    
    // Update language buttons styles
    document.getElementById('btn-lang-es').classList.toggle('active', lang === 'es');
    document.getElementById('btn-lang-en').classList.toggle('active', lang === 'en');
    
    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Update all data-i18n-placeholder elements
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
    
    // Refresh Dynamic Texts
    populateScaleSelect();
    
    if (state.mode === 'eval') {
        document.getElementById('eval-score').innerText = translations[lang].eval_score.replace('{0}', state.evalScore).replace('{1}', state.maxEvalAttempts);
        document.getElementById('eval-timer').innerText = translations[lang].eval_time.replace('{0}', state.timeRemaining);
        if (state.targetEvalNote) {
            document.getElementById('eval-target-note').innerText = translations[lang].eval_play.replace('{0}', state.targetEvalNote.replace(/\d/, ''));
        }
        
        // If report is shown, refresh it
        if (!reportModal.classList.contains('hidden')) {
            updateReportContent();
        }
    }
}

function renderFretboard() {
    const fretboard = document.getElementById('fretboard');
    fretboard.innerHTML = '';
    
    // Add strings visually
    // String thicknesses: G=3px, D=6px, A=9px, E=12px
    const thicknesses = [3, 6, 9, 12];
    for (let stringIdx = 0; stringIdx < 4; stringIdx++) {
        const stringLine = document.createElement('div');
        stringLine.className = 'string-line';
        // Position strings vertically
        stringLine.style.top = `calc(${12.5 + (stringIdx * 25)}% - ${thicknesses[stringIdx]/2}px)`;
        stringLine.style.height = `${thicknesses[stringIdx]}px`; 
        fretboard.appendChild(stringLine);
    }
    
    // Create grid for interactions
    for (let stringIdx = 0; stringIdx < 4; stringIdx++) {
        for (let fretIdx = 0; fretIdx <= 12; fretIdx++) {
            const fretCell = document.createElement('div');
            fretCell.className = `fret-cell ${fretIdx === 0 ? 'nut' : ''}`;
            fretCell.dataset.string = stringIdx;
            fretCell.dataset.fret = fretIdx;
            
            const note = stringNotes[stringIdx][fretIdx];
            fretCell.dataset.note = note;
            
            const marker = document.createElement('div');
            marker.className = 'note-marker';
            marker.innerText = note.replace(/\d/g, ''); 
            
            const color = getNoteColor(note);
            marker.style.backgroundColor = color;
            
            fretCell.appendChild(marker);
            
            // Interaction
            fretCell.addEventListener('mousedown', () => onFretClick(stringIdx, fretIdx, note, fretCell));
            
            // Add fret markers (inlays) behind strings. Render them on the 2nd string (A string / idx 2) vertically centered.
            // But visually bass has them between string 2 and 3 mostly. 
            // We'll append them to string 1 & 2 for the 12th fret, and string 2 for the others.
            if (fretIdx === 3 || fretIdx === 5 || fretIdx === 7 || fretIdx === 9) {
                if (stringIdx === 1) { // Put single dots on the D string cell (middle region)
                    const inlay = document.createElement('div');
                    inlay.className = 'fret-inlay';
                    inlay.style.top = '100%'; // Push it down between the D and A strings
                    inlay.style.transform = 'translateY(-50%)'; 
                    fretCell.appendChild(inlay);
                }
            } else if (fretIdx === 12) {
                if (stringIdx === 0 || stringIdx === 3) { // Put double dots on G and E strings or similar, let's put them on A and D strings
                    // Double dot at 12th fret usually means one under E/A and one under D/G, or strictly space-based.
                    // Doing stringIdx 1 (D string) and stringIdx 2 (A string)
                }
                if (stringIdx === 1) {
                    const inlay = document.createElement('div');
                    inlay.className = 'fret-inlay';
                    inlay.style.top = '30%'; 
                    fretCell.appendChild(inlay);
                }
                if (stringIdx === 2) {
                    const inlay = document.createElement('div');
                    inlay.className = 'fret-inlay';
                    inlay.style.top = '70%'; 
                    fretCell.appendChild(inlay);
                }
            }
            
            fretboard.appendChild(fretCell);
        }
    }
}

function renderStaff() {
    const container = document.getElementById('staff-container');
    
    // Generación de zonas clicables dinámicas para las líneas y espacios:
    let clickZones = '';
    const clickYPosMap = {
        'E1': 270, 'F1': 250, 'G1': 230, 'A1': 210, 'B1': 190,
        'C2': 170, 'D2': 150, 'E2': 130, 'F2': 110, 'G2': 90,
        'A2': 70,  'B2': 50,  'C3': 30,  'D3': 10,  'E3': -10, 
        'F3': -30, 'G3': -50
    };

    for (const [noteId, yPos] of Object.entries(clickYPosMap)) {
        clickZones += `<rect x="50" y="${yPos - 10}" width="700" height="20" class="staff-click-zone" onclick="onStaffClick('${noteId}')" />`;
    }

    const svgHTML = `
        <svg viewBox="0 0 800 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <!-- Interactivity Click Zones -->
            ${clickZones}
            
            <!-- Staff Lines -->
            <path d="M 50 70 L 750 70" stroke="black" stroke-width="2" pointer-events="none" />
            <path d="M 50 110 L 750 110" stroke="black" stroke-width="2" pointer-events="none" />
            <path d="M 50 150 L 750 150" stroke="black" stroke-width="2" pointer-events="none" />
            <path d="M 50 190 L 750 190" stroke="black" stroke-width="2" pointer-events="none" />
            <path d="M 50 230 L 750 230" stroke="black" stroke-width="2" pointer-events="none" />
            
            <!-- Bass Clef Symbol -->
            <!-- Adjusted: F line is at Y=110. A larger font size and adjusted Y positions its colon-like dots around the Y=110 line. -->
            <text x="40" y="165" font-family="serif" font-size="130" font-weight="bold" pointer-events="none">&#119074;</text>
            
            <g id="key-signature-group"></g>
            
            <!-- Dynamic elements will be inserted here -->
            <g id="staff-notes-group" pointer-events="none"></g>
        </svg>
    `;
    container.innerHTML = svgHTML;
    
    if (state.mode === 'notation') {
        const keySig = scalesData[state.currentScale].keySigHtml;
        document.getElementById('key-signature-group').innerHTML = keySig;
    }
}

function onStaffClick(noteId) {
    if (state.mode !== 'notation') return;
    
    // Get base note without frequency, e.g. "F" or "C"
    let baseNote = noteId.replace(/\d/, ''); 
    const currentScale = scalesData[state.currentScale];
    
    // Check if current scale alters this base note
    let searchNote = baseNote;
    currentScale.notes.forEach(scaleNote => {
        if (scaleNote.charAt(0) === baseNote) {
            searchNote = scaleNote; // Contains # if sharp, or resolves flat enharmonics if we used flat notation internally
        }
    });

    // Make matched bass neck notes glow
    document.querySelectorAll('.fret-cell').forEach(cell => {
         const cellNote = cell.dataset.note.replace(/\d/, '');
         // For simplicity, handle exact match logic (e.g. C# == C#)
         if (cellNote === searchNote) {
             const marker = cell.querySelector('.note-marker');
             marker.classList.add('glow');
             setTimeout(() => marker.classList.remove('glow'), 1500);
         }
    });
    
    // Play tone for reference using natural pitch since we may not have the sharp/flat correctly pitch-mapped for the click
    // Note: To be perfect we'd rewrite the click coords to be scale-aware. This plays nearest tone.
    playTone(noteFreqs[searchNote + noteId.replace(/\D/g, '')] || noteFreqs[noteId]);
    drawNoteOnStaff(searchNote + noteId.replace(/\D/g, ''));
}

function drawNoteOnStaff(noteStr) {
    const group = document.getElementById('staff-notes-group');
    if (!group) return;
    
    group.innerHTML = '';
    
    const yPosMap = {
        'E1': 270, 'F1': 250, 'F#1': 250, 'G1': 230, 'G#1': 230,
        'A1': 210, 'A#1': 210, 'B1': 190,
        'C2': 170, 'C#2': 170, 'D2': 150, 'D#2': 150,
        'E2': 130, 'F2': 110, 'F#2': 110, 'G2': 90, 'G#2': 90,
        'A2': 70,  'A#2': 70,  'B2': 50,
        'C3': 30,  'C#3': 30,  'D3': 10,  'D#3': 10,
        'E3': -10, 'F3': -30, 'F#3': -30, 'G3': -50
    };
    
    let y = yPosMap[noteStr];
    
    const isSharp = noteStr.includes('#');
    const color = getNoteColor(noteStr);
    
    let noteEl = `<circle cx="400" cy="${y}" r="18" fill="${color}" stroke="black" stroke-width="3" />`;
    
    // Ledger lines
    const addLedger = (ly) => `<path d="M 360 ${ly} L 440 ${ly}" stroke="black" stroke-width="3" />`;
    
    if (y >= 270) noteEl += addLedger(270);
    if (y >= 290) noteEl += addLedger(290);
    
    if (y <= 30) noteEl += addLedger(30);
    if (y <= -10) noteEl += addLedger(-10);
    if (y <= -50) noteEl += addLedger(-50);
    
    if (isSharp) {
        noteEl += `<text x="340" y="${y+8}" font-size="30" font-weight="bold" fill="black">#</text>`;
    }
    
    // Add letter name below the staff at a fixed position
    noteEl += `<text x="400" y="290" font-size="30" font-weight="bold" font-family="Fredoka One" text-anchor="middle" fill="${color}">${noteStr.replace(/\d/, '')}</text>`;

    group.innerHTML = noteEl;
}

// Audio Engine Synthesizer
function playTone(freq) {
    if (!state.audioContext) {
        state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    if (state.audioContext.state === 'suspended') {
        state.audioContext.resume();
    }

    const t = state.audioContext.currentTime;
    
    const osc = state.audioContext.createOscillator();
    const gainNode = state.audioContext.createGain();
    
    osc.type = 'sawtooth'; 
    osc.frequency.setValueAtTime(freq, t);
    
    gainNode.gain.setValueAtTime(0, t);
    gainNode.gain.linearRampToValueAtTime(1, t + 0.05); 
    gainNode.gain.exponentialRampToValueAtTime(0.3, t + 0.3); 
    gainNode.gain.exponentialRampToValueAtTime(0.001, t + 2.0); 
    
    const filter = state.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(100, t + 1.0);
    
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(state.audioContext.destination);
    
    osc.start();
    osc.stop(t + 2.0);
}

function onFretClick(stringIdx, fretIdx, note, fretCellEl) {
    playTone(noteFreqs[note]);
    
    const marker = fretCellEl.querySelector('.note-marker');
    marker.style.transform = 'scale(1.5)';
    setTimeout(() => marker.style.transform = 'scale(1)', 200);
    
    if (state.mode === 'free') {
        drawNoteOnStaff(note);
    } else if (state.mode === 'eval') {
        evaluateAnswer(note, fretCellEl);
    }
}

function evaluateAnswer(playedNote, fretCellEl) {
    if(state.mode !== 'eval') return;
    
    if (state.timerInterval) clearInterval(state.timerInterval); // Stop timer immediately on answer
    
    state.evalAttempts++;
    const isCorrect = playedNote === state.targetEvalNote;
    
    const color = isCorrect ? 'rgba(46, 204, 64, 0.5)' : 'rgba(255, 65, 54, 0.5)';
    fretCellEl.style.backgroundColor = color;
    setTimeout(() => fretCellEl.style.backgroundColor = 'transparent', 500);
    
    if (isCorrect) {
         state.evalScore++;
         document.getElementById('eval-score').innerText = translations[state.language].eval_score.replace('{0}', state.evalScore).replace('{1}', state.maxEvalAttempts);
    }
    
    if (state.evalAttempts >= state.maxEvalAttempts) {
        showReport();
    } else {
        nextEvalQuestion();
    }
}

function showReport() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    state.mode = 'free'; 
    updateReportContent();
    reportModal.classList.remove('hidden');
}

function updateReportContent() {
    let colorLevel = '';
    let levelText = '';
    const t = translations[state.language];
    
    if(state.evalScore >= 10) {
        colorLevel = '#2ECC40'; // Green
        levelText = t.level_adv;
    } else if(state.evalScore >= 7) {
        colorLevel = '#FFDC00'; // Yellow
        levelText = t.level_int;
    } else {
        colorLevel = '#FF4136'; // Red
        levelText = t.level_bas;
    }
    
    const reportContent = document.getElementById('report-content');
    reportContent.style.border = `5px solid ${colorLevel}`;
    
    document.getElementById('report-details').innerHTML = `
        <strong>${t.rep_name}</strong> ${state.studentName} <br>
        <strong>${t.rep_grade}</strong> ${state.studentGrade} <br><br>
        <strong>${t.rep_hits}</strong> ${state.evalScore} ${t.rep_of} ${state.maxEvalAttempts} <br>
        <h3 style="color: ${colorLevel}; margin-top:15px;">${levelText}</h3>
    `;
}

function setMode(newMode) {
    if (newMode === 'eval' && state.mode !== 'eval') {
        regModal.classList.remove('hidden');
        return;
    }

    state.mode = newMode;
    Object.values(modeBtns).forEach(btn => btn.classList.remove('active'));
    modeBtns[newMode].classList.add('active');

    notationControls.classList.add('hidden');
    evalControls.classList.add('hidden');

    if (newMode === 'notation') notationControls.classList.remove('hidden');
    if (newMode === 'eval') evalControls.classList.remove('hidden');
    
    // Reset any active timers on mode switch
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
    }
    
    renderStaff(); 
    
    if (newMode === 'notation') {
        updateNotationMode();
    } else {
        document.querySelectorAll('.fret-cell').forEach(cell => cell.classList.remove('active'));
    }
}

function startEvaluation() {
    const nameInput = document.getElementById('student-name').value;
    const gradeInput = document.getElementById('student-grade').value;

    if (!nameInput || !gradeInput) {
        alert(translations[state.language].alert_no_name);
        return;
    }

    state.studentName = nameInput;
    state.studentGrade = gradeInput;
    state.evalAttempts = 0;
    state.evalScore = 0;
    
    regModal.classList.add('hidden');
    state.mode = 'eval';
    setMode('eval');
    
    document.getElementById('eval-score').innerText = translations[state.language].eval_score.replace('{0}', state.evalScore).replace('{1}', state.maxEvalAttempts);
    
    nextEvalQuestion();
}

function nextEvalQuestion() {
    const basicNotes = ['C2', 'D2', 'E2', 'F2', 'G2', 'A2', 'B2', 'C3'];
    state.targetEvalNote = basicNotes[Math.floor(Math.random() * basicNotes.length)];
    
    document.getElementById('eval-target-note').innerText = translations[state.language].eval_play.replace('{0}', state.targetEvalNote.replace(/\d/, ''));
    drawNoteOnStaff(state.targetEvalNote);
    
    startTimer();
}

function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    
    state.timeRemaining = 9;
    const timerDisplay = document.getElementById('eval-timer');
    timerDisplay.innerText = translations[state.language].eval_time.replace('{0}', state.timeRemaining);
    timerDisplay.style.color = '#555'; // Reset color
    
    state.timerInterval = setInterval(() => {
        state.timeRemaining--;
        timerDisplay.innerText = translations[state.language].eval_time.replace('{0}', state.timeRemaining);
        
        if (state.timeRemaining <= 3) {
            timerDisplay.style.color = '#FF4136'; // Turn red when low on time
        }
        
        if (state.timeRemaining <= 0) {
            clearInterval(state.timerInterval);
            onEvaluationTimeout();
        }
    }, 1000);
}

function onEvaluationTimeout() {
    state.evalAttempts++;
    
    // Provide brief visual feedback of failure (e.g. flashing staff red briefly)
    const staff = document.getElementById('staff-container');
    const ogShadow = staff.style.boxShadow;
    staff.style.boxShadow = 'inset 0 0 20px rgba(255, 0, 0, 0.5)';
    setTimeout(() => staff.style.boxShadow = ogShadow, 500);
    
    if (state.evalAttempts >= state.maxEvalAttempts) {
        showReport();
    } else {
        nextEvalQuestion();
    }
}

function closeReport() {
    reportModal.classList.add('hidden');
    setMode('free');
}

function updateNotationMode() {
    const scaleNotes = scalesData[state.currentScale].notes;
    
    document.querySelectorAll('.fret-cell').forEach(cell => {
         const noteName = cell.dataset.note.replace(/\d/, '');
         if(scaleNotes.includes(noteName)) {
             cell.classList.add('active');
         } else {
             cell.classList.remove('active');
         }
    });
}

window.onload = init;
