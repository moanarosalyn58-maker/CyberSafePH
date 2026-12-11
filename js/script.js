// MOBILE NAVIGATION
function toggleMenu(){
    const navigation=document.getElementById("navigation");
    if(navigation) navigation.classList.toggle("show");
}

// AUTOMATIC COPYRIGHT YEAR
document.querySelectorAll(".year").forEach(element=>{
    element.textContent=new Date().getFullYear();
});

// CYBERSAFEPH QUIZ
const questions=[
{question:"What should you do when you receive a suspicious link?",answers:["Click it immediately","Verify it before opening","Share it with friends"],correct:1},
{question:"Which is an example of a strong password practice?",answers:["Using the same password everywhere","Sharing passwords with friends","Using long and unique passwords"],correct:2},
{question:"What is phishing?",answers:["A type of online deception","A computer game","A software update"],correct:0},
{question:"What should you do if you experience cyberbullying?",answers:["Fight back online","Save evidence and report it","Share your password"],correct:1},
{question:"Why should you protect personal information?",answers:["To get more followers","To make accounts public","To prevent identity theft"],correct:2}
];
let currentQuestion=0,score=0,selectedAnswer=null;

function loadQuestion(){
    const question=questions[currentQuestion];
    document.getElementById("question").textContent="Question "+(currentQuestion+1)+" of "+questions.length;
    document.getElementById("question-text").textContent=question.question;
    document.getElementById("feedback").textContent="";
    document.getElementById("score").textContent="";
    const answers=document.getElementById("answers");
    answers.innerHTML="";
    question.answers.forEach((answer,index)=>{
        const button=document.createElement("button");
        button.className="answer";
        button.textContent=answer;
        button.addEventListener("click",()=>selectAnswer(index,button));
        answers.appendChild(button);
    });
    selectedAnswer=null;
    const nextButton=document.getElementById("next-btn");
    nextButton.disabled=true;
    nextButton.textContent=currentQuestion===questions.length-1?"Finish Quiz":"Next Question →";
}

function selectAnswer(index,button){
    if(selectedAnswer!==null)return;
    selectedAnswer=index;
    document.querySelectorAll(".answer").forEach(answer=>answer.disabled=true);
    button.classList.add("selected");
    const feedback=document.getElementById("feedback");
    if(index===questions[currentQuestion].correct){
        score++;
        feedback.textContent="✓ Correct! Great job!";
    }else{
        feedback.textContent="✗ Incorrect. Review the correct safety practice.";
    }
    document.getElementById("score").textContent="Current Score: "+score;
    document.getElementById("next-btn").disabled=false;
}

function nextQuestion(){
    if(selectedAnswer===null)return;
    currentQuestion++;
    if(currentQuestion<questions.length)loadQuestion();
    else showResult();
}

function showResult(){
    const percentage=Math.round((score/questions.length)*100);
    document.querySelector(".quiz-box").innerHTML=`
        <h2>🎉 Quiz Completed!</h2>
        <p>You have completed the CyberSafePH Knowledge Quiz.</p>
        <h1>${score} / ${questions.length}</h1>
        <h3>${percentage}% Score</h3>
        <p>${score===5?"Excellent! You are a CyberSafePH champion!":score>=3?"Good job! Keep improving your cybersecurity knowledge.":"Keep learning! Practice makes you safer online."}</p>
        <button class="btn" onclick="restartQuiz()">Try Again</button>`;
}

function restartQuiz(){
    currentQuestion=0;score=0;selectedAnswer=null;
    document.querySelector(".quiz-box").innerHTML=`
        <h2 id="question"></h2><p id="question-text"></p>
        <div id="answers"></div><p id="feedback"></p><p id="score"></p>
        <button id="next-btn" class="btn" onclick="nextQuestion()" disabled>Next Question →</button>`;
    loadQuestion();
}

// INITIALIZE QUIZ ONLY ON THE QUIZ PAGE
if(document.getElementById("question"))loadQuestion();
