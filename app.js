const phraseData = {
    greetings: [
        { id: 'g1', english: "Hello, how are you?", spanish: "Hola, ¿cómo estás?", pronunciation: "O-la, koh-moh es-tahs" },
        { id: 'g2', english: "Good morning", spanish: "Buenos días", pronunciation: "Bwe-nos dee-as" },
        { id: 'g3', english: "Good afternoon", spanish: "Buenas tardes", pronunciation: "Bwe-nas tar-des" },
        { id: 'g4', english: "Good night", spanish: "Buenas noches", pronunciation: "Bwe-nas no-ches" },
        { id: 'g5', english: "Goodbye", spanish: "Adiós", pronunciation: "Ah-dyos" },
        { id: 'g6', english: "Nice to meet you", spanish: "Mucho gusto", pronunciation: "Moo-cho goos-to" },
        { id: 'g7', english: "Welcome", spanish: "Bienvenido", pronunciation: "Byen-ven-ee-do" },
        { id: 'g8', english: "See you later", spanish: "Hasta luego", pronunciation: "As-ta lwe-go" }
    ],
    basics: [
        { id: 'b1', english: "Please", spanish: "Por favor", pronunciation: "Por fa-bor" },
        { id: 'b2', english: "Thank you", spanish: "Gracias", pronunciation: "Gra-syas" },
        { id: 'b3', english: "You're welcome", spanish: "De nada", pronunciation: "De na-da" },
        { id: 'b4', english: "Excuse me", spanish: "Disculpe", pronunciation: "Dees-kool-pe" },
        { id: 'b5', english: "I'm sorry", spanish: "Lo siento", pronunciation: "Lo syen-to" },
        { id: 'b6', english: "Yes", spanish: "Sí", pronunciation: "See" },
        { id: 'b7', english: "No", spanish: "No", pronunciation: "No" },
        { id: 'b8', english: "Wait", spanish: "Espera", pronunciation: "Es-pe-ra" }
    ],
    numbers: [
        { id: 'n1', english: "One", spanish: "Uno", pronunciation: "Oo-no" },
        { id: 'n2', english: "Two", spanish: "Dos", pronunciation: "Dos" },
        { id: 'n3', english: "Three", spanish: "Tres", pronunciation: "Tres" },
        { id: 'n4', english: "Four", spanish: "Cuatro", pronunciation: "Kwa-tro" },
        { id: 'n5', english: "Five", spanish: "Cinco", pronunciation: "Seen-ko" },
        { id: 'n6', english: "Six", spanish: "Seis", pronunciation: "Says" },
        { id: 'n7', english: "Seven", spanish: "Siete", pronunciation: "Syeh-te" },
        { id: 'n8', english: "Eight", spanish: "Ocho", pronunciation: "Oh-cho" },
        { id: 'n9', english: "Nine", spanish: "Nueve", pronunciation: "Nweh-be" },
        { id: 'n10', english: "Ten", spanish: "Diez", pronunciation: "Dyes" }
    ],
    verbs: [
        { id: 'v1', english: "To eat", spanish: "Comer", pronunciation: "Ko-mer" },
        { id: 'v2', english: "To drink", spanish: "Beber", pronunciation: "Be-ber" },
        { id: 'v3', english: "To sleep", spanish: "Dormir", pronunciation: "Dor-meer" },
        { id: 'v4', english: "To speak", spanish: "Hablar", pronunciation: "Ab-lar" },
        { id: 'v5', english: "To work", spanish: "Trabajar", pronunciation: "Tra-ba-har" },
        { id: 'v6', english: "To go", spanish: "Ir", pronunciation: "Ear" },
        { id: 'v7', english: "To want", spanish: "Querer", pronunciation: "Ke-rer" },
        { id: 'v8', english: "To know", spanish: "Saber", pronunciation: "Sa-ber" }
    ],
    travel: [
        { id: 't1', english: "Where is the hotel?", spanish: "¿Dónde está el hotel?", pronunciation: "Don-de es-ta el o-tel" },
        { id: 't2', english: "I would like a ticket", spanish: "Quisiera un boleto", pronunciation: "Ki-syer-a oon bo-le-to" },
        { id: 't3', english: "How much is this?", spanish: "¿Cuánto cuesta esto?", pronunciation: "Kwan-to kwes-ta es-to" },
        { id: 't4', english: "I am lost", spanish: "Estoy perdido", pronunciation: "Es-toy per-dee-do" },
        { id: 't5', english: "Where is the bathroom?", spanish: "¿Dónde está el baño?", pronunciation: "Don-de es-ta el ban-yo" },
        { id: 't6', english: "A table for two", spanish: "Una mesa para dos", pronunciation: "Oo-na me-sa pa-ra dos" },
        { id: 't7', english: "Can you help me?", spanish: "¿Puedes ayudarme?", pronunciation: "Pwe-des a-yoo-dar-me" },
        { id: 't8', english: "I speak a little Spanish", spanish: "Hablo un poco de español", pronunciation: "Ab-lo oon po-ko de es-pa-nyol" }
    ],
    food: [
        { id: 'f1', english: "I am hungry", spanish: "Tengo hambre", pronunciation: "Ten-go am-bre" },
        { id: 'f2', english: "The bill, please", spanish: "La cuenta, por favor", pronunciation: "La kwin-ta por fa-bor" },
        { id: 'f3', english: "Water, please", spanish: "Agua, por favor", pronunciation: "A-gwa por fa-bor" },
        { id: 'f4', english: "I am allergic to...", spanish: "Soy alérgico a...", pronunciation: "Soy a-ler-hi-ko a" },
        { id: 'f5', english: "Vegetarian option", spanish: "Opción vegetariana", pronunciation: "Op-thyon ve-ge-ta-rya-na" },
        { id: 'f6', english: "Delicious", spanish: "Delicioso", pronunciation: "De-li-syo-so" },
        { id: 'f7', english: "Coffee, please", spanish: "Café, por favor", pronunciation: "Ka-fe por fa-bor" },
        { id: 'f8', english: "Beer", spanish: "Cerveza", pronunciation: "Ser-ve-sa" }
    ],
    emergency: [
        { id: 'e1', english: "Help!", spanish: "¡Ayuda!", pronunciation: "Ay-oo-da" },
        { id: 'e2', english: "Call the police", spanish: "Llame a la policía", pronunciation: "Ya-me a la po-li-thya" },
        { id: 'e3', english: "I need a doctor", spanish: "Necesito un médico", pronunciation: "Ne-se-si-to oon me-di-ko" },
        { id: 'e4', english: "I lost my passport", spanish: "Perdí mi pasaporte", pronunciation: "Per-dee mee pa-sa-por-te" },
        { id: 'e5', english: "My phone is stolen", spanish: "Me robaron el teléfono", pronunciation: "Me ro-ba-ron el te-le-fo-no" },
        { id: 'e6', english: "Speak slowly, please", spanish: "Hable despacio, por favor", pronunciation: "Ab-le des-pa-syo por fa-bor" },
        { id: 'e7', english: "Where is the hospital?", spanish: "¿Dónde está el hospital?", pronunciation: "Don-de es-ta el os-pi-tal" },
        { id: 'e8', english: "Call an ambulance", spanish: "Llame a una ambulancia", pronunciation: "Ya-me a oo-na am-boo-lan-thya" }
    ]
};

