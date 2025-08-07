
class AirSafetyQuiz {
    constructor() {
        this.questions = [
            {
                question: "비행기 이륙 전 안전벨트를 매는 이유로 가장 적절한 것은?",
                answers: [
                    "법적 의무이기 때문에",
                    "난기류나 급작스러운 움직임으로부터 보호하기 위해",
                    "승무원의 지시에 따라",
                    "편안한 착석을 위해"
                ],
                correct: 1,
                explanation: "안전벨트는 난기류, 급브레이크, 비상착륙 등 예기치 못한 상황에서 승객을 보호하는 가장 기본적인 안전장치입니다."
            },
            {
                question: "항공기 내에서 화재가 발생했을 때 가장 먼저 해야 할 행동은?",
                answers: [
                    "개인 소지품을 챙긴다",
                    "승무원에게 즉시 신고한다",
                    "창문을 열어 환기시킨다",
                    "다른 승객들에게 소리친다"
                ],
                correct: 1,
                explanation: "화재 발견 시 즉시 승무원에게 신고하여 전문적인 대응이 이루어지도록 해야 합니다. 승무원은 화재 진압 훈련을 받았습니다."
            },
            {
                question: "비상착륙 시 올바른 자세는?",
                answers: [
                    "허리를 곧게 펴고 앉는다",
                    "몸을 앞으로 숙이고 머리를 무릎에 댄다",
                    "팔짱을 끼고 편안히 앉는다",
                    "창밖을 보며 상황을 파악한다"
                ],
                correct: 1,
                explanation: "비상착륙 시에는 충격을 최소화하기 위해 몸을 앞으로 숙이고 머리를 무릎에 대는 '브레이스 포지션'을 취해야 합니다."
            },
            {
                question: "기내에서 갑작스러운 기압 변화로 산소마스크가 떨어졌을 때 올바른 순서는?",
                answers: [
                    "다른 승객을 먼저 도운 후 자신이 착용",
                    "자신이 먼저 착용한 후 다른 승객을 도움",
                    "마스크를 착용하지 않고 기다림",
                    "승무원이 올 때까지 기다림"
                ],
                correct: 1,
                explanation: "본인이 먼저 산소마스크를 착용해야 의식을 잃지 않고 다른 사람을 도울 수 있습니다. 이는 비행기 안전 수칙의 기본입니다."
            },
            {
                question: "비행 중 심한 난기류를 만났을 때 가장 적절한 대처법은?",
                answers: [
                    "자리에서 일어나 화장실로 간다",
                    "안전벨트를 풀고 편안한 자세를 취한다",
                    "안전벨트를 단단히 매고 자리에 앉아있는다",
                    "비상구 쪽으로 이동한다"
                ],
                correct: 2,
                explanation: "난기류 시에는 안전벨트를 단단히 매고 자리에 앉아 있어야 합니다. 갑작스러운 하강이나 상승으로 인한 부상을 방지할 수 있습니다."
            },
            {
                question: "비상탈출 시 비상문을 열기 전 확인해야 할 사항은?",
                answers: [
                    "개인 소지품이 있는지 확인",
                    "밖의 화재나 장애물 여부 확인",
                    "다른 승객들의 준비 상태 확인",
                    "날씨 상황 확인"
                ],
                correct: 1,
                explanation: "비상문을 열기 전에는 반드시 창으로 밖을 확인하여 화재, 연료 누출, 날개나 기타 장애물이 없는지 확인해야 합니다."
            },
            {
                question: "항공기에서 탈출용 슬라이드를 이용할 때 주의사항은?",
                answers: [
                    "가방을 들고 내려간다",
                    "하이힐을 신고 내려간다",
                    "신발을 벗고 맨발로 내려간다",
                    "양손으로 몸을 지탱하며 천천히 내려간다"
                ],
                correct: 2,
                explanation: "탈출용 슬라이드는 날카로운 물건에 의해 손상될 수 있으므로 하이힐이나 뾰족한 신발을 벗고 이용해야 합니다."
            },
            {
                question: "수상 비상착륙 시 구명조끼 착용 시기는?",
                answers: [
                    "항공기에서 나가기 전에 착용",
                    "항공기에서 나간 후 물에 들어가기 전에 착용",
                    "물에 들어간 후 착용",
                    "구조대가 올 때까지 착용하지 않음"
                ],
                correct: 1,
                explanation: "구명조끼는 항공기 내에서 부풀리면 탈출에 방해가 되므로, 항공기에서 나간 후 물에 들어가기 전에 부풀려야 합니다."
            },
            {
                question: "기내에서 의료 응급상황이 발생했을 때 가장 먼저 해야 할 일은?",
                answers: [
                    "직접 응급처치를 시도한다",
                    "승무원에게 즉시 알린다",
                    "119에 전화한다",
                    "다른 승객들에게 도움을 요청한다"
                ],
                correct: 1,
                explanation: "승무원은 응급상황 대처 훈련을 받았으며, 기내 의료장비를 사용할 수 있고 지상과 연락하여 의료 조언을 받을 수 있습니다."
            },
            {
                question: "항공기 내 전자기기 사용 제한의 주된 이유는?",
                answers: [
                    "배터리 폭발 위험",
                    "항공기 항법장치 간섭 가능성",
                    "다른 승객들의 수면 방해",
                    "전력 소모 문제"
                ],
                correct: 1,
                explanation: "전자기기에서 발생하는 전자파가 항공기의 항법장치나 통신장비에 간섭을 일으킬 수 있어 이착륙 시에는 사용이 제한됩니다."
            }
        ];

        this.currentQuestion = 0;
        this.score = 0;
        this.selectedAnswer = null;

        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultScreen = document.getElementById('result-screen');
        
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.restartBtn = document.getElementById('restart-btn');
        
        this.progressBar = document.getElementById('progress');
        this.questionCounter = document.getElementById('question-counter');
        this.questionText = document.getElementById('question-text');
        this.answersContainer = document.getElementById('answers-container');
        this.scoreDisplay = document.getElementById('score-display');
        this.feedback = document.getElementById('feedback');
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
    }

    startQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.showScreen('quiz');
        this.loadQuestion();
    }

    showScreen(screenName) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        switch(screenName) {
            case 'start':
                this.startScreen.classList.add('active');
                break;
            case 'quiz':
                this.quizScreen.classList.add('active');
                break;
            case 'result':
                this.resultScreen.classList.add('active');
                break;
        }
    }

    loadQuestion() {
        const question = this.questions[this.currentQuestion];
        
        // Update progress
        const progress = ((this.currentQuestion + 1) / this.questions.length) * 100;
        this.progressBar.style.width = progress + '%';
        
        // Update question counter
        this.questionCounter.textContent = `${this.currentQuestion + 1} / ${this.questions.length}`;
        
        // Update question text
        this.questionText.textContent = question.question;
        
        // Create answer buttons
        this.answersContainer.innerHTML = '';
        question.answers.forEach((answer, index) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.textContent = answer;
            btn.addEventListener('click', () => this.selectAnswer(index, btn));
            this.answersContainer.appendChild(btn);
        });
        
        // Hide next button
        this.nextBtn.style.display = 'none';
        this.selectedAnswer = null;
    }

    selectAnswer(answerIndex, buttonElement) {
        if (this.selectedAnswer !== null) return; // Prevent multiple selections
        
        this.selectedAnswer = answerIndex;
        const question = this.questions[this.currentQuestion];
        const isCorrect = answerIndex === question.correct;
        
        // Disable all buttons and show correct answers
        const answerButtons = document.querySelectorAll('.answer-btn');
        answerButtons.forEach((btn, index) => {
            btn.style.pointerEvents = 'none';
            if (index === question.correct) {
                btn.classList.add('correct');
            } else if (index === answerIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        if (isCorrect) {
            this.score++;
        }
        
        // Show explanation
        const explanation = document.createElement('div');
        explanation.className = 'explanation';
        explanation.style.cssText = `
            margin-top: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 4px solid ${isCorrect ? '#28a745' : '#dc3545'};
        `;
        explanation.innerHTML = `<strong>설명:</strong> ${question.explanation}`;
        this.answersContainer.appendChild(explanation);
        
        // Show next button
        this.nextBtn.style.display = 'block';
    }

    nextQuestion() {
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions.length) {
            this.loadQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        const percentage = Math.round((this.score / this.questions.length) * 100);
        
        this.scoreDisplay.innerHTML = `
            <div style="font-size: 2em; color: #667eea; margin-bottom: 10px;">
                ${this.score} / ${this.questions.length}
            </div>
            <div>정답률: ${percentage}%</div>
        `;
        
        let feedbackText = '';
        if (percentage >= 90) {
            feedbackText = '🎉 훌륭합니다! 항공 안전에 대한 지식이 매우 뛰어납니다. 안전한 비행을 위한 모든 기본 사항을 잘 이해하고 계시네요.';
        } else if (percentage >= 70) {
            feedbackText = '👍 좋습니다! 항공 안전에 대한 기본 지식을 잘 알고 계십니다. 몇 가지 부분을 더 학습하면 완벽할 것 같습니다.';
        } else if (percentage >= 50) {
            feedbackText = '📚 기본적인 항공 안전 지식은 있으시지만, 더 많은 학습이 필요합니다. 비행 전 안전 수칙을 다시 한번 확인해보세요.';
        } else {
            feedbackText = '⚠️ 항공 안전에 대한 지식을 더 쌓으시길 권합니다. 안전한 비행을 위해 기본 안전 수칙들을 꼭 숙지하세요.';
        }
        
        this.feedback.textContent = feedbackText;
        this.showScreen('result');
    }

    restartQuiz() {
        this.showScreen('start');
    }
}

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    new AirSafetyQuiz();
});
