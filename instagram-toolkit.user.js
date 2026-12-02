// ==UserScript==
// @name         Zentra-Flow | Social Workflow Toolkit
// @namespace    https://github.com/Zentra-Projects/Zentra-Flow
// @version      0.2.4
// @description  Ferramentas para gerenciar a própria conta, com execução manual.
// @author       jarodofc
// @homepageURL  https://github.com/Zentra-Projects/Zentra-Flow
// @supportURL   https://github.com/Zentra-Projects/Zentra-Flow/issues
// @match        https://www.instagram.com/*
// @run-at       document-idle
// @noframes
// @inject-into  page
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @updateURL    https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/feat/violentmonkey/instagram-toolkit.user.js
// @downloadURL  https://raw.githubusercontent.com/Zentra-Projects/Zentra-Flow/feat/violentmonkey/instagram-toolkit.user.js
// ==/UserScript==

(() => {
    "use strict";
    if (location.origin !== "https://www.instagram.com" || window.top !== window.self) return;
    const id = "si-toolkit-launcher";
    if (document.getElementById(id)) return;

    const icons={"brand":"<path d=\"M4 5h16L4 19h16M14 5h6v6M4 13v6h6\"/>","download":"<path d=\"M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4\"/>","users":"<circle cx=\"9\" cy=\"7\" r=\"3\"/><path d=\"M3 20v-3a6 6 0 0 1 12 0v3m2-9h5\"/>","post":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m4 18 6-5 4 3 5-6\"/>","story":"<circle cx=\"12\" cy=\"12\" r=\"9\" stroke-dasharray=\"4 3\"/><path d=\"m10 8 6 4-6 4z\"/>","close":"<path d=\"m6 6 12 12M6 18 18 6\"/>"};
    function glyph(name){const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");for(const [k,v] of Object.entries({viewBox:"0 0 24 24",width:"24",height:"24",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}))svg.setAttribute(k,v);const parsed=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+icons[name]+'</svg>',"image/svg+xml");for(const node of parsed.documentElement.children)svg.append(document.importNode(node,true));return svg;}
    const host=document.createElement("div");host.id=id;host.style.cssText="position:fixed;right:18px;bottom:24px;z-index:2147483646;";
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
    root.append(css);
    const make=(tag,label,parent)=>{const el=document.createElement(tag);el.textContent=label;parent.append(el);return el;};
    const panel=make("section","",root);panel.id="zf-panel";panel.hidden=true;panel.setAttribute("aria-label","Zentra-Flow");
    const header=make("header","",panel),mark=make("div","",header);mark.className="mark";mark.append(glyph("brand"));
    const heading=make("div","",header);heading.className="heading";make("h2","Zentra-Flow",heading);make("small","SOCIAL WORKFLOW TOOLKIT",heading);
    const close=make("button","",header);close.className="close";close.setAttribute("aria-label","Fechar painel");close.append(glyph("close"));
    const sessionInfo=make("div","Controle local · Ações manuais",panel);sessionInfo.className="session";
    make("div","FERRAMENTAS",panel).className="eyebrow";const nav=make("nav","",panel);make("div","ATIVIDADE",panel).className="eyebrow";
    const status=make("pre","Pronto.",panel);status.setAttribute("role","log");status.setAttribute("aria-live","polite");
    const footer=make("footer","",panel);make("span","ZENTRA PROJECTS",footer);make("span","v0.2.4",footer);
    const toggle=make("button","",root);toggle.id="toggle";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls",panel.id);
    toggle.append(glyph("brand"));const island=make("span","Zentra-Flow",toggle);island.className="island-label";make("span","",toggle).className="dot";
    function show(open){panel.hidden=!open;toggle.setAttribute("aria-expanded",String(open));if(open){try{sessionInfo.textContent=cacheDescription(loadFollowers());}catch(e){sessionInfo.textContent=e.message;}}}toggle.onclick=()=>show(panel.hidden);close.onclick=()=>{show(false);toggle.focus();};
    let busy=false;const buttons=[];let logs=[];
    function log(...args){logs.push(args.map(v=>String(v)).join(" "));logs=logs.slice(-30);status.textContent=logs.join("\n");status.scrollTop=status.scrollHeight;}
    const logger={log,info:log,error:log,clear:()=>{logs=[];status.textContent="";},table:rows=>log(rows.slice(0,100).map(row=>"@"+row.usuario).join("\n")+(rows.length>100?"\n… "+(rows.length-100)+" perfis adicionais":""))};
    async function run(task,label){if(busy)return;busy=true;show(true);toggle.dataset.busy="true";island.textContent=label;buttons.forEach(b=>b.disabled=true);logger.clear();log("Iniciando...");try{await task();}catch(error){log("Operação interrompida:",error.message);}finally{busy=false;toggle.dataset.busy="false";island.textContent="Zentra-Flow";buttons.forEach(b=>b.disabled=false);}}
    function add(icon,title,description,action){const btn=make("button","",nav);btn.className="tile";btn.append(glyph(icon));make("span",title,btn);make("small",description,btn);buttons.push(btn);btn.onclick=()=>{try{action();}catch(e){show(true);log("Operação interrompida:",e.message);}};}
    add("download","Exportar","Salvar seguidores localmente",()=>run(exportFollowers,"Exportando…"));
    add("close","Limpar dados","Apagar lista local desta conta",()=>run(clearFollowers,"Limpando…"));
    add("users","Não seguidores","Verificar e revisar",()=>run(unfollowNonFollowers,"Verificando…"));
    add("post","Comentários","Preparar menções",()=>{show(false);openMentions(false);});
    add("story","Stories","Selecionar menções",()=>{show(false);openMentions(true);});
    host.addEventListener("keydown",e=>{if(e.key==="Escape"){show(false);toggle.focus();}});document.body.append(host);
    if(typeof GM_registerMenuCommand==="function")GM_registerMenuCommand("Abrir Zentra-Flow",()=>show(true));


    // Per-account, extension-managed storage. No session credentials are persisted.
    function followerAccount(){
        const id=document.cookie.split(";").map(c=>c.trim()).find(c=>c.startsWith("ds_user_id="))?.slice(11);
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
        log("Lista local apagada.");
    }

    function exportFollowers() {
        const console = logger;
// SCRIPTS-INSTAGRAM — Exportar seguidores para followers_1.json
// Execute no console de www.instagram.com, na sua própria conta.
// Somente leitura. Nenhuma publicação ou alteração de seguidores.
return (async () => {
    "use strict";
    if (location.origin !== "https://www.instagram.com")
        return console.error("Abra https://www.instagram.com/ e entre na sua conta.");
    const cookie = nome => document.cookie.split("; ")
        .find(c => c.startsWith(nome + "="))?.slice(nome.length + 1);
    const id = cookie("ds_user_id");
    const csrf = cookie("csrftoken");
    if (!/^\d+$/.test(id || "") || !csrf)
        return console.error("SESSÃO NÃO ENCONTRADA.");
    if (!confirm("Atualizar a lista local de seguidores da sua conta no Violentmonkey?")) return;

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
        if (cookie("ds_user_id") !== id) throw new Error("A CONTA FOI ALTERADA DURANTE A EXPORTAÇÃO.");

        const stored=saveFollowers([...seguidores],id);
        document.getElementById("si-mention-picker")?.remove();
        console.info("LISTA SALVA LOCALMENTE: "+cacheDescription(stored)+". Confira a quantidade com seu perfil.");
    } catch (error) {
        console.error("EXPORTAÇÃO INTERROMPIDA. Verifique o estado da lista local.", error.message);
    }
})();

    }
    function unfollowNonFollowers() {
        const console = logger;
// SCRIPTS-INSTAGRAM — Unfollow de não seguidores
// Execute no console do navegador em instagram.com, na sua própria conta.
// APIs internas podem mudar. Revise a lista antes de confirmar.
return (async () => {
    const LIMITE = 10;
    const INTERVALO = 5000;
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    const cookie = nome => document.cookie.split("; ")
        .find(c => c.startsWith(nome + "="))?.split("=")[1];

    if (location.hostname !== "www.instagram.com")
        return console.error("Abra o Instagram primeiro.");

    const userId = cookie("ds_user_id");
    const csrf = cookie("csrftoken");
    if (!/^\d+$/.test(userId || "") || !csrf)
        return console.error("SESSÃO NÃO ENCONTRADA.");

    let claim = sessionStorage.getItem("www-claim-v2") || "0";

    async function request(url, options = {}) {
        const response = await fetch(url, {
            credentials: "same-origin",
            ...options,
            headers: {
                "X-CSRFToken": csrf,
                "X-IG-App-ID": "936619743392459",
                "X-ASBD-ID": "359341",
                "X-IG-WWW-Claim": claim,
                "X-Requested-With": "XMLHttpRequest",
                ...options.headers
            }
        });
        claim = response.headers.get("x-ig-set-www-claim") || claim;
        if (!response.ok || response.redirected)
            throw new Error("HTTP " + response.status);
        const data = JSON.parse((await response.text()).replace(/^for \(;;\);/, ""));
        if (data.status === "fail" || data.spam || data.error || data.errors ||
            /feedback_required|checkpoint|action_blocked|rate limit|try again later/i
                .test(JSON.stringify(data.message || ""))) {
            throw new Error("OPERAÇÃO INTERROMPIDA PELO INSTAGRAM.");
        }
        return data;
    }

    async function listar(tipo) {
        const usuarios = [];
        const cursores = new Set();
        let cursor = "";
        do {
            const url = new URL("/api/v1/friendships/" + userId + "/" + tipo + "/", location.origin);
            url.searchParams.set("count", "50");
            url.searchParams.set("search_surface", "follow_list_page");
            if (cursor) url.searchParams.set("max_id", cursor);
            const data = await request(url);
            if (data.status !== "ok" || !Array.isArray(data.users) || data.users.some(u => !/^[a-z0-9._]{1,30}$/i.test(u?.username || "") || !/^\d+$/.test(String(u?.pk_id ?? u?.pk ?? u?.id ?? "")))) throw new Error("LISTAGEM INCOMPLETA.");
            usuarios.push(...data.users);
            console.log(tipo.toUpperCase() + ": " + usuarios.length);
            cursor = data.next_max_id || "";
            if (((data.has_more === true || data.more_available === true) && !cursor) ||
                (cursor && cursores.has(cursor)) || (cursor && !data.users.length))
                throw new Error("PAGINAÇÃO INCOMPLETA.");
            if (cursor) {
                cursores.add(cursor);
                await sleep(1500);
            }
        } while (cursor);
        return usuarios;
    }

    const identidades = u => [u.pk, u.pk_id, u.id].filter(v => v != null).map(String);

    try {
        console.clear();
        console.log("INICIANDO VERIFICAÇÃO...");
        const seguidores = await listar("followers");
        const seguindo = await listar("following");
        const ids = new Set(seguidores.flatMap(identidades));
        const nomes = new Set(seguidores.map(u => u.username.toLowerCase()));
        const vistos = new Set();
        const naoSeguem = seguindo.filter(u => {
            const id = String(u.pk_id ?? u.pk ?? u.id);
            if (vistos.has(id)) return false;
            vistos.add(id);
            return !identidades(u).some(id => ids.has(id)) &&
                !nomes.has(u.username.toLowerCase());
        });

        console.log("SEGUIDORES: " + seguidores.length);
        console.log("SEGUINDO: " + seguindo.length);
        console.log("NÃO SEGUEM DE VOLTA: " + naoSeguem.length);
        console.table(naoSeguem.map(u => ({ usuario: u.username, nome: u.full_name })));
        if (!naoSeguem.length) return;
        if (cookie("ds_user_id") !== userId) throw new Error("A CONTA FOI ALTERADA.");
        const lote = naoSeguem.slice(0, LIMITE);
        if (!confirm("Deixar de seguir estes " + lote.length + " perfis?\n\n" +
            lote.map(u => "@" + u.username).join("\n")))
            return console.log("OPERAÇÃO CANCELADA.");

        let token;
        let revision;
        try {
            token = window.require("DTSGInitialData").token;
            revision = window.require("SiteData").client_revision;
        } catch {}
        if (!token) {
            const html = document.documentElement.innerHTML;
            token = html.match(/"DTSGInitialData",\[\],\{"token":"([^"]+)"/)?.[1] ||
                html.match(/"dtsg":\{"token":"([^"]+)"/)?.[1];
        }
        if (!token) throw new Error("TOKEN DA SESSÃO NÃO ENCONTRADO.");
        const jazoest = "2" + [...token].reduce((total, c) => total + c.charCodeAt(0), 0);

        function friendshipStatus(data) {
            if (!data || typeof data !== "object") return;
            if (data.friendship_status) return data.friendship_status;
            for (const value of Object.values(data)) {
                const status = friendshipStatus(value);
                if (status) return status;
            }
        }

        let total = 0;
        for (const usuario of lote) {
            if (cookie("ds_user_id") !== userId) throw new Error("A CONTA FOI ALTERADA.");
            const id = String(usuario.pk_id ?? usuario.pk ?? usuario.id);
            const resultado = await request("/api/v1/friendships/destroy/" + id + "/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    ...(revision ? {"X-Instagram-AJAX": String(revision)} : {})
                },
                body: new URLSearchParams({
                    user_id: id,
                    container_module: "profile",
                    nav_chain: "PolarisProfilePostsTabRoot:profilePage:1:via_cold_start",
                    fb_dtsg: token,
                    jazoest
                })
            });
            const status = friendshipStatus(resultado);
            if (resultado.status !== "ok" || status?.following !== false ||
                status?.outgoing_request === true)
                throw new Error("UNFOLLOW NÃO CONFIRMADO: @" + usuario.username);
            total++;
            console.log("[" + total + "/" + lote.length + "] REMOVIDO: @" + usuario.username);
            await sleep(INTERVALO);
        }
        console.log("FINALIZADO: " + total + " PERFIS REMOVIDOS.");
    } catch (erro) {
        console.error("EXECUÇÃO INTERROMPIDA:", erro.message);
    }
})();

    }
    function openCommentDrafts(){
"use strict";
const id="si-mention-picker", existing=document.getElementById(id);
const account=followerAccount();
if(existing){if(existing.dataset.mode==="comments"&&existing.dataset.account===account){existing.shadowRoot?.querySelector("[data-reopen]")?.click();return;}existing.remove();}
const host=document.createElement("div");host.id=id;host.dataset.mode="comments";host.dataset.account=account;host.style.cssText="position:fixed;right:18px;bottom:82px;z-index:2147483647;max-width:calc(100vw - 36px)";
const shadow=host.attachShadow({mode:"open"}),style=document.createElement("style");
style.textContent="*{box-sizing:border-box}section{width:min(420px,calc(100vw - 36px));max-height:72vh;overflow:auto;background:#161b26f5;backdrop-filter:blur(24px);color:#f5f3ff;font:14px system-ui;padding:18px;border:1px solid #a5b4fc55;border-radius:24px;box-shadow:0 16px 48px #0008}header,.actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between}h2{font-size:18px;margin:0}p{color:#c5cbe0;line-height:1.4}button,input,textarea{font:inherit}button{color:white;background:#292f49;border:1px solid #a5b4fc55;border-radius:12px;padding:9px 12px;cursor:pointer}button:disabled{opacity:.45;cursor:default}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #a5b4fc;outline-offset:2px}.primary{background:#633bc0}input[type=search],textarea{width:100%;padding:10px;border-radius:12px;border:1px solid #a5b4fc55;background:#202539;color:white}input[type=file]{max-width:100%;margin:8px 0}.list{max-height:24vh;overflow:auto;margin:10px 0;border:1px solid #a5b4fc33;border-radius:12px}label{display:flex;gap:10px;align-items:center;padding:9px 12px;border-bottom:1px solid #a5b4fc22}input[type=checkbox],progress{accent-color:#a5b4fc}progress{width:100%}textarea{min-height:80px;resize:vertical}.actions{margin:8px 0}[hidden]{display:none!important}";
shadow.append(style);
const make=(tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};
const panel=make("section","",shadow);panel.setAttribute("aria-label","Zentra-Flow comentários");
const header=make("header","",panel);make("h2","Zentra-Flow · Comentários",header);
const min=make("button","Recolher",header),close=make("button","Fechar",header);
const reopen=make("button","Zentra-Flow · Rascunhos",shadow);reopen.dataset.reopen="true";reopen.hidden=true;
min.onclick=()=>{panel.hidden=true;reopen.hidden=false;};
reopen.onclick=()=>{panel.hidden=false;reopen.hidden=true;};
make("p","Use a lista local ou importe um JSON opcional. Selecione somente perfis pertinentes; ninguém é selecionado automaticamente.",panel);
const input=make("input","",panel);input.type="file";input.accept=".json,application/json";input.multiple=true;
const cached=make("button","Carregar lista local",panel);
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
const done=make("button","Já publiquei",actions),back=make("button","Voltar à seleção",actions);
make("p","Cole e publique você mesmo. Depois, clique em Já publiquei para carregar o próximo rascunho. Nenhum comentário é enviado pelo script.",drafts);
let names=[],queue=[],index=0,version=0,page=0;const chosen=new Set(),registered=new Set();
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
output.value=current?current.map(n=>"@"+n).join(" "):"";copy.disabled=done.disabled=!current;
status.textContent=current?"Revise o rascunho e publique manualmente.":"Seleção concluída. O registro é local, não uma confirmação do Instagram.";
}
start.onclick=()=>{assertAccount();const arr=[...chosen].filter(n=>!registered.has(n));if(!arr.length)return;queue=[];for(let i=0;i<arr.length;i+=perComment)queue.push(arr.slice(i,i+perComment));index=0;selection.hidden=true;drafts.hidden=false;input.disabled=cached.disabled=true;showDraft();};
copy.onclick=async()=>{assertAccount();if(!queue[index])return;try{await navigator.clipboard.writeText(output.value);status.textContent="Copiado. Cole no comentário do Instagram.";}catch{output.focus();output.select();status.textContent="Pressione Ctrl+C para copiar."; }};
done.onclick=()=>{assertAccount();if(!queue[index]||!confirm("Confirma que publicou manualmente este rascunho com todas as menções?"))return;for(const n of queue[index]){registered.add(n);chosen.delete(n);}index++;showDraft();};
back.onclick=()=>{if(index<queue.length&&!confirm("Descartar os rascunhos ainda não publicados?"))return;queue=[];index=0;drafts.hidden=true;selection.hidden=false;input.disabled=cached.disabled=false;page=0;render();};
close.onclick=()=>{if((chosen.size||registered.size)&&!confirm("Fechar e descartar a seleção e o progresso local?"))return;host.remove();};
input.onchange=async()=>{const token=++version,files=[...input.files];selection.hidden=true;drafts.hidden=true;status.textContent="Lendo arquivos...";try{const found=new Set();for(const file of files){if(!/^followers(?:_\d+)?\.json$/i.test(file.name))throw Error("Selecione arquivos followers_*.json.");const data=JSON.parse(await file.text());const rows=Array.isArray(data)?data:data?.relationships_followers;if(!Array.isArray(rows))throw Error("Estrutura JSON inválida.");for(const row of rows){const items=row?.string_list_data;if(!Array.isArray(items))continue;for(const item of items){const n=String(item?.value||"").trim().toLowerCase();if(/^[a-z0-9._]{1,30}$/.test(n))found.add(n);}}}if(!found.size)throw Error("Nenhum perfil válido.");if(token!==version)return;const data=saveFollowers([...found],account);applyLocal(data);}catch(e){if(token!==version)return;status.textContent=e.message;input.value="";}};
function applyLocal(data){assertAccount();names=data.names;chosen.clear();registered.clear();queue=[];index=0;page=0;search.value="";drafts.hidden=true;selection.hidden=false;render();status.textContent=cacheDescription(data)+". Selecione perfis pertinentes.";}
function readLocal(){try{if((chosen.size||registered.size)&&!confirm("Recarregar a lista e reiniciar o progresso local?"))return;const data=loadFollowers(account);if(!data){status.textContent=cacheDescription(null);return;}applyLocal(data);}catch(e){status.textContent=e.message;}}
cached.onclick=readLocal;
document.body.append(host);readLocal();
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
    shadow.append(css);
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
