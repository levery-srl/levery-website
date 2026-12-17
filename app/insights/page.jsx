'use client'
import { useState, useEffect } from "react";

const C={brand:"#2D4059",green:"#2D4059",white:"#FFFFFF",sand:"#E2DBCE",
  ink:"#1A1A1A",inkMid:"#4A4A4A",inkLight:"#4F5663",rule:"#E0DBD3"};
const DOMAIN={
  digital:{bg:"#1C2D40",accent:"#7EC8E3",label:"R&D"},
  green:{bg:"#1A3D2B",accent:"#A8E6CF",label:"ECO"},
  human:{bg:"#2A1E3D",accent:"#C3A8E6",label:"HUMAN"},
};
const BOOKING="https://outlook.office.com/book/InfoLevert@levery.it/";

// ─── ARTICLES ────────────────────────────────────────────────────────────────
const ARTICLES=[
  {slug:"trk-02-27",series:"Make It Digital",sub:"TRK-02",num:"01/27",domain:"digital",author:"AP",date:"Jan 7, 2027",
   title:"From factory data to the construction site: the tools that follow the product along the value chain",
   titleIt:"Dal dato di fabbrica al cantiere: gli strumenti che seguono il prodotto lungo la filiera",
   excerpt:"Six digital tools that follow a construction product from factory data to the site: EPDs, existing documents, batch identity, BIM, site tracking and usage data.",
   excerptIt:"Sei strumenti digitali che seguono un prodotto da costruzione dal dato di fabbrica al cantiere: EPD, documenti esistenti, identità del lotto, BIM, tracciamento in cantiere e dati d'uso.",
   hero:"/images/blog/Trackunit-01_Trackunit.jpg"},
  {slug:"eco-02-26",series:"Make It Green",sub:"ECO-02",num:"12/26",domain:"green",author:"AP",date:"Nov 25, 2026",
   title:"Materials and building systems designed for circularity",
   titleIt:"Materiali e sistemi costruttivi progettati per la circolarità",
   excerpt:"From dry-stacked bricks to compostable acoustic panels: eight European products designed to be taken apart, made from waste or taken back at end of life.",
   excerptIt:"Dai mattoni posati a secco ai pannelli acustici compostabili: otto prodotti europei progettati per essere smontati, nati da scarti o ritirati a fine vita.",
   hero:"/images/blog/EcoCocon-01_EcoCocon.jpg"},
  {slug:"hitl-01-26",series:"Make It Human",sub:"HITL-01",num:"11/26",domain:"human",author:"MG, AP",date:"Oct 29, 2026",
   title:"Designers, engineers, manufacturers and operators: who along the construction value chain keeps human ingenuity at the core of AI and robotics",
   titleIt:"Progettisti, ingegneri, produttori e gestori: chi lungo la filiera delle costruzioni tiene l’ingegno umano al centro di AI e robotica",
   excerpt:"From computational design studios to facility management platforms – mapping the actors along the construction value chain who are making Human-in-the-Loop a structural approach, not a transitional one.",
   excerptIt:"Dagli studi di progettazione computazionale alle piattaforme di facility management – mappa degli attori lungo la filiera costruzioni che stanno facendo dello Human-in-the-Loop un approccio strutturale, non transitorio.",
   hero:"/images/blog/HITL_00_HERO.png"},
  {slug:"trk-01-26",series:"Make It Digital",sub:"TRK-01",num:"10/26",domain:"digital",author:"AP",date:"Oct 1, 2026",
   title:"Who is turning product knowledge into a competitive advantage",
   titleIt:"Chi sta trasformando la conoscenza del prodotto in vantaggio competitivo",
   excerpt:"From Cobuilder to DeePPy – mapping the European actors building structured product data infrastructure before DPP regulations become mandatory.",
   excerptIt:"Da Cobuilder a DeePPy – mappa degli attori europei che costruiscono infrastrutture di dati di prodotto strutturati prima che le normative DPP diventino obbligatorie.",
   hero:"/images/blog/EMIDAT_04_EMIDAT.png"},
  {slug:"eco-01-26",series:"Make It Green",sub:"ECO-01",num:"09/26",domain:"green",author:"AP",date:"Sep 2026",
   title:"Circular economy in construction materials: who is really closing the loop",
   titleIt:"Economia circolare nei materiali da costruzione: chi chiude davvero il ciclo",
   excerpt:"From selective demolition to digital product passports – mapping the actors who are operationally closing the material cycle in construction.",
   excerptIt:"Dalla demolizione selettiva ai passaporti digitali del prodotto – mappa degli attori che chiudono operativamente il ciclo dei materiali nelle costruzioni.",
   hero:"/images/blog/RotorDC_UnusualCafe_JérômeHubert.jpg"},
  {slug:"ai-03-26",series:"Make It Human",sub:"AI-03",num:"06/26",domain:"human",author:"AP",date:"May 27, 2026",
   title:"AI in Construction Projects: Real-World Cases Supporting Human Work",
   titleIt:"AI nei Progetti di Costruzione: Casi Reali a Supporto dell'Operato Umano",
   excerpt:"Six verified case studies showing how AI is now operational across all project phases – from generative design to structural monitoring – always as an amplifier of human capabilities.",
   excerptIt:"Sei casi studio verificati che mostrano come l'AI sia oggi operativa in tutte le fasi del progetto – dalla progettazione generativa al monitoraggio strutturale – sempre come amplificatore delle competenze umane.",
   hero:"/images/blog/ai-03-26-hero-autodesk-forma.jpg"},
  {slug:"rob-03-26",series:"Make It Digital",sub:"Rob-03",num:"05/26",domain:"digital",author:"MG",date:"Apr 28, 2026",
   title:"Robotics in Construction: International Case Studies and Technological Frameworks",
   titleIt:"Robotica nelle Costruzioni: Casi Studio Internazionali e Framework Tecnologici",
   excerpt:"From 3D-printed airport buildings to autonomous site monitoring – how robotics is transitioning from experimental prototyping to empirical validation in complex operational environments.",
   excerptIt:"Dagli edifici aeroportuali stampati in 3D al monitoraggio autonomo del cantiere – come la robotica sta transitando dalla prototipazione sperimentale alla validazione empirica in ambienti operativi complessi.",
   hero:"/images/blog/3D_printed_utility_building_Ol_Casel_Airport-uai-1600x1280.jpg"},
  {slug:"bio-03-26",series:"Make It Green",sub:"Bio-03",num:"04/26",domain:"green",author:"AP",date:"Apr 2, 2026",
   title:"Bio-based Architecture: Project and Case Studies for the Future of Construction",
   titleIt:"Architettura bio-based: Progetti e casi studio per il futuro delle costruzioni",
   excerpt:"Six projects completed between 2023 and 2026 – from Roots Hamburg to Casa di Luce – demonstrating how biocomposites and natural fibers achieve equivalent or superior technical performance.",
   excerptIt:"Sei progetti completati tra il 2023 e il 2026 – da Roots Hamburg a Casa di Luce – che dimostrano come biocompositi e fibre naturali raggiungano prestazioni tecniche equivalenti o superiori.",
   hero:"/images/blog/jametgued-1920w.jpg"},
  {slug:"ai-02-26",series:"Make It Digital",sub:"AI-02",num:"03/26",domain:"human",author:"MG",date:"Feb 25, 2026",
   title:"AI-based solutions for the construction sector: Innovative products for designing and constructing",
   titleIt:"Soluzioni AI per il settore costruzioni: Prodotti innovativi per progettare e costruire",
   excerpt:"The landscape of AI-based solutions is expanding rapidly – from automated MEP design to high-precision reality capture. Examining frontier products addressing the industry's most persistent labor shortages.",
   excerptIt:"Il panorama delle soluzioni AI si espande rapidamente – dalla progettazione MEP automatizzata al reality capture ad alta precisione. Un'analisi dei prodotti di frontiera che affrontano le carenze di manodopera più persistenti del settore.",
   hero:"/images/blog/pexels-34804017-1920w.jpeg"},
  {slug:"rob-02-26",series:"Make It Digital",sub:"Rob-02",num:"02/26",domain:"digital",author:"AP",date:"Feb 3, 2026",
   title:"Robotic & Automation for Construction: Robotic Products for Digital Workflows",
   titleIt:"Robotica e Automazione per le Costruzioni: Prodotti Robotici per Workflow Digitali",
   excerpt:"Robotic units bridging the gap between digital BIM representation and jobsite execution – HP SitePrint, FBR Hadrian X, and autonomous site management platforms.",
   excerptIt:"Unità robotiche che colmano il divario tra la rappresentazione BIM digitale e l'esecuzione in cantiere – HP SitePrint, FBR Hadrian X e piattaforme autonome di gestione del cantiere.",
   hero:"/images/blog/pexels-17180807-1920w.jpeg"},
  {slug:"bio-02-26",series:"Make It Green",sub:"Bio-02",num:"01/26",domain:"green",author:"AP",date:"Jan 7, 2026",
   title:"Bio-based building materials & products for construction: innovative technologies",
   titleIt:"Materiali e prodotti bio-based per l'edilizia: tecnologie innovative",
   excerpt:"From mycelium insulation to hemp bricks – high-performance bio-based composites redefining the building envelope as active carbon sinks.",
   excerptIt:"Dal mycelium insulation ai mattoni di canapa – compositi bio-based ad alte prestazioni che ridefiniscono l'involucro edilizio come carbon sink attivo.",
   hero:"/images/blog/crop2-1920w.jpg"},
  {slug:"ai-01-25",series:"Make It Human",sub:"AI-01",num:"12/25",domain:"human",author:"MG",date:"Nov 26, 2025",
   title:"AI as a Copilot for Construction: Actors & Stakeholders",
   titleIt:"AI come Copilota per le Costruzioni: Attori e Stakeholder",
   excerpt:"AI is shifting construction from reactive to predictive workflows – mapping the ecosystem of technology developers, data providers and end-users driving this transformation.",
   excerptIt:"L'AI sposta le costruzioni da flussi di lavoro reattivi a predittivi – mappatura dell'ecosistema di sviluppatori tecnologici, fornitori di dati e utenti finali.",
   hero:"/images/blog/pexels-30530416-1920w.jpeg"},
  {slug:"rob-01-25",series:"Make It Digital",sub:"Rob-01",num:"11/25",domain:"digital",author:"AP",date:"Oct 29, 2025",
   title:"Robotic & Automation for Construction: Actors & Stakeholders",
   titleIt:"Robotica e Automazione per le Costruzioni: Attori e Stakeholder",
   excerpt:"Understanding the key actors – from equipment manufacturers to research entities – driving the shift toward automated, digitally integrated construction.",
   excerptIt:"Comprensione dei principali attori – dai produttori di attrezzature agli enti di ricerca – che guidano il passaggio verso costruzioni automatizzate e integrate digitalmente.",
   hero:"/images/blog/pexels-10119310-1920w.jpeg"},
  {slug:"bio-01-25",series:"Make It Green",sub:"Bio-01",num:"08/25",domain:"green",author:"AP",date:"Oct 1, 2025",
   title:"Bio-based Building Materials & Products for Construction: Actors & Stakeholders",
   titleIt:"Materiali e Prodotti Bio-based per l'Edilizia: Attori e Stakeholder",
   excerpt:"The transition to bio-based construction requires a fundamental shift in the value chain – from farmers growing raw materials to policymakers setting new standards.",
   excerptIt:"La transizione alle costruzioni bio-based richiede uno spostamento fondamentale nella filiera del valore – dagli agricoltori che coltivano le materie prime ai policy maker che definiscono i nuovi standard.",
   hero:"/images/blog/ladrillos-canamo-1920w.jpg"},
  {slug:"xr-03-25",series:"Make It Human",sub:"XR-03",num:"07/25",domain:"human",author:"AP",date:"Jul 2025",
   title:"Stepping into the Future: How ARyze is Revolutionizing Building Maintenance",
   titleIt:"Entrare nel Futuro: Come ARyze sta Rivoluzionando la Manutenzione Edilizia",
   excerpt:"XR solutions as a technological enabler for building O&M – immersive document visualization, remote assistance, advanced diagnostics and automated reporting with ARyze.",
   excerptIt:"XR come abilitatore tecnologico per l'O&M degli edifici – visualizzazione immersiva dei documenti, assistenza remota, diagnostica avanzata e reportistica automatizzata con ARyze.",
   hero:"/images/blog/XR-03+2025-06-26+103540-1920w.jpg"},
  {slug:"dpp-03-25",series:"Make It Digital",sub:"DPP-03",num:"06/25",domain:"digital",author:"AP",date:"Jun 2025",
   title:"DeePPy: Revolutionizing Transparency in Construction with the Digital Product Passport",
   titleIt:"DeePPy: Rivoluzionare la Trasparenza nelle Costruzioni con il Passaporto Digitale di Prodotto",
   excerpt:"How DeePPy's guided DPP creation, supplier data management and impact configurator are making ESPR compliance a competitive advantage.",
   excerptIt:"Come la creazione guidata DPP di DeePPy, la visualizzazione dei dati della supply chain e l'integrazione ESPR stanno trasformando la conformità in un vantaggio competitivo.",
   hero:"/images/blog/immagine-1-1920w.jpg"},
  {slug:"bipv-03-25",series:"Make It Green",sub:"BIPV-03",num:"05/25",domain:"green",author:"AP",date:"May 2025",
   title:"BIPV in Action: Real-World Applications Driving the Sustainable Transformation of Buildings",
   titleIt:"BIPV in Azione: Applicazioni Reali che Guidano la Transizione Energetica Sostenibile",
   excerpt:"From Novartis Pavilion Basel to Copenhagen International School – global case studies demonstrating how BIPV facades, roofs and glazing are reaching grid parity.",
   excerptIt:"Casi reali di integrazione fotovoltaica negli edifici – facciate, coperture e vetrate – che dimostrano come il BIPV stia passando da tecnologia di nicchia a componente standard dell'involucro edilizio.",
   hero:"/images/blog/NovartisPavillon-01-1920w.jpg"},
  {slug:"xr-02-25",series:"Make It Human",sub:"XR-02",num:"04/25",domain:"human",author:"AP",date:"Apr 2025",
   title:"Extended Reality (XR) in Construction: Transforming Design, Building, and Operation",
   titleIt:"Extended Reality (XR) nelle Costruzioni: Trasformare Progettazione, Formazione e Manutenzione",
   excerpt:"XR technologies reshaping every stage of the construction lifecycle – case studies from Unity, HoloBuilder, Gamma AR, XYZ Reality and the PROMETHEUS project.",
   excerptIt:"Come AR, VR e MR stanno ridefinendo il ciclo di vita dell'edilizia – dalla visualizzazione del progetto alla formazione in cantiere, fino alla manutenzione guidata degli edifici esistenti.",
   hero:"/images/blog/foto-1920w.jpg"},
];

