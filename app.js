const projects = {
  "product-journey": {
    title: "My Product Journey",
    meta: "Career Story · Systems → AI",
    summary: "A visual story of how implementation, operations, transactions and enterprise platforms shaped the way I build AI products today.",
    metrics: [["9+ yrs", "career arc"], ["4", "industry chapters"], ["Systems → AI", "through-line"]],
    problem: "A chronological resume shows where I worked. It does not explain how each chapter changed the way I think about products.",
    role: "The connective tissue across my career: systems thinking, transactions, platform design and intelligent automation.",
    accent: "gold"
  },
  "reservation-system": {
    title: "Reservation System — Travel & Hospitality",
    meta: "Publicis Sapient · Travel · Transaction Platform",
    summary: "Reservation and transaction workflows for a large travel platform, connecting booking journeys, checkout, payments and reliability.",
    metrics: [["$4.2M", "incremental revenue"], ["40%→24%", "checkout abandonment"], ["Payments", "& checkout"]],
    problem: "Reservation experiences break when availability, checkout, payment and operational states fall out of sync.",
    role: "Product management across transaction journeys, integrations, payment reliability and traveler experience.",
    accent: "blue"
  },
  "digital-manufacturing": {
    title: "Digital Manufacturing / IIoT",
    meta: "Capgemini · Leading FMCG · Enterprise Operations",
    summary: "Digital manufacturing and MES transformation across 50+ plants, connecting shop-floor execution with standardized enterprise operations.",
    metrics: [["50+", "plants"], ["MES", "platform"], ["IIoT", "operations"]],
    problem: "Global manufacturing needs standard processes without ignoring local plant realities, legacy systems and operational constraints.",
    role: "Implementation and transformation leadership spanning plant systems, rollout coordination, process standardization and enterprise adoption.",
    accent: "blue"
  },
  "doc-verify": {
    title: "Document Verification",
    meta: "2026 · Enterprise AI · Regulated Operations · In Production",
    summary: "AI-assisted verification that combines deterministic rules, document intelligence and human review to reduce repetitive manual QC in a regulated workflow.",
    metrics: [["75%", "less review time"], ["AI-assisted", "interpretation"], ["Human review", "exceptions"]],
    problem: "High-volume verification required people to repeatedly locate evidence before making decisions, even when many conditions could be handled more systematically.",
    role: "Product lead across discovery, workflow design, governance, human-in-the-loop controls and cross-functional execution.",
    accent: "gold"
  },
  "title-automation": {
    title: "Title Workflow Automation",
    meta: "2026 · Enterprise Automation · In Build",
    summary: "A configurable workflow platform connecting external data sources, automated retrieval, structured extraction, exception routing and human review.",
    metrics: [["$1.5M+", "projected annual savings"], ["70%", "target reduction in manual effort"], ["Human review", "exceptions"]],
    problem: "A fragmented production workflow relied on repeated search, document retrieval, data interpretation and manual handoffs.",
    role: "Product strategy, workflow architecture, integration design, automation roadmap and exception-model ownership.",
    accent: "blue"
  },
  "accounting-payments": {
    title: "Accounting & Vendor Payments",
    meta: "Financial Infrastructure · Enterprise · Shipped",
    summary: "Accounting, reconciliation and vendor-payment workflows supporting high-value enterprise financial operations.",
    metrics: [["$500M+", "annual transaction scale"], ["−30%", "reconciliation effort · realized"], ["−23%", "payment cycle · realized"]],
    problem: "High-volume disbursements created reconciliation friction, payment failures, vendor-cycle delays and revenue leakage across distributed operational workflows.",
    role: "Platform product leadership spanning accounting flows, reconciliation, payment operations, controls and measurable operational outcomes.",
    accent: "gold"
  },
  "assay": {
    title: "Assay",
    meta: "Personal Build · AI · Live Prototype",
    summary: "An AI-assisted post-execution document QC product for mortgage and regulated lending operations, built as a hands-on product portfolio project.",
    metrics: [["1–2 min", "target review"], ["AI + rules", "hybrid validation"], ["HITL", "governance"]],
    problem: "Regulated document packages are expensive to review manually, but full automation introduces accuracy and governance risks.",
    role: "Concept, product design, AI workflow, prototype, QA, governance design and deployment.",
    accent: "blue"
  },
  "payments-checkout": {
    title: "Payments & Checkout",
    meta: "Publicis Sapient · Travel payments · Shipped",
    summary: "Checkout and payment reliability improvements for a large travel platform, focused on authorization, failure reduction and transaction experience.",
    metrics: [["$4.2M", "incremental revenue · realized"], ["40%→24%", "checkout abandonment · realized"], ["Payments", "& checkout"]],
    problem: "Payment failures and transaction friction were directly affecting conversion, support load and traveler trust.",
    role: "Product management across payment flows, integrations, reliability and checkout experience.",
    accent: "blue"
  },
  "client-platform": {
    title: "Client Platform",
    meta: "B2B · Enterprise Platform · Shipped",
    summary: "A client-facing platform experience for mortgage servicing workflows, visibility and operational coordination.",
    metrics: [["60%", "self-service adoption"], ["−40%", "support inquiries"], ["B2B", "client portal"]],
    problem: "Clients needed clearer visibility into high-friction operational workflows without depending on fragmented communication.",
    role: "Product ownership across client experience, workflow visibility and platform modernization.",
    accent: "blue"
  },
  "decision-simulator": {
    title: "You're the PM — Decision Simulator",
    meta: "Interactive · Product Judgment · Prototype",
    summary: "A choose-your-own-product-adventure that forces trade-offs across accuracy, cost, automation and human review.",
    metrics: [["4 rounds", "decisions"], ["Trade-offs", "not trivia"], ["Interactive", "experience"]],
    problem: "Most PM portfolios describe decisions after the fact. This lets visitors make the decision themselves — and then compare their reasoning with mine.",
    role: "Concept, scenario design, product logic and interaction model.",
    accent: "gold"
  },
  "ai-product-copilot": {
    title: "AI Product Copilot",
    meta: "CK Labs · AI Agent · Prototype",
    summary: "A product-thinking partner designed to challenge assumptions, surface alternative hypotheses, identify risks and demand evidence — instead of simply writing PRDs.",
    metrics: [["Challenge", "assumptions"], ["Surface", "alternatives"], ["Push for", "evidence"]],
    problem: "Generic AI PM tools optimize document creation. The harder problem is improving the quality of product judgment before the document is written.",
    role: "Product concept, agent behavior, prompt architecture, interaction design and evaluation framework.",
    accent: "gold"
  },
  "if-i-were-pm": {
    title: "If I Were PM For...",
    meta: "Product Strategy Series · Editorial",
    summary: "Short, opinionated strategy cases on products I use — from ChatGPT Memory to LinkedIn Jobs and Google Maps road trips.",
    metrics: [["3–5 min", "reads"], ["Problem", "→ bet"], ["Trade-offs", "included"]],
    problem: "Resume bullets show what I have shipped. This series shows how I reason in categories and products outside my day job.",
    role: "Research, problem framing, strategy, experience concepts and success metrics.",
    accent: "gold"
  },
  "product-teardowns": {
    title: "Product Teardowns",
    meta: "Editorial · Product Design · Series",
    summary: "Deconstructing why products work: behavior, information architecture, trust, friction and product choices — starting with Netflix and financial UX.",
    metrics: [["Why", "it works"], ["UX", "mechanics"], ["PM", "lessons"]],
    problem: "Most teardowns stop at screenshots. I want to connect interaction design back to product strategy and behavioral outcomes.",
    role: "Research, analysis, storytelling and product synthesis.",
    accent: "gold"
  },
  "through-my-lens": {
    title: "Through My Lens",
    meta: "Photography · Personal",
    summary: "A visual collection of places, light, people and moments — a quieter part of ProductFlix that shows how I see the world outside product work.",
    metrics: [["Cities", "& roads"], ["Light", "& moments"], ["Stories", "without slides"]],
    problem: "Not everything interesting about a person belongs in a resume.",
    role: "Photographer, traveler and editor.",
    accent: "blue"
  },
  "passport-mode": {
    title: "Passport Mode",
    meta: "Travel · Personal",
    summary: "Trips, detours, road stories and places I would happily revisit — designed like travel episodes, not a checklist of destinations.",
    metrics: [["Roads", "over routes"], ["Detours", "welcome"], ["Stories", "first"]],
    problem: "Travel is more memorable as a story than as a list of countries.",
    role: "Traveler, planner and storyteller.",
    accent: "blue"
  },
  "game-on": {
    title: "Game On",
    meta: "Sports · Badminton · Personal",
    summary: "The competitive side of life outside product — badminton, sport and the joy of getting a little too invested in the score.",
    metrics: [["Badminton", "regularly"], ["Compete", "for fun"], ["Move", "often"]],
    problem: "A portfolio should reveal energy, not only experience.",
    role: "Player and occasional over-competitor.",
    accent: "green"
  },
  "worth-calories": {
    title: "Worth the Calories",
    meta: "Food · Personal",
    summary: "Food worth remembering — restaurants, home cooking, Indian comfort food and meals that justify the detour.",
    metrics: [["Chai", "always"], ["Indian", "vegetarian"], ["Good food", "> trends"]],
    problem: "Some decisions deserve a different prioritization framework.",
    role: "Eater, cook and enthusiastic reviewer.",
    accent: "gold"
  },
  "in-front-lens": {
    title: "In Front of the Lens",
    meta: "Style · Personal",
    summary: "Selected portraits and style moments — a small visual counterweight to all the systems diagrams and product metrics.",
    metrics: [["Style", "editorial"], ["Portraits", "selected"], ["Off clock", "fully"]],
    problem: "Professional identity is only one part of identity.",
    role: "Subject, stylist and collaborator.",
    accent: "gold"
  },
  "cross-doc": {
    title: "Cross-Document Intelligence",
    meta: "CK Labs · Experiment",
    summary: "An experiment in detecting contradictions and mismatches across multiple related lending documents rather than validating one page at a time.",
    metrics: [["Multi-doc", "reasoning"], ["Conflicts", "detected"], ["Eval", "first"]],
    problem: "Important document errors often emerge only when two otherwise-valid documents disagree.",
    role: "Experiment design and evaluation concept.",
    accent: "blue"
  },
  "productflix-search": {
    title: "ProductFlix AI Search",
    meta: "CK Labs · Idea",
    summary: "A semantic portfolio navigator that answers questions like: 'Show me Chirag's work involving AI and financial operations.'",
    metrics: [["Natural", "language"], ["Portfolio", "retrieval"], ["V2", "idea"]],
    problem: "A growing portfolio becomes difficult to browse when visitors know what they care about but not where it lives.",
    role: "Concept and planned prototype.",
    accent: "blue"
  }
};

