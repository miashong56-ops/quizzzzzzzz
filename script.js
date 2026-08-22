/* =====================================================
   QUIZZZ ULTIMATE QUIZ GAME
   ================================================
   30 SOAL / GAME
   11 DETIK / SOAL
   +20 POIN / JAWABAN BENAR
   8 MATA PELAJARAN
   RANDOM
   4 MODE
===================================================== */


/* =====================================================
   KONFIGURASI
===================================================== */

const TOTAL_QUESTIONS = 30;
const TIME_PER_QUESTION = 11;
const POINT_PER_CORRECT = 20;


/* =====================================================
   VARIABEL GAME
===================================================== */

let selectedMode = "medium";
let playerName = "PLAYER";

let gameQuestions = [];
let currentQuestionIndex = 0;

let score = 0;
let correctCount = 0;
let wrongCount = 0;

let timeLeft = TIME_PER_QUESTION;
let timerInterval = null;

let answered = false;


/* =====================================================
   BANK SOAL
===================================================== */

const QUESTION_BANK = [

    /* =================================================
       FISIKA
    ================================================= */

    {
        category: "Fisika",
        difficulty: "easy",
        question: "Satuan SI untuk panjang adalah...",
        answers: [
            "Meter",
            "Kilogram",
            "Sekon",
            "Newton"
        ],
        correct: "Meter"
    },

    {
        category: "Fisika",
        difficulty: "medium",
        question: "Satuan gaya dalam SI adalah...",
        answers: [
            "Joule",
            "Watt",
            "Newton",
            "Pascal"
        ],
        correct: "Newton"
    },

    {
        category: "Fisika",
        difficulty: "hard",
        question: "Rumus kecepatan adalah...",
        answers: [
            "v = s/t",
            "v = t/s",
            "v = s × t",
            "v = s + t"
        ],
        correct: "v = s/t"
    },

    {
        category: "Fisika",
        difficulty: "extreme",
        question: "Jika massa benda 5 kg dan percepatannya 4 m/s², gaya yang bekerja adalah...",
        answers: [
            "9 N",
            "20 N",
            "25 N",
            "40 N"
        ],
        correct: "20 N"
    },


    /* =================================================
       BAHASA INDONESIA
    ================================================= */

    {
        category: "Bahasa Indonesia",
        difficulty: "easy",
        question: "Lawan kata dari 'besar' adalah...",
        answers: [
            "Tinggi",
            "Kecil",
            "Panjang",
            "Lebar"
        ],
        correct: "Kecil"
    },

    {
        category: "Bahasa Indonesia",
        difficulty: "medium",
        question: "Gagasan utama dalam sebuah paragraf disebut...",
        answers: [
            "Kalimat penjelas",
            "Ide pokok",
            "Kesimpulan",
            "Judul"
        ],
        correct: "Ide pokok"
    },

    {
        category: "Bahasa Indonesia",
        difficulty: "hard",
        question: "Majas yang membandingkan dua hal secara langsung disebut...",
        answers: [
            "Metafora",
            "Ironi",
            "Hiperbola",
            "Litotes"
        ],
        correct: "Metafora"
    },

    {
        category: "Bahasa Indonesia",
        difficulty: "extreme",
        question: "Bagian teks eksposisi yang berisi pendapat awal penulis disebut...",
        answers: [
            "Tesis",
            "Argumentasi",
            "Penegasan ulang",
            "Orientasi"
        ],
        correct: "Tesis"
    },


    /* =================================================
       BAHASA INGGRIS
    ================================================= */

    {
        category: "Bahasa Inggris",
        difficulty: "easy",
        question: "What is the meaning of 'book'?",
        answers: [
            "Buku",
            "Meja",
            "Kursi",
            "Pensil"
        ],
        correct: "Buku"
    },

    {
        category: "Bahasa Inggris",
        difficulty: "medium",
        question: "What is the past tense of 'go'?",
        answers: [
            "Goed",
            "Gone",
            "Went",
            "Going"
        ],
        correct: "Went"
    },

    {
        category: "Bahasa Inggris",
        difficulty: "hard",
        question: "Choose the correct form: 'They ___ playing football.'",
        answers: [
            "is",
            "am",
            "are",
            "be"
        ],
        correct: "are"
    },

    {
        category: "Bahasa Inggris",
        difficulty: "extreme",
        question: "Which sentence uses the present perfect tense correctly?",
        answers: [
            "I have finished my homework.",
            "I finished have my homework.",
            "I has finish my homework.",
            "I am finished my homework."
        ],
        correct: "I have finished my homework."
    },


    /* =================================================
       MATEMATIKA
    ================================================= */

    {
        category: "Matematika",
        difficulty: "easy",
        question: "Berapakah hasil dari 12 + 8?",
        answers: [
            "18",
            "20",
            "22",
            "24"
        ],
        correct: "20"
    },

    {
        category: "Matematika",
        difficulty: "medium",
        question: "Berapakah hasil dari 144 ÷ 12?",
        answers: [
            "10",
            "11",
            "12",
            "14"
        ],
        correct: "12"
    },

    {
        category: "Matematika",
        difficulty: "hard",
        question: "Berapakah hasil dari 15² - 10²?",
        answers: [
            "100",
            "125",
            "150",
            "175"
        ],
        correct: "125"
    },

    {
        category: "Matematika",
        difficulty: "extreme",
        question: "Jika 2x + 5 = 21, nilai x adalah...",
        answers: [
            "6",
            "7",
            "8",
            "9"
        ],
        correct: "8"
    },


    /* =================================================
       SEJARAH
    ================================================= */

    {
        category: "Sejarah",
        difficulty: "easy",
        question: "Indonesia memproklamasikan kemerdekaan pada tahun...",
        answers: [
            "1942",
            "1945",
            "1948",
            "1950"
        ],
        correct: "1945"
    },

    {
        category: "Sejarah",
        difficulty: "medium",
        question: "Sumpah Pemuda diperingati setiap tanggal...",
        answers: [
            "17 Agustus",
            "28 Oktober",
            "10 November",
            "20 Mei"
        ],
        correct: "28 Oktober"
    },

    {
        category: "Sejarah",
        difficulty: "hard",
        question: "Konferensi Asia Afrika tahun 1955 diselenggarakan di...",
        answers: [
            "Jakarta",
            "Bandung",
            "Surabaya",
            "Yogyakarta"
        ],
        correct: "Bandung"
    },

    {
        category: "Sejarah",
        difficulty: "extreme",
        question: "Organisasi yang menjadi salah satu tonggak pergerakan nasional pada tahun 1908 adalah...",
        answers: [
            "Budi Utomo",
            "Sarekat Islam",
            "Perhimpunan Indonesia",
            "Indische Partij"
        ],
        correct: "Budi Utomo"
    },


    /* =================================================
       GEOLOGI
    ================================================= */

    {
        category: "Geologi",
        difficulty: "easy",
        question: "Lapisan bumi tempat manusia hidup disebut...",
        answers: [
            "Kerak bumi",
            "Inti dalam",
            "Inti luar",
            "Mantel bawah"
        ],
        correct: "Kerak bumi"
    },

    {
        category: "Geologi",
        difficulty: "medium",
        question: "Pergerakan lempeng bumi dapat menyebabkan...",
        answers: [
            "Gempa bumi",
            "Pelangi",
            "Embun",
            "Kabut"
        ],
        correct: "Gempa bumi"
    },

    {
        category: "Geologi",
        difficulty: "hard",
        question: "Skala yang digunakan untuk mengukur kekerasan mineral adalah...",
        answers: [
            "Celsius",
            "Mohs",
            "Richter",
            "Beaufort"
        ],
        correct: "Mohs"
    },

    {
        category: "Geologi",
        difficulty: "extreme",
        question: "Batuan metamorf terbentuk terutama akibat...",
        answers: [
            "Tekanan dan suhu tinggi",
            "Pembekuan air",
            "Penguapan laut",
            "Pelapukan biasa"
        ],
        correct: "Tekanan dan suhu tinggi"
    },


    /* =================================================
       PPKn
    ================================================= */

    {
        category: "PPKn",
        difficulty: "easy",
        question: "Dasar negara Indonesia adalah...",
        answers: [
            "UUD 1945",
            "Pancasila",
            "Bhinneka Tunggal Ika",
            "Proklamasi"
        ],
        correct: "Pancasila"
    },

    {
        category: "PPKn",
        difficulty: "medium",
        question: "Jumlah sila dalam Pancasila adalah...",
        answers: [
            "3",
            "4",
            "5",
            "6"
        ],
        correct: "5"
    },

    {
        category: "PPKn",
        difficulty: "hard",
        question: "Sila ke-3 Pancasila berbunyi...",
        answers: [
            "Keadilan sosial bagi seluruh rakyat Indonesia",
            "Persatuan Indonesia",
            "Kemanusiaan yang adil dan beradab",
            "Ketuhanan Yang Maha Esa"
        ],
        correct: "Persatuan Indonesia"
    },

    {
        category: "PPKn",
        difficulty: "extreme",
        question: "Prinsip bahwa kekuasaan tertinggi berada di tangan rakyat disebut...",
        answers: [
            "Kedaulatan rakyat",
            "Monarki",
            "Oligarki",
            "Feodalisme"
        ],
        correct: "Kedaulatan rakyat"
    },


    /* =================================================
       BAHASA ARAB
    ================================================= */

    {
        category: "Bahasa Arab",
        difficulty: "easy",
        question: "Apa arti kata 'كتاب'?",
        answers: [
            "Buku",
            "Rumah",
            "Sekolah",
            "Meja"
        ],
        correct: "Buku"
    },

    {
        category: "Bahasa Arab",
        difficulty: "medium",
        question: "Apa arti 'مدرسة'?",
        answers: [
            "Masjid",
            "Sekolah",
            "Rumah",
            "Pasar"
        ],
        correct: "Sekolah"
    },

    {
        category: "Bahasa Arab",
        difficulty: "hard",
        question: "Apa arti 'مكتبة'?",
        answers: [
            "Perpustakaan",
            "Rumah sakit",
            "Lapangan",
            "Kantor"
        ],
        correct: "Perpustakaan"
    },

    {
        category: "Bahasa Arab",
        difficulty: "extreme",
        question: "Apa arti kalimat 'أنا طالب'?",
        answers: [
            "Saya seorang siswa",
            "Saya seorang guru",
            "Dia seorang siswa",
            "Kamu seorang siswa"
        ],
        correct: "Saya seorang siswa"
    }

];