let currentPhrases = [];
let currentPhraseIndex = 0;
let voices = [];
let masteredPhrases = JSON.parse(localStorage.getItem('masteredPhrases')) || [];

function loadVoices() {
    voices = window.speechSynthesis.getVoices();
}
window.speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

const englishText = document.getElementById('english-phrase');
const spanishText = document.getElementById('spanish-phrase');
const speakBtn = document.getElementById('speak-btn');
const recordBtn = document.getElementById('record-btn');
const userRecording = document.getElementById('user-recording');
const progressCount = document.getElementById('progress-count');
const progressFill = document.getElementById('progress-fill');
const categorySelect = document.getElementById('category-select');
const quizModeToggle = document.getElementById('quiz-mode');
const quizOptionsContainer = document.getElementById('quiz-options');
const totalCountDisplay = document.getElementById('total-count');
const masteryCount = document.getElementById('mastery-count');
const totalMasteredCount = document.getElementById('total-mastered-count');
const masteredBadge = document.getElementById('mastered-badge');
const successPopup = document.getElementById('success-popup');

function init() {
    updatePhraseList();
    updatePhrase();
    updateMasteryUI();
}

function updatePhraseList() {
    const category = categorySelect.value;
    currentPhrases = phraseData[category];
    totalCountDisplay.innerText = currentPhrases.length;
}