const shelfOrderByMode = {
  hiring: ["work", "metrics", "career", "think", "build", "receipts", "life", "about"],
  ai: ["work", "think", "build", "career", "metrics", "receipts", "life", "about"],
  building: ["build", "think", "work", "career", "life", "receipts", "metrics", "about"],
  life: ["life", "work", "career", "think", "receipts", "build", "metrics", "about"],
  explore: ["work", "think", "build", "career", "metrics", "life", "receipts", "about"]
};
const modeConfig = {
  hiring: { label:"Hiring Chirag", description:"Work, impact and career — the recruiter cut.", eyebrow:"★ SENIOR PRODUCT MANAGER", title:"<span>CHIRAG</span> KOCHAR", hero:"I build AI and financial products that help teams verify mortgage documents, reconcile payments and simplify checkout.", metrics:["9+ years","Carnegie Mellon","IIM Udaipur"], primary:["▶ View Featured Work","#work"], secondary:["→ My Journey","product-journey.html"], meta:"Dallas–Fort Worth, TX", headings:{work:"Featured Work",metrics:"Impact & Scale",career:"How I Got Here",think:"How I Think",build:"Built, Not Just Managed",life:"Beyond Product"}, workOrder:["doc-verify","accounting-payments","payments-checkout","title-automation","assay","client-platform"], thinkOrder:["decision-simulator","if-i-were-pm","product-teardowns","ai-product-copilot"] },
  ai: { label:"Product × AI", description:"AI products, product judgment and how I design for trust.", eyebrow:"✦ PRODUCT × AI", title:"<span>RULES × AI</span> × HUMAN", hero:"I’m Chirag Kochar. I led a document verification product that cut review time by 75% while keeping uncertain cases with human reviewers.", metrics:["Rules-first","AI-assisted interpretation","Human-in-the-loop"], primary:["▶ Explore AI Work","#work"], secondary:["✦ Try Product Thinking","#think"], meta:"Document Intelligence • Workflow Automation • Evidence & Auditability", headings:{work:"AI Products",metrics:"Impact & Scale",career:"My Journey to AI",think:"Try My Product Thinking",build:"AI Experiments",life:"Beyond Product"}, workOrder:["doc-verify","title-automation","assay","accounting-payments","client-platform","payments-checkout"], thinkOrder:["decision-simulator","ai-product-copilot","if-i-were-pm","product-teardowns"] },
  building: { label:"Building", description:"Prototypes, experiments and ideas turned into working experiences.", eyebrow:"⌁ BUILDING", title:"<span>MAKE IT.</span> TEST IT.", hero:"Sometimes the fastest way to understand a product idea is to make something. This cut prioritizes prototypes, interactive experiments and hands-on product work.", metrics:["Concept → prototype","Interactive experiments","Build to learn"], primary:["▶ See What I Built","#build"], secondary:["i View Assay","assay.html"], meta:"Prototypes • Experiments • Side Projects • Product Judgment", headings:{work:"Professional Products",metrics:"Impact & Scale",career:"The Experience Behind the Builds",think:"Interactive Experiments",build:"Things I Built",life:"Life Outside the Lab"}, workOrder:["assay","doc-verify","title-automation","accounting-payments","client-platform","payments-checkout"], thinkOrder:["ai-product-copilot","decision-simulator","if-i-were-pm","product-teardowns"] },
  life: { label:"Life", description:"Photography, travel, sport, food and the human side.", eyebrow:"◒ LIFE", title:"<span>BEYOND</span> THE ROADMAP", hero:"Products are what I build. Travel, photography, sport, food and style are what keep the rest of the story interesting.", metrics:["Photography","Travel","Sport · Food · Style"], primary:["▶ Through My Lens","through-my-lens.html"], secondary:["i Passport Mode","passport-mode.html"], meta:"Photography • Travel • Sports • Food • Style", headings:{work:"Back to the Day Job",metrics:"Impact & Scale",career:"How I Got Here",think:"How I Think",build:"Things I Build",life:"Life, Apparently"}, workOrder:["doc-verify","accounting-payments","title-automation","assay","payments-checkout","client-platform"], thinkOrder:["product-teardowns","if-i-were-pm","decision-simulator","ai-product-copilot"] },
  explore: { label:"Just Explore", description:"The director’s cut — everything in editorial order.", eyebrow:"★ PRODUCTFLIX", title:"<span>PRODUCTS.</span> EXPERIMENTS. STORIES. LIFE.", hero:"A portfolio built like a catalog: enterprise products, AI experiments, product thinking and the life around all of it.", metrics:["Work","Think · Build","Life"], primary:["▶ Start Exploring","#work"], secondary:["✦ Product Thinking","#think"], meta:"One catalog • Multiple stories • Pick your path", headings:{work:"Featured Work",metrics:"Impact & Scale",career:"Across Industries",think:"How I Think",build:"Built, Not Just Managed",life:"Beyond Product"}, workOrder:["doc-verify","title-automation","accounting-payments","assay","payments-checkout","client-platform"], thinkOrder:["decision-simulator","ai-product-copilot","if-i-were-pm","product-teardowns"] }
};
const shelfContainer = document.getElementById("shelfContainer");
const shelfSections = [...document.querySelectorAll("[data-shelf]")];
const modeTabs = [...document.querySelectorAll(".mode-tab")];
const modeSelect = document.getElementById("modeSelect");
modeTabs.forEach(tab => modeSelect.add(new Option(tab.textContent, tab.dataset.mode)));
modeSelect.addEventListener("change", () => {
  applyMode(modeSelect.value);
  window.scrollTo({top:0});
});
const workRow = document.getElementById("workRow");
const thinkRow = document.getElementById("thinkRow");
function reorderRow(row, ids){ if(!row)return; ids.forEach(id=>{const card=row.querySelector('[data-id="'+id+'"]'); if(card)row.appendChild(card);}); }
function setShelfHeading(key,text){ const section=shelfSections.find(s=>s.dataset.shelf===key); const heading=section?.querySelector(".section-heading h2"); if(heading&&text)heading.textContent=text; }
// Personal photos are only needed for their selected hero or the Life shelf.
function loadLifeShelf() {
  document.querySelectorAll("[data-photo]").forEach(card => {
    card.style.setProperty("--life-image", 'url("' + card.dataset.photo + '")');
  });
}
if ("IntersectionObserver" in window) {
  const photos = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      loadLifeShelf();
      photos.disconnect();
    }
  }, {rootMargin:"300px"});
  photos.observe(document.getElementById("life"));
} else loadLifeShelf();

