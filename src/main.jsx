import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ShieldCheck, ScanSearch, PhoneCall, MessageSquareText, Link2, Siren, ArrowRight, LockKeyhole, CircleAlert, CheckCircle2, Copy, ExternalLink, Menu, X, HeartHandshake, AudioLines, Smartphone, WalletCards, ChevronDown, Sparkles } from "lucide-react";
import "./style.css";

const signals = [
  { id:"urgency", label:"Urgency or a deadline", terms:["immediately","urgent","within 10 minutes","right now","today only","last warning","account will be blocked","arrest warrant","final notice","within 24 hours","do it now"] },
  { id:"authority", label:"Impersonating authority", terms:["police","cbi","customs","income tax","rbi","court","digital arrest","investigation","case registered","officer speaking"] },
  { id:"secrecy", label:"Pressure to stay secret", terms:["don't tell anyone","do not tell","keep this confidential","stay on the call","don't disconnect","no one else","secret"] },
  { id:"money", label:"Unusual payment request", terms:["transfer money","send money","pay now","upi id","scan this qr","gift card","security deposit","processing fee","refundable fee","safe account"] },
  { id:"credentials", label:"Asking for sensitive details", terms:["otp","pin","cvv","password","net banking","card number","aadhaar number","pan number","screen sharing","remote access","install this app"] },
  { id:"link", label:"Suspicious link or attachment", terms:["bit.ly","tinyurl","click here","verify kyc","update kyc",".apk","download this app","claim your prize","track your parcel"] },
  { id:"too-good", label:"Too-good-to-be-true offer", terms:["guaranteed return","double your money","risk free","work from home","earn daily","job offer","investment opportunity","limited slots"] }
];

const examples = [
  {title:"Digital arrest call",tag:"Impersonation",text:"This is an officer from CBI. Your Aadhaar has been linked to a money laundering case. You are under digital arrest. Do not disconnect or tell your family. Transfer ₹48,000 to this safe account immediately or we will issue an arrest warrant."},
  {title:"Bank KYC message",tag:"SMS / WhatsApp",text:"URGENT: Your bank account will be blocked today. Update KYC immediately using this link: bit.ly/verify-kyc-now. Share your OTP with our executive to complete verification."},
  {title:"Fake job offer",tag:"Job scam",text:"Congratulations! You are selected for a remote data entry job. Earn ₹5,000 daily with guaranteed income. Pay a refundable registration fee of ₹999 today to secure your slot. Limited vacancies."},
  {title:"Cloned family voice",tag:"AI voice / vishing",text:"Mum, I've had an accident and need money urgently. Please send ₹25,000 to this UPI ID now. Don't call anyone, my phone battery is dying. I'll explain later."}
];

function analyse(text) {
  const lower = text.toLowerCase();
  const hits = signals.filter(s => s.terms.some(term => lower.includes(term)));
  const score = Math.min(98, hits.length * 17 + (lower.includes("otp") || lower.includes("transfer") ? 12 : 0) + (lower.includes("don't") || lower.includes("do not") ? 8 : 0));
  const level = score >= 60 ? "high" : score >= 28 ? "caution" : "low";
  const advice = [
    "Do not click links, scan QR codes or install apps sent by the person.",
    "Do not share OTPs, PINs, CVV, passwords or screen access with anyone.",
    "End the conversation. Contact the organisation or person using a number you already trust.",
    "If money has moved, call 1930 immediately and report at cybercrime.gov.in."
  ];
  return {hits, score, level, advice};
}

