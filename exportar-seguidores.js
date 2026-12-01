// SCRIPTS-INSTAGRAM — Exportar seguidores para followers_1.json
// Execute no console de www.instagram.com, na sua própria conta.
// Somente leitura. Nenhuma publicação ou alteração de seguidores.
(async () => {
    "use strict";
    if (location.origin !== "https://www.instagram.com")
        return console.error("Abra https://www.instagram.com/ e entre na sua conta.");
    const cookie = nome => document.cookie.split("; ")
        .find(c => c.startsWith(nome + "="))?.slice(nome.length + 1);
    const id = cookie("ds_user_id");
    const csrf = cookie("csrftoken");
    if (!/^\d+$/.test(id || "") || !csrf)
        return console.error("SESSÃO NÃO ENCONTRADA.");
    if (!confirm("Exportar os seguidores da sua conta para followers_1.json?")) return;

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

        // Mesmo formato estrutural aceito pelos scripts de menções.
        const rows = [...seguidores].sort().map(value => ({
            title: "",
            media_list_data: [],
            string_list_data: [{href: "https://www.instagram.com/" + value + "/", value}]
        }));
        const blob = new Blob([JSON.stringify(rows, null, 2)], {type: "application/json"});
        const href = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = href;
        link.download = "followers_1.json";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(href), 1000);
        console.info("EXPORTAÇÃO CONCLUÍDA: " + rows.length + " seguidores. Confira a quantidade com seu perfil.");
    } catch (error) {
        console.error("EXPORTAÇÃO INTERROMPIDA. Nenhum arquivo parcial será gerado.", error.message);
    }
})();