function applyMode(mode,{updateUrl=true,animate=true}={}){
  if(!modeConfig[mode])mode="hiring"; const config=modeConfig[mode]; document.body.dataset.mode=mode;
  modeSelect.value = mode;
  if (mode === "life") {
    document.querySelectorAll(".life-hero-photo img[data-src]").forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    });
    loadLifeShelf();
  }
  if (mode === "explore") {
    const tile = document.querySelector("[data-explore]");
    tile.style.setProperty("--explore-image", 'url("' + tile.dataset.explore + '")');
  }
  modeTabs.forEach(tab=>{const active=tab.dataset.mode===mode;tab.classList.toggle("is-active",active);tab.setAttribute("aria-pressed",active?"true":"false");});
  document.getElementById("activeModeLabel").textContent=config.label; document.getElementById("modeDescription").textContent=config.description;
  const icon=mode==="ai"?"✦":mode==="building"?"⌁":mode==="life"?"◒":"★"; document.getElementById("heroEyebrow").innerHTML='<span>'+icon+'</span> '+config.eyebrow.replace(/^[★✦⌁◒]\s*/,"");
  document.getElementById("hero-title").innerHTML=config.title; document.getElementById("heroDescription").textContent=config.hero;
  document.getElementById("heroMetrics").innerHTML=config.metrics.map((m,i)=>(i?"<i></i>":"")+"<span>"+m+"</span>").join("");
  const primary=document.getElementById("heroPrimary"),secondary=document.getElementById("heroSecondary"); primary.innerHTML=config.primary[0];primary.href=config.primary[1];secondary.innerHTML=config.secondary[0];secondary.href=config.secondary[1];document.getElementById("heroMeta").textContent=config.meta;
  Object.entries(config.headings).forEach(([key,text])=>setShelfHeading(key,text)); reorderRow(workRow,config.workOrder); reorderRow(thinkRow,config.thinkOrder);
  const anchor=shelfContainer.querySelector(".final-cta"); shelfOrderByMode[mode].forEach(key=>{const section=shelfSections.find(s=>s.dataset.shelf===key);if(section)shelfContainer.insertBefore(section,anchor);});
  if(animate && !matchMedia("(prefers-reduced-motion: reduce)").matches){document.getElementById("modeHero").animate([{opacity:.72},{opacity:1}],{duration:280,easing:"ease-out"});shelfSections.slice(0,4).forEach((section,i)=>section.animate([{opacity:.35,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:260+i*45,easing:"cubic-bezier(.2,.8,.2,1)"}));}
  if(updateUrl){const url=new URL(window.location.href);url.hash="";if(mode==="hiring")url.searchParams.delete("mode");else url.searchParams.set("mode",mode);history.replaceState({mode},"",url);try{localStorage.setItem("productflix-mode",mode)}catch(_){}}
}
modeTabs.forEach(tab=>tab.addEventListener("click",()=>{applyMode(tab.dataset.mode);window.scrollTo({top:0,behavior:"auto"});}));
const params=new URLSearchParams(window.location.search);
const requestedMode=params.get("mode");
// URL intent always wins. A bare homepage always starts in the Hiring cut,
// regardless of what this browser selected on a previous visit.
const initialMode=modeConfig[requestedMode]?requestedMode:"hiring";
applyMode(initialMode,{updateUrl:false,animate:false});

