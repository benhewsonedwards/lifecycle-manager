import { useState, useEffect } from "react";

const SC = {
  purple:"#6559FF", purpleHover:"#5449ee", purpleDim:"#B2ACFF",
  purpleTint:"rgba(101,89,255,0.15)", purpleTint2:"rgba(101,89,255,0.08)",
  blue:"#00D1FF", teal:"#00B4D8",
  charcoal:"#1F2533", charcoalMid:"#2A3244", charcoalLow:"#323D52",
  surface:"#242D3E", border:"rgba(255,255,255,0.08)", borderHover:"rgba(255,255,255,0.14)",
  textPrimary:"#F0F2F5", textSecond:"#8B95A8", textMuted:"#5A6475",
  green:"#00C853", greenTint:"rgba(0,200,83,0.15)",
  amber:"#FFB300", amberTint:"rgba(255,179,0,0.15)",
  red:"#FF4444", redTint:"rgba(255,68,68,0.15)",
};

const PEOPLE = [
  { key:"ben.edwards",    name:"Ben Edwards",           initials:"BE", team:"CSE",   colour:"#6559FF" },
  { key:"leo.furlan",     name:"Léo Furlan",            initials:"LF", team:"CSE",   colour:"#00D1FF" },
  { key:"jf.pypops",      name:"Jean-François Pypops",  initials:"JF", team:"CSE",   colour:"#00C853" },
  { key:"edwin.davidian", name:"Edwin Davidian",        initials:"ED", team:"Mgmt",  colour:"#FFB300" },
  { key:"sales.ae",       name:"Account Executive",     initials:"AE", team:"Sales", colour:"#FF7043" },
  { key:"csm.owner",      name:"CSM Owner",             initials:"CS", team:"CSM",   colour:"#AB47BC" },
  { key:"johnny.ta",      name:"Johnny (TA)",           initials:"JT", team:"TA",    colour:"#26A69A" },
  { key:"customer",       name:"Customer",              initials:"CX", team:"Ext",   colour:"#78909C" },
];

const STAGES = [
  { key:"opportunity", label:"Opportunity", shortLabel:"Opp", colour:"#78909C", icon:"💼",
    description:"Sales discovery — deal in pipeline, CS&I flagged for awareness",
    taskTemplates:[
      {title:"AE discovery call completed",owner:"sales.ae",durationDays:1,required:true},
      {title:"Qualifying criteria check",owner:"sales.ae",durationDays:1,required:true},
      {title:"Pre-sale scoping call (if flagged)",owner:"johnny.ta",durationDays:3,required:false},
      {title:"CS&I involvement decision",owner:"edwin.davidian",durationDays:1,required:true},
    ]},
  { key:"requirements", label:"Requirements Gathering", shortLabel:"Req", colour:"#42A5F5", icon:"📋",
    description:"Scoping sessions — capture integration needs, business units, go-live targets",
    taskTemplates:[
      {title:"Kickoff / introductory call",owner:"sales.ae",durationDays:2,required:true},
      {title:"Requirements scoping session",owner:"ben.edwards",durationDays:3,required:true},
      {title:"Integration requirements review",owner:"johnny.ta",durationDays:3,required:false},
      {title:"T-shirt size agreed",owner:"edwin.davidian",durationDays:1,required:true},
      {title:"Scope document issued to customer",owner:"ben.edwards",durationDays:2,required:true},
      {title:"Customer scope sign-off",owner:"customer",durationDays:5,required:true},
    ]},
  { key:"technical-review", label:"Technical Review", shortLabel:"Tech", colour:"#AB47BC", icon:"🔬",
    description:"CSE solution design, integration architecture, feasibility validation",
    taskTemplates:[
      {title:"Pre-call technical questionnaire sent",owner:"ben.edwards",durationDays:1,required:true},
      {title:"Right attendees confirmed",owner:"ben.edwards",durationDays:1,required:true},
      {title:"Session 1 — Discovery",owner:"ben.edwards",durationDays:3,required:true},
      {title:"Solution design document",owner:"ben.edwards",durationDays:5,required:true},
      {title:"API / integration feasibility (TA)",owner:"johnny.ta",durationDays:3,required:false},
      {title:"Internal technical review",owner:"edwin.davidian",durationDays:2,required:true},
      {title:"Solution approval — customer",owner:"customer",durationDays:5,required:true},
    ]},
  { key:"onboarding", label:"Onboarding", shortLabel:"Onb", colour:"#FF7043", icon:"🚀",
    description:"COM-led platform onboarding — templates, users, training, adoption",
    taskTemplates:[
      {title:"Kickoff call completed",owner:"csm.owner",durationDays:1,required:true},
      {title:"Recap email sent (within 24h)",owner:"csm.owner",durationDays:1,required:true},
      {title:"User list received",owner:"customer",durationDays:5,required:true},
      {title:"Site list received",owner:"customer",durationDays:5,required:true},
      {title:"Account configuration complete",owner:"csm.owner",durationDays:3,required:true},
      {title:"Admin & configuration session",owner:"csm.owner",durationDays:5,required:true},
      {title:"Template building sessions",owner:"csm.owner",durationDays:7,required:true},
      {title:"End-user training",owner:"csm.owner",durationDays:5,required:true},
      {title:"Launch & go-live review",owner:"csm.owner",durationDays:3,required:true},
      {title:"Onboarding complete sign-off",owner:"customer",durationDays:3,required:true},
    ]},
  { key:"solution-delivery", label:"Solution Delivery", shortLabel:"Del", colour:"#6559FF", icon:"⚙️",
    description:"CSE integration build, PoC, testing, iteration — technically scoped work",
    taskTemplates:[
      {title:"PoC development",owner:"ben.edwards",durationDays:10,required:true},
      {title:"Internal testing (CSE)",owner:"ben.edwards",durationDays:5,required:true},
      {title:"Customer UAT session",owner:"customer",durationDays:7,required:true},
      {title:"Iteration / bug fix cycle",owner:"ben.edwards",durationDays:5,required:false},
      {title:"Final testing sign-off",owner:"ben.edwards",durationDays:2,required:true},
      {title:"Handover documentation",owner:"ben.edwards",durationDays:3,required:true},
      {title:"Configuration runbook",owner:"ben.edwards",durationDays:2,required:true},
    ]},
  { key:"go-live", label:"Go-Live / Handover", shortLabel:"Live", colour:"#00C853", icon:"🎯",
    description:"Production deployment, hypercare period, CSE to CSM handover",
    taskTemplates:[
      {title:"Production deployment",owner:"ben.edwards",durationDays:1,required:true},
      {title:"Hypercare support window",owner:"ben.edwards",durationDays:7,required:true},
      {title:"CSE to CSM handover call",owner:"csm.owner",durationDays:2,required:true},
      {title:"CSM handover pack reviewed",owner:"csm.owner",durationDays:3,required:true},
      {title:"Customer go-live confirmation",owner:"customer",durationDays:2,required:true},
      {title:"Engagement closed in Salesforce",owner:"ben.edwards",durationDays:1,required:true},
    ]},
  { key:"csm-ongoing", label:"Ongoing (CSM)", shortLabel:"CSM", colour:"#00B4D8", icon:"📊",
    description:"CSM-managed ongoing engagement — QBRs, adoption, renewals",
    taskTemplates:[
      {title:"30-day adoption review",owner:"csm.owner",durationDays:30,required:true},
      {title:"First QBR",owner:"csm.owner",durationDays:60,required:true},
      {title:"Renewal assessment",owner:"csm.owner",durationDays:90,required:false},
    ]},
];

const STAGE_KEYS = STAGES.map(s=>s.key);

