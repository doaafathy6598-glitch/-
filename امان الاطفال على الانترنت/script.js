const clickSound = document.getElementById("clickSound");
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");

// «·‘«‘« 
const screens = {
  main: document.getElementById("mainScreen"),
  privacy: document.getElementById("privacyScreen"),
  password: document.getElementById("passwordScreen"),
  quiz: document.getElementById("quizScreen"),
  learned: document.getElementById("learnedScreen")
};

// «· ‰ﬁ· „‰ «·—∆Ì”Ì…
document.getElementById('privacyBtn').addEventListener('click',()=>showScreen('privacy'));
document.getElementById('passwordBtn').addEventListener('click',()=>showScreen('password'));
document.getElementById('quizBtn').addEventListener('click',()=>showScreen('quiz'));
document.getElementById('learnedBtn').addEventListener('click',()=>showScreen('learned'));

// «·⁄Êœ… ··»œ«Ì…
document.getElementById('backMainPrivacy').addEventListener('click',()=>showScreen('main'));
document.getElementById('backMainPassword').addEventListener('click',()=>showScreen('main'));
document.getElementById('backMainQuiz').addEventListener('click',()=>showScreen('main'));
document.getElementById('backMainLearned').addEventListener('click',()=>showScreen('main'));

function showScreen(screen){
  clickSound.play();
  Object.values(screens).forEach(s=>s.classList.remove("active"));
  screens[screen].classList.add("active");
}

// ===== œ—” «·Œ’Ê’Ì… =====
const privacyData=[
  {title:"«·„⁄·Ê„«  «·‘Œ’Ì… «·√”«”Ì…", items:["«·«”„ «·ﬂ«„· „⁄  «—ÌŒ «·„Ì·«œ","—ﬁ„ «·ÂÊÌ… √Ê ÃÊ«“ «·”›—","«·⁄‰Ê«‰ «·„‰“·Ì √Ê „ﬂ«‰ «·⁄„·"], img:"https://cdn-icons-png.flaticon.com/512/747/747376.png"},
  {title:"«·„⁄·Ê„«  «·„«·Ì…", items:["√—ﬁ«„ »ÿ«ﬁ«  «·«∆ „«‰ √Ê «·Œ’„","ﬂ·„«  «·„—Ê— «·»‰ﬂÌ…","√Ì „⁄·Ê„«  ⁄‰ «·Õ”«»«  «·„’—›Ì… √Ê «·ﬁ—Ê÷"], img:"https://cdn-icons-png.flaticon.com/512/1239/1239523.png"},
  {title:"ﬂ·„«  «·„—Ê— Ê„⁄·Ê„«   ”ÃÌ· «·œŒÊ·", items:["ﬂ·„«  «·„—Ê— ·√Ì »—Ìœ √Ê „Ê«ﬁ⁄ «· Ê«’·","√”∆·… «·√„«‰ ·«” —Ã«⁄ «·Õ”«»"], img:"https://cdn-icons-png.flaticon.com/512/1055/1055646.png"},
  {title:"«·„⁄·Ê„«  «·’ÕÌ… Ê«·ÿ»Ì…", items:["‰ «∆Ã «· Õ«·Ì· «·ÿ»Ì…","„⁄·Ê„«  ⁄‰ «·√„—«÷ √Ê «·Õ«·«  «·ÿ»Ì…"], img:"https://cdn-icons-png.flaticon.com/512/2965/2965567.png"},
  {title:"«·„⁄·Ê„«  «·‘Œ’Ì… «·Õ”«”…", items:["«·’Ê— √Ê „ﬁ«ÿ⁄ «·›ÌœÌÊ «·Œ«’…","«·„Õ«œÀ«  «·Œ«’… √Ê «·—”«∆·","√Ì „⁄·Ê„«  Ì„ﬂ‰ «” Œœ«„Â« ··«» “«“"], img:"https://cdn-icons-png.flaticon.com/512/565/565547.png"},
  {title:"„⁄·Ê„«  ⁄‰ «·⁄«∆·… √Ê «·√ÿ›«·", items:["√”„«¡ «·√ÿ›«·° √⁄„«—Â„ √Ê ’Ê—Â„","„Ê«ﬁ⁄ «·„œ—”… √Ê «·—Ê Ì‰ «·ÌÊ„Ì"], img:"https://cdn-icons-png.flaticon.com/512/1995/1995574.png"},
  {title:"«·„⁄·Ê„«  «·„ ⁄·ﬁ… »«·„Êﬁ⁄", items:["„ﬂ«‰ﬂ «·Õ«·Ì ⁄‰œ «·‰‘—","Œÿ ”Ì—ﬂ «·ÌÊ„Ì √Ê Œÿÿ «·”›—"], img:"https://cdn-icons-png.flaticon.com/512/484/484167.png"}
];

