(() => {
    "use strict";
    const TIPO = "publicações";
    const LIMITE = 10; // Limite deste script, não uma garantia da plataforma.
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    input.multiple = true;
    input.addEventListener("change", async () => {
        try {
            const seguidores = new Set();
            for (const file of input.files) {
                const data = JSON.parse(await file.text());
                const rows = Array.isArray(data) ? data : data.relationships_followers;
                if (!/^followers(?:_\d+)?\.json$/i.test(file.name) || !Array.isArray(rows))
                    throw new Error("Selecione somente os arquivos followers_*.json da sua exportação.");
                for (const row of rows) {
                    for (const item of row.string_list_data || []) {
                        const nome = String(item.value || "").trim().toLowerCase();
                        if (/^[a-z0-9._]{1,30}$/.test(nome)) seguidores.add(nome);
                    }
                }
            }
            if (!seguidores.size) throw new Error("Nenhum seguidor encontrado.");
            console.table([...seguidores].sort().map(usuario => ({usuario: "@" + usuario})));
            const escolha = prompt("Escolha até " + LIMITE + " seguidores relevantes para " + TIPO +
                ". Digite os nomes separados por espaço, vírgula ou quebra de linha:");
            if (!escolha) return;
            const nomes = [...new Set(escolha.toLowerCase().split(/[\s,;]+/).filter(Boolean)
                .map(n => n.replace(/^@/, "")))];
            if (!nomes.length || nomes.length > LIMITE || nomes.some(n => !seguidores.has(n)))
                throw new Error("Seleção inválida: confira os seguidores e o limite.");
            const mencoes = nomes.map(n => "@" + n).join(" ");
            if (!confirm("Preparar estas menções?\n\n" + mencoes)) return;
            console.log(mencoes);
            if (TIPO === "Stories")
                console.info("No editor de Stories, adicione cada @ e selecione a conta sugerida para ativar a menção.");
            else console.info("Cole na legenda da publicação, confira as menções e publique manualmente.");
            // O prompt facilita a cópia mesmo sem permissão para usar a área de transferência.
            prompt("Copie as menções selecionadas (Ctrl+C):", mencoes);
        } catch (error) {
            console.error("ERRO:", error.message);
        } finally {
            input.remove();
        }
    }, {once: true});
    input.addEventListener("cancel", () => input.remove(), {once: true});
    input.style.cssText = "position:fixed;top:16px;left:16px;z-index:2147483647;background:white;color:black;padding:12px;";
    document.body.appendChild(input);
    console.info("Selecione os arquivos followers_*.json no seletor de arquivos no topo da página.");
    input.click();
})();