const CAPTURE_SCHEMAS = {
  opportunity:{
    title:"Pre-Engagement Checklist",
    sections:[
      {heading:"Eligibility",fields:[
        {key:"enterprise_confirmed",label:"Enterprise plan confirmed",type:"yesno",critical:true},
        {key:"ae_handover_reviewed",label:"AE handover notes reviewed",type:"yesno",critical:true},
        {key:"prior_attempt",label:"Prior implementation attempt?",type:"yesno",critical:false},
        {key:"prior_attempt_notes",label:"Prior attempt notes",type:"textarea",critical:false,showIf:{key:"prior_attempt",val:"Yes"}},
      ]},
      {heading:"Engagement Type",fields:[
        {key:"engagement_types",label:"Engagement type(s)",type:"multiselect",critical:true,
          options:["SSO Setup","SCIM Provisioning","API & Data Integration","TA Discovery","Automation / Workato","BI & Reporting","Platform Onboarding (COM)"]},
        {key:"csi_involvement",label:"CS&I involvement needed",type:"yesno",critical:true},
        {key:"csi_reason",label:"Reason / notes",type:"textarea",critical:false},
      ]},
      {heading:"Qualifying Flags",fields:[
        {key:"flag_multi_bu",label:"Multiple business units in scope",type:"yesno",critical:false},
        {key:"flag_integration",label:"Integration required to go live",type:"yesno",critical:false},
        {key:"flag_large_arr",label:"Large ARR (Enterprise tier)",type:"yesno",critical:false},
        {key:"flag_multi_region",label:"Multi-region rollout",type:"yesno",critical:false},
        {key:"ta_involvement",label:"TA involvement required",type:"yesno",critical:false},
      ]},
    ]
  },
  requirements:{
    title:"Requirements & Scoping Capture",
    sections:[
      {heading:"Stakeholders",fields:[
        {key:"primary_contact",label:"Primary contact (name & role)",type:"text",critical:true},
        {key:"primary_contact_email",label:"Primary contact email",type:"text",critical:true},
        {key:"it_contact",label:"IT contact (IdP / API admin)",type:"text",critical:false},
        {key:"exec_sponsor",label:"Executive sponsor",type:"text",critical:false},
        {key:"end_user_manager",label:"End-user / frontline manager",type:"text",critical:false},
        {key:"runbook_recipient",label:"Configuration runbook recipient",type:"text",critical:true},
      ]},
      {heading:"Onboarding Track (COM)",fields:[
        {key:"primary_use_cases",label:"Primary use case(s)",type:"multiselect",critical:true,
          options:["Inspections & Audits","Incident / Hazard Reporting","Training / LMS","Contractor Management","Lone Worker","Site Inductions","Actions"]},
        {key:"success_criteria",label:"Success criteria — what does done look like?",type:"textarea",critical:true},
        {key:"mvp_scope",label:"MVP scope for this onboarding",type:"textarea",critical:true},
        {key:"secondary_use_cases",label:"Secondary / future use cases",type:"textarea",critical:false},
        {key:"existing_forms",label:"Existing processes / forms to digitise",type:"textarea",critical:false},
        {key:"templates_count",label:"Number of priority templates (max 5)",type:"text",critical:false},
        {key:"total_users",label:"Total user count",type:"text",critical:true},
        {key:"users_admin",label:"Admins",type:"text",critical:false},
        {key:"users_manager",label:"Managers",type:"text",critical:false},
        {key:"users_frontline",label:"Frontline workers",type:"text",critical:false},
        {key:"users_contractors",label:"Contractors (if applicable)",type:"text",critical:false},
        {key:"sites_list",label:"Key sites / locations",type:"textarea",critical:true},
        {key:"permission_notes",label:"Permission / visibility requirements",type:"textarea",critical:false},
        {key:"language_needs",label:"Language / localisation needs",type:"text",critical:false},
      ]},
      {heading:"CSE / TA Track — Universal",fields:[
        {key:"go_live_date",label:"Target go-live date",type:"date",critical:true},
        {key:"go_live_hard",label:"Hard or soft deadline?",type:"select",critical:true,
          options:["Soft","Hard — regulatory","Hard — internal commitment","Hard — contractual"]},
        {key:"blackout_periods",label:"Blackout / unavailable periods",type:"textarea",critical:false},
        {key:"security_constraints",label:"Security / compliance constraints",type:"textarea",critical:false},
        {key:"integration_platform",label:"Existing integration platform",type:"select",critical:false,
          options:["None","Workato","Zapier","Make (Integromat)","Power Automate","MuleSoft","Dell Boomi","Azure Logic Apps","SAP BTP / CPI","Other"]},
      ]},
      {heading:"SSO / SCIM Discovery",collapsible:true,showIf:{key:"engagement_types",anyOf:["SSO Setup","SCIM Provisioning"]},fields:[
        {key:"idp_name",label:"Identity provider (IdP)",type:"select",critical:true,
          options:["Okta","Microsoft Azure AD / Entra ID","Google Workspace","Ping Identity","ADFS (v3.0+)","OneLogin","JumpCloud","Other / Custom"]},
        {key:"sso_scim_both",label:"Requirement",type:"select",critical:true,
          options:["SSO only","SCIM only","Both SSO and SCIM"]},
        {key:"sso_flow",label:"SSO flow type",type:"select",critical:false,
          options:["SP-initiated (default)","IdP-initiated"]},
        {key:"metadata_received",label:"IdP metadata XML / URL received",type:"yesno",critical:true},
        {key:"mfa_policy",label:"MFA enforced at IdP level?",type:"yesno",critical:false},
        {key:"sso_user_scope",label:"All users on SSO, or subset?",type:"textarea",critical:false},
        {key:"jit_enabled",label:"JIT provisioning currently enabled?",type:"yesno",critical:false},
        {key:"deprov_policy",label:"Deprovisioning policy",type:"select",critical:false,
          options:["Deactivate user","Delete user","Manual review"]},
        {key:"scim_attributes",label:"Required SCIM attribute mappings (beyond email/name)",type:"textarea",critical:false},
        {key:"it_admin_confirmed",label:"IT admin (IdP owner) confirmed for session 1",type:"yesno",critical:true},
      ]},
      {heading:"API & Data Integration Discovery",collapsible:true,showIf:{key:"engagement_types",anyOf:["API & Data Integration","Automation / Workato","BI & Reporting"]},fields:[
        {key:"systems_inventory",label:"Full list of systems to connect (name, direction, owner)",type:"textarea",critical:true},
        {key:"data_direction",label:"Data flow direction",type:"select",critical:true,
          options:["Read-only from SafetyCulture","Write to SafetyCulture","Bidirectional"]},
        {key:"datasets_in_scope",label:"Datasets in scope",type:"multiselect",critical:true,
          options:["Inspections / Audits","Actions","Issues","Users","Training","All of the above"]},
        {key:"refresh_frequency",label:"Required refresh frequency",type:"select",critical:true,
          options:["Real-time (webhooks)","Hourly","Daily batch","On-demand"]},
        {key:"api_token_confirmed",label:"Active API token confirmed",type:"yesno",critical:true},
        {key:"developer_available",label:"Internal developer available",type:"yesno",critical:true},
        {key:"historical_data",label:"Historical data required?",type:"yesno",critical:false},
        {key:"historical_range",label:"Historical data range",type:"text",critical:false,showIf:{key:"historical_data",val:"Yes"}},
        {key:"bi_tool",label:"BI tool in use",type:"select",critical:false,
          options:["Power BI","Tableau","Looker","Snowflake-native","Safety Insights only","Other"]},
        {key:"compliance_data",label:"PII / compliance requirements on data",type:"textarea",critical:false},
      ]},
      {heading:"TA Discovery",collapsible:true,showIf:{key:"engagement_types",anyOf:["TA Discovery"]},fields:[
        {key:"business_problem",label:"Business problem statement",type:"textarea",critical:true},
        {key:"sap_version",label:"SAP version (if applicable)",type:"select",critical:false,
          options:["N/A","ECC 6.0","S/4HANA on-prem","S/4HANA Cloud","BTP","Unknown"]},
        {key:"sap_modules",label:"SAP modules in scope",type:"text",critical:false},
        {key:"architecture_pattern",label:"Preferred architecture pattern",type:"select",critical:false,
          options:["Not yet defined","Point-to-point","Event-driven","Warehouse-first","Middleware (iPaaS)"]},
        {key:"tech_decision_maker",label:"Technical decision-maker (name)",type:"text",critical:true},
        {key:"biz_decision_maker",label:"Business sign-off owner (name)",type:"text",critical:true},
        {key:"funding_status",label:"Project funding / approval status",type:"textarea",critical:false},
      ]},
    ]
  },
  "technical-review":{
    title:"Technical Session Tracker",
    sections:[
      {heading:"Pre-Engagement Preparation",fields:[
        {key:"questionnaire_sent",label:"Pre-call technical questionnaire sent",type:"yesnodate",critical:true},
        {key:"right_attendees",label:"Right attendees confirmed (IT admin / dev)",type:"yesno",critical:true},
        {key:"existing_config",label:"Existing SC configuration reviewed",type:"yesno",critical:false},
        {key:"resources_prepared",label:"Setup guides / templates prepared",type:"yesno",critical:false},
      ]},
      {heading:"Session Log",fields:[
        {key:"session1_date",label:"Session 1 — Discovery date",type:"date",critical:true},
        {key:"session1_attendees",label:"Session 1 attendees",type:"text",critical:true},
        {key:"session1_outcome",label:"Session 1 outcome / scope agreed",type:"textarea",critical:true},
        {key:"session2_date",label:"Session 2 — Configuration date",type:"date",critical:false},
        {key:"session2_attendees",label:"Session 2 attendees",type:"text",critical:false},
        {key:"session3_date",label:"Session 3 — Testing and go-live date",type:"date",critical:false},
      ]},
      {heading:"Escalation Flags",fields:[
        {key:"esc_custom_api",label:"Custom API development needed (Product)",type:"yesno",critical:false},
        {key:"esc_sap_bapi",label:"SAP BAPI/RFC integration (TA / middleware)",type:"yesno",critical:false},
        {key:"esc_data_residency",label:"Data residency requirements (Legal)",type:"yesno",critical:false},
        {key:"esc_nonstandard_idp",label:"Non-standard IdP (Product Engineering)",type:"yesno",critical:false},
        {key:"escalation_notes",label:"Escalation notes",type:"textarea",critical:false},
      ]},
    ]
  },
  onboarding:{
    title:"Onboarding Kickoff Data",
    sections:[
      {heading:"Kickoff Checklist",fields:[
        {key:"deck_prepared",label:"Kickoff deck customised",type:"yesno",critical:true},
        {key:"account_preconfigured",label:"Account pre-configured (admin group set up)",type:"yesno",critical:true},
        {key:"kickoff_completed",label:"Kickoff call completed",type:"yesnodate",critical:true},
        {key:"recap_email_sent",label:"Recap email sent within 24h",type:"yesnodate",critical:true},
        {key:"sessions_scheduled",label:"All onboarding sessions scheduled",type:"yesno",critical:true},
        {key:"crm_updated",label:"CRM updated (use case, go-live, stakeholders)",type:"yesno",critical:true},
        {key:"integration_flagged",label:"Integration requirements flagged to CSE",type:"yesno",critical:false},
      ]},
      {heading:"Customer Homework",fields:[
        {key:"user_list_received",label:"User list received",type:"yesnodate",critical:true},
        {key:"site_list_received",label:"Site list received",type:"yesnodate",critical:true},
        {key:"templates_received",label:"Priority templates received",type:"yesnodate",critical:true},
        {key:"templates_detail",label:"Templates detail (names/count)",type:"text",critical:false},
        {key:"guided_training_assigned",label:"Guided onboarding training assigned in-account",type:"yesno",critical:true},
      ]},
      {heading:"Onboarding Program",fields:[
        {key:"session_cadence",label:"Agreed session cadence",type:"select",critical:true,
          options:["Weekly (standard)","Bi-weekly","Fortnightly","Flexible"]},
        {key:"training_format",label:"End-user training format",type:"select",critical:true,
          options:["Virtual sessions","In-person","Train-the-trainer","Self-serve (guided only)"]},
        {key:"capacity_constraints",label:"Customer capacity constraints / blackouts",type:"textarea",critical:false},
        {key:"large_rollout",label:"Large / complex rollout requiring phasing?",type:"yesno",critical:false},
        {key:"phase_notes",label:"Phase 1 vs Phase 2 definition",type:"textarea",critical:false,showIf:{key:"large_rollout",val:"Yes"}},
      ]},
    ]
  },
  "solution-delivery":{
    title:"Delivery & Build Capture",
    sections:[
      {heading:"Build Details",fields:[
        {key:"solution_type",label:"Solution type",type:"select",critical:true,
          options:["SSO configuration","SCIM provisioning","API integration","Workato automation","BI connector","Custom build","Multiple"]},
        {key:"scope_confirmed",label:"Scope agreed and signed off",type:"yesno",critical:true},
        {key:"iteration_limit",label:"Agreed iteration / change cycle limit",type:"text",critical:false},
        {key:"poc_notes",label:"PoC build notes / key decisions",type:"textarea",critical:false},
        {key:"uat_notes",label:"UAT feedback summary",type:"textarea",critical:false},
      ]},
      {heading:"Handover Documentation",fields:[
        {key:"runbook_produced",label:"Configuration runbook produced",type:"yesno",critical:true},
        {key:"runbook_contents",label:"Runbook contents summary",type:"textarea",critical:false},
        {key:"test_procedure",label:"Test procedure documented",type:"yesno",critical:true},
        {key:"customer_holds_creds",label:"Customer IT contact holds all credentials (tokens, certs)",type:"yesno",critical:true},
        {key:"cert_expiry",label:"Certificate / token expiry dates noted",type:"text",critical:true},
        {key:"support_intro",label:"Support ticket process introduced to customer",type:"yesno",critical:true},
      ]},
      {heading:"Post-Engagement Risk Log",fields:[
        {key:"open_risks",label:"Open technical risks not resolved",type:"textarea",critical:false},
        {key:"risks_flagged_csm",label:"Open risks flagged to CSM",type:"yesno",critical:false},
        {key:"common_issues_covered",label:"Post-engagement issues covered in handover (cert expiry, rate limits, SCIM monitoring)",type:"yesno",critical:true},
      ]},
    ]
  },
  "go-live":{
    title:"Go-Live & Closure Checklist",
    sections:[
      {heading:"Go-Live Confirmation",fields:[
        {key:"go_live_actual_date",label:"Actual go-live date",type:"date",critical:true},
        {key:"hypercare_window",label:"Hypercare end date",type:"date",critical:true},
        {key:"monitoring_notes",label:"Hypercare monitoring notes",type:"textarea",critical:false},
      ]},
      {heading:"Formal Closure",fields:[
        {key:"runbook_delivered",label:"Configuration runbook delivered to IT contact",type:"yesno",critical:true},
        {key:"sf_closed",label:"Engagement formally closed in Salesforce",type:"yesno",critical:true},
        {key:"csm_handover_complete",label:"CSM handover complete",type:"yesno",critical:true},
        {key:"expansion_noted",label:"Expansion opportunities identified for CSM",type:"yesno",critical:false},
        {key:"expansion_notes",label:"Expansion notes",type:"textarea",critical:false,showIf:{key:"expansion_noted",val:"Yes"}},
      ]},
      {heading:"Post-Engagement Watch Items",fields:[
        {key:"sso_cert_expiry_date",label:"SSO certificate expiry date (remind customer)",type:"date",critical:false},
        {key:"api_token_rotation",label:"API token rotation schedule noted",type:"yesno",critical:false},
        {key:"scim_monitoring",label:"SCIM provisioning monitoring advised",type:"yesno",critical:false},
        {key:"rate_limit_briefed",label:"API rate limit expectations set",type:"yesno",critical:false},
      ]},
    ]
  },
  "csm-ongoing":{
    title:"Ongoing Engagement Tracker",
    sections:[
      {heading:"Adoption",fields:[
        {key:"day30_review_done",label:"30-day adoption review completed",type:"yesnodate",critical:true},
        {key:"day30_notes",label:"30-day review notes",type:"textarea",critical:false},
        {key:"first_qbr_done",label:"First QBR completed",type:"yesnodate",critical:true},
        {key:"first_qbr_notes",label:"QBR notes / outcomes",type:"textarea",critical:false},
      ]},
      {heading:"Renewal",fields:[
        {key:"renewal_date",label:"Renewal date",type:"date",critical:false},
        {key:"renewal_risk",label:"Renewal at risk?",type:"yesno",critical:false},
        {key:"expansion_opportunity",label:"Expansion opportunity",type:"textarea",critical:false},
      ]},
    ]
  },
};