function App(){
  const [input,setInput] = useState("");
  const [result,setResult] = useState(null);
  const [activeExample,setActiveExample] = useState(-1);
  const [menu,setMenu] = useState(false);
  const [copied,setCopied] = useState(false);
  const [expanded,setExpanded] = useState("now");
  const [language,setLanguage] = useState("English");
  const [checked,setChecked] = useState([]);
  const [scenario,setScenario] = useState(0);
  const [showScenario,setShowScenario] = useState(false);

  const runScan = () => { if(input.trim().length < 8) return; setResult(analyse(input)); document.getElementById("scan-result")?.scrollIntoView({behavior:"smooth",block:"nearest"}); };
  const loadExample = (i) => { setInput(examples[i].text); setActiveExample(i); setResult(null); document.getElementById("scanner")?.scrollIntoView({behavior:"smooth"}); };
  const copySteps = async () => { await navigator.clipboard?.writeText("If you suspect cyber financial fraud in India: call 1930 immediately, contact your bank using its official app/number, and report at https://cybercrime.gov.in. Do not share OTP, PIN, CVV or passwords."); setCopied(true); setTimeout(()=>setCopied(false),1800); };
  const checklist = ["I have stopped replying / ended the call","I have not shared any OTP, PIN or password","I have not clicked links or installed an app","I have verified using an independently found official number","If money was lost, I called 1930 and informed my bank"];
  const scenarios = [
    {q:"A caller says they are from the police and you are under digital arrest. They demand that you stay on video call.",a:["Stay on the call and follow instructions","End the call. Verify independently and tell someone you trust","Transfer money to prove your innocence"],correct:1,why:"A demand for secrecy, money and uninterrupted contact is a major warning sign. End contact and verify through an independent channel."},
    {q:"A person who sounds exactly like your sibling calls asking for urgent money and says not to call back.",a:["Send the money immediately","Ask them to share an OTP","Hang up and call your sibling on their saved number"],correct:2,why:"A familiar voice is not proof of identity. Use a known number and a family verification phrase."},
    {q:"A message says your bank account will be blocked unless you update KYC through a shortened link.",a:["Open the link and enter details","Ignore the link and contact your bank through its official app or number","Reply with your account details"],correct:1,why:"Do not use links or phone numbers supplied in a threatening message. Open the official bank app yourself."}
  ];

  return <div className="app">
    <div className="topline"><span><span className="live-dot"/> FRAUDSHIELD / INDIA</span><span>PAUSE · VERIFY · PROTECT</span></div>
    <header className="nav">
      <a className="brand" href="#home"><span className="brandmark"><ShieldCheck size={23}/></span><span>fraud<span>shield</span><small>INDIA'S SCAM-SAFETY COMPANION</small></span></a>
      <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?"open":""}><a href="#scanner" onClick={()=>setMenu(false)}>Check a message</a><a href="#playbook" onClick={()=>setMenu(false)}>What to do</a><a href="#learn" onClick={()=>setMenu(false)}>Learn the signs</a><a className="nav-cta" href="#emergency" onClick={()=>setMenu(false)}>Get help <ArrowRight size={15}/></a></nav>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> THE SCAM MAY SOUND REAL. YOUR NEXT STEP MATTERS.</div>
          <h1>Don't let panic<br/>make the <em>payment.</em></h1>
          <p className="hero-sub">AI can copy a voice. Fraudsters can fake authority. But they cannot make you act before you verify.</p>
          <div className="hero-actions"><a className="btn primary" href="#scanner"><ScanSearch size={18}/> Check a suspicious message</a><a className="text-link" href="#emergency">I think I've been scammed <ArrowRight size={16}/></a></div>
          <div className="trust-row"><span><LockKeyhole size={14}/> Your text stays in this demo</span><span><HeartHandshake size={14}/> No judgement. Just next steps.</span></div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="shield-visual"><div className="shield-glow"/><ShieldCheck size={116} strokeWidth={1.1}/><span className="shield-caption">PAUSE BEFORE YOU PAY</span></div>
          <div className="float-card card-a"><span className="mini-icon amber"><AudioLines size={16}/></span><div><b>Familiar voice?</b><small>Still verify the caller</small></div><span className="pulse"/></div>
          <div className="float-card card-b"><span className="mini-icon red"><CircleAlert size={16}/></span><div><b>Urgency detected</b><small>Take a breath. Check first.</small></div></div>
          <div className="hero-stamp">01 <small>STOP THE<br/>HOOK</small></div>
        </div>
        <div className="hero-bottom"><span>BUILT FOR REAL PEOPLE, NOT JUST CYBER EXPERTS</span><span>SCAMS CHANGE. YOUR SAFETY CHECK CAN START HERE ↓</span></div>
      </section>

      <section className="ticker"><div>FAKE POLICE CALLS <b>✳</b> DIGITAL ARREST <b>✳</b> CLONED VOICES <b>✳</b> KYC FRAUD <b>✳</b> JOB SCAMS <b>✳</b> UPI FRAUD <b>✳</b> FAKE LINKS <b>✳</b></div></section>

      <section className="scanner-section section" id="scanner">
        <div className="section-heading"><div><div className="eyebrow">01 / THE APPROACH</div><h2>Something feels off?<br/><em>Let's look closer.</em></h2></div><p>Paste a suspicious SMS, WhatsApp message, email or call transcript. We'll highlight common scam signals and suggest safer next steps.</p></div>
        <div className="scanner-grid">
          <div className="scanner-panel">
            <div className="panel-top"><span><MessageSquareText size={17}/> MESSAGE CHECKER</span><span className="local-tag"><LockKeyhole size={12}/> LOCAL DEMO</span></div>
            <label htmlFor="message">Paste the message or describe what happened</label>
            <textarea id="message" value={input} onChange={e=>{setInput(e.target.value);setResult(null);setActiveExample(-1)}} placeholder="Example: Your bank account will be blocked today. Click this link and share your OTP..." />
            <div className="input-meta"><span>{input.length} characters</span><span>Don't paste real OTPs, passwords or full card details.</span></div>
            <div className="examples"><span>TRY AN EXAMPLE</span>{examples.map((e,i)=><button key={e.title} className={activeExample===i?"selected":""} onClick={()=>loadExample(i)}>{e.title}</button>)}</div>
            <button className="btn primary scan-btn" onClick={runScan} disabled={input.trim().length<8}><Sparkles size={17}/> Check for warning signs <ArrowRight size={17}/></button>
            <p className="fineprint">This prototype uses transparent keyword/rule checks. It is not a forensic deepfake detector and cannot prove whether a message or caller is genuine.</p>
          </div>
          <div className="result-panel" id="scan-result">
            {!result ? <div className="empty-result"><div className="scan-orb"><ScanSearch size={34}/></div><span className="eyebrow">YOUR SAFETY CHECK</span><h3>Clarity before<br/>you act.</h3><p>Your scan results will appear here, with the signals found and the next safest steps.</p><div className="empty-list"><span><CheckCircle2 size={15}/> No account required</span><span><CheckCircle2 size={15}/> Text is analysed in your browser</span><span><CheckCircle2 size={15}/> Clear actions, not fear</span></div></div> :
            <div className="result-content">
              <div className="result-head"><span className="eyebrow">SCAN COMPLETE / RULE-BASED CHECK</span><span className={`risk-pill ${result.level}`}>{result.level==="high"?"HIGH RISK SIGNALS":result.level==="caution"?"CAUTION":"FEWER SIGNALS FOUND"}</span></div>
              <h3>{result.level==="high"?"Stop. Do not act yet.":result.level==="caution"?"Pause and verify.":"Stay alert. Verify independently."}</h3>
              <p className="result-intro">{result.hits.length?`We found ${result.hits.length} common warning pattern${result.hits.length>1?"s":""} in the text you provided.`:"We did not find common keyword patterns. That does not mean the message is safe."}</p>
              <div className="score-row"><div className="score-number">{result.score}<small>/ 100</small></div><div className="score-copy"><b>Signal indicator</b><span>Heuristic score, not a probability of fraud</span></div></div>
              <div className="signal-list">{result.hits.length?result.hits.map(h=><div className="signal" key={h.id}><CircleAlert size={16}/><span>{h.label}</span><b>FLAGGED</b></div>):<div className="signal neutral"><CheckCircle2 size={16}/><span>No listed keywords matched</span><b>LIMITED CHECK</b></div>}</div>
              <div className="next-box"><b>YOUR SAFEST NEXT STEPS</b>{result.advice.map((a,i)=><p key={i}><span>{String(i+1).padStart(2,"0")}</span>{a}</p>)}</div>
              <button className="btn outline full" onClick={()=>{setInput("");setResult(null);setActiveExample(-1)}}>Clear and check another</button>
            </div>}
          </div>
        </div>
      </section>

      <section className="emergency section" id="emergency">
        <div className="emergency-copy"><div className="eyebrow light"><span className="eyebrow-line"/> 02 / IF MONEY OR DATA IS AT RISK</div><h2>Act fast.<br/><em>You're not alone.</em></h2><p>If money has been transferred, report it immediately. Quick reporting may help authorities and your bank take action.</p><button className="btn white" onClick={copySteps}><Copy size={16}/>{copied?"Steps copied":"Copy emergency steps"}</button></div>
        <div className="emergency-cards">
          <a className="emergency-card hotline" href="tel:1930"><span className="emergency-icon"><PhoneCall size={21}/></span><span className="card-kicker">FINANCIAL CYBER FRAUD HELPLINE</span><strong>1930</strong><span>Call immediately if money has been lost or a financial cyber fraud is suspected.</span><b>Call 1930 <ArrowRight size={15}/></b></a>
          <a className="emergency-card portal" href="https://cybercrime.gov.in" target="_blank" rel="noreferrer"><span className="emergency-icon"><ExternalLink size={20}/></span><span className="card-kicker">GOVERNMENT REPORTING PORTAL</span><strong>Report online</strong><span>File a cybercrime complaint and follow the official portal's instructions.</span><b>Open cybercrime.gov.in <ArrowRight size={15}/></b></a>
          <div className="emergency-note"><Siren size={17}/><span><b>Immediate physical danger?</b> Contact local police / emergency services at <a href="tel:112">112</a>.</span></div>
        </div>
      </section>

      <section className="playbook section" id="playbook">
        <div className="section-heading"><div><div className="eyebrow">03 / THE FIRST 5 MINUTES</div><h2>Make the next move<br/><em>a safe one.</em></h2></div><p>You do not need to solve everything at once. Start with the action that protects you right now.</p></div>
        <div className="steps-layout">
          <div className="steps-list">
            {[{id:"now",n:"01",title:"Stop the interaction",desc:"End the call or stop replying. Do not let anyone keep you isolated or rushed."},{id:"secure",n:"02",title:"Protect your accounts",desc:"Do not share OTPs, PINs, CVV or passwords. Do not install remote-access apps or share your screen."},{id:"verify",n:"03",title:"Verify another way",desc:"Call the bank, organisation or family member using a saved number or an official website you open yourself."},{id:"report",n:"04",title:"Report and preserve evidence",desc:"If money moved, call 1930 promptly. Save transaction IDs, phone numbers, messages and screenshots. Report at the official portal."}].map(s=><button key={s.id} className={`step-item ${expanded===s.id?"active":""}`} onClick={()=>setExpanded(expanded===s.id?"":s.id)}><span className="step-num">{s.n}</span><span className="step-title">{s.title}<small>{expanded===s.id?s.desc:"Tap to see what to do"}</small></span><ChevronDown size={18}/></button>)}
          </div>
          <div className="check-card"><div className="check-card-top"><span><CheckCircle2 size={17}/> MY SAFETY CHECKLIST</span><span>{checked.length}/5</span></div><h3>One step at a time.</h3><p>Tick off the actions you've completed. This checklist stays on this page only.</p><div className="progress"><span style={{width:`${checked.length*20}%`}}/></div>{checklist.map((item,i)=><label className="check-row" key={i}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(e.target.checked?[...checked,i]:checked.filter(x=>x!==i))}/><span className="custom-check"><CheckCircle2 size={15}/></span>{item}</label>)}<button className="reset-link" onClick={()=>setChecked([])}>Reset checklist</button></div>
        </div>
      </section>

      <section className="learn section" id="learn">
        <div className="section-heading"><div><div className="eyebrow">04 / THE HOOK</div><h2>Modern scams exploit<br/><em>human instincts.</em></h2></div><p>The message may look official. The voice may sound familiar. Look for the behaviour behind the story.</p></div>
        <div className="threat-grid">
          <article className="threat-card"><span className="threat-icon"><AudioLines/></span><span className="threat-no">SIGNAL 01</span><h3>A voice you recognise</h3><p>AI-cloned voices can imitate a loved one. A familiar voice is not identity proof.</p><b>Verify with a callback</b></article>
          <article className="threat-card"><span className="threat-icon"><Siren/></span><span className="threat-no">SIGNAL 02</span><h3>Authority and fear</h3><p>Fraudsters may pose as police, CBI, banks or couriers and threaten immediate consequences.</p><b>Real authority can be verified</b></article>
          <article className="threat-card"><span className="threat-icon"><WalletCards/></span><span className="threat-no">SIGNAL 03</span><h3>Money to unlock money</h3><p>Unexpected fees, “safe accounts”, QR requests and guaranteed returns deserve scrutiny.</p><b>Never pay under pressure</b></article>
          <article className="threat-card"><span className="threat-icon"><Smartphone/></span><span className="threat-no">SIGNAL 04</span><h3>Secrecy and isolation</h3><p>“Don't disconnect” and “don't tell anyone” stop you from getting a second opinion.</p><b>Bring in someone you trust</b></article>
        </div>
      </section>

      <section className="quiz section">
        <div className="quiz-intro"><div className="eyebrow">05 / PRACTISE THE PAUSE</div><h2>Would you<br/><em>spot the hook?</em></h2><p>Try a quick scenario. Learn the safer response before a real call catches you off guard.</p><button className="btn primary" onClick={()=>{setShowScenario(!showScenario);setScenario(0)}}>{showScenario?"Close practice":"Start 3 quick scenarios"} <ArrowRight size={16}/></button></div>
        <div className="quiz-box">{!showScenario?<><div className="quiz-symbol"><ShieldCheck size={38}/></div><span className="eyebrow">SCAM SIMULATOR</span><h3>Trust is not verification.</h3><p>Three everyday situations. Choose what you would do, then see why the safer action matters.</p><div className="quiz-meta"><span>03 SCENARIOS</span><span>~ 2 MINUTES</span><span>NO SCORE PRESSURE</span></div></>:<ScenarioCard item={scenarios[scenario]} index={scenario} total={scenarios.length} next={()=>setScenario((scenario+1)%scenarios.length)} done={scenario===scenarios.length-1}/>}</div>
      </section>

      <section className="bottom-cta"><div className="eyebrow light">THE MOST POWERFUL ANTI-SCAM TOOL?</div><h2>A pause. A second opinion.<br/><em>An independent check.</em></h2><a href="#scanner" className="btn white">Check something suspicious <ArrowRight size={17}/></a></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brandmark"><ShieldCheck size={20}/></span><span>fraud<span>shield</span><small>PAUSE BEFORE YOU PAY</small></span></a><p>Built to help people pause, verify and take safer next steps.</p><div><a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">Official reporting portal <ExternalLink size={12}/></a><span>© 2026 FraudShield Demo</span></div><small className="disclaimer">Educational prototype. Automated checks are indicative only and cannot authenticate callers, detect all scams, or replace advice from your bank, police or official authorities.</small></footer>
  </div>
}

function ScenarioCard({item,index,total,next,done}){
  const [choice,setChoice] = useState(null);
  return <div className="scenario"><div className="scenario-top"><span className="eyebrow">SCENARIO {String(index+1).padStart(2,"0")} / 03</span><span className="scenario-progress">{index+1} of {total}</span></div><h3>{item.q}</h3><div className="answers">{item.a.map((a,i)=><button key={i} disabled={choice!==null} className={`${choice===i?"chosen":""} ${choice!==null&&i===item.correct?"correct":""}`} onClick={()=>setChoice(i)}><span>{String.fromCharCode(65+i)}</span>{a}</button>)}</div>{choice!==null&&<div className="why"><b>{choice===item.correct?"That's the safer choice.":"Here's the safer move."}</b><p>{item.why}</p><button className="text-link" onClick={()=>{setChoice(null);next()}}>{done?"Try again":"Next scenario"} <ArrowRight size={15}/></button></div>}</div>
}

createRoot(document.getElementById("root")).render(<App/>);