// ─── PUBLICATIONS ─────────────────────────────────────────────────────────────
const PUBLICATIONS=[
  {
    authors:"Pracucci A., Giovanardi M., Daniele A., Saracino S.",year:2026,
    title:"A Multi-Level Digital Passport Architecture for Emerging Regional Value Chains: Batch-Level Passports for Agro-Waste-Based Construction Products",
    journal:"Sustainability",volume:"18(24), 12960",
    doi:"10.3390/su182412960",
    url:"https://www.mdpi.com/2071-1050/18/24/12960",
    project:"Agro.build.ER",open:true,
  },
  {
    authors:"Giovanardi M., Pollet F., Pracucci A.",year:2026,
    title:"Early-Stage Performance Benchmarking Blueprint for Bio-Based Construction Product Development",
    journal:"Sustainability",volume:"18(23), 12122",
    doi:"10.3390/su182312122",
    url:"https://www.mdpi.com/2071-1050/18/23/12122",
    project:"BIOS MATER",open:true,
  },
  {
    authors:"Pracucci A., Giovanardi M., Zara A.",year:2026,
    title:"Designing an extended reality platform to optimise operation and maintenance for dynamic building envelopes",
    journal:"Journal of Facade Design and Engineering",volume:"14(1), pp. 17–38",
    doi:"10.47982/jfde.2026.337",
    url:"https://jfde.eu/index.php/jfde/article/view/337",
    project:"PROMETHEUS",open:true,
  },
  {
    authors:"Pracucci A., Giovanardi M.",year:2026,
    title:"Ecodesign Prioritization for BIPV Manufacturers Under ESPR Compliance: An LLM-Assisted Multi-Criteria Framework with Use Cases Application",
    journal:"Preprints.org",note:"Preprint – under peer review",
    doi:"10.20944/preprints202602.1710.v1",
    url:"https://www.preprints.org/manuscript/202602.1710",
    project:"MC2.0",open:true,
  },
  {
    authors:"Giovanardi M., Pracucci A.",year:2025,
    title:"Advancing circular construction through innovative bio-based materials and digital product passport",
    journal:"SUN – Symbiosis Users Network Proceedings",volume:"9th SUN Conference, 5 November 2025, ISBN 978-88-8286-541-2",
    doi:"",
    url:"https://www.pubblicazioni.enea.it/download/send/3-edizioni-enea/788-la-simbiosi-industriale-nellera-della-transizione-digitale-verde-industrial-symbiosis-in-the-twin-transition-era.html",
    project:"Digi4BioMat",open:true,
  },
  {
    authors:"Giovanardi M., Pracucci A.",year:2025,
    title:"From Data to Value: The Interlinkages of Digital Product Passports and Circular Business Models in Construction",
    journal:"SSPCR 2025 – Smart and Sustainable Planning for Cities and Regions Conference",
    volume:"Bozen, 9–12 December 2025",
    doi:"10.57749/8f1b-7z02",
    url:"https://works.eurac.edu/SSPCR-2025-Book-of-Abstracts.pdf",
    project:"Digi4BioMat",open:true,
  },
  {
    authors:"Pracucci A., Giovanardi M.",year:2025,
    title:"Design of a Sensor-Based Digital Product Passport for Low-Tech Manufacturing: Traceability and Environmental Monitoring in Bio-Block Production",
    journal:"Sensors",volume:"25(18), 5653",
    doi:"10.3390/s25185653",
    url:"https://www.mdpi.com/1424-8220/25/18/5653",
    project:"Digi4BioMat",open:true,
  },
  {
    authors:"Morganti L., Rudenå A., Brunklaus B., Bomark P., Armijo Prieto A., Skog J., Zaffagnini T., Pracucci A., Astudillo Larraz J.",year:2025,
    title:"Wood-for-construction supply chain digital twin to drive circular economy and actor-based LCA information",
    journal:"Journal of Cleaner Production",volume:"520, 146074",
    doi:"10.1016/j.jclepro.2025.146074",
    url:"https://www.sciencedirect.com/science/article/pii/S0959652625014246",
    project:"W2W",open:false,
  },
  {
    authors:"Giovanardi M., Castellan C., La Rosa M., Pavlovic A., Pracucci A.",year:2024,
    title:"Designing BIPV – Strategies for managing complexity in the integration of photovoltaics in facades",
    journal:"AGATHÓN – International Journal of Architecture, Art and Design",volume:"16",
    doi:"10.19229/2464-9309/16152024",
    url:"https://agathon.it/agathon/article/view/443",
    project:"MC2.0",open:true,
  },
];