function todayIso(){return new Date().toISOString().slice(0,10);}
function workingDayAdd(iso,n){let d=new Date(iso),a=0;while(a<n){d.setDate(d.getDate()+1);if(d.getDay()!==0&&d.getDay()!==6)a++;}return d.toISOString().slice(0,10);}
function addDays(iso,n){const d=new Date(iso);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);}
function diffDays(a,b){return Math.round((new Date(b)-new Date(a))/86400000);}
function personByKey(k){return PEOPLE.find(p=>p.key===k)||{name:k,initials:"?",colour:"#5A6475"};}

function buildDefaultTasks(stageKey,startDate){
  const stage=STAGES.find(s=>s.key===stageKey);if(!stage)return[];
  let cursor=startDate||todayIso();
  return stage.taskTemplates.map((t,i)=>{
    const task={id:stageKey+"-"+i,title:t.title,owner:t.owner,startDate:cursor,endDate:workingDayAdd(cursor,t.durationDays),required:t.required,done:false,notes:""};
    cursor=workingDayAdd(task.endDate,1);return task;
  });
}

function captureCompleteness(stageKey,_unused,engCapture){
  const schema=CAPTURE_SCHEMAS[stageKey];if(!schema)return null;
  const data=(engCapture||{})[stageKey]||{};
  let critical=0,criticalDone=0,total=0,totalDone=0;
  schema.sections.forEach(sec=>{
    sec.fields.forEach(f=>{
      if(f.showIf){const pv=data[f.showIf.key]||"";if(pv!==f.showIf.val)return;}
      total++;
      const v=data[f.key];
      const filled=v&&v!==""&&!(Array.isArray(v)&&v.length===0)&&!(typeof v==="object"&&!Array.isArray(v)&&!v.yn);
      if(filled)totalDone++;
      if(f.critical){critical++;if(filled)criticalDone++;}
    });
  });
  return{critical,criticalDone,total,totalDone,pct:total>0?Math.round((totalDone/total)*100):0,criticalPct:critical>0?Math.round((criticalDone/critical)*100):100};
}

function stageProgress(tasks){
  if(!tasks||tasks.length===0)return null;
  const done=tasks.filter(t=>t.done).length;
  return{done,total:tasks.length,pct:Math.round((done/tasks.length)*100)};
}

