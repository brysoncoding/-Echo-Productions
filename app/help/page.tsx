"use client";
import {useState} from "react";

type Message={role:"user"|"assistant";content:string};
const suggestions=[
  "How do I set gain on a digital mixer?",
  "Help me troubleshoot a network connection.",
  "What should I check before a livestream?",
  "Explain Dante audio networking."
];

export default function HelpPage(){
 const [messages,setMessages]=useState<Message[]>([{role:"assistant",content:"Welcome to Echo Tech. I can help you diagnose, configure, and understand production and IT systems. Tell me what you're working with, what you expected to happen, and what you're seeing."}]);
 const [input,setInput]=useState("");
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState("");
 async function send(e?:React.FormEvent<HTMLFormElement>,override?:string){
  e?.preventDefault();
  const q=(override??input).trim();
  if(!q||loading)return;
  setInput("");setError("");
  setMessages(m=>[...m,{role:"user",content:q}]);
  setLoading(true);
  try{
   const r=await fetch("/api/help",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q})});
   const d=await r.json();
   if(!r.ok)throw new Error(d.error||"Echo Tech couldn't complete that request.");
   setMessages(m=>[...m,{role:"assistant",content:d.answer||"I couldn't generate a response. Please try again."}]);
  }catch(x){
   const message=x instanceof Error?x.message:"Unable to reach Echo Tech. Please try again.";
   setError(message);
   setMessages(m=>[...m,{role:"assistant",content:"I couldn't complete that request. Check the connection and try again."}]);
  }finally{setLoading(false)}
 }
 return <main className="helpPage">
  <header className="pageHeader"><a href="/" className="brand">ECHO<span>PRODUCTIONS</span></a><span className="scopeBadge">ECHO TECH / PRODUCTION + IT</span></header>
  <section className="helpHero">
   <p className="eyebrow">TECHNICAL ASSISTANT / 01</p>
   <h1>Your production desk.<br/><span>One question away.</span></h1>
   <p>Practical technical guidance for audio, video, lighting, streaming, networking, computers, and code. Describe the problem—let's work through it.</p>
  </section>
  <div className="topicChips"><span>Audio</span><span>Video</span><span>Lighting</span><span>Streaming</span><span>Networking</span><span>IT + Code</span></div>
  <section className="chatBox" aria-label="Echo Tech conversation">
   <div className="chatTopbar"><div><span className="statusDot"/><strong>ECHO TECH</strong><small>TECHNICAL ASSISTANCE</small></div><span className="scopeBadge">ONLINE INTERFACE</span></div>
   <div className="messages" aria-live="polite">
    {messages.map((m,i)=><div className={"message "+m.role} key={i}><span>{m.role==="assistant"?"ECHO TECH":"YOU"}</span><p>{m.content}</p></div>)}
    {loading&&<div className="message assistant"><span>ECHO TECH / PROCESSING</span><p className="thinking"><i/><i/><i/></p></div>}
   </div>
   {messages.length===1&&<div className="suggestionArea"><span className="suggestionLabel">QUICK START</span><div className="suggestionGrid">{suggestions.map(s=><button type="button" key={s} onClick={()=>send(undefined,s)}>{s}<b>↗</b></button>)}</div></div>}
   {error&&<p className="chatError" role="alert">{error}</p>}
   <form onSubmit={e=>send(e)}><input value={input} onChange={e=>setInput(e.target.value)} placeholder="Describe your production or IT question..." aria-label="Production or IT question" maxLength={2000}/><button className="primaryButton" disabled={loading||!input.trim()}>Send <span>→</span></button></form>
   <div className="chatFootnote">AI-GENERATED GUIDANCE · VERIFY EQUIPMENT-SPECIFIC PROCEDURES WITH MANUFACTURER DOCUMENTATION</div>
  </section>
  <p className="scopeNote">Echo Tech is limited to production and IT assistance. It does not access your equipment or network directly.</p>
 </main>;
}