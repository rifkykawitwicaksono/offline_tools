(()=> {
const $=id=>document.getElementById(id);
if($('poseLibraryControls'))return;
const anchor=$('storyboardControls')||$('multiAngleControls')||$('identityLockControls')||$('characterDetails');
if(!anchor)return;
const panel=document.createElement('div');panel.className='grid';panel.id='poseLibraryControls';panel.style.marginTop='14px';panel.style.gridColumn='1 / -1';
const heading=document.createElement('div');heading.className='field full';heading.innerHTML='<label style="font-size:13px;color:#67e8f9">POSE & EXPRESSION LIBRARY</label><div class="hint">Pilih kombinasi pose tubuh, posisi tangan, arah pandangan, dan ekspresi untuk menghasilkan arahan visual yang lebih terkontrol.</div>';panel.append(heading);
function selectField(id,labelText,options){const w=document.createElement('div');w.className='field';const l=document.createElement('label');l.htmlFor=id;l.textContent=labelText;const s=document.createElement('select');s.id=id;options.forEach(v=>{const o=document.createElement('option');o.textContent=v;s.append(o)});w.append(l,s);panel.append(w);return s}
const pose=selectField('poseLibBody','Pose tubuh',['Natural relaxed standing pose','Confident editorial standing pose','Walking naturally mid-step','Seated with relaxed shoulders','Leaning casually against a wall','Over-the-shoulder pose','Dynamic turning pose','Gentle stretching pose','Candid laughing pose','Elegant three-quarter stance','Hands-on-hips confident pose','Walking away while looking back']);
const hands=selectField('poseLibHands','Posisi tangan',['Hands relaxed naturally at the sides','One hand gently touching the hair','One hand adjusting a sleeve or cuff','Hands loosely clasped in front','One hand resting lightly on the hip','Holding a small everyday accessory','One hand gently touching the chin','Arms relaxed and naturally crossed','Hands resting naturally while seated','One hand lightly holding a bag strap']);
const gaze=selectField('poseLibGaze','Arah pandangan',['Looking directly at the camera','Looking slightly to the left of camera','Looking slightly to the right of camera','Looking into the distance','Looking down thoughtfully','Looking over the shoulder','Natural candid gaze toward the environment','Eyes following the direction of movement']);
const expression=selectField('poseLibExpression','Ekspresi wajah',['Soft natural smile','Warm friendly smile','Calm neutral expression','Confident composed expression','Joyful candid laughter','Thoughtful gentle expression','Curious attentive expression','Subtle playful expression','Serene relaxed expression','Focused editorial gaze','Surprised but natural expression','Quietly reflective expression']);
const mood=selectField('poseLibMood','Nuansa pose',['Relaxed and approachable','Confident and self-assured','Elegant and refined','Playful and spontaneous','Calm and introspective','Energetic and optimistic','Candid and documentary-like','Minimalist and composed']);
const buttons=document.createElement('div');buttons.className='actions field full';const apply=document.createElement('button');apply.type='button';apply.className='action primary';apply.textContent='Terapkan ke Prompt';const random=document.createElement('button');random.type='button';random.className='action secondary';random.textContent='Acak Pose';buttons.append(apply,random);panel.append(buttons);
const note=document.createElement('div');note.className='field full';const hint=document.createElement('div');hint.className='hint';hint.textContent='Terapkan akan menambahkan detail pose ke Image Prompt dan Video Prompt tanpa menghapus prompt yang sudah dibuat.';note.append(hint);panel.append(note);
anchor.insertAdjacentElement('afterend',panel);
function values(){return {pose:pose.value,hands:hands.value,gaze:gaze.value,expression:expression.value,mood:mood.value}}
function applyToPrompts(){
const v=values(), teen=$('character')?.value==='teen';
const safety=teen?' Keep the pose natural, age-appropriate, respectful, and non-suggestive.':' Keep anatomy realistic, balanced, and physically comfortable.';
const image='POSE LIBRARY: Body pose: '+v.pose+'. Hand placement: '+v.hands+'. Gaze direction: '+v.gaze+'. Facial expression: '+v.expression+'. Pose mood: '+v.mood+'. Maintain anatomically correct hands, natural joints, believable balance, and relaxed body language.'+safety;
const video='POSE AND EXPRESSION DIRECTION: Begin with '+v.pose.toLowerCase()+'. Keep hands consistent with: '+v.hands.toLowerCase()+'. Gaze: '+v.gaze.toLowerCase()+'. Expression: '+v.expression+'. Overall mood: '+v.mood+'. Use subtle natural transitions and preserve realistic anatomy and hand continuity.'+safety;
if($('imagePrompt'))$('imagePrompt').value+='\n'+image;
if($('videoPrompt'))$('videoPrompt').value+='\n'+video;
$('status').textContent='Pose dan ekspresi berhasil diterapkan ke prompt.';
}
apply.addEventListener('click',applyToPrompts);
random.addEventListener('click',()=>{[pose,hands,gaze,expression,mood].forEach(s=>s.selectedIndex=Math.floor(Math.random()*s.options.length));});
})();