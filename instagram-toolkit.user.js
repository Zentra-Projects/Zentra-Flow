// ==UserScript==
// @name         Zentra-Flow | Social Workflow Toolkit
// @namespace    https://github.com/Zentra-Projects/Zentra-Flow
// @version      0.3.0
// @description  Zentra Flow Studio — organização local e revisão de atividades da própria conta.
// @author       jarodofc
// @homepageURL  https://github.com/Zentra-Projects/Zentra-Flow
// @supportURL   https://github.com/Zentra-Projects/Zentra-Flow/issues
// @match        https://www.instagram.com/*
// @run-at       document-idle
// @noframes
// @inject-into  auto
// @grant        GM_info
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @updateURL    https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/instagram-toolkit.user.js
// @downloadURL  https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/instagram-toolkit.user.js
// ==/UserScript==

(() => {
    "use strict";
    if (location.origin !== "https://www.instagram.com" || window.top !== window.self) return;
    const VERSION="0.3.0";
    const id = "si-toolkit-launcher";
    if (document.getElementById(id)) {console.warn("[Zentra-Flow "+VERSION+"] Outro painel já está ativo. Desative scripts duplicados e recarregue.");return;}

    const icons={"brand":"<path d=\"M3 7h12l-4 4H6l-3 3h8l-4 4h10l4-4h-8l4-4h4\"/><path d=\"M18 4h3v3M3 20v-3\"/>","download":"<path d=\"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4\"/>","users":"<circle cx=\"9\" cy=\"7\" r=\"3\"/><path d=\"M3 20v-3a6 6 0 0 1 12 0v3m2-9h5\"/>","post":"<path d=\"M20 15a3 3 0 0 1-3 3H9l-5 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z\"/><path d=\"M8 8h8M8 12h5\"/>","story":"<circle cx=\"12\" cy=\"12\" r=\"9\" stroke-dasharray=\"4 3\"/><path d=\"m10 8 6 4-6 4z\"/>","close":"<path d=\"m6 6 12 12M6 18 18 6\"/>","admin":"<path d=\"M4 5h16M4 12h16M4 19h16\"/><circle cx=\"9\" cy=\"5\" r=\"2\" fill=\"#101522\"/><circle cx=\"15\" cy=\"12\" r=\"2\" fill=\"#101522\"/><circle cx=\"8\" cy=\"19\" r=\"2\" fill=\"#101522\"/>","trash":"<path d=\"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6\"/>","scan":"<path d=\"M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","arrow":"<path d=\"M5 12h14m-6-6 6 6-6 6\"/>"};
    function glyph(name){const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");for(const [k,v] of Object.entries({viewBox:"0 0 24 24",width:"24",height:"24",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}))svg.setAttribute(k,v);const parsed=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+icons[name]+'</svg>',"image/svg+xml");for(const node of parsed.documentElement.children)svg.append(document.importNode(node,true));return svg;}

    const DESIGN_CSS = `
      :host{color-scheme:dark;--zf-bg:#0C111C;--zf-surface:#141C2B;--zf-panel:#1B2639;--zf-ink:#F0F4FC;--zf-muted:#A9B7CC;--zf-line:#94A9D130;--zf-accent:#A3B8FF;--zf-flow:#64DFC8;--zf-gradient:linear-gradient(125deg,#8B5CF6,#4D7BFE 55%,#64DFC8);font:14px/1.5 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
      *{box-sizing:border-box}section{color:var(--zf-ink);font:inherit;background:radial-gradient(ellipse at 100% 0,#5577c51c,transparent 45%),var(--zf-bg);border:1px solid var(--zf-line);border-radius:28px;box-shadow:0 24px 75px #0009,inset 0 1px 0 #ffffff12;padding:20px;scrollbar-width:thin;scrollbar-color:#5b7099 #111827;backdrop-filter:blur(30px) saturate(1.2)}
      h2,h3{color:var(--zf-ink);letter-spacing:-.025em}h2{font-size:20px}h3{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--zf-muted)}p,small{color:var(--zf-muted);line-height:1.55}button,a,input,textarea{font:inherit}button,a{color:var(--zf-ink);border:1px solid var(--zf-line);border-radius:14px;background:var(--zf-panel)}button{min-height:40px;cursor:pointer;transition:background .16s,border-color .16s,transform .16s}button:hover{background:#263650;border-color:#a3b8ff75}button:active{transform:translateY(1px)}button:disabled{opacity:.45;cursor:not-allowed}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid var(--zf-flow);outline-offset:3px}button.primary{background:#A3B8FF;color:#101727;border-color:transparent;font-weight:700}input[type=search],textarea{background:#0C111C;color:var(--zf-ink);border:1px solid var(--zf-line);border-radius:14px}input[type=checkbox],progress{accent-color:var(--zf-flow)}.list{border-color:var(--zf-line);border-radius:16px}label{border-color:var(--zf-line)}pre{background:#080D16;color:var(--zf-muted);border:1px solid var(--zf-line);border-radius:16px;padding:12px;white-space:pre-wrap;overflow-wrap:anywhere}a{color:var(--zf-accent)}[hidden]{display:none!important}
      @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
      @media(max-width:480px){section{padding:15px;border-radius:22px;max-height:70dvh}button{min-height:44px}}
    `;
    function applyDesign(shadow){
      const style=document.createElement("style");style.textContent=DESIGN_CSS;shadow.append(style);
    }

    const host=document.createElement("div");host.id=id;host.dataset.zfVersion=VERSION;host.style.cssText="position:fixed;right:18px;bottom:24px;z-index:2147483646;";
    const root=host.attachShadow({mode:"open"});
    const css=document.createElement("style");
    css.textContent=`
    *{box-sizing:border-box}:host{color-scheme:dark;--ink:#f5f3ff;--muted:#b8c0de;--line:#a5b4fc38;--accent:#a5b4fc;--gradient:linear-gradient(115deg,#3b82f6,#8b5cf6,#ec4899);font:14px system-ui,sans-serif}
    button{font:600 14px system-ui;color:var(--ink);background:#252a40;border:1px solid var(--line);border-radius:16px;padding:12px;cursor:pointer;text-align:left;transition:background .18s,transform .18s,border-color .18s}button:hover{background:#353b59;border-color:#a5b4fc80}button:active{transform:scale(.97)}button:focus-visible{outline:2px solid #a5b4fc;outline-offset:3px}button:disabled{opacity:.5;cursor:default}
    #toggle{display:flex;align-items:center;gap:10px;border-radius:40px;background:#10131fef;backdrop-filter:blur(24px);box-shadow:0 8px 36px #0008;min-height:48px;margin-left:auto;padding:9px 16px;max-width:calc(100vw - 36px)}
    #toggle svg{color:var(--accent)}#toggle[data-busy=true] .dot{background:#a5b4fc;animation:pulse 1s infinite alternate}.dot{width:7px;height:7px;border-radius:50%;background:#91e6bc;flex:none}.island-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:200px}
    section{width:min(400px,calc(100vw - 36px));max-height:75vh;overflow:auto;background:radial-gradient(ellipse at top left,#312e814d,transparent 55%),#161b26ed;color:var(--ink);backdrop-filter:blur(26px) saturate(1.35);border:1px solid var(--line);border-radius:28px;padding:20px;margin-bottom:10px;box-shadow:0 20px 64px #0008,inset 0 1px 0 #ffffff18;animation:arrive .22s ease-out}
    header{display:flex;align-items:center;gap:12px}.mark{display:grid;place-items:center;width:48px;height:48px;background:var(--gradient);border-radius:16px;color:white;flex:none}.heading{flex:1;min-width:0}h2{font-size:20px;margin:0;letter-spacing:-.5px}small,p{color:var(--muted);line-height:1.5}small{font-size:11px}.close{padding:8px;display:grid;place-items:center;border-radius:50%;background:transparent}
    .session{background:#a5b4fc12;border:1px solid var(--line);border-radius:16px;padding:12px;margin:18px 0;color:#dce1ff}.eyebrow{font-size:10px;text-transform:uppercase;letter-spacing:.14em;color:var(--muted);margin:14px 0 8px}
    nav{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tile{display:flex;align-items:flex-start;flex-direction:column;gap:8px;min-height:112px;background:linear-gradient(145deg,#323657aa,#202539bd);box-shadow:inset 0 1px 0 #ffffff10}.tile svg{color:var(--accent);width:25px;height:25px}.tile small{font-weight:400}
    pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:150px;overflow:auto;background:#0b0d14a0;border-radius:14px;padding:12px;font:12px system-ui;color:var(--muted);margin:0}footer{display:flex;justify-content:space-between;margin-top:14px;font-size:11px;color:var(--muted)}[hidden]{display:none!important}
    @keyframes arrive{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}@keyframes pulse{to{opacity:.35}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
    `;
    root.append(css);applyDesign(root);
    const shellStyle=document.createElement('style');shellStyle.textContent=`#zf-panel{width:min(440px,calc(100vw - 36px));padding:20px}#toggle{border:1px solid #94A9D144;background:#0C111CF2;border-radius:999px;box-shadow:0 10px 45px #0008;min-height:50px}#toggle svg{color:#64DFC8}.mark{background:var(--zf-gradient);color:#0C111C;width:52px;height:52px;box-shadow:0 8px 20px #4D7BFE30;border-radius:19px}.heading h2{font-size:23px;letter-spacing:-.04em}.heading small{font-size:10px;letter-spacing:.14em}.session{background:#141C2B;border-color:var(--zf-line);color:var(--zf-muted);padding:13px;border-radius:18px}.eyebrow{color:var(--zf-muted);letter-spacing:.14em;font-weight:700}.tile{min-height:90px;background:#141C2B;border-color:var(--zf-line);position:relative;padding:14px;gap:7px;border-radius:20px}.tile svg{color:var(--zf-accent);width:23px;height:23px}.tile span{font-size:14px;font-weight:700}.tile small{font-size:11px;line-height:1.35}.tile[data-feature=admin]{grid-column:1/-1;min-height:65px;flex-direction:row;align-items:center;background:linear-gradient(120deg,#223350,#18243A)}.tile[data-feature=admin] svg{color:var(--zf-flow)}.tile[data-feature=admin] small{margin-left:auto;text-align:right;max-width:120px}nav{gap:9px}footer{color:var(--zf-muted)}@media(max-width:380px){.tile{min-height:100px;padding:11px}.tile[data-feature=admin] small{display:none}}`;root.append(shellStyle);
    const make=(tag,label,parent)=>{const el=document.createElement(tag);el.textContent=label;parent.append(el);return el;};
    const panel=make("section","",root);panel.id="zf-panel";panel.hidden=true;panel.setAttribute("aria-label","Zentra-Flow");
    const header=make("header","",panel),mark=make("div","",header);mark.className="mark";mark.append(glyph("brand"));
    const heading=make("div","",header);heading.className="heading";make("h2","Zentra Flow",heading);make("small","STUDIO / SOCIAL WORKSPACE",heading);
    const close=make("button","",header);close.className="close";close.setAttribute("aria-label","Fechar painel");close.append(glyph("close"));
    const sessionInfo=make("div","Controle local · Ações manuais",panel);sessionInfo.className="session";
    make("div","FERRAMENTAS",panel).className="eyebrow";const nav=make("nav","",panel);make("div","ATIVIDADE",panel).className="eyebrow";
    const status=make("pre","Pronto.",panel);status.setAttribute("role","log");status.setAttribute("aria-live","polite");
    const footer=make("footer","",panel);make("span","ZENTRA PROJECTS",footer);make("span","v"+VERSION,footer);
    const toggle=make("button","",root);toggle.id="toggle";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls",panel.id);
    toggle.append(glyph("brand"));const island=make("span","Zentra-Flow · "+VERSION,toggle);island.className="island-label";make("span","",toggle).className="dot";
    function show(open){panel.hidden=!open;toggle.setAttribute("aria-expanded",String(open));if(open){try{sessionInfo.textContent=cacheDescription(loadFollowers());}catch(e){sessionInfo.textContent=e.message;}}}toggle.onclick=()=>show(panel.hidden);close.onclick=()=>{show(false);toggle.focus();};
    let busy=false;const buttons=[];let logs=[];
    function log(...args){logs.push(args.map(v=>String(v)).join(" "));logs=logs.slice(-30);status.textContent=logs.join("\n");status.scrollTop=status.scrollHeight;}
    const logger={log,info:log,error:log,clear:()=>{logs=[];status.textContent="";},table:rows=>log(rows.slice(0,100).map(row=>"@"+row.usuario).join("\n")+(rows.length>100?"\n… "+(rows.length-100)+" perfis adicionais":""))};
    async function run(task,label){if(busy)return;busy=true;show(true);toggle.dataset.busy="true";island.textContent=label;buttons.forEach(b=>b.disabled=true);logger.clear();log("Iniciando...");try{await task();}catch(error){log("Operação interrompida:",error.message);}finally{busy=false;toggle.dataset.busy="false";island.textContent="Zentra-Flow · "+VERSION;buttons.forEach(b=>b.disabled=false);try{sessionInfo.textContent=cacheDescription(loadFollowers());}catch(e){sessionInfo.textContent=e.message;}}}
    function add(icon,title,description,action){const btn=make("button","",nav);btn.className="tile";btn.dataset.feature=icon;btn.append(glyph(icon));make("span",title,btn);make("small",description,btn);buttons.push(btn);btn.onclick=()=>{try{action();}catch(e){show(true);log("Operação interrompida:",e.message);}};}
    add("admin","Central de controle","Diagnóstico e dados",()=>{show(false);openAdmin();});
    add("download","Sincronizar seguidores","Armazenamento local",()=>run(exportFollowers,"Exportando…"));
    add("trash","Limpar dados","Apagar lista local desta conta",()=>run(clearFollowers,"Limpando…"));
    add("users","Não seguidores","Comparar listas localmente",()=>{show(false);unfollowNonFollowers();});
    add("scan","Follow · Revisão","Abrir perfis visíveis individualmente",()=>{show(false);openVisibleProfiles();});
    add("post","Comentários","Rascunhos e revisão",()=>{show(false);openMentions(false);});
    add("story","Stories","Seleção e revisão",()=>{show(false);openMentions(true);});
    host.addEventListener("keydown",e=>{if(e.key==="Escape"){show(false);toggle.focus();}});document.body.append(host);
    if(typeof GM_registerMenuCommand==="function"){GM_registerMenuCommand("Abrir Zentra-Flow "+VERSION,()=>show(true));GM_registerMenuCommand("Administração Zentra-Flow",()=>openAdmin());}


    // Per-account, extension-managed storage. No session credentials are persisted.
    function readCookie(name){const prefix=name+"=";return document.cookie.split(";").map(c=>c.trim()).find(c=>c.startsWith(prefix))?.slice(prefix.length);}
    function followerAccount(){
        const id=readCookie("ds_user_id");
        if(!/^\d+$/.test(id||""))throw Error("Entre na sua conta do Instagram.");
        return id;
    }
    function followerKey(account){return "zentra-flow:followers:v1:"+account;}
    function normalizeFollowers(names){
        if(!Array.isArray(names)||names.some(n=>typeof n!=="string"||!/^[a-z0-9._]{1,30}$/.test(n)))throw Error("Lista de seguidores inválida.");
        return [...new Set(names)].sort();
    }
    function loadFollowers(account=followerAccount()){
        if(followerAccount()!==account)throw Error("A conta foi alterada. Reabra o painel.");
        if(typeof GM_getValue!=="function")throw Error("Armazenamento do Violentmonkey indisponível. Atualize o script e aceite as permissões.");
        const data=GM_getValue(followerKey(account),null);
        if(data===null)return null;
        if(!data||typeof data!=="object"||data.version!==1||!Number.isFinite(data.savedAt))throw Error("Cache inválido. Atualize a lista.");
        return {names:normalizeFollowers(data.names),savedAt:data.savedAt};
    }
    function saveFollowers(names,account=followerAccount()){
        if(followerAccount()!==account)throw Error("A conta foi alterada durante a operação.");
        const data={version:1,savedAt:Date.now(),names:normalizeFollowers(names)};
        GM_setValue(followerKey(account),data);
        const check=loadFollowers(account);
        if(!check||check.savedAt!==data.savedAt||check.names.length!==data.names.length||check.names.some((n,i)=>n!==data.names[i]))throw Error("Não foi possível verificar a gravação local.");
        return check;
    }
    function cacheDescription(data){
        return data?data.names.length+" seguidores salvos · "+new Date(data.savedAt).toLocaleString("pt-BR"):"Nenhuma lista local. Use Exportar no painel principal.";
    }
    function clearFollowers(){
        const account=followerAccount();
        if(!confirm("Apagar a lista local de seguidores desta conta?"))return;
        GM_deleteValue(followerKey(account));
        if(loadFollowers(account)!==null)throw Error("Não foi possível apagar a lista local.");
        document.getElementById("si-mention-picker")?.remove();
        document.getElementById("zf-review-panel")?.remove();
        log("Lista local apagada.");
    }


    function inspectInstallation(){
        let account=false, cache=null, issue="";
        try{followerAccount();account=true;cache=loadFollowers();}catch(e){issue=e.message;}
        const manager=typeof GM_info==="object"?GM_info:null;
        return {version:VERSION, metadataVersion:manager?.script?.version||"Indisponível", manager:manager?.scriptHandler||"Gerenciador de userscripts",
            storage:typeof GM_getValue==="function"&&typeof GM_setValue==="function"&&typeof GM_deleteValue==="function",
            account, savedCount:cache?.names.length??null, savedAt:cache?.savedAt??null, busy,
            panels:document.querySelectorAll("#si-toolkit-launcher").length, issue};
    }
    function openAdmin(){
        document.getElementById("zf-admin")?.remove();
        const admin=document.createElement("div");admin.id="zf-admin";admin.style.cssText="position:fixed;right:18px;bottom:82px;z-index:2147483647";
        const shadow=admin.attachShadow({mode:"open"}),style=document.createElement("style");
        style.textContent="*{box-sizing:border-box}section{width:min(430px,calc(100vw - 36px));max-height:75vh;overflow:auto;background:#161b26f5;backdrop-filter:blur(24px);color:#f5f3ff;border:1px solid #a5b4fc55;border-radius:24px;padding:18px;font:14px system-ui}h2{font-size:19px;margin:0}h3{font-size:13px;color:#c5baff;text-transform:uppercase;letter-spacing:.08em}header,.actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}header{justify-content:space-between}button,a{font:inherit;color:white;background:#292f49;border:1px solid #a5b4fc55;border-radius:12px;padding:9px 12px;cursor:pointer}button:disabled{opacity:.45}a{display:inline-block;text-decoration:none}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#0b0d14;padding:12px;border-radius:12px;font:12px system-ui}p{line-height:1.5;color:#c5cbe0}button:focus-visible,a:focus-visible{outline:2px solid #a5b4fc}";
        shadow.append(style);applyDesign(shadow);
        const view=document.createElement("section");view.setAttribute("aria-label","Administração Zentra-Flow");shadow.append(view);
        const make=(tag,value,parent=view)=>{const e=document.createElement(tag);e.textContent=value;parent.append(e);return e;};
        const header=make("header","");make("h2","Central de controle · "+VERSION,header);
        make("button","Fechar",header).onclick=()=>admin.remove();
        make("h3","Diagnóstico da instalação");
        const report=make("pre","");report.setAttribute("role","status");
        const message=make("p","");message.setAttribute("role","status");
        function refresh(){
            const d=inspectInstallation();
            report.textContent=["Versão em execução: "+d.version,"Versão dos metadados: "+d.metadataVersion,"Gerenciador: "+d.manager,"Armazenamento: "+(d.storage?"Disponível":"Indisponível"),"Sessão da conta: "+(d.account?"Encontrada":"Não encontrada"),"Seguidores salvos: "+(d.savedCount??"Sem lista"),"Última gravação: "+(d.savedAt?new Date(d.savedAt).toLocaleString("pt-BR"):"—"),"Painéis ativos nesta página: "+d.panels,"Operação: "+(d.busy?"Em andamento":"Livre"),d.issue?"Aviso: "+d.issue:""].filter(Boolean).join("\n");
            return d;
        }
        const actions=make("div","");actions.className="actions";
        make("button","Atualizar diagnóstico",actions).onclick=refresh;
        make("button","Copiar diagnóstico",actions).onclick=async()=>{refresh();try{await navigator.clipboard.writeText(report.textContent);message.textContent="Diagnóstico copiado, sem nomes de seguidores ou tokens.";}catch{message.textContent="Não foi possível copiar; selecione o relatório manualmente.";}};
        const update=make("a","Instalação oficial",actions);update.href="https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/main/instagram-toolkit.user.js";update.target="_blank";update.rel="noopener noreferrer";
        make("p","O número de painéis não informa quantos scripts estão instalados. Confira duplicatas no gerenciador. Não exclua o script antigo antes de verificar os dados locais.");
        make("h3","Dados locais");
        const dataActions=make("div","");dataActions.className="actions";
        const refreshData=make("button","Atualizar seguidores",dataActions);
        refreshData.onclick=async()=>{if(busy){message.textContent="Já existe uma operação em andamento.";return;}refreshData.disabled=true;try{await run(exportFollowers,"Exportando…");refresh();activity.textContent=logs.join("\n")||"Nenhuma atividade.";message.textContent="Confira o resultado no log de atividade.";}finally{refreshData.disabled=false;}};
        make("button","Limpar dados da conta",dataActions).onclick=()=>{if(busy){message.textContent="Aguarde a operação atual.";return;}try{clearFollowers();refresh();message.textContent="Confira a situação no diagnóstico.";}catch(e){message.textContent=e.message;}};
        make("h3","Ferramentas");
        const modules=make("div","");modules.className="actions";
        for(const [label,action] of [["Comentários",()=>openMentions(false)],["Stories",()=>openMentions(true)],["Não seguidores",unfollowNonFollowers],["Follow · Revisão",openVisibleProfiles]]){
            make("button",label,modules).onclick=()=>{if(busy){message.textContent="Operação em andamento.";return;}try{action();admin.remove();}catch(e){message.textContent=e.message;}};
        }
        make("h3","Atividade");
        const activity=make("pre",logs.join("\n")||"Nenhuma atividade nesta sessão.");
        make("button","Limpar log").onclick=()=>{logger.clear();activity.textContent="Log local limpo.";};
        document.body.append(admin);refresh();
    }

    function exportFollowers({fromComments=false}={}) {
        const console = logger;
// SCRIPTS-INSTAGRAM — Exportar seguidores para followers_1.json
// Execute no console de www.instagram.com, na sua própria conta.
// Somente leitura. Nenhuma publicação ou alteração de seguidores.
return (async () => {
    "use strict";
    if (location.origin !== "https://www.instagram.com")
        return console.error("Abra https://www.instagram.com/ e entre na sua conta.");
    const id = followerAccount();
    const csrf = readCookie("csrftoken");
    if (!csrf) throw Error("Sessão não encontrada. Entre no Instagram e recarregue a página.");
    if (typeof GM_setValue!=="function"||typeof GM_getValue!=="function")throw Error("Aceite as permissões de armazenamento do Violentmonkey.");
    if (!fromComments && !confirm("Atualizar a lista local de seguidores da sua conta no Violentmonkey?")) return null;

    const seguidores = new Set();
    const cursores = new Set();
    let cursor = "";
    let claim = sessionStorage.getItem("www-claim-v2") || "0";
    try {
        do {
            const url = new URL("/api/v1/friendships/" + id + "/followers/", location.origin);
            url.searchParams.set("count", "50");
            url.searchParams.set("search_surface", "follow_list_page");
            if (cursor) url.searchParams.set("max_id", cursor);
            const response = await fetch(url, {
                method: "GET",
                credentials: "same-origin",
                redirect: "error",
                headers: {
                    "X-CSRFToken": csrf,
                    "X-IG-App-ID": "936619743392459",
                    "X-ASBD-ID": "359341",
                    "X-IG-WWW-Claim": claim,
                    "X-Requested-With": "XMLHttpRequest"
                }
            });
            if (!response.ok) throw new Error("HTTP " + response.status);
            claim = response.headers.get("x-ig-set-www-claim") || claim;
            const data = JSON.parse((await response.text()).replace(/^for \(;;\);/, ""));
            if (data.status !== "ok" || data.spam || data.error || data.errors ||
                /feedback_required|checkpoint|action_blocked|rate limit|try again later/i
                    .test(JSON.stringify(data.message || "")) ||
                !Array.isArray(data.users))
                throw new Error("RESPOSTA INVÁLIDA OU RESTRIÇÃO DO INSTAGRAM.");

            for (const user of data.users) {
                const nome = String(user.username || "").trim().toLowerCase();
                if (!/^[a-z0-9._]{1,30}$/.test(nome))
                    throw new Error("REGISTRO DE SEGUIDOR INVÁLIDO.");
                seguidores.add(nome);
            }
            const next = data.next_max_id;
            if (next != null && typeof next !== "string" && typeof next !== "number")
                throw new Error("CURSOR INVÁLIDO.");
            cursor = next ? String(next) : "";
            if (((data.has_more === true || data.more_available === true) && !cursor) ||
                (cursor && (cursores.has(cursor) || !data.users.length)))
                throw new Error("PAGINAÇÃO INCOMPLETA.");
            console.info("SEGUIDORES IDENTIFICADOS: " + seguidores.size);
            if (cursor) {
                cursores.add(cursor);
                await new Promise(resolve => setTimeout(resolve, 1500));
            }
        } while (cursor);
        if (followerAccount() !== id) throw new Error("A CONTA FOI ALTERADA DURANTE A EXPORTAÇÃO.");

        const stored=saveFollowers([...seguidores],id);
        if(!fromComments)document.getElementById("si-mention-picker")?.remove();
        console.info("LISTA SALVA LOCALMENTE: "+cacheDescription(stored)+". Confira a quantidade com seu perfil.");
        sessionInfo.textContent=cacheDescription(stored);
        return stored;
    } catch (error) {
        throw Error("Exportação interrompida: "+error.message);
    }
})();

    }
    function unfollowNonFollowers(){
        const account=followerAccount();
        const data=loadFollowers(account);
        if(!data)throw Error("Exporte seus seguidores antes de comparar.");
        const old=document.getElementById("zf-review-panel");if(old)old.remove();
        const host=document.createElement("div");host.id="zf-review-panel";host.style.cssText="position:fixed;right:18px;bottom:82px;z-index:2147483647";
        const shadow=host.attachShadow({mode:"open"}),style=document.createElement("style");
        style.textContent="section{width:min(380px,calc(100vw - 36px));max-height:65vh;overflow:auto;box-sizing:border-box;background:#161b26;color:#f5f3ff;border:1px solid #a5b4fc55;border-radius:24px;padding:18px;font:14px system-ui}button{padding:9px 12px;border-radius:12px;border:1px solid #a5b4fc55;background:#292f49;color:white;cursor:pointer}input{max-width:100%;margin:12px 0}a{color:#c5baff;display:block;padding:6px 0;overflow-wrap:anywhere}p{line-height:1.4}";
        shadow.append(style);applyDesign(shadow);
        const panel=document.createElement("section");shadow.append(panel);
        const make=(tag,value)=>{const node=document.createElement(tag);node.textContent=value;panel.append(node);return node;};
        make("h2","Comparar listas");make("p","Importe o arquivo following.json da exportação oficial de sua própria conta para comparar com a lista local. Resultado informativo; nenhuma conta será seguida ou removida pelo script.");
        make("p",cacheDescription(data));
        const close=make("button","Fechar");close.onclick=()=>host.remove();
        const input=make("input","");input.type="file";input.accept=".json,application/json";
        const status=make("p","Aguardando arquivo.");status.setAttribute("role","status");
        const results=make("div","");
        input.onchange=async()=>{results.replaceChildren();try{if(followerAccount()!==account)throw Error("A conta mudou. Reabra o painel.");const file=input.files[0];if(!file)return;const payload=JSON.parse(await file.text());const rows=Array.isArray(payload)?payload:payload?.relationships_following;if(!Array.isArray(rows))throw Error("Estrutura following.json inválida.");const names=new Set();for(const row of rows){for(const item of Array.isArray(row?.string_list_data)?row.string_list_data:[]){const n=String(item?.value||row?.title||"").trim().toLowerCase();if(/^[a-z0-9._]{1,30}$/.test(n))names.add(n);}}if(followerAccount()!==account)throw Error("A conta mudou. Reabra o painel.");const followers=new Set(data.names),diff=[...names].filter(n=>!followers.has(n)).sort();status.textContent=names.size+" perfis importados; "+diff.length+" ausentes da lista local. Verifique a atualidade dos dados.";for(const n of diff){const link=document.createElement("a");link.href="https://www.instagram.com/"+n+"/";link.target="_blank";link.rel="noopener noreferrer";link.textContent="@"+n;results.append(link);}}catch(e){status.textContent=e.message;}};document.body.append(host);
    }
    
    function visibleProfileName(href){
        try{const url=new URL(href,location.origin);if(url.origin!==location.origin)return null;
        const match=url.pathname.match(/^\/([a-z0-9._]{1,30})\/?$/i);
        if(!match||/^(accounts|explore|direct|reels?|stories|p|tv|about|privacy|terms|developer|legal|challenge|web|api|emails|notifications|settings|search)$/i.test(match[1]))return null;
        return match[1].toLowerCase();}catch{return null;}
    }
    function openVisibleProfiles(){
        const account=followerAccount();
        document.getElementById("zf-visible-profiles")?.remove();
        const names=new Set();
        for(const link of document.querySelectorAll("a[href]")){
            const rect=link.getBoundingClientRect(),css=getComputedStyle(link);
            if(rect.width<=0||rect.height<=0||rect.bottom<=0||rect.right<=0||rect.top>=innerHeight||rect.left>=innerWidth||css.visibility==="hidden"||css.display==="none")continue;
            const n=visibleProfileName(link.getAttribute("href"));if(n)names.add(n);
        }
        const host=document.createElement("div");host.id="zf-visible-profiles";host.style.cssText="position:fixed;right:18px;bottom:82px;z-index:2147483647";
        const shadow=host.attachShadow({mode:"open"}),style=document.createElement("style");
        style.textContent="section{box-sizing:border-box;width:min(380px,calc(100vw - 36px));max-height:65vh;overflow:auto;background:#161b26f5;backdrop-filter:blur(24px);color:#f5f3ff;border:1px solid #a5b4fc55;border-radius:24px;padding:18px;font:14px system-ui}button,a{font:inherit;color:white;background:#292f49;border:1px solid #a5b4fc55;border-radius:12px;padding:9px 12px;cursor:pointer}a{display:block;margin:6px 0;overflow-wrap:anywhere;text-decoration:none}p{line-height:1.5}h2{font-size:18px}button{margin-right:8px}";
        shadow.append(style);applyDesign(shadow);const panel=document.createElement("section");shadow.append(panel);
        const make=(tag,value)=>{const e=document.createElement(tag);e.textContent=value;panel.append(e);return e;};
        make("h2","Follow · Revisão");make("p",names.size+" possíveis perfis com links visíveis. Abra um perfil individualmente e decida se deseja segui-lo. Não são verificadas relações de follow.");
        make("button","Fechar").onclick=()=>host.remove();
        make("button","Atualizar visão").onclick=()=>{if(followerAccount()!==account){host.remove();return;}openVisibleProfiles();};
        for(const name of [...names].sort()){const a=make("a","@"+name);a.href="https://www.instagram.com/"+name+"/";a.target="_blank";a.rel="noopener noreferrer";a.onclick=e=>{try{if(followerAccount()!==account){e.preventDefault();host.remove();}}catch{e.preventDefault();host.remove();}};}
        if(!names.size)make("p","Nenhum link de perfil visível. Abra uma lista de perfis e atualize.");
        document.body.append(host);
    }
    function commentEditor(node){
        if(!node||typeof node.closest!=="function")return null;
        const field=node.closest('textarea,[contenteditable="true"],[contenteditable="plaintext-only"]');
        if(!field||field.getRootNode()!==document||!field.isConnected)return null;
        if(field.disabled||field.readOnly||field.getAttribute("aria-disabled")==="true")return null;
        const hint=[field.getAttribute("aria-label"),field.getAttribute("placeholder"),field.getAttribute("data-placeholder"),field.getAttribute("aria-placeholder"),field.closest("form")?.getAttribute("aria-label")].filter(Boolean).join(" ");
        if(!/coment|comment/i.test(hint))return null;
        return field;
    }
    function insertReviewedDraft(field,text){
        if(!field||commentEditor(field)!==field)throw Error("Selecione uma caixa de comentário editável.");
        if(!text.trim())throw Error("Rascunho vazio.");
        const textarea=field.tagName==="TEXTAREA";
        const getText=()=>textarea?field.value:field.textContent||"";
        if(getText().trim())throw Error("O campo já contém texto. Revise e limpe manualmente antes de inserir.");
        field.focus();
        if(textarea){
            const setter=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value")?.set;
            if(!setter)throw Error("Editor incompatível. Use Copiar rascunho.");
            setter.call(field,text);
            field.dispatchEvent(new Event("input",{bubbles:true,composed:true}));
        }else{
            const selection=document.getSelection();
            if(!selection)throw Error("Editor incompatível. Use Copiar rascunho.");
            const range=document.createRange();range.selectNodeContents(field);
            selection.removeAllRanges();selection.addRange(range);
            if(typeof document.execCommand!=="function"||!document.execCommand("insertText",false,text))throw Error("O editor não aceitou a inserção. Use Copiar rascunho.");
        }
        if(getText()!==text)throw Error("O editor não confirmou o texto. Revise ou use Copiar rascunho.");
    }

    function openCommentDrafts(){
"use strict";
const id="si-mention-picker", existing=document.getElementById(id);
const account=followerAccount();
if(existing){if(existing.dataset.mode==="comments"&&existing.dataset.account===account){existing.shadowRoot?.querySelector("[data-reopen]")?.click();return;}existing.remove();}
const host=document.createElement("div");host.id=id;host.dataset.mode="comments";host.dataset.account=account;host.style.cssText="position:fixed;right:18px;bottom:82px;z-index:2147483647;max-width:calc(100vw - 36px)";
const shadow=host.attachShadow({mode:"open"}),style=document.createElement("style");
style.textContent="*{box-sizing:border-box}section{width:min(420px,calc(100vw - 36px));max-height:72vh;overflow:auto;background:#161b26f5;backdrop-filter:blur(24px);color:#f5f3ff;font:14px system-ui;padding:18px;border:1px solid #a5b4fc55;border-radius:24px;box-shadow:0 16px 48px #0008}header,.actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between}h2{font-size:18px;margin:0}p{color:#c5cbe0;line-height:1.4}button,input,textarea{font:inherit}button{color:white;background:#292f49;border:1px solid #a5b4fc55;border-radius:12px;padding:9px 12px;cursor:pointer}button:disabled{opacity:.45;cursor:default}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #a5b4fc;outline-offset:2px}.primary{background:#633bc0}input[type=search],textarea{width:100%;padding:10px;border-radius:12px;border:1px solid #a5b4fc55;background:#202539;color:white}input[type=file]{max-width:100%;margin:8px 0}.list{max-height:24vh;overflow:auto;margin:10px 0;border:1px solid #a5b4fc33;border-radius:12px}label{display:flex;gap:10px;align-items:center;padding:9px 12px;border-bottom:1px solid #a5b4fc22}input[type=checkbox],progress{accent-color:#a5b4fc}progress{width:100%}textarea{min-height:80px;resize:vertical}.actions{margin:8px 0}[hidden]{display:none!important}";
shadow.append(style);applyDesign(shadow);
const make=(tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};
const panel=make("section","",shadow);panel.setAttribute("aria-label","Zentra-Flow comentários");
const header=make("header","",panel);make("h2","Zentra-Flow · Comentários",header);
const min=make("button","Recolher",header),close=make("button","Fechar",header);
const reopen=make("button","Zentra-Flow · Rascunhos",shadow);reopen.dataset.reopen="true";reopen.hidden=true;
min.onclick=()=>{panel.hidden=true;reopen.hidden=false;};
reopen.onclick=()=>{panel.hidden=false;reopen.hidden=true;};
make("p","Os seguidores salvos nesta conta são carregados automaticamente. Escolha os perfis pertinentes ao comentário.",panel);
const refresh=make("button","Exportar seguidores",panel);refresh.hidden=true;
const status=make("p","Carregando lista local…",panel);status.setAttribute("role","status");
const selection=make("div","",panel);selection.hidden=true;
const search=make("input","",selection);search.type="search";search.placeholder="Pesquisar perfil";search.setAttribute("aria-label","Pesquisar perfis");
const tally=make("p","",selection),list=make("div","",selection);list.className="list";
const nav=make("div","",selection);nav.className="actions";const prev=make("button","Anterior",nav),pageLabel=make("span","",nav),next=make("button","Próxima página",nav);
const start=make("button","Preparar rascunhos",selection);start.className="primary";
const drafts=make("div","",panel);drafts.hidden=true;
const label=make("p","",drafts),progress=make("progress","",drafts);progress.setAttribute("aria-label","Rascunhos registrados");
const output=make("textarea","",drafts);output.setAttribute("aria-label","Rascunho atual");output.readOnly=true;
const actions=make("div","",drafts);actions.className="actions";
const copy=make("button","Copiar rascunho",actions);copy.className="primary";
const insert=make("button","Inserir no comentário",actions);
let targetField=null;
const targetInfo=make("p","Clique na caixa de comentário do Instagram para selecioná-la.",drafts);
function pickField(e){const field=commentEditor(e.target);if(!field)return;targetField=field;targetInfo.textContent="Caixa de comentário selecionada.";}
const done=make("button","Já publiquei",actions),back=make("button","Voltar à seleção",actions);
make("p","Clique na caixa de comentário do Instagram e use Inserir no comentário ou Copiar rascunho. Publique manualmente; Já publiquei prepara o próximo rascunho selecionado. Nenhum comentário é enviado pelo script.",drafts);
let names=[],queue=[],index=0,page=0;const chosen=new Set(),registered=new Set();
const cap=20,perComment=10,pageSize=50;
function assertAccount(){if(followerAccount()!==account){host.remove();throw Error("A conta foi alterada. Reabra o painel.");}}
function remaining(){return names.filter(n=>!registered.has(n)&&n.includes(search.value.trim().toLowerCase().replace(/^@/,"")));}
function render(){
const matches=remaining(),pages=Math.max(1,Math.ceil(matches.length/pageSize));page=Math.min(page,pages-1);
list.replaceChildren();for(const n of matches.slice(page*pageSize,(page+1)*pageSize)){const row=make("label","",list),check=make("input","",row);check.type="checkbox";check.checked=chosen.has(n);check.disabled=!check.checked&&chosen.size>=cap;make("span","@"+n,row);check.onchange=()=>{if(check.checked&&chosen.size<cap)chosen.add(n);else chosen.delete(n);render();};}
if(!matches.length)make("p","Nenhum perfil disponível.",list);
tally.textContent=names.length+" importados · "+registered.size+" registrados · "+chosen.size+"/"+cap+" selecionados";start.disabled=!chosen.size;pageLabel.textContent=(page+1)+"/"+pages;prev.disabled=page===0;next.disabled=page>=pages-1;
}
search.oninput=()=>{page=0;render();};prev.onclick=()=>{page--;render();};next.onclick=()=>{page++;render();};
function showDraft(){
progress.max=Math.max(1,queue.length);progress.value=index;
const current=queue[index];label.textContent=current?"Rascunho "+(index+1)+" de "+queue.length:"Rascunhos selecionados concluídos";
output.value=current?current.map(n=>"@"+n).join(" "):"";copy.disabled=done.disabled=insert.disabled=!current;
status.textContent=current?"Revise o rascunho e publique manualmente.":"Seleção concluída. O registro é local, não uma confirmação do Instagram.";
}
start.onclick=()=>{assertAccount();const arr=[...chosen].filter(n=>!registered.has(n));if(!arr.length)return;queue=[];for(let i=0;i<arr.length;i+=perComment)queue.push(arr.slice(i,i+perComment));index=0;selection.hidden=true;drafts.hidden=false;refresh.disabled=true;showDraft();};
insert.onclick=()=>{try{assertAccount();if(!queue[index])return;if(!targetField||commentEditor(targetField)!==targetField)throw Error("Clique primeiro na caixa de comentário do Instagram. Se o editor não for reconhecido, use Copiar rascunho.");insertReviewedDraft(targetField,output.value);status.textContent="Rascunho inserido. Revise e publique manualmente.";targetField=null;targetInfo.textContent="Selecione a caixa de comentário para uma nova inserção.";}catch(e){status.textContent=e.message;}};
copy.onclick=async()=>{assertAccount();if(!queue[index])return;try{await navigator.clipboard.writeText(output.value);status.textContent="Copiado. Cole no comentário do Instagram.";}catch{output.focus();output.select();status.textContent="Pressione Ctrl+C para copiar."; }};
done.onclick=()=>{assertAccount();if(!queue[index]||!confirm("Confirma que publicou manualmente este rascunho com todas as menções?"))return;for(const n of queue[index]){registered.add(n);chosen.delete(n);}index++;showDraft();};
back.onclick=()=>{if(index<queue.length&&!confirm("Descartar os rascunhos ainda não publicados?"))return;queue=[];index=0;drafts.hidden=true;selection.hidden=false;refresh.disabled=false;page=0;render();};
close.onclick=()=>{if((chosen.size||registered.size)&&!confirm("Fechar e descartar a seleção e o progresso local?"))return;host.remove();};
function applyLocal(data){assertAccount();names=data.names;chosen.clear();registered.clear();queue=[];index=0;page=0;search.value="";drafts.hidden=true;selection.hidden=false;refresh.hidden=true;render();status.textContent=cacheDescription(data)+(names.length?". Selecione perfis pertinentes.":". Nenhum seguidor na lista.");}
function readLocal(){try{const data=loadFollowers(account);if(!data){status.textContent="Nenhum seguidor salvo nesta conta. Exporte uma vez aqui, sem baixar arquivo.";refresh.hidden=false;return;}applyLocal(data);}catch(e){status.textContent=e.message;refresh.hidden=false;}}
refresh.onclick=async()=>{if(busy||refresh.disabled)return;try{assertAccount();busy=true;refresh.disabled=true;status.textContent="Exportando seguidores para a lista local…";const data=await exportFollowers({fromComments:true});if(host.isConnected&&data)applyLocal(data);}catch(e){if(host.isConnected)status.textContent=e.message;}finally{busy=false;refresh.disabled=false;}};
document.body.append(host);pickField({target:document.activeElement});document.addEventListener("focusin",pickField,true);document.addEventListener("click",pickField,true);const watcher=new MutationObserver(()=>{if(!host.isConnected){document.removeEventListener("focusin",pickField,true);document.removeEventListener("click",pickField,true);watcher.disconnect();}});watcher.observe(document.body,{childList:true});readLocal();
}
    function openMentions(story) {
    if(!story){openCommentDrafts();return;}
(() => {
    "use strict";
    
    const limite = story ? 20 : 10;
    const account=followerAccount();
    const id = "si-mention-picker";
    document.getElementById(id)?.remove();
    const root = document.createElement("div");
    root.id = id;
    root.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#0009;display:grid;place-items:center;padding:12px;box-sizing:border-box;overflow:auto";
    const shadow = root.attachShadow({mode:"open"});
    const css = document.createElement("style");
    css.textContent = "*{box-sizing:border-box}section{width:min(520px,92vw);max-height:calc(100dvh - 24px);overflow:auto;background:#161b26ed;backdrop-filter:blur(24px) saturate(1.3);color:#f5f3ff;font:14px system-ui;padding:20px;border:1px solid #a5b4fc55;border-radius:28px;box-shadow:0 20px 70px #0008}header,.actions{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}h2{font-size:20px;margin:0}p{color:#bbb;line-height:1.5}button,input,textarea{font:inherit}button{background:#292f49;color:white;border:1px solid #a5b4fc38;border-radius:14px;padding:10px 12px;cursor:pointer}button:disabled{opacity:.45;cursor:default}.primary{background:#633bc0}input[type=search],textarea{display:block;width:100%;padding:10px;border:1px solid #555;border-radius:8px;background:#202539;color:white}input[type=file]{max-width:100%;margin:10px 0}.list{max-height:30vh;overflow:auto;border:1px solid #444;border-radius:8px;margin:12px 0}label{display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid #333;cursor:pointer}input[type=checkbox]{accent-color:#769aff;width:18px;height:18px}.actions{justify-content:flex-start;margin-top:10px}[hidden]{display:none!important}textarea{min-height:72px;resize:vertical}.error{color:#fca5a5}";
    shadow.append(css);applyDesign(shadow);
    const make = (tag, text, parent) => {
        const node = document.createElement(tag);
        if(text) node.textContent = text;
        if(parent) parent.append(node);
        return node;
    };
    const panel = make("section","",shadow);
    panel.setAttribute("role","dialog");
    panel.setAttribute("aria-label","Selecionar seguidores");
    const header = make("header","",panel);
    make("h2",story ? "Zentra-Flow · Stories" : "Zentra-Flow · Comentários",header);
    make("button","Fechar",header).onclick = () => root.remove();
    make("p","Use a lista local ou importe followers_*.json. Selecione apenas menções pertinentes e revise antes de copiar.",panel);
    const input = make("input","",panel);
    input.type = "file"; input.accept = ".json,application/json"; input.multiple = true;
    const cached = make("button","Carregar lista local",panel);
    const status = make("p","Carregando lista local…",panel);
    status.setAttribute("role","status");
    const work = make("div","",panel); work.hidden = true;
    const search = make("input","",work); search.type = "search"; search.placeholder = "Pesquisar @usuário"; search.setAttribute("aria-label","Pesquisar");
    const count = make("p","",work);
    const nav = make("div","",work); nav.className = "actions"; nav.hidden = false;
    const prev = make("button","Grupo anterior",nav);
    const group = make("span","",nav);
    const next = make("button","Próximo grupo",nav);
    const list = make("div","",work); list.className = "list";
    const output = make("textarea","",work); output.readOnly = true; output.setAttribute("aria-label","Menções selecionadas");
    const actions = make("div","",work); actions.className = "actions";
    const copy = make("button","Copiar menções",actions); copy.className = "primary";
    const clear = make("button","Limpar seleção",actions);
    const random = make("button","Sortear novamente",actions);
    random.hidden = !story;
    const markPublished = make("button","Registrar como publicado",actions);
    markPublished.hidden = story;
    const progress = make("progress","",work); progress.hidden = story; progress.max=1; progress.value=0; progress.setAttribute("aria-label","Menções registradas manualmente");
    make("p", story ? "Cada grupo contém até 20 perfis. Para ativar as menções, selecione os perfis sugeridos no editor de um Story separado. Publique manualmente apenas quando pertinente." : "Cole no campo de comentários e publique manualmente. Registre apenas menções realmente publicadas. O progresso fica em memória enquanto o painel estiver aberto.",work);
    let nomes = [], page = 0, version = 0;
    const selected = new Set();
    const published = new Set();
    function shuffle() {
        for (let i = nomes.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [nomes[i], nomes[j]] = [nomes[j], nomes[i]];
        }
    }
    function selectGroup() {
        selected.clear();
        // Explicit selection only.
        search.value = "";
        render();
    }
    const pages = () => Math.max(1,Math.ceil((story?nomes.length:nomes.length-published.size)/limite));
    function sync() {
        count.textContent = nomes.length+" seguidores importados · "+selected.size+"/"+limite+" selecionados";
        output.value = [...selected].map(n=>"@"+n).join(" ");
        copy.disabled = clear.disabled = markPublished.disabled = !selected.size;
        if(!story){progress.max=Math.max(1,nomes.length);progress.value=published.size;count.textContent=nomes.length+" importados · "+published.size+" registrados · "+(nomes.length-published.size)+" não registrados · "+selected.size+"/"+limite+" selecionados";}
        for(const box of list.querySelectorAll("input[type=checkbox]")) {
            box.checked = selected.has(box.value);
            box.disabled = !box.checked && selected.size >= limite;
        }
        group.textContent = (page+1)+" / "+pages();
        prev.disabled = page === 0; next.disabled = page >= pages()-1;
    }
    function render() {
        list.replaceChildren();
        const term = search.value.trim().toLowerCase().replace(/^@/,"");
        const source = story ? nomes.slice(page*limite,(page+1)*limite) : nomes.filter(n=>!published.has(n)).slice(page*limite,(page+1)*limite);
        const matches = !story && term ? nomes.filter(n=>!published.has(n)&&n.includes(term)).slice(0,100) : source.filter(n=>n.includes(term));
        const frag = document.createDocumentFragment();
        for(const name of matches) {
            const label = make("label","",frag);
            const box = make("input","",label); box.type = "checkbox"; box.value = name;
            make("span","@"+name,label);
            box.onchange = () => {
                if(box.checked && selected.size < limite) selected.add(name);
                else selected.delete(name);
                sync();
            };
        }
        if(!matches.length) make("p","Nenhum resultado.",frag);
        list.append(frag); sync();
    }
    function changePage(delta) {
        page = Math.max(0,Math.min(pages()-1,page+delta));
        selectGroup(); status.textContent = story ? "Grupo sorteado. Selecione os perfis pertinentes." : "Selecione somente perfis pertinentes ao comentário."
    }
    prev.onclick = () => changePage(-1); next.onclick = () => changePage(1);
    random.onclick = () => {
        shuffle(); page = 0; selectGroup();
        status.textContent = "Novo sorteio. Selecione os perfis pertinentes.";
    };
    search.oninput = render;
    clear.onclick = () => {selected.clear();sync();};
    markPublished.onclick = () => {
        if(story || !selected.size) return;
        if(!confirm("Confirme somente se você já publicou manualmente o comentário com todas as menções selecionadas.")) return;
        for(const name of selected) published.add(name);
        selected.clear();page=Math.min(page,pages()-1);search.value="";render();
        status.textContent="Registro manual atualizado: "+published.size+" menções. Não representa confirmação do Instagram.";
    };
    copy.onclick = async () => {
        if(followerAccount()!==account){root.remove();return;}
        if(!selected.size) return;
        try {
            await navigator.clipboard.writeText(output.value);
            status.textContent = story ? "Menções copiadas. Revise antes de publicar." : "Copiado. Cole no comentário, revise e publique manualmente. Registre somente após publicar.";
        } catch {
            output.focus(); output.select();
            status.textContent = "Pressione Ctrl+C para copiar o texto selecionado.";
        }
    };
    input.onchange = async () => {
        const current = ++version;
        work.hidden = true; selected.clear(); status.className = ""; status.textContent = "Lendo arquivos...";
        try {
            const set = new Set();
            for(const file of [...input.files]) {
                const data = JSON.parse(await file.text());
                const rows = Array.isArray(data) ? data : data?.relationships_followers;
                if(!/^followers(?:_\d+)?\.json$/i.test(file.name) || !Array.isArray(rows))
                    throw new Error("Selecione apenas arquivos followers_*.json.");
                for(const row of rows) for(const item of row?.string_list_data || []) {
                    const name = String(item?.value || "").trim().toLowerCase();
                    if(/^[a-z0-9._]{1,30}$/.test(name)) set.add(name);
                }
            }
            if(!set.size) throw new Error("Nenhum seguidor válido encontrado.");
            if(current !== version) return;
            applyLocal(saveFollowers([...set],account));
        } catch(error) {
            if(current !== version) return;
            status.className = "error"; status.textContent = error.message; input.value = "";
        }
    };
    function applyLocal(data){nomes=[...data.names];published.clear();shuffle();page=0;work.hidden=false;selectGroup();status.textContent=cacheDescription(data)+". Escolha os perfis pertinentes.";}
    function readLocal(){try{const data=loadFollowers(account);if(!data){status.textContent=cacheDescription(null);return;}applyLocal(data);}catch(e){status.textContent=e.message;}}
    cached.onclick=readLocal;
    document.body.append(root);readLocal();
})();

    }
})();
