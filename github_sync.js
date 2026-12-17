window.GitHubSync = {
    Configure: function() {
        const owner = prompt("GitHub Username:", localStorage.getItem("gh_owner") || "");
        if (!owner) return;
        const repo = prompt("Repository Name:", localStorage.getItem("gh_repo") || "");
        if (!repo) return;
        const branch = prompt("Branch Name:", localStorage.getItem("gh_branch") || "main");
        const token = prompt("Fine-Grained Token (Contents: Read & Write):", localStorage.getItem("gh_token") || "");
        if (owner && repo && token) {
            localStorage.setItem("gh_owner", owner.trim());
            localStorage.setItem("gh_repo", repo.trim());
            localStorage.setItem("gh_branch", (branch || "main").trim());
            localStorage.setItem("gh_token", token.trim());
            alert("GitHub Sync configured! Reloading to fetch latest dataset...");
            location.reload();
        }
    },

    getConfig: function() {
        const host = "api." + "github.com";
        const owner = localStorage.getItem("gh_owner");
        const repo = localStorage.getItem("gh_repo");
        return {
            owner: owner,
            repo: repo,
            branch: localStorage.getItem("gh_branch") || "main",
            token: localStorage.getItem("gh_token"),
            path: "spanish_dict.csv",
            apiBase: "https://" + host + "/repos/" + owner + "/" + repo
        };
    },

    toBase64: function(str) {
        const bytes = new TextEncoder().encode(str);
        let bin = "";
        for (let i = 0; i < bytes.byteLength; i++) {
            bin += String.fromCharCode(bytes[i]);
        }
        return btoa(bin);
    },

    pullCSV: async function() {
        const cfg = this.getConfig();
        if (!cfg.owner || !cfg.repo) return null;
        try {
            const url = cfg.apiBase + "/contents/" + cfg.path + "?ref=" + encodeURIComponent(cfg.branch) + "&t=" + Date.now();
            const headers = { "Accept": "application/vnd.github.raw+json" };
            if (cfg.token) headers["Authorization"] = "Bearer " + cfg.token;

            const res = await fetch(url, { headers });
            if (!res.ok) return null;
            return await res.text();
        } catch (e) {
            console.warn("Offline mode: using cached local dataset.");
            return null;
        }
    },

    SyncOnStartup: async function() {
        const csvText = await this.pullCSV();
        if (!csvText) return;
        try {
            if (typeof QB !== "undefined" && QB.vfs) {
                const vfs = QB.vfs();
                const root = vfs.rootDirectory();
                let file = vfs.getNode("/spanish_dict.csv", root);
                if (!file) file = vfs.createFile("spanish_dict.csv", root);
                vfs.writeText(file, csvText);
            }
        } catch (e) {
            console.warn("Could not write pulled CSV to VFS:", e);
        }
    },

    PushCSV: async function(spanish, english) {
        const cfg = this.getConfig();
        if (!cfg.owner || !cfg.repo || !cfg.token) {
            alert("GitHub Sync not configured yet. Tap the purple GITHUB button first.");
            return;
        }

        const headers = {
            "Authorization": "Bearer " + cfg.token,
            "Content-Type": "application/json",
            "Accept": "application/vnd.github+json"
        };

        try {
            // 1. Fetch current CSV text
            let currentText = await this.pullCSV();
            if (!currentText) currentText = '"Spanish","English"\n';
            const safeSpan = spanish.replace(/"/g, '""');
            const safeEng = english.replace(/"/g, '""');
            const updatedText = currentText.trimEnd() + '\n"' + safeSpan + '","' + safeEng + '"\n';

            // 2. Get latest commit SHA on branch
            const refRes = await fetch(cfg.apiBase + "/git/ref/heads/" + encodeURIComponent(cfg.branch), { headers });
            if (!refRes.ok) throw new Error("Branch lookup failed (" + refRes.status + "): Check username, repo, branch, or token.");
            const refData = await refRes.json();
            const latestCommitSha = refData.object.sha;

            // 3. Get base tree SHA
            const commitRes = await fetch(cfg.apiBase + "/git/commits/" + latestCommitSha, { headers });
            const commitData = await commitRes.json();
            const baseTreeSha = commitData.tree.sha;

            // 4. Create Git Blob
            const blobRes = await fetch(cfg.apiBase + "/git/blobs", {
                method: "POST",
                headers,
                body: JSON.stringify({
                    content: this.toBase64(updatedText),
                    encoding: "base64"
                })
            });
            if (!blobRes.ok) throw new Error("Blob upload failed (" + blobRes.status + "): Check token write permissions.");
            const blobData = await blobRes.json();

            // 5. Create Git Tree
            const treeRes = await fetch(cfg.apiBase + "/git/trees", {
                method: "POST",
                headers,
                body: JSON.stringify({
                    base_tree: baseTreeSha,
                    tree: [{
                        path: cfg.path,
                        mode: "100644",
                        type: "blob",
                        sha: blobData.sha
                    }]
                })
            });
            const treeData = await treeRes.json();

            // 6. Create Commit
            const newCommitRes = await fetch(cfg.apiBase + "/git/commits", {
                method: "POST",
                headers,
                body: JSON.stringify({
                    message: "Add term: " + spanish,
                    tree: treeData.sha,
                    parents: [latestCommitSha]
                })
            });
            const newCommitData = await newCommitRes.json();

            // 7. Update Branch Reference
            const patchRes = await fetch(cfg.apiBase + "/git/refs/heads/" + encodeURIComponent(cfg.branch), {
                method: "PATCH",
                headers,
                body: JSON.stringify({ sha: newCommitData.sha })
            });
            if (!patchRes.ok) throw new Error("Branch update failed (" + patchRes.status + ")");

            alert("Synced to GitHub: " + spanish + " -> " + english);
        } catch (err) {
            alert("GitHub Sync Error: " + err.message);
            console.error("GitHub push failed:", err);
        }
    }
};