const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{background:#1F2533;color:#F0F2F5;font-family:'Noto Sans',sans-serif;font-size:14px}
::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.1);border-radius:99px}
.app{min-height:100vh;background:#1F2533}
.header{background:linear-gradient(135deg,#2A3244 0%,#1F2533 100%);border-bottom:1px solid rgba(255,255,255,.08);padding:18px 28px 14px;position:relative;overflow:hidden}
.header::before{content:'';position:absolute;top:-50px;right:-50px;width:180px;height:180px;background:radial-gradient(circle,rgba(101,89,255,.1) 0%,transparent 70%);pointer-events:none}
.sc-mark{width:28px;height:28px;border-radius:7px;background:#6559FF;display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;color:white;flex-shrink:0}
.body{padding:20px 28px 48px}
.sc-label{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#5A6475}
.card{background:#242D3E;border:1px solid rgba(255,255,255,.08);border-radius:14px;overflow:hidden}
.card-head{padding:12px 18px;background:#2A3244;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:space-between}
.pill{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600}
.pill-purple{background:rgba(101,89,255,.15);color:#B2ACFF}.pill-green{background:rgba(0,200,83,.15);color:#00C853}
.pill-amber{background:rgba(255,179,0,.15);color:#FFB300}.pill-red{background:rgba(255,68,68,.15);color:#FF4444}
.pill-muted{background:rgba(255,255,255,.06);color:#8B95A8}.pill-blue{background:rgba(0,209,255,.12);color:#00D1FF}
.btn{border:none;border-radius:10px;font-family:'Noto Sans',sans-serif;font-size:13px;cursor:pointer;transition:.15s;padding:9px 16px}
.btn-primary{background:#6559FF;color:white;font-weight:600}.btn-primary:hover{background:#5449ee}
.btn-primary:disabled{background:#323D52;color:#5A6475;cursor:not-allowed}
.btn-ghost{background:transparent;color:#8B95A8;border:1px solid rgba(255,255,255,.08)}.btn-ghost:hover{border-color:rgba(255,255,255,.14);color:#F0F2F5}
.btn-success{background:rgba(0,200,83,.15);color:#00C853;border:1px solid rgba(0,200,83,.3);font-weight:600}.btn-success:hover{background:rgba(0,200,83,.22)}
.btn-danger{background:rgba(255,68,68,.1);color:#FF4444;border:1px solid rgba(255,68,68,.25)}.btn-danger:hover{background:rgba(255,68,68,.18)}
.btn-sm{background:rgba(101,89,255,.08);color:#B2ACFF;border:1px solid rgba(101,89,255,.15);border-radius:6px;padding:3px 9px;font-size:11px;cursor:pointer}
.btn-icon{background:transparent;border:none;color:#5A6475;cursor:pointer;font-size:13px;padding:3px 6px;border-radius:4px}.btn-icon:hover{color:#FF4444}
.sc-input{width:100%;background:#2A3244;color:#F0F2F5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 12px;font-size:13px;font-family:'Noto Sans',sans-serif;outline:none;transition:.15s}.sc-input:focus{border-color:#6559FF}
.sc-textarea{width:100%;background:#2A3244;color:#F0F2F5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 12px;font-size:12px;font-family:'Noto Sans',sans-serif;outline:none;resize:vertical;min-height:60px;transition:.15s}.sc-textarea:focus{border-color:#6559FF}
.sc-select{width:100%;background:#2A3244;color:#F0F2F5;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:8px 12px;font-size:13px;cursor:pointer;outline:none}.sc-select:focus{border-color:#6559FF}
.tab{padding:8px 16px;font-size:13px;cursor:pointer;border-bottom:2px solid transparent;color:#8B95A8;transition:.15s;background:none;border-top:none;border-left:none;border-right:none}
.tab.active{color:#B2ACFF;border-bottom-color:#6559FF;font-weight:600}.tab:hover:not(.active){color:#F0F2F5}
.row{display:flex;align-items:center;padding:11px 18px;gap:12px;border-bottom:1px solid rgba(255,255,255,.08);transition:.1s;cursor:pointer}
.row:last-child{border-bottom:none}.row:hover{background:rgba(101,89,255,.06)}
.avatar{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-weight:700;font-size:10px;flex-shrink:0}
.thinking{display:flex;gap:4px;align-items:center}
.thinking span{width:6px;height:6px;border-radius:50%;background:#6559FF;animation:pulse 1.2s ease-in-out infinite}
.thinking span:nth-child(2){animation-delay:.2s}.thinking span:nth-child(3){animation-delay:.4s}
@keyframes pulse{0%,100%{opacity:.3;transform:scale(.8)}50%{opacity:1;transform:scale(1)}}
.task-row{display:grid;grid-template-columns:20px 1fr 120px 100px 100px 90px 32px;gap:8px;padding:10px 16px;align-items:center;border-bottom:1px solid rgba(255,255,255,.06);transition:background .1s}
.task-row:last-child{border-bottom:none}.task-row:hover{background:rgba(101,89,255,.04)}.task-row.done-row{opacity:.55}
.gantt-wrap{overflow-x:auto;overflow-y:visible}
.stage-pipeline{display:flex;gap:0;margin-bottom:20px;border-radius:12px;overflow:hidden}
.stage-pip-item{flex:1;padding:10px 8px;display:flex;flex-direction:column;gap:4px;cursor:pointer;transition:.15s;border-right:1px solid rgba(255,255,255,.06)}
.stage-pip-item:last-child{border-right:none}.stage-pip-item:hover{filter:brightness(1.1)}
.capture-section{margin-bottom:16px}
.cap-sec-head{display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:#2A3244;border-radius:8px 8px 0 0;border:1px solid rgba(255,255,255,.08);cursor:pointer;user-select:none}
.cap-sec-body{border:1px solid rgba(255,255,255,.08);border-top:none;border-radius:0 0 8px 8px;padding:14px}
.cap-field{margin-bottom:12px}.cap-field:last-child{margin-bottom:0}
.crit-badge{font-size:9px;font-weight:700;color:#FF4444;text-transform:uppercase;letter-spacing:.05em;margin-left:6px}
.warn-text{font-size:10px;color:#FFB300;margin-top:3px}
.yesno-group{display:flex;gap:6px;flex-wrap:wrap}
.yn-btn{padding:5px 14px;border-radius:6px;font-size:12px;cursor:pointer;border:1px solid rgba(255,255,255,.1);background:transparent;color:#8B95A8;transition:.15s}
.yn-btn.yes{background:rgba(0,200,83,.15);color:#00C853;border-color:rgba(0,200,83,.3)}
.yn-btn.no{background:rgba(255,68,68,.1);color:#FF4444;border-color:rgba(255,68,68,.25)}
.ms-wrap{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.ms-chip{padding:4px 10px;border-radius:6px;font-size:11px;cursor:pointer;border:1px solid rgba(255,255,255,.08);background:transparent;color:#8B95A8;transition:.15s}
.ms-chip.sel{background:rgba(101,89,255,.15);color:#B2ACFF;border-color:rgba(101,89,255,.3)}
.field-warn{border-color:rgba(255,179,0,0.4)!important}
`;

function Avatar({personKey,size=26}){
  const p=personByKey(personKey);
  return <div className="avatar" style={{background:p.colour+"28",color:p.colour,width:size,height:size,fontSize:size*0.37}} title={p.name}>{p.initials}</div>;
}

function RAGSelect({value,onChange}){
  return <select className="sc-select" value={value} onChange={e=>onChange(e.target.value)} style={{width:130}}>
    <option value="Green">🟢 On Track</option><option value="Amber">🟠 At Risk</option><option value="Red">🔴 Off Track</option>
  </select>;
}

function CaptureField({field,value,onChange,allData}){
  if(field.showIf){const pv=allData[field.showIf.key]||"";if(pv!==field.showIf.val)return null;}
  const isEmpty=!value||value===""||( Array.isArray(value)&&value.length===0)||(typeof value==="object"&&!Array.isArray(value)&&!value.yn);
  const warn=field.critical&&isEmpty;
  const label=<p className="sc-label" style={{marginBottom:5,display:"flex",alignItems:"center"}}>{field.label}{field.critical&&<span className="crit-badge">critical</span>}</p>;

  if(field.type==="yesno")return(
    <div className="cap-field">{label}
      <div className="yesno-group">
        {["Yes","No"].map(o=><button key={o} className={`yn-btn${value===o?(" "+(o==="Yes"?"yes":"no")):" "}`} onClick={()=>onChange(value===o?"":o)}>{o}</button>)}
        {value&&<button className="yn-btn" style={{fontSize:10,padding:"5px 8px"}} onClick={()=>onChange("")}>clear</button>}
      </div>
      {warn&&<p className="warn-text">Required before advancing stage</p>}
    </div>
  );

  if(field.type==="yesnodate"){
    const p=value&&typeof value==="object"?value:{};
    const upd=(k,v)=>onChange({...p,[k]:v});
    return(
      <div className="cap-field">{label}
        <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
          <div className="yesno-group">
            {["Yes","No"].map(o=><button key={o} className={`yn-btn${p.yn===o?(" "+(o==="Yes"?"yes":"no")):" "}`} onClick={()=>upd("yn",p.yn===o?"":o)}>{o}</button>)}
          </div>
          {p.yn==="Yes"&&<input type="date" value={p.date||""} onChange={e=>upd("date",e.target.value)} className="sc-input" style={{fontSize:11,padding:"5px 8px",maxWidth:150}}/>}
        </div>
        {warn&&<p className="warn-text">Required before advancing stage</p>}
      </div>
    );
  }

  if(field.type==="multiselect"){
    const sel=Array.isArray(value)?value:[];
    const toggle=o=>{const n=sel.includes(o)?sel.filter(x=>x!==o):[...sel,o];onChange(n);};
    return(
      <div className="cap-field">{label}
        <div className="ms-wrap">{field.options.map(o=><button key={o} className={`ms-chip${sel.includes(o)?" sel":""}`} onClick={()=>toggle(o)}>{o}</button>)}</div>
        {warn&&<p className="warn-text">Required before advancing stage</p>}
      </div>
    );
  }

  if(field.type==="select")return(
    <div className="cap-field">{label}
      <select className={`sc-select${warn?" field-warn":""}`} value={value||""} onChange={e=>onChange(e.target.value)}>
        <option value="">— select —</option>{field.options.map(o=><option key={o}>{o}</option>)}
      </select>
      {warn&&<p className="warn-text">Required before advancing stage</p>}
    </div>
  );

  if(field.type==="textarea")return(
    <div className="cap-field">{label}
      <textarea className={`sc-textarea${warn?" field-warn":""}`} value={value||""} onChange={e=>onChange(e.target.value)}/>
      {warn&&<p className="warn-text">Required before advancing stage</p>}
    </div>
  );

  if(field.type==="date")return(
    <div className="cap-field">{label}
      <input type="date" className={`sc-input${warn?" field-warn":""}`} value={value||""} onChange={e=>onChange(e.target.value)} style={{maxWidth:180}}/>
      {warn&&<p className="warn-text">Required before advancing stage</p>}
    </div>
  );

  return(
    <div className="cap-field">{label}
      <input className={`sc-input${warn?" field-warn":""}`} value={value||""} onChange={e=>onChange(e.target.value)}/>
      {warn&&<p className="warn-text">Required before advancing stage</p>}
    </div>
  );
}

function CapturePanel({stageKey,captureData,onChange,allCapture}){
  const schema=CAPTURE_SCHEMAS[stageKey];
  const [collapsed,setCollapsed]=useState({});
  if(!schema)return <p style={{fontSize:13,color:SC.textMuted,padding:"16px 0"}}>No data capture form for this stage.</p>;
  const data=captureData||{};
  const upd=(key,val)=>onChange({...data,[key]:val});
  const comp=captureCompleteness(stageKey,{},{[stageKey]:data});

  function secVisible(sec){
    if(!sec.showIf)return true;
    const reqData=(allCapture||{}).requirements||{};
    const v=reqData[sec.showIf.key]||[];
    if(sec.showIf.anyOf)return sec.showIf.anyOf.some(x=>Array.isArray(v)?v.includes(x):v===x);
    return false;
  }

  return(
    <div>
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",background:SC.charcoalMid,borderRadius:10,marginBottom:16,border:`1px solid ${SC.border}`}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
            <span style={{fontSize:12,color:SC.textMuted}}>Data capture</span>
            <span style={{fontSize:12,fontWeight:600,color:comp.pct===100?SC.green:SC.textSecond}}>{comp.totalDone}/{comp.total} fields</span>
          </div>
          <div style={{height:4,borderRadius:99,background:SC.charcoalLow,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${comp.pct}%`,background:comp.pct===100?SC.green:`linear-gradient(90deg,#6559FF,#00D1FF)`,borderRadius:99,transition:"width .4s"}}/>
          </div>
        </div>
        <span style={{fontSize:11,color:comp.criticalPct===100?SC.green:SC.amber,fontWeight:600,flexShrink:0}}>{comp.criticalDone}/{comp.critical} critical</span>
      </div>

      {schema.sections.map((sec,si)=>{
        if(!secVisible(sec))return null;
        const isOpen=!(collapsed[si]??(sec.collapsible??false));
        const secCritTotal=sec.fields.filter(f=>{if(f.showIf){const v=data[f.showIf.key]||"";return v===f.showIf.val;}return true;}).filter(f=>f.critical).length;
        const secCritDone=sec.fields.filter(f=>{
          if(f.showIf){const v=data[f.showIf.key]||"";if(v!==f.showIf.val)return false;}
          if(!f.critical)return false;
          const v=data[f.key];return v&&v!==""&&!(Array.isArray(v)&&v.length===0)&&!(typeof v==="object"&&!Array.isArray(v)&&!v.yn);
        }).length;
        return(
          <div key={si} className="capture-section">
            <div className="cap-sec-head" onClick={()=>setCollapsed(c=>({...c,[si]:isOpen}))}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:13,fontWeight:600,color:SC.textPrimary}}>{sec.heading}</span>
                {secCritTotal>0&&<span className={`pill ${secCritDone===secCritTotal?"pill-green":"pill-amber"}`} style={{fontSize:9}}>{secCritDone}/{secCritTotal} critical</span>}
              </div>
              <span style={{color:SC.textMuted,fontSize:14,transition:".2s",transform:isOpen?"rotate(180deg)":"none"}}>⌄</span>
            </div>
            {isOpen&&(
              <div className="cap-sec-body">
                {sec.fields.map((f,fi)=><CaptureField key={fi} field={f} value={data[f.key]} onChange={v=>upd(f.key,v)} allData={data}/>)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function GanttChart({engagement}){
  const allTasks=[];
  STAGE_KEYS.forEach(sk=>(engagement.stageTasks[sk]||[]).forEach(t=>allTasks.push({...t,stageKey:sk})));
  if(allTasks.length===0)return <p style={{fontSize:13,color:SC.textMuted,padding:"16px 0"}}>No tasks defined yet.</p>;
  const allDates=allTasks.flatMap(t=>[t.startDate,t.endDate]).filter(Boolean).sort();
  const minDate=new Date(allDates[0]);const maxDate=new Date(allDates[allDates.length-1]);
  maxDate.setDate(maxDate.getDate()+3);minDate.setDate(minDate.getDate()-2);
  const totalDays=diffDays(minDate.toISOString().slice(0,10),maxDate.toISOString().slice(0,10));
  const ROW_H=28,LABEL_W=160,CHART_W=Math.max(totalDays*12,600);
  const SVG_W=LABEL_W+CHART_W+20,SVG_H=allTasks.length*ROW_H+40;
  function xPos(iso){return LABEL_W+(diffDays(minDate.toISOString().slice(0,10),iso)/totalDays)*CHART_W;}
  const months=[];const cur=new Date(minDate);
  while(cur<=maxDate){months.push({label:cur.toLocaleDateString("en-GB",{month:"short",year:"2-digit"}),x:xPos(cur.toISOString().slice(0,10))});cur.setMonth(cur.getMonth()+1);cur.setDate(1);}
  const todayX=xPos(todayIso());const showToday=todayX>LABEL_W&&todayX<LABEL_W+CHART_W;
  return(
    <div className="gantt-wrap">
      <svg width={SVG_W} height={SVG_H} style={{display:"block",fontFamily:"'Noto Sans',sans-serif"}}>
        {allTasks.map((_,i)=><rect key={i} x={0} y={i*ROW_H+20} width={SVG_W} height={ROW_H} fill={i%2===0?"#242D3E":"#2A3244"}/>)}
        {months.map((m,i)=><g key={i}><line x1={m.x} y1={0} x2={m.x} y2={SVG_H} stroke="rgba(255,255,255,0.06)" strokeWidth={1}/><text x={m.x+4} y={14} fill={SC.textMuted} fontSize={9}>{m.label}</text></g>)}
        {showToday&&<g><line x1={todayX} y1={0} x2={todayX} y2={SVG_H} stroke={SC.amber} strokeWidth={1.5} strokeDasharray="4 3"/><text x={todayX+3} y={14} fill={SC.amber} fontSize={9} fontWeight={600}>Today</text></g>}
        {allTasks.map((t,i)=>{
          const stage=STAGES.find(s=>s.key===t.stageKey);const colour=stage?.colour||SC.purple;
          const x1=xPos(t.startDate||todayIso());const x2=xPos(t.endDate||addDays(t.startDate||todayIso(),1));
          const barW=Math.max(x2-x1,6);const y=i*ROW_H+20+4,barH=ROW_H-8;
          return(<g key={i}>
            <text x={LABEL_W-6} y={y+barH/2+4} fill={t.done?SC.textMuted:SC.textSecond} fontSize={10} textAnchor="end" dominantBaseline="middle">{t.title.length>22?t.title.slice(0,20)+"…":t.title}</text>
            <rect x={x1} y={y} width={barW} height={barH} rx={3} fill={t.done?colour+"44":colour+"88"}/>
            {t.done&&<rect x={x1} y={y} width={barW} height={barH} rx={3} fill={colour} opacity={0.25}/>}
            <rect x={x1} y={y} width={3} height={barH} rx={1} fill={colour}/>
            {t.done&&<text x={x1+barW/2} y={y+barH/2+1} textAnchor="middle" dominantBaseline="middle" fill={colour} fontSize={9} fontWeight={700}>✓</text>}
          </g>);
        })}
        {(()=>{const groups=[];let lastStage=null,startI=0;
          allTasks.forEach((t,i)=>{if(t.stageKey!==lastStage){if(lastStage!==null)groups.push({stageKey:lastStage,startI,endI:i-1});lastStage=t.stageKey;startI=i;}});
          if(lastStage)groups.push({stageKey:lastStage,startI,endI:allTasks.length-1});
          return groups.map(g=>{const stage=STAGES.find(s=>s.key===g.stageKey);const y1=g.startI*ROW_H+20,y2=(g.endI+1)*ROW_H+20;
            return<g key={g.stageKey}><rect x={0} y={y1} width={4} height={y2-y1} fill={stage?.colour||SC.purple} rx={1}/></g>;});})()}
      </svg>
    </div>
  );
}

function StageTaskPanel({engagement,stageKey,onChange}){
  const stage=STAGES.find(s=>s.key===stageKey);
  const tasks=engagement.stageTasks[stageKey]||[];
  const upd=(i,f,v)=>{const a=tasks.map((t,j)=>j===i?{...t,[f]:v}:t);onChange(stageKey,a);};
  const add=()=>{const le=tasks.length>0?tasks[tasks.length-1].endDate:todayIso();
    onChange(stageKey,[...tasks,{id:stageKey+"-"+Date.now(),title:"New task",owner:"ben.edwards",startDate:workingDayAdd(le,1),endDate:workingDayAdd(le,3),required:false,done:false,notes:""}]);};
  const del=i=>onChange(stageKey,tasks.filter((_,j)=>j!==i));
  const prog=stageProgress(tasks);
  return(
    <div>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
        <span style={{fontSize:18}}>{stage.icon}</span>
        <div style={{flex:1}}>
          <p style={{fontFamily:"'Poppins',sans-serif",fontWeight:600,fontSize:14,color:stage.colour}}>{stage.label}</p>
          <p style={{fontSize:12,color:SC.textMuted,marginTop:2}}>{stage.description}</p>
        </div>
        {prog&&<div style={{textAlign:"right",flexShrink:0}}><span style={{fontSize:13,fontWeight:600,color:prog.pct===100?SC.green:SC.textSecond}}>{prog.done}/{prog.total}</span><p style={{fontSize:10,color:SC.textMuted}}>done</p></div>}
      </div>
      {prog&&<div style={{height:3,borderRadius:99,background:SC.charcoalLow,marginBottom:14,overflow:"hidden"}}><div style={{height:"100%",width:`${prog.pct}%`,background:`linear-gradient(90deg,${stage.colour},${stage.colour}bb)`,borderRadius:99,transition:"width .4s"}}/></div>}
      {tasks.length===0?(
        <div style={{textAlign:"center",padding:"20px 0",color:SC.textMuted,fontSize:13}}>No tasks yet. <button className="btn btn-sm" style={{marginLeft:8}} onClick={()=>onChange(stageKey,buildDefaultTasks(stageKey,engagement.createdAt||todayIso()))}>Load defaults</button></div>
      ):(
        <div className="card" style={{marginBottom:12}}>
          <div style={{display:"grid",gridTemplateColumns:"20px 1fr 120px 100px 100px 90px 32px",gap:8,padding:"7px 16px",background:SC.charcoalMid,borderBottom:`1px solid ${SC.border}`}}>
            <span className="sc-label">✓</span><span className="sc-label">Task</span><span className="sc-label">Owner</span><span className="sc-label">Start</span><span className="sc-label">End</span><span className="sc-label">Status</span><span/>
          </div>
          {tasks.map((task,i)=>(
            <div key={task.id||i} className={`task-row${task.done?" done-row":""}`}>
              <input type="checkbox" checked={task.done} onChange={e=>upd(i,"done",e.target.checked)} style={{accentColor:stage.colour,cursor:"pointer"}}/>
              <input value={task.title} onChange={e=>upd(i,"title",e.target.value)} className="sc-input" style={{fontSize:12,padding:"5px 10px"}}/>
              <select value={task.owner} onChange={e=>upd(i,"owner",e.target.value)} className="sc-select" style={{fontSize:11,padding:"5px 8px"}}>
                {PEOPLE.map(p=><option key={p.key} value={p.key}>{p.name}</option>)}
              </select>
              <input type="date" value={task.startDate||""} onChange={e=>upd(i,"startDate",e.target.value)} className="sc-input" style={{fontSize:11,padding:"5px 8px"}}/>
              <input type="date" value={task.endDate||""} onChange={e=>upd(i,"endDate",e.target.value)} className="sc-input" style={{fontSize:11,padding:"5px 8px"}}/>
              <span className={`pill ${task.done?"pill-green":task.required?"pill-purple":"pill-muted"}`} style={{fontSize:10}}>{task.done?"Done":task.required?"Required":"Optional"}</span>
              <button className="btn-icon" onClick={()=>del(i)}>✕</button>
            </div>
          ))}
        </div>
      )}
      <button className="btn btn-sm" onClick={add}>+ Add task</button>
    </div>
  );
}

function EngagementForm({initial,onSave,onCancel}){
  const [form,setForm]=useState(initial||{id:Date.now(),customer:"",csId:"",arr:"",region:"EMEA",tshirt:"Standard",ae:"sales.ae",csm:"csm.owner",cse:"ben.edwards",currentStage:"opportunity",ragStatus:"Green",createdAt:todayIso(),notes:"",stageTasks:{},stageCapture:{}});
  const upd=(k,v)=>setForm(f=>({...f,[k]:v}));
  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
        <div><p className="sc-label" style={{marginBottom:5}}>Customer name *</p><input className="sc-input" value={form.customer||""} onChange={e=>upd("customer",e.target.value)} placeholder="e.g. Network Rail"/></div>
        <div><p className="sc-label" style={{marginBottom:5}}>CS Request ID</p><input className="sc-input" value={form.csId||""} onChange={e=>upd("csId",e.target.value)} placeholder="CS-00000"/></div>
        <div><p className="sc-label" style={{marginBottom:5}}>ARR (£)</p><input className="sc-input" type="number" value={form.arr||""} onChange={e=>upd("arr",e.target.value)} placeholder="e.g. 45000"/></div>
        <div><p className="sc-label" style={{marginBottom:5}}>T-shirt size</p><select className="sc-select" value={form.tshirt} onChange={e=>upd("tshirt",e.target.value)}>{["Small","Standard","Large","Custom"].map(v=><option key={v}>{v}</option>)}</select></div>
        <div><p className="sc-label" style={{marginBottom:5}}>Account Executive</p><select className="sc-select" value={form.ae} onChange={e=>upd("ae",e.target.value)}>{PEOPLE.filter(p=>p.team==="Sales"||p.team==="Mgmt").map(p=><option key={p.key} value={p.key}>{p.name}</option>)}</select></div>
        <div><p className="sc-label" style={{marginBottom:5}}>CSE Owner</p><select className="sc-select" value={form.cse} onChange={e=>upd("cse",e.target.value)}>{PEOPLE.filter(p=>p.team==="CSE"||p.team==="TA").map(p=><option key={p.key} value={p.key}>{p.name}</option>)}</select></div>
        <div><p className="sc-label" style={{marginBottom:5}}>CSM Owner</p><select className="sc-select" value={form.csm} onChange={e=>upd("csm",e.target.value)}>{PEOPLE.filter(p=>p.team==="CSM"||p.team==="Mgmt").map(p=><option key={p.key} value={p.key}>{p.name}</option>)}</select></div>
        <div><p className="sc-label" style={{marginBottom:5}}>Current stage</p><select className="sc-select" value={form.currentStage} onChange={e=>upd("currentStage",e.target.value)}>{STAGES.map(s=><option key={s.key} value={s.key}>{s.icon} {s.label}</option>)}</select></div>
        <div><p className="sc-label" style={{marginBottom:5}}>RAG</p><RAGSelect value={form.ragStatus} onChange={v=>upd("ragStatus",v)}/></div>
        <div><p className="sc-label" style={{marginBottom:5}}>Region</p><select className="sc-select" value={form.region} onChange={e=>upd("region",e.target.value)}>{["EMEA","APAC","Americas"].map(v=><option key={v}>{v}</option>)}</select></div>
      </div>
      <div style={{marginBottom:16}}><p className="sc-label" style={{marginBottom:5}}>Notes</p><textarea className="sc-textarea" value={form.notes||""} onChange={e=>upd("notes",e.target.value)} placeholder="Internal context, risks, key contacts..."/></div>
      <div style={{display:"flex",gap:10}}>
        <button className="btn btn-primary" onClick={()=>onSave(form)} disabled={!form.customer}>{initial?.id?"Save changes":"Create engagement →"}</button>
        <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

function EngagementDetail({engagement,onUpdate,onBack}){
  const [activeTab,setActiveTab]=useState("overview");
  const [activeStage,setActiveStage]=useState(engagement.currentStage);
  const [stageSubTab,setStageSubTab]=useState("tasks");
  const [editing,setEditing]=useState(false);

  const allTasks=STAGE_KEYS.flatMap(sk=>engagement.stageTasks[sk]||[]);
  const totalDone=allTasks.filter(t=>t.done).length;
  const totalPct=allTasks.length>0?Math.round((totalDone/allTasks.length)*100):0;

  const updTasks=(sk,tasks)=>onUpdate({...engagement,stageTasks:{...engagement.stageTasks,[sk]:tasks}});
  const updCapture=(sk,data)=>onUpdate({...engagement,stageCapture:{...(engagement.stageCapture||{}),[sk]:data}});
  function advance(){
    const idx=STAGE_KEYS.indexOf(engagement.currentStage);
    if(idx<STAGE_KEYS.length-1){
      const nk=STAGE_KEYS[idx+1];
      const ex=engagement.stageTasks[nk];
      const nt=(ex&&ex.length>0)?ex:buildDefaultTasks(nk,todayIso());
      onUpdate({...engagement,currentStage:nk,stageTasks:{...engagement.stageTasks,[nk]:nt}});
      setActiveStage(nk);
    }
  }

  if(editing)return(
    <div>
      <button className="btn btn-ghost" style={{marginBottom:16,fontSize:12}} onClick={()=>setEditing(false)}>← Back</button>
      <div className="card" style={{padding:20}}>
        <p style={{fontFamily:"'Poppins',sans-serif",fontWeight:600,fontSize:14,marginBottom:16}}>Edit engagement</p>
        <EngagementForm initial={engagement} onSave={e=>{onUpdate(e);setEditing(false);}} onCancel={()=>setEditing(false)}/>
      </div>
    </div>
  );

  return(
    <div>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:14}}>
        <div>
          <button className="btn btn-ghost" style={{fontSize:12,marginBottom:8}} onClick={onBack}>← All engagements</button>
          <h2 style={{fontFamily:"'Poppins',sans-serif",fontWeight:700,fontSize:22,color:SC.textPrimary}}>{engagement.customer}</h2>
          <p style={{fontSize:12,color:SC.textMuted,marginTop:3}}>
            {engagement.csId&&<span style={{marginRight:12}}>{engagement.csId}</span>}
            {engagement.arr&&<span style={{marginRight:12}}>£{Number(engagement.arr).toLocaleString()}</span>}
            <span style={{marginRight:12}}>{engagement.region}</span><span>{engagement.tshirt}</span>
          </p>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span className={`pill pill-${engagement.ragStatus==="Green"?"green":engagement.ragStatus==="Red"?"red":"amber"}`}>
            {engagement.ragStatus==="Green"?"🟢":engagement.ragStatus==="Red"?"🔴":"🟠"} {engagement.ragStatus==="Green"?"On Track":engagement.ragStatus==="Red"?"Off Track":"At Risk"}
          </span>
          <button className="btn btn-ghost" style={{fontSize:12}} onClick={()=>setEditing(true)}>Edit</button>
        </div>
      </div>

      {/* Stage pipeline */}
      <div className="stage-pipeline" style={{background:SC.surface,border:`1px solid ${SC.border}`,borderRadius:12,marginBottom:16}}>
        {STAGES.map((s)=>{
          const isCurrent=s.key===engagement.currentStage;
          const isPast=STAGE_KEYS.indexOf(s.key)<STAGE_KEYS.indexOf(engagement.currentStage);
          const prog=stageProgress(engagement.stageTasks[s.key]||[]);
          const cap=captureCompleteness(s.key,{},(engagement.stageCapture||{}));
          const capGap=cap&&cap.criticalPct<100&&(isCurrent||isPast);
          return(
            <div key={s.key} className="stage-pip-item"
              style={{background:isCurrent?s.colour+"18":isPast?s.colour+"0A":"transparent",
                outline:activeStage===s.key?`2px solid ${s.colour}44`:"none"}}
              onClick={()=>{setActiveStage(s.key);setActiveTab("tasks");}}>
              <div style={{display:"flex",alignItems:"center",gap:4}}>
                <span style={{fontSize:12}}>{s.icon}</span>
                <span style={{fontSize:9,fontWeight:isCurrent?700:500,color:isCurrent?s.colour:isPast?SC.textMuted:SC.textSecond}}>{s.shortLabel}</span>
                {isPast&&!capGap&&<span style={{fontSize:9,color:SC.green}}>✓</span>}
                {capGap&&<span style={{fontSize:9,color:SC.amber}}>⚠</span>}
              </div>
              {prog&&<div style={{height:2,borderRadius:99,background:SC.charcoalLow,overflow:"hidden"}}><div style={{height:"100%",width:`${prog.pct}%`,background:isPast?SC.green:s.colour,borderRadius:99}}/></div>}
              {isCurrent&&<span style={{fontSize:8,color:s.colour,fontWeight:600}}>ACTIVE</span>}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16,background:SC.charcoalMid,borderRadius:10,padding:"10px 16px",border:`1px solid ${SC.border}`}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{fontSize:12,color:SC.textMuted}}>Overall task progress</span>
            <span style={{fontSize:12,fontWeight:600,color:totalPct===100?SC.green:SC.textSecond}}>{totalDone}/{allTasks.length} tasks</span>
          </div>
          <div style={{height:5,borderRadius:99,background:SC.charcoalLow,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${totalPct}%`,background:`linear-gradient(90deg,#6559FF,#00D1FF)`,borderRadius:99,transition:"width .4s"}}/>
          </div>
        </div>
        <div style={{flexShrink:0}}>
          {STAGE_KEYS.indexOf(engagement.currentStage)<STAGE_KEYS.length-1
            ?<button className="btn btn-success" style={{fontSize:12}} onClick={advance}>Advance → {STAGES[STAGE_KEYS.indexOf(engagement.currentStage)+1]?.shortLabel}</button>
            :<span className="pill pill-green">🎉 Complete</span>}
        </div>
      </div>

      {/* Top tabs */}
      <div style={{display:"flex",borderBottom:`1px solid ${SC.border}`,marginBottom:18,gap:2}}>
        {[["overview","Overview"],["tasks","Tasks & Capture"],["gantt","Gantt"]].map(([id,label])=>(
          <button key={id} className={`tab${activeTab===id?" active":""}`} onClick={()=>setActiveTab(id)}>{label}</button>
        ))}
      </div>

      {activeTab==="overview"&&(
        <div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:16}}>
            {[["AE",engagement.ae],["CSE Owner",engagement.cse],["CSM Owner",engagement.csm]].map(([label,key])=>{
              const p=personByKey(key);
              return(<div key={label} style={{background:SC.charcoalMid,border:`1px solid ${SC.border}`,borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"center",gap:10}}>
                <Avatar personKey={key} size={32}/>
                <div><p style={{fontSize:10,color:SC.textMuted,textTransform:"uppercase",letterSpacing:".06em"}}>{label}</p><p style={{fontSize:13,fontWeight:500,color:SC.textPrimary}}>{p.name}</p><p style={{fontSize:10,color:SC.textMuted}}>{p.team}</p></div>
              </div>);
            })}
          </div>
          <p style={{fontFamily:"'Poppins',sans-serif",fontWeight:600,fontSize:13,color:SC.textPrimary,marginBottom:10}}>Stage summary</p>
          <div className="card" style={{marginBottom:16}}>
            {STAGES.map((s,i)=>{
              const tasks=engagement.stageTasks[s.key]||[];const prog=stageProgress(tasks);
              const isCurrent=s.key===engagement.currentStage;
              const isPast=STAGE_KEYS.indexOf(s.key)<STAGE_KEYS.indexOf(engagement.currentStage);
              const isFuture=!isCurrent&&!isPast;
              const cap=captureCompleteness(s.key,{},(engagement.stageCapture||{}));
              return(<div key={s.key} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 18px",borderBottom:i<STAGES.length-1?`1px solid ${SC.border}`:"none",opacity:isFuture?0.5:1}}>
                <span style={{fontSize:16,flexShrink:0}}>{s.icon}</span>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                    <span style={{fontSize:13,color:isCurrent?s.colour:SC.textPrimary,fontWeight:isCurrent?600:400}}>{s.label}</span>
                    {isCurrent&&<span className="pill" style={{background:s.colour+"22",color:s.colour,fontSize:9}}>ACTIVE</span>}
                    {isPast&&<span style={{fontSize:11,color:SC.green}}>✓</span>}
                  </div>
                  {(isCurrent||isPast)&&cap&&(
                    <p style={{fontSize:10,color:cap.criticalPct===100?SC.green:SC.amber}}>
                      {cap.criticalPct===100?"✓ All critical data captured":`⚠ ${cap.critical-cap.criticalDone} critical field${cap.critical-cap.criticalDone!==1?"s":""} missing`}
                      <span style={{color:SC.textMuted,marginLeft:6}}>{cap.totalDone}/{cap.total} fields</span>
                    </p>
                  )}
                  {isCurrent&&prog&&<div style={{display:"flex",alignItems:"center",gap:8,marginTop:4}}>
                    <div style={{flex:1,height:3,borderRadius:99,background:SC.charcoalLow,overflow:"hidden"}}><div style={{height:"100%",width:`${prog.pct}%`,background:s.colour,borderRadius:99}}/></div>
                    <span style={{fontSize:11,color:SC.textMuted,flexShrink:0}}>{prog.done}/{prog.total}</span>
                  </div>}
                </div>
                <button className="btn btn-sm" onClick={()=>{setActiveStage(s.key);setActiveTab("tasks");}}>{isFuture?"Plan":"View"}</button>
              </div>);
            })}
          </div>
          {engagement.notes&&<div style={{background:SC.charcoalMid,border:`1px solid ${SC.border}`,borderRadius:10,padding:"12px 16px"}}><p className="sc-label" style={{marginBottom:6}}>Notes</p><p style={{fontSize:13,color:SC.textSecond,lineHeight:1.6}}>{engagement.notes}</p></div>}
        </div>
      )}

      {activeTab==="tasks"&&(
        <div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>
            {STAGES.map(s=>{
              const cap=captureCompleteness(s.key,{},(engagement.stageCapture||{}));
              const hasCritGap=cap&&cap.criticalPct<100;
              return(
                <button key={s.key} className="btn" onClick={()=>setActiveStage(s.key)}
                  style={{fontSize:12,padding:"5px 12px",background:activeStage===s.key?s.colour+"22":SC.charcoalMid,
                    color:activeStage===s.key?s.colour:SC.textSecond,
                    border:`1px solid ${activeStage===s.key?s.colour+"66":SC.border}`,borderRadius:8,display:"flex",alignItems:"center",gap:4}}>
                  <span>{s.icon} {s.shortLabel}</span>
                  {hasCritGap&&<span style={{color:SC.amber,fontSize:9}}>⚠</span>}
                </button>
              );
            })}
          </div>
          <div style={{display:"flex",borderBottom:`1px solid ${SC.border}`,marginBottom:16,gap:0}}>
            {[["tasks","Tasks"],["capture","Data Capture"]].map(([id,label])=>{
              const cap=id==="capture"?captureCompleteness(activeStage,{},(engagement.stageCapture||{})):null;
              return(
                <button key={id} className={`tab${stageSubTab===id?" active":""}`} onClick={()=>setStageSubTab(id)}>
                  {label}
                  {cap&&<span className={`pill ${cap.criticalPct===100?"pill-green":"pill-amber"}`} style={{marginLeft:6,fontSize:9,padding:"1px 5px"}}>{cap.criticalDone}/{cap.critical}</span>}
                </button>
              );
            })}
          </div>
          {stageSubTab==="tasks"&&<div className="card" style={{padding:18}}><StageTaskPanel engagement={engagement} stageKey={activeStage} onChange={updTasks}/></div>}
          {stageSubTab==="capture"&&<CapturePanel stageKey={activeStage} captureData={(engagement.stageCapture||{})[activeStage]||{}} onChange={data=>updCapture(activeStage,data)} allCapture={engagement.stageCapture||{}}/>}
        </div>
      )}

      {activeTab==="gantt"&&(
        <div>
          <p style={{fontSize:12,color:SC.textMuted,marginBottom:14}}>All stages with tasks defined. Adjust dates in the Tasks tab.</p>
          <div className="card" style={{padding:18}}><GanttChart engagement={engagement}/></div>
        </div>
      )}
    </div>
  );
}

function PipelineView({engagements,onSelect,onNew}){
  const [filter,setFilter]=useState("all");
  const filtered=engagements.filter(e=>{
    if(filter==="all")return true;
    if(filter==="active")return!["go-live","csm-ongoing"].includes(e.currentStage);
    if(filter==="at-risk")return e.ragStatus!=="Green";
    return e.currentStage===filter;
  });
  const stageCounts={};STAGES.forEach(s=>{stageCounts[s.key]=engagements.filter(e=>e.currentStage===s.key).length;});
  const totalArr=engagements.reduce((s,e)=>s+(Number(e.arr)||0),0);

  return(
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:18}}>
        {[{label:"Total engagements",v:engagements.length,c:SC.purpleDim},{label:"At risk / off track",v:engagements.filter(e=>e.ragStatus!=="Green").length,c:SC.amber},
          {label:"Pipeline ARR",v:totalArr>0?`£${(totalArr/1000).toFixed(0)}k`:"—",c:SC.green},{label:"In delivery",v:engagements.filter(e=>["solution-delivery","onboarding"].includes(e.currentStage)).length,c:SC.blue}]
          .map(s=>(
            <div key={s.label} style={{background:SC.charcoalMid,border:`1px solid ${SC.border}`,borderRadius:12,padding:"14px 16px"}}>
              <p className="sc-label" style={{marginBottom:6}}>{s.label}</p>
              <p style={{fontFamily:"'Poppins',sans-serif",fontWeight:700,fontSize:24,color:s.c}}>{s.v}</p>
            </div>
          ))}
      </div>
      <div className="card" style={{marginBottom:16}}>
        <div className="card-head">
          <span style={{fontFamily:"'Poppins',sans-serif",fontWeight:600,fontSize:13}}>Pipeline by stage</span>
          <button className="btn btn-primary" style={{fontSize:12,padding:"6px 14px"}} onClick={onNew}>+ New engagement</button>
        </div>
        <div style={{display:"flex",overflow:"hidden"}}>
          {STAGES.map((s,i)=>{const count=stageCounts[s.key];const isFil=filter===s.key;
            return(<div key={s.key} onClick={()=>setFilter(isFil?"all":s.key)}
              style={{flex:1,padding:"12px 6px",textAlign:"center",cursor:"pointer",background:isFil?s.colour+"22":"transparent",borderRight:i<STAGES.length-1?`1px solid ${SC.border}`:"none",transition:".15s"}}>
              <p style={{fontSize:14,marginBottom:2}}>{s.icon}</p>
              <p style={{fontFamily:"'Poppins',sans-serif",fontWeight:700,fontSize:16,color:isFil?s.colour:count>0?SC.textPrimary:SC.textMuted}}>{count}</p>
              <p style={{fontSize:8,color:isFil?s.colour:SC.textMuted,textTransform:"uppercase",letterSpacing:".05em"}}>{s.shortLabel}</p>
            </div>);
          })}
        </div>
      </div>
      <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
        {[["all","All"],["active","Active"],["at-risk","At risk"]].map(([k,l])=>(
          <button key={k} className="btn" style={{fontSize:11,padding:"4px 10px",borderRadius:8,background:filter===k?SC.purpleTint:SC.charcoalMid,color:filter===k?SC.purpleDim:SC.textSecond,border:`1px solid ${filter===k?SC.purple+"44":SC.border}`}} onClick={()=>setFilter(k)}>{l}</button>
        ))}
      </div>
      <div className="card">
        <div style={{display:"flex",gap:10,padding:"8px 18px",borderBottom:`1px solid ${SC.border}`,background:SC.charcoalMid}}>
          <span className="sc-label" style={{flex:1}}>Customer</span>
          <span className="sc-label" style={{minWidth:100}}>Stage</span>
          <span className="sc-label" style={{minWidth:60}}>Size</span>
          <span className="sc-label" style={{minWidth:70}}>CSE</span>
          <span className="sc-label" style={{width:36,textAlign:"center"}}>RAG</span>
          <span className="sc-label" style={{minWidth:90,textAlign:"right"}}>Progress</span>
        </div>
        {filtered.length===0&&<p style={{fontSize:13,color:SC.textMuted,padding:"20px 18px",textAlign:"center"}}>No engagements yet. <span style={{color:SC.purpleDim,cursor:"pointer",textDecoration:"underline"}} onClick={onNew}>Add the first one →</span></p>}
        {filtered.map((e)=>{
          const stage=STAGES.find(s=>s.key===e.currentStage);
          const allT=STAGE_KEYS.flatMap(sk=>e.stageTasks[sk]||[]);
          const done=allT.filter(t=>t.done).length;const pct=allT.length>0?Math.round((done/allT.length)*100):0;
          const cse=personByKey(e.cse);
          const capGaps=STAGE_KEYS.filter(sk=>{const c=captureCompleteness(sk,{},(e.stageCapture||{}));return c&&c.criticalPct<100;}).length;
          return(
            <div key={e.id} className="row" onClick={()=>onSelect(e)}>
              <div style={{flex:1}}>
                <p style={{fontSize:13,fontWeight:500,color:SC.textPrimary}}>{e.customer}</p>
                {e.csId&&<p style={{fontSize:11,color:SC.textMuted}}>{e.csId}</p>}
              </div>
              <div style={{minWidth:100,display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:12}}>{stage?.icon}</span><span style={{fontSize:12,color:stage?.colour}}>{stage?.shortLabel}</span></div>
              <span style={{fontSize:12,color:SC.textMuted,minWidth:60}}>{e.tshirt}</span>
              <div style={{minWidth:70,display:"flex",alignItems:"center",gap:5}}><Avatar personKey={e.cse} size={20}/><span style={{fontSize:11,color:SC.textSecond}}>{cse.name.split(" ")[0]}</span></div>
              <div style={{width:36,textAlign:"center",fontSize:13}}>{e.ragStatus==="Green"?"🟢":e.ragStatus==="Red"?"🔴":"🟠"}</div>
              <div style={{minWidth:90,textAlign:"right"}}>
                {allT.length>0?(<div><div style={{height:4,borderRadius:99,background:SC.charcoalLow,overflow:"hidden",marginBottom:2,width:60,marginLeft:"auto"}}><div style={{height:"100%",width:`${pct}%`,background:pct===100?SC.green:SC.purple,borderRadius:99}}/></div><span style={{fontSize:10,color:SC.textMuted}}>{pct}%</span></div>):<span style={{fontSize:11,color:SC.textMuted}}>—</span>}
                {capGaps>0&&<span style={{fontSize:9,color:SC.amber,display:"block"}}>⚠ {capGaps} capture gap{capGaps!==1?"s":""}</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App(){
  const [engagements,setEngagements]=useState([]);
  const [selected,setSelected]=useState(null);
  const [creating,setCreating]=useState(false);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{loadData();},[]);
  async function loadData(){try{const r=await window.storage.get("lifecycle:engagements",true);if(r?.value)setEngagements(JSON.parse(r.value));}catch{}setLoading(false);}
  async function save(list){setEngagements(list);try{await window.storage.set("lifecycle:engagements",JSON.stringify(list),true);}catch{}}
  async function handleCreate(form){
    const tasks=buildDefaultTasks(form.currentStage,form.createdAt||todayIso());
    const newE={...form,stageTasks:{...form.stageTasks,[form.currentStage]:tasks},stageCapture:form.stageCapture||{}};
    await save([...engagements,newE]);setCreating(false);setSelected(newE);
  }
  async function handleUpdate(updated){const list=engagements.map(e=>e.id===updated.id?updated:e);await save(list);setSelected(updated);}
  async function handleDelete(id){if(!window.confirm("Delete this engagement?"))return;await save(engagements.filter(e=>e.id!==id));setSelected(null);}

  return(
    <div className="app">
      <style>{CSS}</style>
      <div className="header">
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
          <div className="sc-mark">SC</div>
          <span style={{fontSize:11,color:SC.textMuted,letterSpacing:".04em"}}>Customer Success Engineering / Customer Lifecycle</span>
          {selected&&<div style={{marginLeft:"auto"}}><button className="btn btn-danger" style={{fontSize:11,padding:"5px 10px"}} onClick={()=>handleDelete(selected.id)}>Delete</button></div>}
        </div>
        <h1 style={{fontFamily:"'Poppins',sans-serif",fontWeight:600,fontSize:20,color:SC.textPrimary}}>{selected?selected.customer:"Customer Lifecycle Manager"}</h1>
        <p style={{fontSize:12,color:SC.textMuted,marginTop:4}}>{selected?`${STAGES.find(s=>s.key===selected.currentStage)?.label} stage · ${selected.tshirt} · ${selected.region}`:"End-to-end engagement tracking · Sales to Onboarding to Delivery to CSM"}</p>
      </div>
      <div className="body">
        {loading&&<div style={{textAlign:"center",padding:"48px 0"}}><div className="thinking" style={{justifyContent:"center"}}><span/><span/><span/></div><p style={{fontSize:13,color:SC.textMuted,marginTop:12}}>Loading...</p></div>}
        {!loading&&creating&&<div><button className="btn btn-ghost" style={{fontSize:12,marginBottom:16}} onClick={()=>setCreating(false)}>← Back</button><div className="card" style={{padding:22}}><p style={{fontFamily:"'Poppins',sans-serif",fontWeight:600,fontSize:15,marginBottom:16}}>New engagement</p><EngagementForm onSave={handleCreate} onCancel={()=>setCreating(false)}/></div></div>}
        {!loading&&!creating&&!selected&&<PipelineView engagements={engagements} onSelect={e=>setSelected(e)} onNew={()=>setCreating(true)}/>}
        {!loading&&!creating&&selected&&<EngagementDetail engagement={selected} onUpdate={handleUpdate} onBack={()=>setSelected(null)}/>}
      </div>
    </div>
  );
}