function updateMasteryUI() {
    masteryCount.innerText = masteredPhrases.length;
    // Note: This is total mastered across all categories. 
    // We can refine this later if you want "per category" totals.
}

function updatePhrase() {
    const phrase = currentPhrases[currentPhraseIndex];
    englishText.innerText = phrase.english;
    
    quizOptionsContainer.innerHTML = '';

    if (quizModeToggle.checked) {
        spanishText.innerText = "???";
        spanishText.style.color = "#999";
        generateQuizButtons(phrase);
    } else {
        spanishText.innerText = phrase.spanish;
        spanishText.style.color = "var(--primary-color)";
    }

    // Check if current phrase is mastered
    if (masteredPhrases.includes(phrase.id)) {
        masteredBadge.classList.remove('hidden');
    } else {
        masteredBadge.classList.add('hidden');
    }

    const progress = (currentPhraseIndex / currentPhrases.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressCount.innerText = currentPhraseIndex + 1;
}

function generateQuizButtons(correctPhrase) {
    const options = [correctPhrase.spanish];
    const distractors = currentPhrases
        .map(p => p.spanish)
        .filter(s => s !== correctPhrase.spanish);
    
    const shuffledDistractors = distractors.sort(() => 0.5 - Math.random());
    options.push(...shuffledDistractors.slice(0, 2));
    
    options.sort(() => 0.5 - Math.random());

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.innerText = opt;
        btn.onclick = () => {
            if (opt === correctPhrase.spanish) {
                btn.classList.add('correct');
                
                // Mark as mastered
                if (!masteredPhrases.includes(correctPhrase.id)) {
                    masteredPhrases.push(correctPhrase.id);
                    localStorage.setItem('masteredPhrases', JSON.stringify(masteredPhrases));
                    updateMasteryUI();
                }

                showSuccess();

                setTimeout(() => {
                    currentPhraseIndex = (currentPhraseIndex + 1) % currentPhrases.length;
                    updatePhrase();
                    const allBtns = document.querySelectorAll('.quiz-btn');
                    allBtns.forEach(b => b.classList.remove('correct', 'wrong'));
                }, 1500);
            } else {
                btn.classList.add('wrong');
                const allBtns = document.querySelectorAll('.quiz-btn');
                allBtns.forEach(b => {
                    if (b.innerText === correctPhrase.spanish) b.classList.add('correct');
                });
            }
        };
        quizOptionsContainer.appendChild(btn);
    });
}

function showSuccess() {
    successPopup.classList.remove('hidden');
    setTimeout(() => {
        successPopup.classList.add('hidden');
    }, 1500);
}

categorySelect.addEventListener('change', () => {
    updatePhraseList();
    currentPhraseIndex = 0;
    updatePhrase();
});

quizModeToggle.addEventListener('change', updatePhrase);

speakBtn.addEventListener('click', () => {
    const phrase = currentPhrases[currentPhraseIndex];
    const utterance = new SpeechSynthesisUtterance(phrase.spanish);
    const spanishVoice = voices.find(voice => voice.lang.startsWith('es'));
    
    if (spanishVoice) {
        utterance.voice = spanishVoice;
    } else {
        utterance.lang = 'es-ES';
    }
    
    window.speechSynthesis.speak(utterance);
});

let mediaRecorder;
let audioChunks = [];

recordBtn.addEventListener('click', async () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
        mediaRecorder.stop();
        recordBtn.innerText = "Record & Compare";
        recordBtn.style.backgroundColor = "#ddd";
    } else {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);
            
            mediaRecorder.ondataavailable = (event) => {
                audioChunks.push(event.data);
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
                const audioUrl = URL.createObjectURL(audioBlob);
                userRecording.src = audioUrl;
                audioChunks = [];
                
                setTimeout(() => {
                    currentPhraseIndex = (currentPhraseIndex + 1) % currentPhrases.length;
                    updatePhrase();
                }, 2000);
            };

            mediaRecorder.start();
            recordBtn.innerText = "Stop Recording";
            recordBtn.style.backgroundColor = "#ff4444";
        } catch (err) {
            alert("Please allow microphone access to use the recording feature.");
        }
    }
});

init();