let currentPrivacy=0;
const privacyTitle = document.getElementById("privacyTitle");
const privacyList = document.getElementById("privacyList");
const nextPrivacyBtn = document.getElementById("nextPrivacyBtn");
const privacyImage = document.getElementById("privacyImage");

function showPrivacyScreen(index){
  currentPrivacy=index;
  privacyTitle.innerText = privacyData[index].title;
  privacyList.innerHTML = privacyData[index].items.map(i=>`<li>${i}</li>`).join('');
  privacyImage.style.backgroundImage = `url('${privacyData[index].img}')`;
}

nextPrivacyBtn.addEventListener('click',()=>{
  if(currentPrivacy<privacyData.length-1){
    showPrivacyScreen(currentPrivacy+1);
  } else {
    showScreen('main');
  }
});

showPrivacyScreen(0);

// ===== ﬂ·„… «·”— =====
document.getElementById("passwordText").innerHTML=`
1. «·ÿÊ· ? 12 Õ—›<br>
2. «” Œœ«„ Õ—Ê› ﬂ»Ì—… Ê’€Ì—…° √—ﬁ«„° Ê—„Ê“<br>
3. ·«  ” Œœ„ „⁄·Ê„«  ‘Œ’Ì…<br>
4. «Ã⁄·Â« ›—Ìœ… ·ﬂ· Õ”«»<br>
5. Ì„ﬂ‰ «” Œœ«„ Ã„·… ”—Ì… Ê ÕÊÌ·Â« ·ﬂ·„… ”—<br>
6.  ÕœÌÀ œÊ—Ì ﬂ· 3-6 √‘Â—
`;

