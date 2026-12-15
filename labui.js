const course=get('passed',[]),labId=page.slice(4),labInfo=labRows.find(a=>a[0]===labId[0]+(labId[1]=='1'?'1':'')),extra=labId.endsWith('a')
function mascot(){return '<img class="friend" alt="" src="friend.svg">'}
function lessonCards(){
return '<div class="labcards">'+labRows.map(([n,en,eg,sub,arab],i)=>`<a href="work${n}.html" class="labcard c${i%5}"><span class="sticker" dir="ltr">${['&gt;_','[ ]','↳','↺','Σ','♞','✳','♣','✦'][i]}</span><small>${tr('Lab','معمل')} ${n} ${course.includes(n)?'✓':''}</small><h3>${tr(en,eg)}</h3><p>${tr(sub,arab)}</p></a>`).join('')+'</div>'
}
function papers(){
return `<section class="handouts"><h2>${tr('KenKen team guides','أدلة فريق كين كين')}</h2><a class="btn" href="resources/simple.pdf">${icon('book')}${tr('KenKen explained simply','شرح مبسّط لكين كين')} · PDF</a><div class="list">${['Malak','Mazen','Mohamed','Nour Amir','Nour Ayman'].map((a,i)=>`<div class="teamrow"><b>${tr(a,['ملك','مازن','محمد','نور أمير','نور أيمن'][i])}</b><a href="resources/team${i}s.pdf">${tr('Presentation','العرض')}</a><a href="resources/team${i}r.pdf">${tr('Report & code','التقرير والكود')}</a></div>`).join('')}</div></section>`
}
function labShelf(){
 main.innerHTML=`<section class="bubble">${mascot()}<small>26CSCI05I &nbsp; / &nbsp; ${course.length} ⁄ 9 ✓</small><h1>${tr('Coding labs','معامل البرمجة')}</h1><p>${tr('Explore a notebook, follow the code, then try a quick challenge.','افتحي الكشكول، تتبّعي الكود وجرّبي التحدّي الصغير.')}</p><progress max="9" value="${course.length}"></progress></section>${lessonCards()}<p class="sub">${tr('The supplied collection includes Labs 1–8 and 11.','المجلد فيه المعامل من ١ لـ٨ ومعمل ١١.')}</p>`
}
function takeQuiz(i){
 const x=labInfo,ok=i===Number(x[12])
 document.querySelectorAll('.pick').forEach((b,j)=>{b.classList.toggle('miss',j==i&&!ok);b.classList.toggle('win',j==i&&ok)})
 document.querySelector('#response').textContent=ok?tr('Correct!  ','برافو!  ')+x[13]:tr('Try again. Check the example above.','جرّبي تاني. راجعي المثال اللي فوق.')
 if(ok&&!course.includes(x[0])){course.push(x[0]);put('passed',course);document.querySelector('#earned').textContent='★'}
}
async function copySnippet(b){
 const s=b.nextElementSibling.innerText
 try{await navigator.clipboard.writeText(s);b.textContent=tr('Copied','اتنسخ')}catch{const r=document.createRange();r.selectNodeContents(b.nextElementSibling);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent=tr('Press Ctrl+C','اضغطي Ctrl+C')}
}
function workbook(){
 const [n,en,eg,s,u,l,r,q,p,...answers]=labInfo
 const opts=n=='2'||n=='4',title=extra?(n=='2'?tr('Answer notebook','كشكول الإجابات'):tr('Extra exercises','تمارين إضافية')):tr(en,eg)
 document.title=title+' · Cortex'
 main.innerHTML=`<div class="notebook"><a class="sub" href="labs.html">${tr('All labs','كل المعامل')} / ${n}</a><h1>${title}</h1><div class="actions"><a class="btn" download href="resources/${notebook.file}">↓ ${tr('Original files','الملفات الأصلية')} · ${notebook.file.split('.').pop().toUpperCase()}</a>${opts?`<a class="btn light" href="work${n}${extra?'':'a'}.html">${extra?tr('Main notebook','الكشكول الأساسي'):n=='2'?tr('Answers','الإجابات'):tr('Extra exercises','تمارين إضافية')}</a>`:''}</div>
 ${extra?'':`<section class="quizbox"><small>${tr('Quick challenge','تحدّي سريع')} <span id="earned">${course.includes(n)?'★':''}</span></small><p>${tr(l,r)}</p><strong>${tr(q,p)}</strong><div class="actions" dir="ltr">${answers.slice(0,3).map((ans,i)=>`<button class="pick" onclick="takeQuiz(${i})">${ans}</button>`).join('')}</div><div role="status" id="response"></div></section>`}
 <p>${tr('Read and copy code here. Open the downloaded notebook in Jupyter to run it.','اقري الكود وانسخيه من هنا. للتشغيل افتحي ملف الكشكول في Jupyter بعد التحميل.')}</p>
 ${n=='11'?'<p>'+tr('The original Figures folder was missing. The nine diagrams here are study illustrations made for this page.','مجلّد الصور الأصلي مش موجود. الرسومات التسعة هنا معمولة مخصوص للشرح.')+'</p>':''}
 <details class="chapterjump"><summary>${tr('Jump to a section','روحي لجزء معيّن')}</summary><div></div></details>
 <article class="cells">${notebook.cells.map(c=>typeof c==='string'?c:c[ar?1:0]).join('')}</article><a class="btn" href="labs.html">${tr('Back to labs','رجوع للمعامل')}</a></div>`
 const jump=document.querySelector('.chapterjump div')
 document.querySelectorAll('.cells h2').forEach((el,i)=>{el.id='part'+i;const a=document.createElement('a');a.href='#'+el.id;a.textContent=el.textContent;jump.appendChild(a)})
 document.querySelectorAll('.cells .copy').forEach(b=>{b.textContent=tr('Copy code','انسخي الكود');b.onclick=()=>copySnippet(b)})
 document.querySelectorAll('.cells summary').forEach(s=>s.textContent=s.closest('.original')?tr('English text','النص الإنجليزي'):tr('Saved output','الناتج المسجّل'))
}
function addPlay(){
 if(page=='index'){
 document.querySelector('.hero').insertAdjacentHTML('afterbegin',mascot())
 document.querySelector('.hero').insertAdjacentHTML('afterend',`<a class="labstrip" href="labs.html"><span class="sticker">&gt;_</span><div><b>${tr('Coding labs','معامل البرمجة')}</b><br>${tr('Python to neural networks · 11 notebooks','من بايثون للشبكات العصبية • ١١ كشكول')}</div><bdi>${course.length}/9 ★</bdi></a>`)
 }
 if(page=='library'||page=='kenken')main.insertAdjacentHTML('beforeend',papers())
}
