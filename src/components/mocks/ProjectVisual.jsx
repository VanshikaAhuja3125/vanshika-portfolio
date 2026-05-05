import { useState } from "react";

// ── LOS ──────────────────────────────────────────────────
const LOS_TABS = ["Activity", "Home Loan", "Applicants", "Bank Stmt"];

const LOS_CONTENT = {
  Activity: (
    <div>
      {[
        { time:"10:32 AM", msg:"Loan application submitted", color:"#4caf50" },
        { time:"10:35 AM", msg:"KYC documents uploaded",    color:"#4caf50" },
        { time:"10:40 AM", msg:"CIBIL score fetched: 708",  color:"#2196f3" },
        { time:"11:02 AM", msg:"Bureau check in-progress",  color:"#ff9800" },
        { time:"11:15 AM", msg:"Sent for credit appraisal", color:"#a78bfa" },
      ].map(({time,msg,color})=>(
        <div key={time} style={{ display:"flex", gap:6, alignItems:"flex-start", marginBottom:6 }}>
          <div style={{ width:5, height:5, borderRadius:"50%", background:color, marginTop:3, flexShrink:0 }}/>
          <div><div style={{ fontSize:7, color:"#999" }}>{time}</div><div style={{ fontSize:7.5, color:"#333" }}>{msg}</div></div>
        </div>
      ))}
    </div>
  ),
  "Home Loan": (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6 }}>
      {[["Loan Amount","₹85 Lakhs"],["Interest Rate","8.5% p.a."],["Tenure","20 Years"],["EMI","₹73,800"],["Processing Fee","₹8,500"],["LTV Ratio","72%"]].map(([k,v])=>(
        <div key={k} style={{ background:"#f9f9f9", borderRadius:4, padding:"5px 7px", border:"1px solid #eee" }}>
          <div style={{ fontSize:6.5, color:"#999" }}>{k}</div>
          <div style={{ fontSize:8, color:"#1a2340", fontWeight:700 }}>{v}</div>
        </div>
      ))}
    </div>
  ),
  Applicants: (
    <>
      <div style={{ background:"#e8f5e9", border:"1px solid #81c784", borderRadius:5, padding:"4px 8px", display:"flex", gap:5, alignItems:"center", marginBottom:7 }}>
        <div style={{ width:7, height:7, borderRadius:"50%", background:"#4caf50", flexShrink:0 }}/>
        <span style={{ fontSize:7, color:"#2e7d32" }}>Applicant details fetched successfully</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:4, background:"#f9f9f9", borderRadius:6, padding:8, border:"1px solid #eee" }}>
        {[["Employment","Salaried","#333"],["CIBIL","708","#2196f3"],["Bureau","In-progress","#ff9800"],["PAN","Complete","#4caf50"],["Aadhaar","Complete","#4caf50"],["Address","123, Vignan...","#333"]].map(([k,v,c])=>(
          <div key={k}><div style={{ fontSize:6.5, color:"#999" }}>{k}</div><div style={{ fontSize:7.5, color:c, fontWeight:600 }}>{v}</div></div>
        ))}
      </div>
    </>
  ),
  "Bank Stmt": (
    <div>
      <div style={{ background:"#fff", border:"1px solid #eee", borderRadius:6, padding:7, marginBottom:6 }}>
        <div style={{ fontSize:7, color:"#999", marginBottom:4 }}>Account Summary</div>
        {[["Avg Balance","₹1,24,500"],["Salary Credits","₹1,50,000 / mo"],["EMI Outflows","₹28,300 / mo"],["Stability","18 months"]].map(([k,v])=>(
          <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
            <span style={{ fontSize:7, color:"#555" }}>{k}</span>
            <span style={{ fontSize:7, color:"#1a2340", fontWeight:700 }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ background:"#e8f5e9", borderRadius:4, padding:"3px 7px", border:"1px solid #81c784" }}>
        <span style={{ fontSize:6.5, color:"#2e7d32", fontWeight:600 }}>✓ Eligible for requested loan amount</span>
      </div>
    </div>
  ),
};

function LOSMock() {
  const [activeTab, setActiveTab] = useState(2);
  return (
    <div style={{ background:"#f5f6fa", borderRadius:12, overflow:"hidden", border:"1px solid #e0e0e0", height:210, fontFamily:"system-ui,sans-serif" }}>
      <div style={{ background:"#1a2340", padding:"7px 12px", display:"flex", alignItems:"center", gap:6 }}>
        {["#ff5f57","#febc2e","#28c840"].map(c=><div key={c} style={{width:8,height:8,borderRadius:"50%",background:c}}/>)}
        <div style={{ marginLeft:6, background:"#ffffff18", borderRadius:4, padding:"2px 10px", flex:1 }}>
          <span style={{ fontSize:8, color:"#ffffff60" }}>Home Loan · HL009001 · Bengaluru</span>
        </div>
      </div>
      <div style={{ display:"flex", height:"calc(100% - 30px)" }}>
        <div style={{ width:128, background:"#fff", borderRight:"1px solid #e8e8e8", padding:9 }}>
          <div style={{ fontSize:9, fontWeight:700, color:"#1a2340", marginBottom:6 }}>Home Loan</div>
          <div style={{ background:"#fff3e0", borderRadius:3, padding:"2px 6px", fontSize:7.5, color:"#e65100", marginBottom:8, display:"inline-block" }}>Open-Credit Appraisal</div>
          {[["Property","Apartment/Flat"],["Loan Req.","₹85 Lakhs"],["Purpose","Under-construction"]].map(([k,v])=>(
            <div key={k} style={{ marginBottom:6 }}><div style={{ fontSize:7, color:"#999" }}>{k}</div><div style={{ fontSize:8, color:"#333", fontWeight:500 }}>{v}</div></div>
          ))}
          <div style={{ borderTop:"1px solid #eee", marginTop:6, paddingTop:6 }}>
            <div style={{ fontSize:7.5, fontWeight:600, color:"#555", marginBottom:4 }}>Applicant</div>
            <div style={{ fontSize:8, color:"#4a90d9", fontWeight:600 }}>Priya Sharma</div>
            <div style={{ fontSize:7, color:"#999", marginTop:2 }}>KYC: Done</div>
          </div>
        </div>
        <div style={{ flex:1, padding:9, overflow:"hidden" }}>
          <div style={{ display:"flex", gap:8, borderBottom:"1px solid #e0e0e0", marginBottom:8, paddingBottom:5 }}>
            {LOS_TABS.map((t,i)=>(
              <span key={t} onClick={()=>setActiveTab(i)} style={{ fontSize:7.5, color:i===activeTab?"#1a2340":"#999", fontWeight:i===activeTab?700:400, borderBottom:i===activeTab?"2px solid #4a90d9":"none", paddingBottom:3, whiteSpace:"nowrap", cursor:"pointer" }}>{t}</span>
            ))}
          </div>
          {LOS_CONTENT[LOS_TABS[activeTab]]}
        </div>
      </div>
    </div>
  );
}

// ── Approvals ─────────────────────────────────────────────
function ApprovalsMock() {
  const [rows, setRows] = useState([
    { req:"Property Valuation Deviation in Home Loan", status:"Pending",  approver:"Priya Sharma" },
    { req:"Standard Home Loan for Salaried Employees", status:"Pending",  approver:"Rahul Kapoor" },
    { req:"Flexible Personal Loan for Students",       status:"Approved", approver:"Ananya Roy"   },
    { req:"Auto Loan Rates for New Car Purchases",     status:"Pending",  approver:"Vikram Nair"  },
    { req:"Home Equity Loan for Renovation",           status:"Rejected", approver:"Deepa Pillai" },
  ]);
  const approve = i => setRows(r => r.map((x,j) => j===i ? {...x,status:"Approved"} : x));
  const reject  = i => setRows(r => r.map((x,j) => j===i ? {...x,status:"Rejected"} : x));
  return (
    <div style={{ background:"#f9fafb", borderRadius:12, overflow:"hidden", border:"1px solid #e0e0e0", height:210, fontFamily:"system-ui,sans-serif", display:"flex", flexDirection:"column" }}>
      <div style={{ background:"#1a2340", padding:"6px 12px", display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
        {["#ff5f57","#febc2e","#28c840"].map(c=><div key={c} style={{width:7,height:7,borderRadius:"50%",background:c}}/>)}
        <span style={{ marginLeft:6, fontSize:7.5, color:"#ffffff60" }}>Approvals Dashboard · NBFC Finance</span>
      </div>
      <div style={{ padding:"6px 10px", borderBottom:"1px solid #eee", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
        <span style={{ fontSize:8.5, fontWeight:700, color:"#1a2340" }}>All Requests</span>
        <div style={{ display:"flex", gap:4 }}>
          {["All","Pending","Approved"].map((t,i)=>(
            <span key={t} style={{ fontSize:7, padding:"2px 7px", borderRadius:4, background:i===0?"#1a2340":"#f0f0f0", color:i===0?"#fff":"#888" }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"2fr .8fr .7fr .5fr", padding:"3px 10px", background:"#f5f5f5", borderBottom:"1px solid #eee", flexShrink:0 }}>
        {["Request","Approver","Status","Act."].map(h=><span key={h} style={{ fontSize:6.5, color:"#999", fontWeight:600 }}>{h}</span>)}
      </div>
      <div style={{ flex:1, overflowY:"auto" }}>
        {rows.map(({ req,status,approver }, i) => (
          <div key={i} style={{ display:"grid", gridTemplateColumns:"2fr .8fr .7fr .5fr", padding:"5px 10px", borderBottom:"1px solid #f5f5f5", alignItems:"center", background:i%2===0?"#fff":"#fafafa" }}>
            <span style={{ fontSize:7, color:"#333", lineHeight:1.3, paddingRight:4 }}>{req}</span>
            <span style={{ fontSize:7, color:"#555" }}>{approver}</span>
            <span style={{ fontSize:6.5, padding:"2px 6px", borderRadius:99, fontWeight:600, width:"fit-content",
              background:status==="Approved"?"#e8f5e9":status==="Rejected"?"#ffeaea":"#fff8e1",
              color:status==="Approved"?"#2e7d32":status==="Rejected"?"#c62828":"#e65100" }}>{status}</span>
            <div style={{ display:"flex", gap:3 }}>
              {status==="Pending" && <>
                <button onClick={()=>approve(i)} style={{ fontSize:7, padding:"2px 4px", borderRadius:3, border:"1px solid #4caf50", background:"#e8f5e9", color:"#2e7d32", cursor:"pointer", fontWeight:700 }}>✓</button>
                <button onClick={()=>reject(i)}  style={{ fontSize:7, padding:"2px 4px", borderRadius:3, border:"1px solid #ef5350", background:"#ffeaea", color:"#c62828", cursor:"pointer", fontWeight:700 }}>✗</button>
              </>}
            </div>
          </div>
        ))}
      </div>
      <div style={{ padding:"4px 10px", borderTop:"1px solid #eee", display:"flex", justifyContent:"space-between", alignItems:"center", background:"#fff", flexShrink:0 }}>
        <span style={{ fontSize:6.5, color:"#aaa" }}>Showing 1–{rows.length} of 15</span>
        <div style={{ display:"flex", gap:3 }}>
          {["👈","1","2","👉"].map(p=><span key={p} style={{ fontSize:p==="👈"||p==="👉"?9:7, padding:"2px 5px", borderRadius:3, background:p==="1"?"#1a2340":"#f0f0f0", color:p==="1"?"#fff":"#888", cursor:"pointer" }}>{p}</span>)}
        </div>
      </div>
    </div>
  );
}

// ── Doc Designer ──────────────────────────────────────────
function DocDesignerMock() {
  const [active, setActive] = useState(0);
  const templates = ["Offer Letter","Loan Agreement","KYC Form","NOC Document"];
  const fieldSets = [
    [{l:"Applicant",v:"Nimisha Singh"},{l:"Position",v:"Senior Manager"},{l:"CTC",v:"₹18,00,000"},{l:"Date",v:"01 Jun 2025"}],
    [{l:"Applicant",v:"Nimisha Singh"},{l:"Loan Amt",v:"₹85,00,000"},{l:"Rate",v:"8.5% p.a."},{l:"Tenure",v:"20 Years"}],
    [{l:"Full Name",v:"Nimisha Singh"},{l:"DOB",v:"12 Mar 1990"},{l:"PAN",v:"ABCDE1234F"},{l:"Aadhaar",v:"XXXX XXXX 4521"}],
    [{l:"Applicant",v:"Nimisha Singh"},{l:"Loan No.",v:"HL009001"},{l:"Bank",v:"HDFC Bank"},{l:"Purpose",v:"Home Loan"}],
  ];
  return (
    <div style={{ background:"#f9fafb", borderRadius:12, overflow:"hidden", border:"1px solid #e0e0e0", height:210, fontFamily:"system-ui,sans-serif", display:"flex", flexDirection:"column" }}>
      <div style={{ background:"#2d1b69", padding:"6px 12px", display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
        {["#ff5f57","#febc2e","#28c840"].map(c=><div key={c} style={{width:7,height:7,borderRadius:"50%",background:c}}/>)}
        <span style={{ marginLeft:6, fontSize:7.5, color:"#ffffff70" }}>Document Designer Tool</span>
      </div>
      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        <div style={{ width:96, background:"#1e1040", padding:8, display:"flex", flexDirection:"column", gap:5, flexShrink:0 }}>
          <div style={{ fontSize:7, color:"#ffffff40", letterSpacing:1, textTransform:"uppercase", marginBottom:2 }}>Templates</div>
          {templates.map((t,i)=>(
            <button key={t} onClick={()=>setActive(i)} style={{ fontSize:7, padding:"5px 6px", borderRadius:5, border:"none", cursor:"pointer", textAlign:"left",
              background:active===i?"#a78bfa":"#2d1b6980", color:active===i?"#fff":"#a78bfa80", fontWeight:active===i?700:400 }}>{t}</button>
          ))}
        </div>
        <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <div style={{ background:"#f0f0f0", padding:"4px 8px", borderBottom:"1px solid #e0e0e0", display:"flex", gap:6, alignItems:"center", flexShrink:0 }}>
            {["B","I","U","≡","⊞"].map(b=>(
              <span key={b} style={{ fontSize:9, fontWeight:700, color:"#555", padding:"2px 4px", borderRadius:3, background:"#fff", border:"1px solid #ddd", cursor:"pointer" }}>{b}</span>
            ))}
            <span style={{ marginLeft:"auto", fontSize:7, color:"#888" }}>↓ PDF</span>
          </div>
          <div style={{ flex:1, overflow:"hidden", padding:8, background:"#fff" }}>
            <div style={{ background:"#fff", borderRadius:4, border:"1px solid #e0e0e0", padding:"10px", height:"100%" }}>
              <div style={{ fontSize:10, fontWeight:800, color:"#1a2340", marginBottom:6, textAlign:"center" }}>{templates[active]}</div>
              <div style={{ height:1, background:"#e0e0e0", marginBottom:7 }}/>
              {fieldSets[active].map(({l,v})=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", marginBottom:5, paddingBottom:4, borderBottom:"1px dashed #f0f0f0" }}>
                  <span style={{ fontSize:7, color:"#999" }}>{l}</span>
                  <span style={{ fontSize:7, color:"#1a2340", fontWeight:600 }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop:5, padding:"4px 8px", background:"#f0ebff", borderRadius:4, border:"1px solid #a78bfa40" }}>
                <span style={{ fontSize:6.5, color:"#7c3aed", fontWeight:600 }}>✓ Auto-filled from CRM data</span>
              </div>
            </div>
          </div>
          <div style={{ padding:"5px 8px", background:"#f9f9f9", borderTop:"1px solid #eee", display:"flex", gap:5, flexShrink:0 }}>
            <button style={{ fontSize:7, padding:"3px 10px", borderRadius:4, border:"none", background:"#a78bfa", color:"#fff", cursor:"pointer", fontWeight:700 }}>Generate PDF</button>
            <button style={{ fontSize:7, padding:"3px 9px", borderRadius:4, border:"1px solid #ddd", background:"#fff", color:"#555", cursor:"pointer" }}>Save Template</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── NBFC ──────────────────────────────────────────────────
function NBFCMock() {
  const flow = "#38bdf8";
  const nodes = [
    {c:"#e65100",label:"CIBIL",     sub:"Credit Bureau", x:28,  y:30 },
    {c:"#7c3aed",label:"CRIF",      sub:"Risk Analytics",x:28,  y:82 },
    {c:"#0369a1",label:"Experian",  sub:"Credit Score",  x:28,  y:134},
    {c:"#b91c1c",label:"Poonawalla",sub:"NBFC",          x:360, y:30 },
    {c:"#1a7a3c",label:"LIC HFL",   sub:"Home Finance",  x:360, y:82 },
    {c:"#004c8c",label:"HDFC Sec.", sub:"Securities",    x:360, y:134},
  ];
  const chips  = [{l:"PAN Verify",xp:18},{l:"KYC Check",xp:90},{l:"CIBIL Score",xp:162},{l:"Loan Disburse",xp:242},{l:"Bureau Fetch",xp:334}];
  const lines  = [[100,47,168,95],[100,99,168,102],[100,151,168,112],[292,95,360,47],[292,102,360,99],[292,112,360,151]];
  return (
    <div style={{ borderRadius:12, overflow:"hidden", border:"1px solid #1e2a3a", height:210, background:"#060d1a", position:"relative" }}>
      <svg width="100%" height="100%" style={{ position:"absolute", top:0, left:0, opacity:.06 }}>
        <defs><pattern id="nbfcgr" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0L0 0 0 20" fill="none" stroke="#38bdf8" strokeWidth=".5"/></pattern></defs>
        <rect width="100%" height="100%" fill="url(#nbfcgr)"/>
      </svg>
      <svg width="100%" height="210" viewBox="0 0 460 210" style={{ position:"relative", zIndex:1 }}>
        <defs><marker id="nbfcarr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill={flow} opacity=".8"/></marker></defs>
        <text x="230" y="16" textAnchor="middle" fill="#94a3b8" fontSize="8" letterSpacing="2" fontWeight="600">BFSI INTEGRATION ARCHITECTURE</text>
        <rect x="168" y="78" width="124" height="54" rx="10" fill="#1a56db18" stroke="#1a56db" strokeWidth="1.8"/>
        <text x="230" y="98"  textAnchor="middle" fill="#fff"      fontSize="9" fontWeight="800">LeadSquared</text>
        <text x="230" y="111" textAnchor="middle" fill="#60a5fa"   fontSize="7">CRM Platform</text>
        <text x="230" y="123" textAnchor="middle" fill="#1a56db99" fontSize="6">React · Redux · Ant Design</text>
        {nodes.map(({c,label,sub,x,y})=>(
          <g key={label} transform={`translate(${x},${y})`}>
            <rect width="72" height="34" rx="7" fill={c+"18"} stroke={c} strokeWidth="1.2"/>
            <text x="36" y="13" textAnchor="middle" fill={c}       fontSize="7" fontWeight="700">{label}</text>
            <text x="36" y="24" textAnchor="middle" fill={c+"99"}  fontSize="6">{sub}</text>
          </g>
        ))}
        {lines.map(([x1,y1,x2,y2],i)=>(
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={flow} strokeWidth="1.2" strokeDasharray="4,3" markerEnd="url(#nbfcarr)" opacity=".7"/>
        ))}
        {[["REST APIs",flow,136],["Compliance","#22d3ee",200],["Real-time","#a78bfa",264]].map(([label,c,x])=>(
          <g key={label} transform={`translate(${x},164)`}>
            <rect width="58" height="20" rx="10" fill={c+"20"} stroke={c+"60"} strokeWidth="1"/>
            <text x="29" y="13" textAnchor="middle" fill={c} fontSize="6.5" fontWeight="600">{label}</text>
          </g>
        ))}
        {chips.map(({l,xp})=>(
          <g key={l} transform={`translate(${xp},188)`}>
            <rect width="72" height="16" rx="8" fill="#0f2a1a" stroke="#4ade8040" strokeWidth=".8"/>
            <text x="36" y="11" textAnchor="middle" fill="#4ade80" fontSize="6" fontWeight="600">✓ {l}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ── Picker ────────────────────────────────────────────────
export default function ProjectVisual({ index }) {
  if (index === 0) return <LOSMock />;
  if (index === 1) return <ApprovalsMock />;
  if (index === 2) return <DocDesignerMock />;
  return <NBFCMock />;
}