/* =====================================================
   GENERATOR MATEMATIKA
   ===================================================== */

function generateMathQuestions() {

    const generated = [];

    for (let i = 0; i < 250; i++) {

        const a =
            Math.floor(Math.random() * 100) + 1;

        const b =
            Math.floor(Math.random() * 50) + 1;

        let question;
        let answer;

        const type = i % 4;


        if (type === 0) {

            answer = a + b;

            question =
                `Berapakah hasil dari ${a} + ${b}?`;

        }


        else if (type === 1) {

            const bigger =
                Math.max(a, b);

            const smaller =
                Math.min(a, b);

            answer =
                bigger - smaller;

            question =
                `Berapakah hasil dari ${bigger} - ${smaller}?`;

        }


        else if (type === 2) {

            const x =
                Math.floor(Math.random() * 20) + 2;

            const y =
                Math.floor(Math.random() * 20) + 2;

            answer =
                x * y;

            question =
                `Berapakah hasil dari ${x} × ${y}?`;

        }


        else {

            const divisor =
                Math.floor(Math.random() * 12) + 2;

            const result =
                Math.floor(Math.random() * 20) + 2;

            const dividend =
                divisor * result;

            answer =
                result;

            question =
                `Berapakah hasil dari ${dividend} ÷ ${divisor}?`;
        }


        let difficulty;

        if (i % 4 === 0) {
            difficulty = "easy";
        }

        else if (i % 4 === 1) {
            difficulty = "medium";
        }

        else if (i % 4 === 2) {
            difficulty = "hard";
        }

        else {
            difficulty = "extreme";
        }


        const wrong1 =
            answer + Math.floor(Math.random() * 10) + 1;

        const wrong2 =
            answer - Math.floor(Math.random() * 10) - 1;

        const wrong3 =
            answer + Math.floor(Math.random() * 20) + 2;


        generated.push({

            category: "Matematika",

            difficulty: difficulty,

            question: question,

            answers: [
                String(answer),
                String(wrong1),
                String(wrong2),
                String(wrong3)
            ],

            correct: String(answer)
        });

    }

    return generated;
}


