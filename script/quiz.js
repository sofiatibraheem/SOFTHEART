const questions={
    HTML:[
        {
            q:"What does HTML stand for?",
            a:[
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Home Tool Markup Language",
                "HyperLinks Text Making Language"
            ],
            correct:0
        },
        {
            q:"Which tag creates a paragraph?",
            a:["<h1>", "<p>", "<div>", "<img>"],
            correct:1
        }
    ],
    CSS:[
        {
            q:"What does CSS stand for?",
            a:[
                "Computer Style Sheets",
                "Creative Style System",
                "Cascading Style Sheets",
                "Colorful Style Sheets"
            ],
            correct:2
        },
        {
            q:"Which property changes text color?",
            a:["font", "background","color", "text"],
            correct:2
        }
    ],
    JavaScript:[ 
        {
            q:"Which keyword declares a variable?",
            a:["var", "style", "html","body"],
            correct:0
        },
        {
            q:"Which symbol is used for comments on one line?",
            a:["<!-- -->", "//", "**","##"],
            correct:1
        }
    ],
    Python:[
        {
            q:"Which function displays output in pyton?",
            a:["show()", "display()", "print()", "write()"],
            correct:2
        },
        {
            q:"Which symbol is used for comments in python?",
            a:["//", "#", "<!-- ", "**"],
            correct:1
        }
    ]
};
let currentSubject="";
let currentQuestion=0;
let score=0;
let selectedAnswer=null;
let timeLeft=60;
let timerInterval;
let student="";

function startQuiz(subject){
    student=
    document.getElementById("studentName").ariaValueMax.trim();
    if (!student){
        alert("please enter your name first!");
        return;
    }
    currentSubject=subject;
    currentQuestion=0;
    score=0;
    timeLeft=60;

    document.getElementById("home").classList.add("hidden");
    document.getElementById("quiz").classList.remove(hidden);
    document.getElementById("subjectName").textContent=subject;
    showQuestion();
    clearInterval(timerInterval);
    timerInterval=setInterval(()=>
    {
        timeLeft--;
    document.getElementById("timer").textContent=
        "Time:"+timeLeft+"s";
        if(timeLeft<=0){
            finishQuiz();
        }
    },1000);
}
function showQuestion(){
    const item=
questions[currentSubject]
[currentQuestion];

    selectedAnswer=null;

document.getElementById("progress").textContent=
    Question ${currentQuestion +1} of $
{questions[currentSubject].length}';

document.getElementById("question").textContent=item.q;
    const answers=
document.getElementById("answers");
    answers.innerHTML="";

document.getElementById("nextBtn").dispabled=true;
    item.a.forEach((answer, index)=>
{
    const button=
document.createElement("button");
    button.textContent=answer;
    button.className="answer";
    button.onclick=()=>{
        selectedAnswer=index;
document.querySelectorAll(".answer")
.forEach(btn=>{
btn.classList.remove("selected");
});
button.classList.add("selected");
document.getElementById("nextBtn").dispabled=false;
    };
    answers.appendChild(button);
});
}
function nextQuestion(){
    if(selectedAnswer===null)return;
    const item=
questions[currentSubject][currentQuestion];
    if(selectedAnswer=== item.correct){
        score++;
    }
    currentQuestion++;
    if(currentQuestion<questions[currentSubject].length){
        showQuestion();
    } else {
        finishQuiz();
    }
}
function finishQuiz(){
    clearInterval(timerInterval);

document.getElementById("quiz").classList.add("hidden");
document.getElementById("result").classList.remove("hidden");
document.getElementById("greeting").textContent="Well done, "+student+"!";
document.getElementById("finalScore").textContent='Your score:${score}/${questions[currentSubject}.length}';
document.getElementById("message").textContent=score===questions[currentSubject].length?"Excellently! You answered everything correctly.":"keep pratising. You are getting better!";
}