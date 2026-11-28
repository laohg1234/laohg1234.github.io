(() => {
    "use strict";
    const userAgent = navigator.userAgent;
    const inAppBrowser = /\bMicroMessenger\//i.test(userAgent) ? "微信"
        : /(?:^|[\s;(])QQ\/\d/i.test(userAgent) ? "QQ" : "";
    if (inAppBrowser) {
        const notice = document.querySelector("#browserNotice");
        const dismissalKey = "flavor-home-browser-notice-closed";
        let dismissed = false;
        try { dismissed = sessionStorage.getItem(dismissalKey) === inAppBrowser; }
        catch { /* Storage can be blocked inside a webview. */ }
        if (!dismissed) {
            document.querySelector("#browserNoticeTitle").textContent = `当前在 ${inAppBrowser} 内打开`;
            notice.hidden = false;
            document.querySelector("#dismissBrowserNotice").addEventListener("click", () => {
                const restoreFocus = notice.contains(document.activeElement);
                notice.hidden = true;
                if (restoreFocus) document.querySelector(".hero-actions a").focus({ preventScroll: true });
                try { sessionStorage.setItem(dismissalKey, inAppBrowser); }
                catch { /* Closing the notice does not require storage. */ }
            });
        }
    }
    const greetings = ["泥嚎！", "Hello!", "안녕하세요!", "Bonjour!", "Hallo!", "Привет!", "こんにちは!", "مرحبا!", "Hej!", "呦吼吼吼吼吼", "Olá!", "Ciao!", "Γεια σου!", "สวัสดี!"];
    document.querySelector("#greeting").textContent = greetings[Math.floor(Math.random() * greetings.length)];
    const versionButton = document.querySelector("#versionButton");
    const versionValue = document.querySelector("#versionValue");
    const versionLabel = document.querySelector("#versionLabel");
    versionButton.addEventListener("click", async () => {
        versionButton.disabled = true;
        versionLabel.textContent = "";
        versionValue.textContent = "";
        const waiting = setTimeout(() => { versionLabel.textContent = "正在查询版本…"; }, 400);
        try {
            const response = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            const version = String(data.version || "").trim();
            if (!version) throw new Error("Missing version");
            versionLabel.textContent = "当前版本";
            versionValue.textContent = version;
        } catch {
            versionLabel.textContent = "没查到版本";
        } finally {
            clearTimeout(waiting);
            versionButton.disabled = false;
        }
    });
    const search = document.querySelector("#projectSearch");
    const filters = [...document.querySelectorAll("[data-project-filter]")];
    const projects = [...document.querySelectorAll(".directory-item")];
    const directoryIcons = ["game", "spark", "studio", "heart", "folder", "code", "audio", "video", "spark", "game"];
    projects.forEach((project, index) => {
        const badge = document.createElement("span");
        badge.className = "directory-icon";
        badge.setAttribute("aria-hidden", "true");
        badge.innerHTML = `<svg class="ui-icon"><use href="#icon-${directoryIcons[index]}"></use></svg>`;
        project.prepend(badge);
    });
    const count = document.querySelector("#projectCount");
    const empty = document.querySelector("#projectEmpty");
    let activeFilter = "all";
    function updateProjects() {
        const query = search.value.trim().toLocaleLowerCase();
        let visible = 0;
        for (const project of projects) {
            const categoryMatches = activeFilter === "all" || project.dataset.projectCategory === activeFilter;
            const terms = project.textContent + " " + (project.dataset.projectKeywords || "");
            const textMatches = terms.toLocaleLowerCase().includes(query);
            project.hidden = !(categoryMatches && textMatches);
            if (!project.hidden) visible++;
        }
        count.textContent = (query || activeFilter !== "all") && visible ? `${visible} 个结果` : "";
        empty.textContent = activeFilter === "all"
            ? "没有找到匹配的项目。试试其他关键词。"
            : "这个分类没有匹配的项目。试试切换到「全部」。";
        empty.hidden = visible > 0;
    }
    filters.forEach((button) => button.addEventListener("click", () => {
        activeFilter = button.dataset.projectFilter;
        filters.forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
        updateProjects();
    }));
    search.addEventListener("input", updateProjects);
    const mapStory = document.querySelector("#wuzi");
    const phases = [...document.querySelectorAll("[data-map-phase]")];
    const nodes = [...document.querySelectorAll(".system-node")];
    mapStory.addEventListener("flavor:scene", (event) => {
        const active = Math.min(2, Math.floor(event.detail.progress * 3));
        phases.forEach((phase, index) => {
            if (index === active) phase.setAttribute("aria-current", "step");
            else phase.removeAttribute("aria-current");
        });
        nodes.forEach((node, index) => node.classList.toggle("is-current", index === active));
    });

    const eggTrigger = document.querySelector("#wuziEggTrigger");
    const redeemDialog = document.querySelector("#wuziRedeemDialog");
    const redeemCode = document.querySelector("#wuziRedeemCode");
    const copyRedeem = document.querySelector("#copyWuziRedeem");
    const redeemStatus = document.querySelector("#wuziRedeemStatus");
    eggTrigger.addEventListener("click", () => {
        if (redeemDialog.open) return;
        redeemStatus.textContent = "";
        if (window.FlavorUI?.openDialog) window.FlavorUI.openDialog(redeemDialog);
        else redeemDialog.showModal();
    });
    const closeRedeem = () => {
        if (window.FlavorUI?.closeDialog) window.FlavorUI.closeDialog(redeemDialog);
        else redeemDialog.close();
    };
    document.querySelector("#closeWuziRedeem").addEventListener("click", closeRedeem);
    document.querySelector("#dismissWuziRedeem").addEventListener("click", closeRedeem);
    redeemDialog.addEventListener("click", event => {
        if (event.target !== redeemDialog) return;
        const box = redeemDialog.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeRedeem();
    });
    redeemDialog.addEventListener("close", () => {
        eggTrigger.focus({ preventScroll: true });
    });
    redeemCode.addEventListener("focus", () => redeemCode.select());
    copyRedeem.addEventListener("click", async () => {
        copyRedeem.disabled = true;
        try {
            await navigator.clipboard.writeText(redeemCode.value);
            redeemStatus.textContent = "兑换码已复制";
        } catch {
            redeemCode.focus();
            redeemCode.select();
            redeemStatus.textContent = "自动复制失败，兑换码已选中，可以手动复制。";
        } finally { copyRedeem.disabled = false; }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "/" && !document.querySelector("dialog[open]") && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest("input, textarea, [contenteditable]")) {
            event.preventDefault();
            search.focus({ preventScroll: false });
        }
    });
})();