/* Tambahkan matematika ke bank */

QUESTION_BANK.push(
    ...generateMathQuestions()
);


/* =====================================================
   SHUFFLE
===================================================== */

function shuffle(array) {

    const newArray = [...array];

    for (
        let i = newArray.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [
            newArray[i],
            newArray[j]
        ] =
        [
            newArray[j],
            newArray[i]
        ];
    }

    return newArray;
}


/* =====================================================
   DOM
===================================================== */

const lobby =
    document.getElementById("lobby");

const loadingScreen =
    document.getElementById("loading-screen");

const quizScreen =
    document.getElementById("quiz-screen");

const resultScreen =
    document.getElementById("result-screen");

const playerInput =
    document.getElementById("player-name");

const playButton =
    document.getElementById("play-btn");

const modeButtons =
    document.querySelectorAll(".mode-card");

const currentModeElement =
    document.getElementById("current-mode");

const questionNumberElement =
    document.getElementById("question-number");

const categoryElement =
    document.getElementById("question-category");

const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const scoreElement =
    document.getElementById("score");

const timerElement =
    document.getElementById("timer");

const timerProgress =
    document.getElementById("timer-progress");

const questionProgress =
    document.getElementById(
        "question-progress-bar"
    );

const loadingProgress =
    document.getElementById(
        "loading-progress"
    );