// Use native links on project cards. Impact figures retain a short, optional preview.
const routes = {
  "doc-verify": "doc-verify.html",
  "accounting-payments": "accounting-payments.html",
  "title-automation": "title-automation.html",
  "product-journey": "product-journey.html",
  "reservation-system": "publicis-reservation.html",
  "digital-manufacturing": "capgemini-iiot.html",
  "assay": "assay.html",
  "decision-simulator": "decision-simulator.html",
  "ai-product-copilot": "ai-product-copilot.html",
  "if-i-were-pm": "if-i-were-pm-chatgpt-memory.html",
  "product-teardowns": "netflix-teardown.html",
  "through-my-lens": "through-my-lens.html",
  "passport-mode": "passport-mode.html",
  "game-on": "game-on.html",
  "worth-calories": "worth-the-calories.html",
  "in-front-lens": "in-front-of-the-lens.html",
  "payments-checkout": "payments-checkout.html",
  "client-platform": "client-platform.html"
};
const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("mobileMenu");
function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", () => setMenu(menu.hidden));
document.addEventListener("click", event => {
  if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!menu.contains(event.target) && event.target !== menuButton) setMenu(false);
});
document.querySelectorAll("[data-expand-row]").forEach(button => {
  const row = document.getElementById(button.dataset.expandRow);
  button.setAttribute("aria-controls", row.id);
  function expand(open) {
    row.classList.toggle("expanded", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Show less ↑" : "See all (" + row.children.length + ")";
    row.scrollLeft = 0;
  }
  expand(false);
  button.addEventListener("click", () => expand(!row.classList.contains("expanded")));
});
let returnTo;
function openDialog(dialog, focusTarget) {
  returnTo = document.activeElement;
  document.querySelector("main").inert = true;
  document.querySelector(".site-header").inert = true;
  document.body.classList.add("body-locked");
  dialog.hidden = false;
  dialog.scrollTop = 0;
  focusTarget.focus();
}
function closeDialog(dialog) {
  if (dialog.hidden) return;
  dialog.hidden = true;
  document.querySelector("main").inert = false;
  document.querySelector(".site-header").inert = false;
  document.body.classList.remove("body-locked");
  returnTo?.focus({preventScroll:true});
}

const modal = document.getElementById("quickModal");
const backdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");

function openModal(id) {
  const p = projects[id];
  if (!p) return;
  document.getElementById("modalMeta").textContent = p.meta;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalSummary").textContent = p.summary;
  document.getElementById("modalProblem").textContent = p.problem;
  document.getElementById("modalRole").textContent = p.role;
  document.getElementById("modalMetrics").innerHTML = p.metrics.map(([a,b]) => `<div class="modal-metric"><strong>${a}</strong><span>${b}</span></div>`).join("");
  const hero = document.getElementById("modalHero");
  hero.style.background = p.accent === "blue"
    ? "radial-gradient(circle at 70% 40%,rgba(78,136,204,.35),transparent 32%),linear-gradient(145deg,#101921,#11151a)"
    : p.accent === "green"
    ? "radial-gradient(circle at 70% 40%,rgba(68,193,133,.30),transparent 32%),linear-gradient(145deg,#0e1a15,#11151a)"
    : "radial-gradient(circle at 70% 40%,rgba(244,176,70,.35),transparent 32%),linear-gradient(145deg,#1b1711,#111820)";
  backdrop.hidden = false;
  document.getElementById("modalSecondary").textContent = "Back to Browsing";
  document.getElementById("modalSecondary").dataset.id = id;
  document.getElementById("modalPrimary").textContent = "Read case study →";
  openDialog(modal, modalClose);
}
function closeModal() {
  closeDialog(modal);
  backdrop.hidden = true;
}
modalClose.addEventListener("click",closeModal);
backdrop.addEventListener("click",closeModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!menu.hidden) { setMenu(false); menuButton.focus(); }
    closeModal();
    closeSearch();
  }
  if (event.key === "Enter" && event.target === searchInput) {
    searchResults.querySelector("a")?.click();
    return;
  }
  if (event.key !== "Tab") return;
  const dialog = [modal,searchOverlay].find(item => !item.hidden);
  if (!dialog) return;
  const targets = [...dialog.querySelectorAll("a[href],button,input")].filter(el => el.getClientRects().length);
  const first = targets[0], last = targets[targets.length-1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});