// ─── PRESS ────────────────────────────────────────────────────────────────────
const PRESS=[
  {
    source:"YouBuild",date:"Oct 2024",
    title:"Digital Product Passport: il valore dei dati nei processi manifatturieri",
    excerpt:"YouBuild analizza come il Digital Product Passport trasforma i processi manifatturieri nel settore delle costruzioni, con focus sulla piattaforma DeePPy di Levery.",
    url:"https://www.youbuildweb.it/digital-product-passport-il-valore-dei-dati-nei-processi-manifatturieri/",
  },
  {
    source:"INFOBUILD",date:"2025",
    title:"Materiali edili circolari: la nuova filiera bio-based – DeePPy e Levery",
    excerpt:"Come DeePPy e la ricerca di Levery stanno contribuendo alla costruzione di filiere bio-based circolari nel settore edile italiano.",
    url:"https://www.infobuild.it/approfondimenti/materiali-edili-circolari-digitale-filiera-bio-based/",
  },
];

function NavBar({lang,setLang}){
  return(
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:"rgba(45,64,89,0.97)",backdropFilter:"blur(10px)",borderBottom:"1px solid rgba(255,255,255,0.07)"}}>
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 32px",height:64,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <a href="/" style={{textDecoration:"none",display:"flex",alignItems:"center",gap:9}}><img src="/logo-icon.svg" alt="" height="28" style={{display:"block"}}/><span style={{fontFamily:"'Gilmer Heavy',sans-serif",fontSize:19,color:"#fff",letterSpacing:"-0.01em",lineHeight:1,userSelect:"none"}}>Levery</span></a>
        <ul style={{display:"flex",gap:28,listStyle:"none",margin:0,padding:0}} className="l-nav-links">
          {[["Work","Lavori","/work"],["Products","Prodotti","/products"],["Insights","Insights","/insights"],["Impact","Impatto","/impact"],["Team","Team","/team"],["Contact","Contatti","/contact"]].map(([en,it,path])=>(
            <li key={path}><a href={path} style={{color:path==="/insights"?"#fff":"rgba(255,255,255,0.72)",textDecoration:"none",fontSize:13,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",borderBottom:path==="/insights"?"1px solid rgba(255,255,255,0.35)":"none",paddingBottom:2}}
            >{lang==="it"?it:en}</a></li>
          ))}
        </ul>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <button onClick={()=>{const nl=lang==="en"?"it":"en";setLang(nl);if(typeof localStorage!=="undefined")localStorage.setItem("levery_lang",nl)}} style={{background:"none",border:"1px solid rgba(255,255,255,0.2)",color:"rgba(255,255,255,0.55)",fontSize:11,fontFamily:"monospace",letterSpacing:"0.1em",padding:"4px 10px",borderRadius:2,cursor:"pointer"}}
          >{lang==="en"?"IT":"EN"}</button>
          <a href="https://outlook.office.com/book/InfoLevert@levery.it/" target="_blank" rel="noopener noreferrer" style={{background:"#E2DBCE",color:"#2D4059",padding:"9px 20px",borderRadius:2,fontSize:13,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",fontWeight:500,textDecoration:"none"}}
          >{lang==="it"?"Prenota una call":"Book a call"}</a>
        </div>
      </div>
    </nav>
  );
}


function ArticleCard({a,lang}){
  const dom=DOMAIN[a.domain]||DOMAIN.digital;
  const [hov,setHov]=useState(false);
  return(
    <a href={`/insights/${a.slug}`} style={{textDecoration:"none",display:"block",background:C.white,borderRadius:2,overflow:"hidden",border:`1px solid ${C.rule}`,transform:hov?"translateY(-3px)":"none",boxShadow:hov?"0 8px 24px rgba(0,0,0,0.10)":"none",transition:"all 0.2s"}}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <div style={{height:160,overflow:"hidden",background:dom.bg,position:"relative"}}>
        {a.hero&&<img src={a.hero} alt={a.title} style={{width:"100%",height:"100%",objectFit:"cover",opacity:0.6,display:"block"}}/>}
        <div style={{position:"absolute",top:12,left:12,display:"flex",gap:6}}>
          <span style={{fontSize:9,fontFamily:"monospace",letterSpacing:"0.14em",color:dom.accent,background:"rgba(0,0,0,0.4)",padding:"3px 8px",borderRadius:2,textTransform:"uppercase"}}>{dom.label}</span>
          <span style={{fontSize:9,fontFamily:"monospace",letterSpacing:"0.1em",color:"rgba(255,255,255,0.5)",background:"rgba(0,0,0,0.3)",padding:"3px 8px",borderRadius:2}}>{a.sub}</span>
        </div>
        <div style={{position:"absolute",bottom:12,right:12}}>
          <span style={{fontSize:10,fontFamily:"monospace",color:"rgba(255,255,255,0.4)"}}>{a.num}</span>
        </div>
      </div>
      <div style={{padding:"18px 20px 22px"}}>
        <p style={{fontSize:10,fontFamily:"monospace",letterSpacing:"0.1em",color:C.inkLight,margin:"0 0 8px"}}>{a.series} · {a.date} · By {a.author}</p>
        <h3 style={{fontSize:16,fontWeight:400,color:C.ink,margin:"0 0 10px",fontFamily:"'Pagella','Georgia',serif",lineHeight:1.35}}>{lang==="it"&&a.titleIt?a.titleIt:a.title}</h3>
        <p style={{fontSize:13,color:C.inkMid,lineHeight:1.65,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",margin:"0 0 14px"}}>{lang==="it"&&a.excerptIt?a.excerptIt:a.excerpt}</p>
        <span style={{fontSize:12,color:C.green,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif"}}>{lang==="it"?"Leggi →":"Read →"}</span>
      </div>
    </a>
  );
}

function PubCard({p}){
  const [hov,setHov]=useState(false);
  const isOA=p.open;
  const heroBg="linear-gradient(135deg,#2D4059,#1C2D40)";
  const accent=isOA?"#E2DBCE":"#7EC8E3";
  const accLabel=isOA?"OPEN ACCESS":"PEER REVIEWED";
  return(
    <a href={p.url} target="_blank" rel="noopener noreferrer"
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{textDecoration:"none",display:"block",background:C.white,borderRadius:2,overflow:"hidden",border:`1px solid ${C.rule}`,transform:hov?"translateY(-3px)":"none",boxShadow:hov?"0 8px 24px rgba(0,0,0,0.10)":"none",transition:"all 0.2s"}}>
      <div style={{height:140,background:heroBg,position:"relative",overflow:"hidden"}}>
        <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.08,pointerEvents:"none"}} viewBox="0 0 400 140" preserveAspectRatio="xMidYMid slice">
          {Array.from({length:5},(_,i)=>(<line key={i} x1={i*90-20} y1="0" x2={i*90+100} y2="140" stroke={accent} strokeWidth="1"/>))}
        </svg>
        <div style={{position:"absolute",top:10,left:10,display:"flex",gap:6}}>
          <span style={{fontSize:9,fontFamily:"monospace",letterSpacing:"0.14em",color:accent,background:"rgba(0,0,0,0.4)",padding:"3px 8px",borderRadius:2,textTransform:"uppercase"}}>{accLabel}</span>
          {p.project&&<span style={{fontSize:9,fontFamily:"monospace",letterSpacing:"0.1em",color:"rgba(255,255,255,0.5)",background:"rgba(0,0,0,0.3)",padding:"3px 8px",borderRadius:2}}>{p.project}</span>}
        </div>
        <div style={{position:"absolute",bottom:10,right:10,fontSize:10,fontFamily:"monospace",color:"rgba(255,255,255,0.4)"}}>{p.year}</div>
      </div>
      <div style={{padding:"16px 18px 20px"}}>
        <p style={{fontSize:10,fontFamily:"monospace",letterSpacing:"0.1em",color:C.inkLight,margin:"0 0 8px"}}>{p.journal}{p.volume?` · ${p.volume}`:""}{p.note?` · ${p.note}`:""}</p>
        <h3 style={{fontSize:15,fontWeight:400,color:C.ink,margin:"0 0 8px",fontFamily:"'Pagella','Georgia',serif",lineHeight:1.35}}>{p.title}</h3>
        <p style={{fontSize:11,color:C.inkLight,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",margin:"0 0 12px",lineHeight:1.5}}>{p.authors}</p>
        <span style={{fontSize:11,color:C.green,fontFamily:"monospace",letterSpacing:"0.04em"}}>DOI: {p.doi} ↗</span>
      </div>
    </a>
  );
}

function PressCard({p}){
  const [hov,setHov]=useState(false);
  return(
    <a href={p.url} target="_blank" rel="noopener noreferrer"
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{textDecoration:"none",display:"block",background:C.white,borderRadius:2,overflow:"hidden",border:`1px solid ${C.rule}`,transform:hov?"translateY(-3px)":"none",boxShadow:hov?"0 8px 24px rgba(0,0,0,0.10)":"none",transition:"all 0.2s"}}>
      <div style={{height:140,background:"linear-gradient(135deg,#2D4059,#1C2D40)",position:"relative",overflow:"hidden"}}>
        <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.08,pointerEvents:"none"}} viewBox="0 0 400 140" preserveAspectRatio="xMidYMid slice">
          {Array.from({length:5},(_,i)=>(<line key={i} x1={i*90-20} y1="0" x2={i*90+100} y2="140" stroke="#7EC8E3" strokeWidth="1"/>))}
        </svg>
        <div style={{position:"absolute",top:10,left:10,display:"flex",gap:6}}>
          <span style={{fontSize:9,fontFamily:"monospace",letterSpacing:"0.14em",color:"#7EC8E3",background:"rgba(0,0,0,0.4)",padding:"3px 8px",borderRadius:2,textTransform:"uppercase"}}>PRESS</span>
          <span style={{fontSize:9,fontFamily:"monospace",letterSpacing:"0.1em",color:"rgba(255,255,255,0.5)",background:"rgba(0,0,0,0.3)",padding:"3px 8px",borderRadius:2}}>{p.source}</span>
        </div>
        <div style={{position:"absolute",bottom:10,right:10,fontSize:10,fontFamily:"monospace",color:"rgba(255,255,255,0.4)"}}>{p.date}</div>
      </div>
      <div style={{padding:"16px 18px 20px"}}>
        <p style={{fontSize:10,fontFamily:"monospace",letterSpacing:"0.1em",color:C.inkLight,margin:"0 0 8px"}}>{p.source} · {p.date}</p>
        <h3 style={{fontSize:15,fontWeight:400,color:C.ink,margin:"0 0 10px",fontFamily:"'Pagella','Georgia',serif",lineHeight:1.35}}>{p.title}</h3>
        <p style={{fontSize:12,color:C.inkMid,lineHeight:1.65,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",margin:"0 0 12px"}}>{p.excerpt}</p>
        <span style={{fontSize:12,color:C.green,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif"}}>Read article ↗</span>
      </div>
    </a>
  );
}


export default function InsightsPage(){
  const [lang,setLang]=useState("en");
  useEffect(()=>{
    const saved=typeof localStorage!=="undefined"?localStorage.getItem("levery_lang"):null;
    if(saved){setLang(saved);return;}
    const b=typeof navigator!=="undefined"?navigator.language:"en";
    if(b.startsWith("it")){setLang("it");if(typeof localStorage!=="undefined")localStorage.setItem("levery_lang","it");}
  },[]);

  const [tab,setTab]=useState("articles");
  const [filter,setFilter]=useState("all");
  const filtered=filter==="all"?ARTICLES:ARTICLES.filter(a=>a.domain===filter||a.series.toLowerCase().includes(filter));

  const TabBtn=({id,label})=>(
    <button onClick={()=>setTab(id)} style={{fontSize:13,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",fontWeight:500,padding:"9px 22px",borderRadius:2,cursor:"pointer",transition:"all 0.2s",
      border:"1px solid",
      borderColor:tab===id?"#fff":"rgba(255,255,255,0.35)",
      background:tab===id?"#fff":"transparent",
      color:tab===id?"#1C2D40":"rgba(255,255,255,0.72)"}}>
      {label}
    </button>
  );

  return(
    <div style={{fontFamily:"'Pagella','Georgia','Times New Roman',serif",color:C.ink,background:C.white,overflowX:"hidden"}}>
      <style>{`*{box-sizing:border-box}body{margin:0}@media(max-width:900px){.l-nav-links{display:none!important}.l-grid{grid-template-columns:1fr!important}}`}</style>
      <NavBar lang={lang} setLang={setLang}/>

      {/* HEADER */}
      <div style={{background:`linear-gradient(145deg,${C.brand} 0%,#1A2D40 100%)`,height:"450px",overflow:"hidden",position:"relative",paddingTop:"120px"}}>
        <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.06,pointerEvents:"none"}} viewBox="0 0 1200 280" preserveAspectRatio="xMidYMid slice">
          {Array.from({length:14},(_,i)=>(<line key={i} x1={i*95-40} y1="0" x2={i*95+160} y2="280" stroke="#7EC8E3" strokeWidth="1"/>))}
        </svg>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 32px",width:"100%",position:"relative",zIndex:1}}>
          <div style={{display:"flex",alignItems:"baseline",gap:16,marginBottom:16}}>
            <span style={{fontFamily:"monospace",fontSize:22,color:"rgba(255,255,255,0.15)",letterSpacing:"-0.02em"}}>03</span>
            <span style={{fontSize:9,fontFamily:"monospace",letterSpacing:"0.18em",color:"rgba(255,255,255,0.3)",textTransform:"uppercase"}}>Insights</span>
          </div>
          <h1 style={{fontSize:"clamp(36px,3.5vw,52px)",fontWeight:400,color:C.white,margin:"0 0 14px",fontFamily:"'Pagella','Georgia',serif",lineHeight:1.05}}>{lang==="it"?"Insights":"Insights"}</h1>
          <p style={{fontSize:16,color:"rgba(255,255,255,0.48)",margin:"0 0 32px",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",fontStyle:"italic",maxWidth:520,lineHeight:1.7}}>{lang==="it"?"Analisi di settore, recensioni di prodotti e prospettive R&D su costruzione digitale, sostenibilità e finanziamenti europei.":"Sector analysis, product reviews and R&D perspectives on digital construction, sustainability and EU funding."}</p>

          {/* TABS */}
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <TabBtn id="articles" label={lang==="it"?"Articoli blog":"Blog articles"}/>
            <TabBtn id="publications" label={lang==="it"?"Pubblicazioni":"Publications"}/>
            <TabBtn id="press" label={lang==="it"?"Rassegna stampa":"Press"}/>
          </div>
        </div>
      </div>

      {/* ARTICLES TAB */}
      {tab==="articles"&&(
        <div style={{background:C.white,padding:"40px 0 96px"}}>
          <div style={{maxWidth:1200,margin:"0 auto",padding:"0 32px"}}>
            {/* Series filters */}
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:40}}>
              {[["all","All blog articles"],["digital","Make It Digital"],["green","Make It Green"],["human","Make It Human"]].map(([key,label])=>(
                <button key={key} onClick={()=>setFilter(key)} style={{fontSize:11,fontFamily:"monospace",letterSpacing:"0.1em",textTransform:"uppercase",padding:"7px 16px",borderRadius:2,cursor:"pointer",border:"1px solid",transition:"all 0.2s",
                  background:filter===key?C.brand:"transparent",color:filter===key?C.white:C.inkLight,borderColor:filter===key?C.brand:C.rule}}>
                  {label}
                </button>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}} className="l-grid">
              {filtered.map(a=>(<ArticleCard lang={lang} key={a.slug} a={a}/>))}
            </div>
          </div>
        </div>
      )}

      {/* PUBLICATIONS TAB */}
      {tab==="publications"&&(
        <div style={{background:C.white,padding:"40px 0 96px"}}>
          <div style={{maxWidth:1200,margin:"0 auto",padding:"0 32px"}}>
            <p style={{fontSize:14,color:C.inkLight,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",lineHeight:1.7,margin:"0 0 32px",maxWidth:640}}>
              {lang==="it"?"Pubblicazioni scientifiche peer-reviewed del team Levery. Gli articoli open access sono liberamente consultabili tramite il DOI indicato.":"Peer-reviewed scientific publications by the Levery team. Open access articles are freely available at the linked DOI."}
            </p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}} className="l-grid">
              {PUBLICATIONS.map((p,i)=>(<PubCard key={i} p={p}/>))}
            </div>
          </div>
        </div>
      )}

      {/* PRESS TAB */}
      {tab==="press"&&(
        <div style={{background:C.white,padding:"40px 0 96px"}}>
          <div style={{maxWidth:1200,margin:"0 auto",padding:"0 32px"}}>
            <p style={{fontSize:14,color:C.inkLight,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",lineHeight:1.7,margin:"0 0 32px",maxWidth:640}}>
              {lang==="it"?"Articoli e citazioni su Levery, la sua ricerca e i suoi prodotti nei media esterni.":"External media coverage and press mentions of Levery, its research and products."}
            </p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}} className="l-grid">
              {PRESS.map((p,i)=>(<PressCard key={i} p={p}/>))}
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <div style={{background:"#E2DBCE",padding:"64px 0"}}>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 32px",textAlign:"center"}}>
          <h2 style={{fontSize:28,fontWeight:400,color:C.brand,fontFamily:"'Pagella','Georgia',serif",margin:"0 0 12px"}}>{lang==="it"?"Vuoi approfondimenti R&D sul tuo settore?":"Want R&D insights tailored to your sector?"}</h2>
          <p style={{fontSize:15,color:C.inkMid,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",margin:"0 0 28px"}}>{lang==="it"?"Prenota una call: ti mostriamo cosa è rilevante per la tua azienda.":"Book a call and we will walk you through what is relevant for your business."}</p>
          <a href={BOOKING} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",background:C.brand,color:C.white,padding:"13px 32px",borderRadius:2,fontSize:15,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",fontWeight:600,textDecoration:"none"}}>{lang==="it"?"Prenota una call →":"Book a call →"}</a>
        </div>
      </div>

      {/* NEWSLETTER */}
      <div style={{background:"#111820",borderTop:"1px solid rgba(255,255,255,0.08)",padding:"56px 0"}}>
        <div style={{maxWidth:520,margin:"0 auto",padding:"0 32px",textAlign:"center"}}>
          <p style={{fontSize:10,fontFamily:"monospace",letterSpacing:"0.16em",color:"rgba(255,255,255,0.25)",textTransform:"uppercase",margin:"0 0 10px"}}>{lang==="it"?"Rimani aggiornato":"Stay informed"}</p>
          <p style={{fontSize:20,fontWeight:400,color:"rgba(255,255,255,0.85)",fontFamily:"'Pagella','Georgia',serif",margin:"0 0 8px",lineHeight:1.4,whiteSpace:"pre-line"}}>{lang==="it"?"Una email al mese.\nR&D e innovazione per il settore delle costruzioni.":"One email per month.\nR&D and innovation news for the construction industry."}</p>
          <p style={{fontSize:12,color:"rgba(255,255,255,0.3)",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",margin:"0 0 28px"}}>{lang==="it"?"Niente spam. Cancellazione in qualsiasi momento.":"No spam. Unsubscribe at any time."}</p>
          <div style={{display:"flex",gap:8,maxWidth:400,margin:"0 auto"}}>
            <input type="email" id="nl-insights" placeholder={lang==="it"?"La tua email aziendale":"Your work email"}
              style={{flex:1,padding:"12px 14px",borderRadius:2,border:"1px solid rgba(255,255,255,0.15)",background:"rgba(255,255,255,0.06)",color:"#fff",fontSize:13,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",outline:"none"}}/>
            <button
              style={{background:"#E2DBCE",color:"#2D4059",padding:"12px 20px",borderRadius:2,border:"none",fontSize:13,fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",fontWeight:500,cursor:"pointer",whiteSpace:"nowrap"}}
              onClick={async()=>{
                const el=document.getElementById("nl-insights");
                if(!el||!el.value)return;
                try{
                  await fetch("https://formspree.io/f/xdajryvo",{
                    method:"POST",
                    headers:{"Content-Type":"application/json","Accept":"application/json"},
                    body:JSON.stringify({email:el.value,_subject:"Newsletter subscription",type:"newsletter"})
                  });
                  el.value="";
                  el.placeholder=lang==="it"?"✓ Iscritto":"✓ Subscribed";
                }catch(e){
                  el.placeholder=lang==="it"?"Riprova":"Try again";
                }
              }}>
              {lang==="it"?"Iscriviti":"Subscribe"}
            </button>
          </div>
        </div>
      </div>

      <footer style={{background:"#111820",padding:"48px 0 0"}}>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 32px 32px",display:"grid",gridTemplateColumns:"2fr 1fr 1.4fr",gap:56,borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
          <div>
            <img src="/logo-color.svg" alt="Levery" height="72" style={{display:"block"}}/>
            <p style={{fontSize:14,color:"rgba(255,255,255,0.3)",fontFamily:"'Pagella','Georgia',serif",fontStyle:"italic",lineHeight:1.7,marginTop:14}}>{lang==="it"?"R&D specializzato, costruito intorno al tuo team.":"Specialist R&D, built around your team."}</p>
            <div style={{display:"flex",gap:8,marginTop:16,flexWrap:"wrap"}}>
              <a href="/impact" style={{display:"inline-flex",alignItems:"center",gap:6,textDecoration:"none",border:"1px solid rgba(255,255,255,0.12)",borderRadius:2,padding:"4px 10px"}}>
                <span style={{fontSize:9,color:"#A8E6CF",fontFamily:"monospace"}}>⬡</span>
                <span style={{fontSize:10,color:"rgba(255,255,255,0.35)",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",letterSpacing:"0.06em"}}>{lang==="it"?"Società Benefit · Il nostro impatto →":"Società Benefit · Our impact →"}</span>
              </a>
              <a href="https://www.buildingenvelopealliance.eu/" target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:6,textDecoration:"none",border:"1px solid rgba(255,255,255,0.12)",borderRadius:2,padding:"4px 10px"}}>
                <span style={{fontSize:9,color:"#7EC8E3",fontFamily:"monospace"}}>◈</span>
                <span style={{fontSize:10,color:"rgba(255,255,255,0.35)",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",letterSpacing:"0.06em"}}>{lang==="it"?"Socio fondatore BEA →":"Founding member of BEA →"}</span>
              </a>
            </div>
          </div>
          <div>
            <p style={{fontSize:10,fontFamily:"monospace",letterSpacing:"0.14em",color:"rgba(255,255,255,0.18)",textTransform:"uppercase",marginBottom:14}}>Legal</p>
            <span style={{display:"block",fontSize:11,color:"rgba(255,255,255,0.2)",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",marginBottom:9}}>Via Pisino 66, 47814 Bellaria Igea Marina (RN)</span>
            <span style={{display:"block",fontSize:11,color:"rgba(255,255,255,0.2)",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",marginBottom:9}}>VAT 04730050400</span>
            <a href="/privacy" style={{display:"block",fontSize:12,color:"rgba(255,255,255,0.45)",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",textDecoration:"none"}}>Privacy & Cookie Policy</a>
          </div>
          <div>
            <p style={{fontSize:10,fontFamily:"monospace",letterSpacing:"0.14em",color:"rgba(255,255,255,0.18)",textTransform:"uppercase",marginBottom:14}}>Contact</p>
            <a href="mailto:info@levery.it" style={{display:"block",fontSize:13,color:"rgba(255,255,255,0.45)",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",textDecoration:"none",marginBottom:9}}>info@levery.it</a>
            <a href="https://outlook.office.com/book/InfoLevert@levery.it/" target="_blank" rel="noopener noreferrer" style={{display:"block",fontSize:13,color:"#A8E6CF",fontFamily:"'Lato','Helvetica Neue',Arial,sans-serif",textDecoration:"none"}}>Book a call →</a>
          </div>
        </div>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"16px 32px"}}>
          <span style={{fontSize:11,color:"rgba(255,255,255,0.18)",fontFamily:"monospace"}}>© 2026 Levery S.r.l. Società Benefit · {lang==="it"?"Tutti i diritti riservati":"All rights reserved"}</span>
        </div>
      </footer>

    </div>
  );
}