const loadingText =
    document.getElementById(
        "loading-text"
    );

const pointPopup =
    document.getElementById(
        "point-popup"
    );

const notification =
    document.getElementById(
        "notification"
    );

const notificationIcon =
    document.getElementById(
        "notification-icon"
    );

const notificationText =
    document.getElementById(
        "notification-text"
    );


/* =====================================================
   PILIH MODE
===================================================== */

modeButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            modeButtons.forEach(btn => {
                btn.classList.remove(
                    "selected"
                );
            });

            button.classList.add(
                "selected"
            );

            selectedMode =
                button.dataset.mode;

        }
    );

});


/* Default MEDIUM */

document
    .querySelector(
        '[data-mode="medium"]'
    )
    ?.classList.add(
        "selected"
    );


/* =====================================================
   BUAT 30 SOAL CAMPURAN
===================================================== */

function createGameQuestions() {

    /*
       Pembagian:

       Fisika          4
       B. Indonesia    4
       B. Inggris      4
       Matematika      4
       Sejarah         4
       Geologi         4
       PPKn            3
       B. Arab         3

       TOTAL = 30
    */


    const categories = [

        {
            name: "Fisika",
            amount: 4
        },

        {
            name: "Bahasa Indonesia",
            amount: 4
        },

        {
            name: "Bahasa Inggris",
            amount: 4
        },

        {
            name: "Matematika",
            amount: 4
        },

        {
            name: "Sejarah",
            amount: 4
        },

        {
            name: "Geologi",
            amount: 4
        },

        {
            name: "PPKn",
            amount: 3
        },

        {
            name: "Bahasa Arab",
            amount: 3
        }

    ];


    let selectedQuestions = [];


    categories.forEach(
        category => {

            /*
               Cari berdasarkan
               kategori + mode.
            */

            let pool =
                QUESTION_BANK.filter(
                    question =>
                        question.category ===
                        category.name &&
                        question.difficulty ===
                        selectedMode
                );


            /*
               Jika mode tertentu belum
               punya cukup soal, gunakan
               semua soal kategori tersebut.
            */

            if (
                pool.length <
                category.amount
            ) {

                pool =
                    QUESTION_BANK.filter(
                        question =>
                            question.category ===
                            category.name
                    );

            }


            /*
               Acak
            */

            pool =
                shuffle(pool);


            /*
               Ambil sesuai jumlah
            */

            const selected =
                pool.slice(
                    0,
                    category.amount
                );


            selectedQuestions.push(
                ...selected
            );

        }
    );


    /*
       Jika ada kategori yang belum
       memiliki cukup soal, isi
       dengan soal random yang berbeda.
    */

    while (
        selectedQuestions.length <
        TOTAL_QUESTIONS
    ) {

        const randomQuestion =
            QUESTION_BANK[
                Math.floor(
                    Math.random() *
                    QUESTION_BANK.length
                )
            ];


        const alreadyExists =
            selectedQuestions.some(
                question =>
                    question.question ===
                    randomQuestion.question
            );


        if (!alreadyExists) {

            selectedQuestions.push(
                randomQuestion
            );

        }

    }


    /*
       Acak urutan semua soal.

       Jadi soal tidak selalu
       Fisika → Inggris → Matematika.
    */

    gameQuestions =
        shuffle(
            selectedQuestions
        ).slice(
            0,
            TOTAL_QUESTIONS
        );


    console.log(
        "SOAL GAME:",
        gameQuestions
    );

}


