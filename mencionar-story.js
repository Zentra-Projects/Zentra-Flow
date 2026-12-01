(() => {
    "use strict";
    const story = true;
    const limite = story ? 20 : 10;
    const id = "si-mention-picker";
    document.getElementById(id)?.remove();
    const root = document.createElement("div");
    root.id = id;
    root.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#0009;display:grid;place-items:center;padding:12px;box-sizing:border-box;overflow:auto";
    const shadow = root.attachShadow({mode:"open"});
    const css = document.createElement("style");
    css.textContent = "*{box-sizing:border-box}section{width:min(520px,92vw);max-height:calc(100dvh - 24px);overflow:auto;background:#18181b;color:#fafafa;font:14px system-ui;padding:20px;border:1px solid #444;border-radius:16px;box-shadow:0 20px 70px #0008}header,.actions{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}h2{font-size:20px;margin:0}p{color:#bbb;line-height:1.5}button,input,textarea{font:inherit}button{background:#34343c;color:white;border:0;border-radius:8px;padding:10px 12px;cursor:pointer}button:disabled{opacity:.45;cursor:default}.primary{background:#3467d6}input[type=search],textarea{display:block;width:100%;padding:10px;border:1px solid #555;border-radius:8px;background:#25252b;color:white}input[type=file]{max-width:100%;margin:10px 0}.list{max-height:30vh;overflow:auto;border:1px solid #444;border-radius:8px;margin:12px 0}label{display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid #333;cursor:pointer}input[type=checkbox]{accent-color:#769aff;width:18px;height:18px}.actions{justify-content:flex-start;margin-top:10px}[hidden]{display:none!important}textarea{min-height:72px;resize:vertical}.error{color:#fca5a5}";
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
    make("h2",story ? "Menções RANDOM · Stories" : "Menções RANDOM · Posts",header);
    make("button","Fechar",header).onclick = () => root.remove();
    make("p","Importe followers_*.json para sortear os perfis automaticamente. Revise a seleção antes de copiar.",panel);
    const input = make("input","",panel);
    input.type = "file"; input.accept = ".json,application/json"; input.multiple = true;
    const status = make("p","Selecione o arquivo JSON.",panel);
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
    make("p", story ? "Os grupos são embaralhados a cada importação e contêm até 20 perfis. Para ativar as menções, selecione os perfis sugeridos no editor de um Story separado. Publique manualmente apenas quando pertinente." : "Cole na legenda da publicação e revise antes de publicar.",work);
    let nomes = [], page = 0, version = 0;
    const selected = new Set();
    function shuffle() {
        for (let i = nomes.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [nomes[i], nomes[j]] = [nomes[j], nomes[i]];
        }
    }
    function selectGroup() {
        selected.clear();
        for (const name of nomes.slice(page * limite, (page + 1) * limite)) selected.add(name);
        search.value = "";
        render();
    }
    const pages = () => Math.max(1,Math.ceil(nomes.length/limite));
    function sync() {
        count.textContent = nomes.length+" seguidores importados · "+selected.size+"/"+limite+" selecionados";
        output.value = [...selected].map(n=>"@"+n).join(" ");
        copy.disabled = clear.disabled = !selected.size;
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
        const source = nomes.slice(page*limite,(page+1)*limite);
        const matches = source.filter(n=>n.includes(term));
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
        selectGroup(); status.textContent = "Grupo sorteado. Revise antes de copiar.";
    }
    prev.onclick = () => changePage(-1); next.onclick = () => changePage(1);
    random.onclick = () => {
        shuffle(); page = 0; selectGroup();
        status.textContent = "Novo sorteio. Revise antes de copiar.";
    };
    search.oninput = render;
    clear.onclick = () => {selected.clear();sync();};
    copy.onclick = async () => {
        if(!selected.size) return;
        try {
            await navigator.clipboard.writeText(output.value);
            status.textContent = "Menções copiadas. Revise antes de publicar.";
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
            nomes = [...set]; shuffle(); page = 0;
            work.hidden = false;
            selectGroup();
            status.textContent = "Grupo sorteado automaticamente. Revise antes de copiar.";
        } catch(error) {
            if(current !== version) return;
            status.className = "error"; status.textContent = error.message; input.value = "";
        }
    };
    document.body.append(root);
})();
