(function openCommentDrafts(){
"use strict";
const id="si-mention-picker", existing=document.getElementById(id);
if(existing){if(existing.dataset.mode==="comments"){existing.shadowRoot?.querySelector("[data-reopen]")?.click();return;}existing.remove();}
const host=document.createElement("div");host.id=id;host.dataset.mode="comments";host.style.cssText="position:fixed;right:18px;bottom:82px;z-index:2147483647;max-width:calc(100vw - 36px)";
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
make("p","Importe o JSON. Selecione somente perfis pertinentes ao conteúdo; ninguém é selecionado automaticamente.",panel);
const input=make("input","",panel);input.type="file";input.accept=".json,application/json";input.multiple=true;
const status=make("p","Selecione followers_*.json.",panel);status.setAttribute("role","status");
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
start.onclick=()=>{const arr=[...chosen].filter(n=>!registered.has(n));if(!arr.length)return;queue=[];for(let i=0;i<arr.length;i+=perComment)queue.push(arr.slice(i,i+perComment));index=0;selection.hidden=true;drafts.hidden=false;input.disabled=true;showDraft();};
copy.onclick=async()=>{if(!queue[index])return;try{await navigator.clipboard.writeText(output.value);status.textContent="Copiado. Cole no comentário do Instagram.";}catch{output.focus();output.select();status.textContent="Pressione Ctrl+C para copiar."; }};
done.onclick=()=>{if(!queue[index]||!confirm("Confirma que publicou manualmente este rascunho com todas as menções?"))return;for(const n of queue[index]){registered.add(n);chosen.delete(n);}index++;showDraft();};
back.onclick=()=>{if(index<queue.length&&!confirm("Descartar os rascunhos ainda não publicados?"))return;queue=[];index=0;drafts.hidden=true;selection.hidden=false;input.disabled=false;page=0;render();};
close.onclick=()=>{if((chosen.size||registered.size)&&!confirm("Fechar e descartar a seleção e o progresso local?"))return;host.remove();};
input.onchange=async()=>{const token=++version,files=[...input.files];selection.hidden=true;drafts.hidden=true;status.textContent="Lendo arquivos...";try{const found=new Set();for(const file of files){if(!/^followers(?:_\d+)?\.json$/i.test(file.name))throw Error("Selecione arquivos followers_*.json.");const data=JSON.parse(await file.text());const rows=Array.isArray(data)?data:data?.relationships_followers;if(!Array.isArray(rows))throw Error("Estrutura JSON inválida.");for(const row of rows){const items=row?.string_list_data;if(!Array.isArray(items))continue;for(const item of items){const n=String(item?.value||"").trim().toLowerCase();if(/^[a-z0-9._]{1,30}$/.test(n))found.add(n);}}}if(!found.size)throw Error("Nenhum perfil válido.");if(token!==version)return;names=[...found].sort();chosen.clear();registered.clear();queue=[];index=0;page=0;search.value="";selection.hidden=false;render();status.textContent="Importado. Selecione perfis pertinentes.";}catch(e){if(token!==version)return;status.textContent=e.message;input.value="";}};
document.body.append(host);
})();