/* =====================================================
   LOADING
===================================================== */

function startLoading() {

    lobby.classList.remove(
        "active"
    );

    loadingScreen.classList.add(
        "active"
    );


    let progress = 0;

    const messages = [

        "Mengacak soal...",

        "Menyiapkan pertanyaan...",

        "Mengacak jawaban...",

        "Menyiapkan arena...",

        "Hampir selesai..."

    ];


    let messageIndex = 0;


    loadingProgress.style.width =
        "0%";


    const loadingInterval =
        setInterval(
            () => {

                progress += 5;


                loadingProgress.style.width =
                    progress + "%";


                if (
                    progress % 20 === 0 &&
                    messageIndex <
                    messages.length
                ) {

                    loadingText.textContent =
                        messages[
                            messageIndex
                        ];

                    messageIndex++;

                }


                if (progress >= 100) {

                    clearInterval(
                        loadingInterval
                    );


                    setTimeout(
                        () => {

                            loadingScreen.classList.remove(
                                "active"
                            );

                            quizScreen.classList.add(
                                "active"
                            );

                            startGame();

                        },
                        400
                    );

                }

            },
            50
        );

}


/* =====================================================
   START GAME
===================================================== */

function startGame() {

    playerName =
        playerInput.value.trim() ||
        "PLAYER";


    score = 0;

    correctCount = 0;

    wrongCount = 0;

    currentQuestionIndex = 0;


    scoreElement.textContent =
        "0";


    currentModeElement.textContent =
        selectedMode.toUpperCase();


    createGameQuestions();


    showQuestion();

}


/* =====================================================
   TAMPILKAN SOAL
===================================================== */