document.getElementById("checkPasswordBtn").addEventListener('click',()=>{
  const pw = document.getElementById("userPassword").value;
  let msg="";
  let isStrong = true;
  if(pw.length<12){ msg+="ﬂ·„… «·”— ﬁ’Ì—… Ãœ«. "; isStrong=false;}
  if(!/[A-Z]/.test(pw)){ msg+="√÷› Õ—› ﬂ»Ì—. "; isStrong=false;}
  if(!/[a-z]/.test(pw)){ msg+="√÷› Õ—› ’€Ì—. "; isStrong=false;}
  if(!/[0-9]/.test(pw)){ msg+="√÷› —ﬁ„. "; isStrong=false;}
  if(!/[!@#$%&*]/.test(pw)){ msg+="√÷› —„“ Œ«’ (!@#$%&*). "; isStrong=false;}
  if(isStrong) msg="ﬂ·„… «·”— ﬁÊÌ… ??";
  document.getElementById("passwordResult").innerText=msg;
});

// ===== ﬂÊÌ“ «·√„«‰ =====
const quizData=[
  {q:"„«–« ÌÃ» √‰  ›⁄· ≈–« ÿ·» „‰ﬂ ‘Œ’ €—Ì» ⁄·Ï «·≈‰ —‰  √‰  ⁄ÿÌÂ «”„ﬂ «·ﬂ«„· √Ê ⁄‰Ê«‰ﬂø", options:["√⁄ÿÌÂ ›Ê—«","√Œ»— Ê«·œÌﬂ √Ê √Õœ «·»«·€Ì‰"," Ã«Â·Â Ê√—”· ·Â ’Ê—ﬂ"], ans:1},
  {q:"√Ì „‰ Â–Â «·ﬂ·„«  «·”—Ì…  ⁄ »— ﬁÊÌ…ø", options:["12345","IloveCat$2025","«”„ﬂ Ê «—ÌŒ „Ì·«œﬂ"], ans:1},
  {q:"„«–« ÌÃ» √‰  ›⁄· ≈–« —√Ì  —”«·… €—Ì»… √Ê ”Ì∆… ⁄·Ï «·≈‰ —‰ ø", options:["·«  —œ ⁄·ÌÂ« Ê√Œ»— √Õœ «·ﬂ»«—"," —œ ⁄·ÌÂ« Ê ÷Õﬂ"," ‰‘—Â« ⁄·Ï ’›Õ ﬂ"], ans:0},
  {q:"Â· „‰ «·¬„‰ „‘«—ﬂ… ’Ê—ﬂ √Ê „⁄·Ê„« ﬂ «·Œ«’… ⁄·Ï «·≈‰ —‰ ø", options:["‰⁄„ œ«∆„«","·«° ›ﬁÿ „⁄ «·⁄«∆·… √Ê «·√’œﬁ«¡ «·„ﬁ—»Ì‰","‰⁄„° „⁄ √Ì ‘Œ’ Ì»œÊ ·ÿÌ›«"], ans:1},
  {q:"√Ì „„« Ì·Ì Ì⁄ »— ”·Êﬂ« ¬„‰« ⁄·Ï «·≈‰ —‰ ø", options:["«” Œœ«„ ﬂ·„… ”— „Œ ·›… ·ﬂ· „Êﬁ⁄","„‘«—ﬂ… ﬂ·„«  «·”— „⁄ «·√’œﬁ«¡","ﬁ»Ê· ÿ·»«  ’œ«ﬁ… „‰ √Ì ‘Œ’"], ans:0},
  {q:"„«–«  ›⁄· ≈–« ’œÌﬁﬂ √—”· ·ﬂ —«»ÿ €—Ì»ø", options:[" › ÕÂ ›Ê—«"," ”√·Â √Ê·« √Ê  Œ»— √Õœ «·ﬂ»«—"," ‘«—ﬂÂ „⁄ «·Ã„Ì⁄"], ans:1}
];

const quizContainer=document.getElementById("quizContainer");
quizContainer.innerHTML = "";
quizData.forEach((q,i)=>{
  const div=document.createElement("div");
  div.classList.add("quiz-question");
  div.innerHTML=`<p>${i+1}. ${q.q}</p>`;
  q.options.forEach((opt,j)=>{
    const btn=document.createElement("button");
    btn.innerText=opt;
    btn.onclick=()=>{
      Array.from(div.querySelectorAll("button")).forEach(b=>b.classList.remove("correct","wrong"));
      if(j===q.ans){
        correctSound.pause(); correctSound.currentTime=0; correctSound.play();
      } else {
        wrongSound.pause(); wrongSound.currentTime=0; wrongSound.play();
      }
      btn.classList.add(j===q.ans?'correct':'wrong');
    };
    div.appendChild(btn);
  });
  quizContainer.appendChild(div);
});

// ===== „«–«  ⁄·„  =====
const learnedData=[
  {s:"’œÌﬁ ⁄·Ï «·≈‰ —‰  Ìÿ·» «”„ﬂ «·ﬂ«„· Ê⁄‰Ê«‰ﬂ", opts:["√⁄ÿÌÂ ›Ê—«","√Œ»— √Õœ Ê«·œÌﬂ"]},
  {s:"Ê’· ﬂ —”«·…  Õ ÊÌ ⁄·Ï —«»ÿ €—Ì»", opts:["«› ÕÂ ›Ê—«","«”√· ‘Œ’ »«·€ √Ê·«"]},
  {s:" —Ìœ ‰‘— ’Ê—… ·ﬂ ⁄·Ï «·≈‰ —‰ ", opts:["›ﬁÿ ·√’œﬁ«∆ﬂ «·„ﬁ—»Ì‰ √Ê ⁄«∆· ﬂ"," ·√Ì ‘Œ’"]},
  {s:" —Ìœ ≈‰‘«¡ ﬂ·„… ”—", opts:["«” Œœ„  «—ÌŒ „Ì·«œﬂ 12345","«” Œœ„ „“ÌÃ „‰ Õ—Ê› Ê√—ﬁ«„ Ê—„Ê“"]},
  {s:"’œÌﬁﬂ Ì—”· ﬂ·„… ”Ì∆…", opts:[" —œ »«·„À·"," Ã«Â· Ê√Œ»— ‘Œ’ »«·€"]}
];

const learnedContainer=document.getElementById("learnedContainer");
learnedContainer.innerHTML = "";
learnedData.forEach((l,i)=>{
  const div=document.createElement("div");
  div.innerHTML=`<p>?? „Êﬁ› ${i+1}: ${l.s}</p>`;
  l.opts.forEach((opt,j)=>{
    const btn=document.createElement("button");
    btn.innerText=opt;
    btn.onclick=()=>{
      Array.from(div.querySelectorAll("button")).forEach(b=>b.classList.remove("correct","wrong"));
      if(j===1){
        correctSound.pause(); correctSound.currentTime=0; correctSound.play();
      } else {
        wrongSound.pause(); wrongSound.currentTime=0; wrongSound.play();
      }
      btn.classList.add(j===1?'correct':'wrong');
    };
    div.appendChild(btn);
  });
  learnedContainer.appendChild(div);
});
