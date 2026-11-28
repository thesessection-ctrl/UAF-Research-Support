 "use client";

import { useMemo, useState } from "react";

type Service = { id: string; icon: string; title: string; description: string; group: string };
type RequestItem = { id: string; service: string; topic: string; date: string; status: string };

const services: Service[] = [
  { id: "consultation", icon: "◉", title: "Research Consultation", description: "Discuss your research direction, challenges and next steps with the Library research team.", group: "Research Development" },
  { id: "topic", icon: "⌕", title: "Topic Selection", description: "Explore research areas, identify gaps and refine a feasible research topic.", group: "Research Development" },
  { id: "literature", icon: "▤", title: "Literature Review", description: "Plan searches, discover scholarly literature and organise a strong review.", group: "Research Development" },
  { id: "methodology", icon: "⌘", title: "Methodology & Data Analysis", description: "Get guidance on research design, data collection, analysis methods and tools.", group: "Research Development" },
  { id: "writing", icon: "✎", title: "Thesis & Manuscript Support", description: "Get structural, formatting and academic presentation guidance.", group: "Academic Writing" },
  { id: "references", icon: "❝", title: "Reference Management", description: "Learn Zotero, Mendeley and EndNote, citation styles and bibliography management.", group: "Academic Writing" },
  { id: "journal", icon: "◎", title: "Journal Selection & Publication", description: "Review journal scope, author guidelines, submission steps and publication options.", group: "Publication Support" },
  { id: "apc", icon: "¤", title: "APC Guidance", description: "Understand article processing charges and how to verify publisher fee information.", group: "Publication Support" },
  { id: "ai", icon: "✳", title: "AI Tools & AI Literacy", description: "Use AI tools responsibly for research discovery, productivity and critical evaluation.", group: "Research Skills" },
];

const sourceLinks = [
  { title: "UAF Main Library", label: "Library services & catalogue access", url: "https://web.uaf.edu.pk/Library", icon: "▥" },
  { title: "HEC Pakistan Research Repository", label: "Search Pakistani theses and research", url: "https://eprints.hec.gov.pk/", icon: "▤" },
  { title: "HEC National Digital Library", label: "Scholarly journals and databases", url: "https://digitallibrary.edu.pk/", icon: "◫" },
  { title: "UAF Online Books Portal", label: "Search the university books portal", url: "https://onlinebooks.uaf.edu.pk/Search.aspx", icon: "▧" },
];