function showQuestion() {

    clearInterval(
        timerInterval
    );


    answered = false;


    const currentQuestion =
        gameQuestions[
            currentQuestionIndex
        ];


    questionNumberElement.textContent =
        currentQuestionIndex + 1;


    categoryElement.textContent =
        currentQuestion.category;


    questionElement.textContent =
        currentQuestion.question;


    questionProgress.style.width =
        (
            (
                currentQuestionIndex + 1
            ) /
            TOTAL_QUESTIONS
        ) * 100 + "%";


    answersElement.innerHTML =
        "";


    /*
       Acak pilihan jawaban.
    */

    const shuffledAnswers =
        shuffle(
            currentQuestion.answers
        );


    shuffledAnswers.forEach(
        (
            answer,
            index
        ) => {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "answer-button";


            button.innerHTML = `

                <span class="answer-letter">

                    ${String.fromCharCode(
                        65 + index
                    )}

                </span>

                <span class="answer-text">

                    ${answer}

                </span>

            `;


            button.addEventListener(
                "click",
                () => {

                    checkAnswer(
                        button,
                        answer,
                        currentQuestion.correct
                    );

                }
            );


            answersElement.appendChild(
                button
            );

        }
    );


    /*
       Animasi kartu soal.
    */

    const questionCard =
        document.querySelector(
            ".question-card"
        );


    questionCard.style.animation =
        "none";


    void questionCard.offsetWidth;


    questionCard.style.animation =
        "questionIn .5s ease";


    startTimer();

}


/* =====================================================
   TIMER
===================================================== */

function startTimer() {

    timeLeft =
        TIME_PER_QUESTION;


    timerElement.textContent =
        timeLeft;


    timerProgress.style.width =
        "100%";


    timerInterval =
        setInterval(
            () => {

                timeLeft--;


                timerElement.textContent =
                    timeLeft;


                const percentage =
                    (
                        timeLeft /
                        TIME_PER_QUESTION
                    ) * 100;


                timerProgress.style.width =
                    percentage + "%";


                if (
                    timeLeft <= 3
                ) {

                    timerElement.style.color =
                        "#ef4444";

                    timerElement.style.transform =
                        "scale(1.15)";

                }

                else {

                    timerElement.style.color =
                        "white";

                    timerElement.style.transform =
                        "scale(1)";

                }


                if (
                    timeLeft <= 0
                ) {

                    clearInterval(
                        timerInterval
                    );

                    timeOut();

                }

            },
            1000
        );

}


/* =====================================================
   CHECK ANSWER
===================================================== */

function checkAnswer(
    selectedButton,
    selectedAnswer,
    correctAnswer
) {

    if (answered) return;


    answered = true;


    clearInterval(
        timerInterval
    );


    const allButtons =
        document.querySelectorAll(
            ".answer-button"
        );


    allButtons.forEach(
        button => {

            button.disabled =
                true;

        }
    );


    if (
        selectedAnswer ===
        correctAnswer
    ) {

        selectedButton.classList.add(
            "correct"
        );


        score +=
            POINT_PER_CORRECT;


        correctCount++;


        scoreElement.textContent =
            score;


        showPointPopup();


        showNotification(
            "✓",
            "+20 POIN! Jawaban benar!"
        );

    }

    else {

        selectedButton.classList.add(
            "wrong"
        );


        wrongCount++;


        showCorrectAnswer(
            correctAnswer
        );


        showNotification(
            "✕",
            "Jawaban salah!"
        );

    }


    setTimeout(
        nextQuestion,
        1000
    );

}


/* =====================================================
   TIME OUT
===================================================== */

function timeOut() {

    if (answered) return;


    answered = true;


    wrongCount++;


    const buttons =
        document.querySelectorAll(
            ".answer-button"
        );


    buttons.forEach(
        button => {

            button.disabled =
                true;

        }
    );


    const correctAnswer =
        gameQuestions[
            currentQuestionIndex
        ].correct;


    showCorrectAnswer(
        correctAnswer
    );


    showNotification(
        "⏰",
        "Waktu habis!"
    );


    setTimeout(
        nextQuestion,
        1000
    );

}


/* =====================================================
   TAMPILKAN JAWABAN BENAR
===================================================== */

function showCorrectAnswer(
    correctAnswer
) {

    const buttons =
        document.querySelectorAll(
            ".answer-button"
        );


    buttons.forEach(
        button => {

            const text =
                button.querySelector(
                    ".answer-text"
                );


            if (
                text &&
                text.textContent.trim() ===
                correctAnswer
            ) {

                button.classList.add(
                    "correct"
                );

            }

        }
    );

}