document.querySelectorAll("[data-open]").forEach(el => el.addEventListener("click", () => openModal(el.dataset.open)));
document.getElementById("modalSecondary").addEventListener("click",closeModal);
document.getElementById("modalPrimary").addEventListener("click", () => {
  location.href = routes[document.getElementById("modalSecondary").dataset.id];
});

const searchOverlay=document.getElementById("searchOverlay");
const searchInput=document.getElementById("searchInput");
const searchResults=document.getElementById("searchResults");
function openSearch() {
  searchInput.value = "";
  renderResults("");
  openDialog(searchOverlay,searchInput);
}
function closeSearch(){closeDialog(searchOverlay);}
document.getElementById("searchButton").addEventListener("click",openSearch);
document.getElementById("searchClose").addEventListener("click",closeSearch);
document.getElementById("profileButton").addEventListener("click",()=>document.querySelector(".mode-bar").scrollIntoView({block:"center"}));
function renderResults(query){
  const q=query.toLowerCase().trim();
  const entries=Object.entries(projects).filter(([id,p])=>routes[id] && (!q||`${id} ${p.title} ${p.meta} ${p.summary}`.toLowerCase().includes(q)));
  if (q) entries.sort(([,a],[,b]) =>
    Number(b.title.toLowerCase().includes(q)) - Number(a.title.toLowerCase().includes(q))
  );
  searchResults.innerHTML=entries.length?entries.map(([id,p])=>`<a class="search-result" href="${routes[id]}"><strong>${p.title}</strong><span>${p.meta}</span></a>`).join(""):`<div class="search-empty">No product-market fit found. Try another search.</div>`;
}
searchInput.addEventListener("input",()=>renderResults(searchInput.value));
document.querySelectorAll("[data-query]").forEach(b=>b.addEventListener("click",()=>{searchInput.value=b.dataset.query;renderResults(b.dataset.query)}));

const navLinks=[...document.querySelectorAll(".nav-link")];
const observed=[...document.querySelectorAll("main section[id]")];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle("is-active",a.getAttribute("href")===`#${entry.target.id}`));}})
},{rootMargin:"-25% 0px -65% 0px",threshold:.01});
observed.forEach(s=>observer.observe(s));



// Keep external font requests off the mobile startup path.
const desktopFonts = window.matchMedia("(min-width:701px)");
function loadDesktopFonts() {
  if (!desktopFonts.matches) return;
  const template = document.getElementById("desktopFonts");
  if (template) {
    document.head.append(template.content);
    template.remove();
  }
}
loadDesktopFonts();
desktopFonts.addEventListener?.("change", loadDesktopFonts);
