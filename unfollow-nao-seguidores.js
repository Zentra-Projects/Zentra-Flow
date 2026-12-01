// SCRIPTS-INSTAGRAM — Unfollow de não seguidores
// Execute no console do navegador em instagram.com, na sua própria conta.
// APIs internas podem mudar. Revise a lista antes de confirmar.
(async () => {
    const LIMITE = 300;
    const INTERVALO = 5000;
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    const cookie = nome => document.cookie.split("; ")
        .find(c => c.startsWith(nome + "="))?.split("=")[1];

    if (location.hostname !== "www.instagram.com")
        return console.error("Abra o Instagram primeiro.");

    const userId = cookie("ds_user_id");
    const csrf = cookie("csrftoken");
    if (!userId || !csrf)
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
            if (!Array.isArray(data.users)) throw new Error("LISTAGEM INCOMPLETA.");
            usuarios.push(...data.users);
            console.log(tipo.toUpperCase() + ": " + usuarios.length);
            cursor = data.next_max_id || "";
            if ((data.has_more === true && !cursor) ||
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