/* =====================================================
   NEXT QUESTION
===================================================== */

function nextQuestion() {

    currentQuestionIndex++;


    if (
        currentQuestionIndex >=
        TOTAL_QUESTIONS
    ) {

        finishGame();

        return;

    }


    showQuestion();

}


/* =====================================================
   +20 POPUP
===================================================== */

function showPointPopup() {

    pointPopup.classList.remove(
        "show"
    );


    void pointPopup.offsetWidth;


    pointPopup.classList.add(
        "show"
    );

}


/* =====================================================
   NOTIFICATION
===================================================== */

function showNotification(
    icon,
    message
) {

    notificationIcon.textContent =
        icon;


    notificationText.textContent =
        message;


    notification.classList.add(
        "show"
    );


    setTimeout(
        () => {

            notification.classList.remove(
                "show"
            );

        },
        900
    );

}


/* =====================================================
   FINISH GAME
===================================================== */

function finishGame() {

    clearInterval(
        timerInterval
    );


    quizScreen.classList.remove(
        "active"
    );


    resultScreen.classList.add(
        "active"
    );


    const finalScore =
        document.getElementById(
            "final-score"
        );


    const resultPlayer =
        document.getElementById(
            "result-player"
        );


    const resultMessage =
        document.getElementById(
            "result-message"
        );


    const resultDescription =
        document.getElementById(
            "result-description"
        );


    const correctElement =
        document.getElementById(
            "correct-count"
        );


    const wrongElement =
        document.getElementById(
            "wrong-count"
        );


    const accuracyElement =
        document.getElementById(
            "accuracy"
        );


    resultPlayer.textContent =
        playerName;


    finalScore.textContent =
        score;


    correctElement.textContent =
        correctCount;


    wrongElement.textContent =
        wrongCount;


    const accuracy =
        Math.round(
            (
                correctCount /
                TOTAL_QUESTIONS
            ) * 100
        );


    accuracyElement.textContent =
        accuracy + "%";


    if (
        score >= 560
    ) {

        resultMessage.textContent =
            "🔥 PERFECT!";

        resultDescription.textContent =
            "Luar biasa! Pengetahuan kamu sangat tinggi.";

    }

    else if (
        score >= 440
    ) {

        resultMessage.textContent =
            "🏆 AMAZING!";

        resultDescription.textContent =
            "Hasil yang sangat bagus!";

    }

    else if (
        score >= 300
    ) {

        resultMessage.textContent =
            "⭐ GOOD JOB!";

        resultDescription.textContent =
            "Kamu sudah bermain dengan baik.";

    }

    else if (
        score >= 160
    ) {

        resultMessage.textContent =
            "👍 NOT BAD!";

        resultDescription.textContent =
            "Coba lagi dan tingkatkan skor kamu.";

    }

    else {

        resultMessage.textContent =
            "💪 KEEP TRYING!";

        resultDescription.textContent =
            "Jangan menyerah, coba lagi!";

    }

}


/* =====================================================
   PLAY
===================================================== */

playButton.addEventListener(
    "click",
    () => {

        startLoading();

    }
);


/* =====================================================
   PLAY AGAIN
===================================================== */

document
    .getElementById(
        "play-again-btn"
    )
    .addEventListener(
        "click",
        () => {

            resultScreen.classList.remove(
                "active"
            );

            startLoading();

        }
    );


/* =====================================================
   BACK TO LOBBY
===================================================== */

document
    .getElementById(
        "back-lobby-btn"
    )
    .addEventListener(
        "click",
        () => {

            resultScreen.classList.remove(
                "active"
            );

            lobby.classList.add(
                "active"
            );

        }
    );


/* =====================================================
   ENTER UNTUK PLAY
===================================================== */

playerInput.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Enter"
        ) {

            startLoading();

        }

    }
);


/* =====================================================
   INFORMASI BANK
===================================================== */

console.log(
    "Total bank soal:",
    QUESTION_BANK.length
);

console.log(
    "Mode:",
    selectedMode
);