const initialRequests: RequestItem[] = [
  { id: "RPS-26041", service: "Literature Review", topic: "Review of literature for plant sciences", date: "24 Nov 2026", status: "In review" },
  { id: "RPS-26018", service: "Reference Management", topic: "Zotero setup and citation style", date: "18 Nov 2026", status: "Completed" },
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [requests, setRequests] = useState(initialRequests);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({ name: "", ag: "", email: "", faculty: "", degree: "MPhil", project: "Thesis", topic: "", details: "" });

  const nav = ["Overview", "Research Services", "Research Sources", "My Projects", "Workshops", "Contact"];
  const stats = useMemo(() => [
    { value: "09", label: "Support areas" },
    { value: String(requests.length).padStart(2, "0"), label: "My requests" },
    { value: "03", label: "Research pathways" },
  ], [requests.length]);

  function submitRequest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const item: RequestItem = {
      id: `RPS-${Math.floor(10000 + Math.random() * 89999)}`,
      service: selectedService?.title ?? "Research Consultation",
      topic: form.topic,
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Submitted",
    };
    setRequests((old) => [item, ...old]);
    setNotice(`Your demo request ${item.id} has been added to this session. Connect the backend before accepting real student requests.`);
    setSelectedService(null);
    setActive("My Projects");
    setForm({ name: "", ag: "", email: "", faculty: "", degree: "MPhil", project: "Thesis", topic: "", details: "" });
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandMark">U</div>
          <div><strong>UAF LIBRARY</strong><span>RESEARCH SUPPORT</span></div>
        </div>
        <div className="sideCaption">WORKSPACE</div>
        <nav className="sideNav">
          {nav.map((item, i) => (
            <button key={item} className={active === item ? "navItem active" : "navItem"} onClick={() => { setActive(item); setSelectedService(null); }}>
              <span className="navIcon">{["⌂", "▦", "⌕", "▤", "◷", "✉"][i]}</span>{item}
            </button>
          ))}
        </nav>
        <div className="sidebarBottom">
          <div className="helpCard"><span className="helpDot" /><b>Research help desk</b><p>Need assistance? Contact the Theses & Research Section.</p><a href="mailto:library@uaf.edu.pk">library@uaf.edu.pk</a></div>
          <div className="sideFoot">DEPARTMENT OF LIBRARY<br/>UNIVERSITY OF AGRICULTURE, FAISALABAD</div>
        </div>
      </aside>

      <section className="mainArea">
        <header className="topbar">
          <div className="breadcrumb">UAF Main Library <span>/</span> <b>{active}</b></div>
          <div className="topRight"><span className="secure"><i /> Research Support Workspace</span><div className="avatar">RS</div></div>
        </header>

        <div className="content">
          {active === "Overview" && <>
            <section className="hero">
              <div className="heroText">
                <div className="eyebrow"><span /> THeses & Research Section</div>
                <h1>Move your research<br/><em>forward with confidence.</em></h1>
                <p>Professional research guidance and publication support for the UAF academic community — from topic selection to scholarly dissemination.</p>
                <div className="heroActions"><button className="primaryBtn" onClick={() => setActive("Research Services")}>Explore research services <span>↗</span></button><button className="textBtn" onClick={() => setActive("Research Sources")}>Browse research sources</button></div>
              </div>
              <div className="heroArt" aria-hidden="true"><div className="orb orbOne"/><div className="orb orbTwo"/><div className="book bookBack"/><div className="book bookFront"><div className="bookLine"/><div className="bookLine short"/><div className="bookSeal">UAF</div></div><div className="artLabel">KNOWLEDGE<br/>IN ACTION</div></div>
            </section>

            <div className="statsRow">{stats.map(s => <div className="statCard" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}<div className="statNote"><span className="tinyStar">✳</span><div><b>One research journey.</b><span>Guidance at every stage.</span></div></div></div>

            <section className="sectionBlock">
              <div className="sectionHead"><div><div className="eyebrow dark">HOW WE CAN HELP</div><h2>Research support, <em>at every stage.</em></h2></div><button className="inlineLink" onClick={() => setActive("Research Services")}>View all services ↗</button></div>
              <div className="serviceGrid">
                {services.slice(0, 6).map(s => <button className="serviceCard" key={s.id} onClick={() => { setSelectedService(s); setActive("Research Services"); }}>
                  <span className="serviceIcon">{s.icon}</span><span className="serviceGroup">{s.group}</span><b>{s.title}</b><p>{s.description}</p><span className="cardArrow">↗</span>
                </button>)}
              </div>
            </section>

            <section className="lowerGrid">
              <div className="panelBox sourcePanel"><div className="panelTop"><div><div className="eyebrow dark">START DISCOVERING</div><h3>Research sources</h3></div><button className="inlineLink" onClick={() => setActive("Research Sources")}>Explore all ↗</button></div><p>Find books, theses, scholarly literature and trusted academic databases.</p><div className="sourceMini">{sourceLinks.slice(0,3).map(s => <a href={s.url} target="_blank" rel="noreferrer" key={s.title}><span>{s.icon}</span>{s.title}<b>↗</b></a>)}</div></div>
              <div className="panelBox progressPanel"><div className="eyebrow dark">YOUR WORKSPACE</div><h3>Keep your research moving.</h3><p>Submit a support request, follow its progress and stay connected with the research support team.</p><button className="primaryBtn small" onClick={() => setActive("My Projects")}>View my projects <span>↗</span></button></div>
            </section>
          </>}

          {active === "Research Services" && <section className="pageSection">
            <div className="eyebrow dark">LIBRARY RESEARCH SUPPORT</div><h1 className="pageTitle">Research services <em>designed around you.</em></h1><p className="pageIntro">Choose a support area to see how the Theses and Research Section can assist your academic work.</p>
            {!selectedService ? <div className="serviceGrid fullGrid">{services.map(s => <button className="serviceCard" key={s.id} onClick={() => setSelectedService(s)}><span className="serviceIcon">{s.icon}</span><span className="serviceGroup">{s.group}</span><b>{s.title}</b><p>{s.description}</p><span className="cardArrow">↗</span></button>)}</div> :
              <div className="requestLayout"><div className="panelBox serviceDetail"><button className="backLink" onClick={() => setSelectedService(null)}>← All services</button><span className="serviceIcon largeIcon">{selectedService.icon}</span><div className="serviceGroup">{selectedService.group}</div><h2>{selectedService.title}</h2><p>{selectedService.description}</p><div className="detailNote"><b>What happens next?</b><p>Submit your request with your research stage and question. The Library team can review it and coordinate the next step after the live system is connected.</p></div><p className="integrityNote">Support is intended to strengthen your research skills and academic work. Research authorship and academic decisions remain with the researcher.</p></div>
              <form className="panelBox requestForm" onSubmit={submitRequest}><div className="eyebrow dark">NEW SUPPORT REQUEST</div><h3>Tell us what you need.</h3><div className="formGrid">
                <label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your full name"/></label>
                <label>UAF AG number<input required value={form.ag} onChange={e=>setForm({...form,ag:e.target.value})} placeholder="e.g. 2021-ag-1234"/></label>
                <label>UAF email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@uaf.edu.pk"/></label>
                <label>Faculty / Department<input required value={form.faculty} onChange={e=>setForm({...form,faculty:e.target.value})} placeholder="Your department"/></label>
                <label>Academic level<select value={form.degree} onChange={e=>setForm({...form,degree:e.target.value})}><option>MPhil</option><option>PhD</option><option>Faculty</option><option>Other</option></select></label>
                <label>Project type<select value={form.project} onChange={e=>setForm({...form,project:e.target.value})}><option>Thesis</option><option>Research Article</option><option>General Consultation</option></select></label>
                <label className="wide">Research title / topic<input required value={form.topic} onChange={e=>setForm({...form,topic:e.target.value})} placeholder="Enter your research title or working topic"/></label>
                <label className="wide">How can we help?<textarea required rows={4} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Describe the support you are looking for..."/></label>
              </div><p className="formHint">Prototype only: do not submit confidential manuscripts, personal data or unpublished research files.</p><button className="primaryBtn" type="submit">Submit demo request <span>↗</span></button></form></div>}
          </section>}

          {active === "Research Sources" && <section className="pageSection"><div className="eyebrow dark">DISCOVER & REVIEW</div><h1 className="pageTitle">Start with <em>trusted sources.</em></h1><p className="pageIntro">Use these academic discovery platforms to explore existing research, identify prior work and develop a stronger literature search.</p><div className="sourceGrid">{sourceLinks.map((s,i)=><a className="sourceCard" href={s.url} target="_blank" rel="noreferrer" key={s.title}><div className="sourceCardTop"><span>{s.icon}</span><small>RESEARCH SOURCE 0{i+1}</small></div><h3>{s.title}</h3><p>{s.label}</p><div className="sourceOpen">Open resource <b>↗</b></div></a>)}</div><div className="noticeBox"><b>Access note</b><p>Some HEC Digital Library resources may require access through an eligible institutional network or UAF subscription. Confirm availability with the Library. The UAF Main Library page is provided as the official starting point for catalogue access; a separate direct UAF E-Theses URL has not yet been confirmed.</p></div></section>}

          {active === "My Projects" && <section className="pageSection"><div className="eyebrow dark">RESEARCHER WORKSPACE</div><h1 className="pageTitle">My projects & <em>support requests.</em></h1><p className="pageIntro">Track requests and follow the support process from submission to completion.</p>{notice && <div className="noticeBox success">{notice}</div>}<div className="panelBox tablePanel"><div className="panelTop"><h3>Recent activity</h3><span className="demoTag">SAMPLE DATA</span></div><div className="tableWrap"><table><thead><tr><th>Request ID</th><th>Service</th><th>Research topic</th><th>Submitted</th><th>Status</th></tr></thead><tbody>{requests.map(r=><tr key={r.id}><td><b>{r.id}</b></td><td>{r.service}</td><td>{r.topic}</td><td>{r.date}</td><td><span className={"status "+(r.status==="Completed"?"done":r.status==="In review"?"review":"new")}>{r.status}</span></td></tr>)}</tbody></table></div></div><div className="noticeBox"><b>Next development stage</b><p>Real account sign-in, AG number verification, project-specific payment confirmation, private document uploads and staff assignment will be connected through the backend.</p></div></section>}

          {active === "Workshops" && <section className="pageSection"><div className="eyebrow dark">LEARN & DEVELOP</div><h1 className="pageTitle">Research skills <em>and workshops.</em></h1><p className="pageIntro">A dedicated space for library training, research skills sessions and AI literacy awareness.</p><div className="workshopFeature"><div className="workshopSymbol">✳</div><div><div className="eyebrow">LIBRARY TRAINING PROGRAMME</div><h2>Build confidence in your research workflow.</h2><p>Workshop schedules, registration and learning materials will appear here when published by the Library.</p><span className="comingSoon">WORKSHOP CALENDAR — COMING SOON</span></div></div></section>}

          {active === "Contact" && <section className="pageSection"><div className="eyebrow dark">WE ARE HERE TO HELP</div><h1 className="pageTitle">Connect with the <em>research team.</em></h1><p className="pageIntro">Contact the Theses and Research Section, Department of Library, University of Agriculture Faisalabad.</p><div className="contactGrid"><div className="panelBox"><span className="serviceIcon">✉</span><h3>Email the Library</h3><p>For research support enquiries and service information.</p><a className="primaryBtn small" href="mailto:library@uaf.edu.pk">library@uaf.edu.pk ↗</a></div><div className="panelBox"><span className="serviceIcon">⌂</span><h3>Visit the Main Library</h3><p>University of Agriculture, Faisalabad, Pakistan.</p><span className="mutedText">Theses and Research Section</span></div></div></section>}
        </div>
        <footer className="footer"><span>© 2026 Department of Library · University of Agriculture, Faisalabad</span><span>KNOWLEDGE · RESEARCH · EXCELLENCE</span></footer>
      </section>
    </main>
  );
}
