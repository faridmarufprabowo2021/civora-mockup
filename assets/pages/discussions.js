"use strict";
  function renderDiscussionsView(main) {
    const sortMode = ui.discussionSort || "terbaru";
    const visible = state.discussions
      .filter((d) => {
        if (d.hiddenByModerator) return false;
        if (ui.discussionDistrict !== "all" && d.district !== ui.discussionDistrict) return false;
        return true;
      })
      .slice()
      .sort((a, b) =>
        sortMode === "populer"
          ? (b.supportCount || 0) - (a.supportCount || 0)
          : String(b.createdAt).localeCompare(String(a.createdAt))
      );

    main.innerHTML = `
      <div class="container">
        <div class="page-head">
          <div>
            <h1>Forum Warga</h1>
            <p>Diskusi singkat per kecamatan untuk menyepakati usulan warga bersama komunitas dan dinas.</p>
          </div>
          <div style="display:flex; gap:var(--s-2); flex-wrap:wrap;">
            <a href="#komunitas" class="btn btn-outline btn-sm">Jadwal Kerja Bakti</a>
            <button type="button" class="btn btn-primary" id="btn-new-topic">+ Buat Topik</button>
          </div>
        </div>

        <div class="panel panel-pad" style="padding:var(--s-3) var(--s-4); margin-bottom:var(--s-4); display:flex; flex-wrap:wrap; gap:var(--s-2); align-items:center;">
          <select class="select" id="forum-dist-select" style="width:auto;" aria-label="Filter kecamatan">
            <option value="all" ${ui.discussionDistrict === "all" ? "selected" : ""}>Semua Kecamatan</option>
            ${DATA.DISTRICTS.map((d) => `<option value="${esc(d)}" ${ui.discussionDistrict === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
          </select>
          <select class="select" id="forum-sort-select" style="width:auto;" aria-label="Urutkan topik">
            <option value="terbaru" ${sortMode === "terbaru" ? "selected" : ""}>Terbaru</option>
            <option value="populer" ${sortMode === "populer" ? "selected" : ""}>Paling Didukung</option>
          </select>
          <span class="tag-subtle tabular" style="margin-left:auto;">${visible.length} topik aktif</span>
        </div>

        ${
          visible.length === 0
            ? `<div class="empty-state"><h2>Belum ada topik di kecamatan ini</h2><p>Mulai pembahasan baru atau pilih "Semua Kecamatan".</p></div>`
            : `<div class="ledger">
                ${visible
                  .map((d) => {
                    const supported = (state.supportedDiscussionIds || []).includes(d.id);
                    const hasOfficialReply = (d.comments || []).some((c) => c.roleBadge === "Tanggapan Resmi");
                    return `
                      <article class="ledger-row forum-compact-row">
                        <div class="ledger-main">
                          <div class="ledger-top">
                            <span class="badge badge-diverifikasi">${esc(d.district)}</span>
                            ${hasOfficialReply ? `<span class="badge badge-tuntas">Ditanggapi Dinas</span>` : ""}
                            ${d.linkedReportId ? `<a href="#laporan/${esc(d.linkedReportId)}" class="dossier-code">${esc(d.linkedReportId)}</a>` : ""}
                          </div>
                          <h2 class="ledger-title" style="font-size:var(--text-md);">
                            <a href="#musyawarah/${esc(d.id)}">${esc(d.title)}</a>
                          </h2>
                          <p class="forum-snippet">${esc(d.body)}</p>
                          <div class="forum-compact-foot">
                            <span class="tag-subtle tabular">${d.comments.length} tanggapan &middot; ${esc(d.createdAt.split(" ")[0])}</span>
                            <div style="display:flex; align-items:center; gap:var(--s-2);">
                              <button type="button" class="btn ${supported ? "btn-teal" : "btn-outline"} btn-sm" data-support-topic="${esc(d.id)}" aria-pressed="${supported}">
                                <span class="tabular">${supported ? `&#10003; ${d.supportCount || 0}` : `Dukung (${d.supportCount || 0})`}</span>
                              </button>
                              <a href="#musyawarah/${esc(d.id)}" class="btn btn-primary btn-sm">Buka &rarr;</a>
                            </div>
                          </div>
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
              </div>`
        }
      </div>
    `;

    const distSel = document.getElementById("forum-dist-select");
    if (distSel) distSel.addEventListener("change", (e) => { ui.discussionDistrict = e.target.value; renderRoute(); });
    const sortSel = document.getElementById("forum-sort-select");
    if (sortSel) sortSel.addEventListener("change", (e) => { ui.discussionSort = e.target.value; renderRoute(); });

    document.querySelectorAll("[data-support-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-support-topic");
        const topic = state.discussions.find((x) => x.id === id);
        if (!topic) return;
        state.supportedDiscussionIds = state.supportedDiscussionIds || [];
        if (state.supportedDiscussionIds.includes(id)) {
          state.supportedDiscussionIds = state.supportedDiscussionIds.filter((x) => x !== id);
          topic.supportCount = Math.max(0, (topic.supportCount || 1) - 1);
        } else {
          state.supportedDiscussionIds.push(id);
          topic.supportCount = (topic.supportCount || 0) + 1;
        }
        saveState();
        renderRoute();
      });
    });

    document.querySelectorAll("[data-join-evt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-join-evt");
        const ev = (state.events || []).find((x) => x.id === id);
        if (!ev) return;
        requireCapOrRun("mendaftar kegiatan kerja bakti", "joinVolunteer", () => {
          state.joinedEventIds = state.joinedEventIds || [];
          if (state.joinedEventIds.includes(id)) {
            state.joinedEventIds = state.joinedEventIds.filter((x) => x !== id);
            ev.participants = Math.max(0, ev.participants - 1);
            showToast(`Pendaftaran ${ev.title} dibatalkan.`);
          } else {
            state.joinedEventIds.push(id);
            ev.participants += 1;
            addNotification(`Terdaftar pada kerja bakti: ${ev.title} (${ev.day} ${ev.month}).`, "#akun");
            showToast(`Terdaftar pada ${ev.title}.`);
          }
          saveState();
          renderRoute();
        });
      });
    });

    document.querySelectorAll("[data-flag-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-flag-topic");
        const topic = state.discussions.find((x) => x.id === id);
        if (!topic || topic.flagged) return;
        topic.flagged = true;
        addAudit(`Topik musyawarah ${id} dilaporkan ke antrean moderator.`);
        saveState();
        showToast("Topik dikirim ke antrean Moderasi Admin.");
        renderRoute();
      });
    });

    document.getElementById("btn-new-topic").addEventListener("click", () => {
      requireCapOrRun("membuat topik musyawarah", "createReport", () => {
        openModal(
          "Buat Topik Musyawarah Baru",
          "Topik langsung tayang secara terbuka dan dimoderasi setelah tayang.",
          `
            <form id="topic-form" class="field" style="gap:12px;" novalidate>
              <div class="field">
                <label class="field-label" for="top-title">Judul Pembahasan (Wajib)</label>
                <input class="input" id="top-title" autofocus required maxlength="110" placeholder="Contoh: Usulan jadwal pembersihan saluran RW 02" />
              </div>
              <div class="field">
                <label class="field-label" for="top-dist">Kecamatan</label>
                <select class="select" id="top-dist">
                  ${DATA.DISTRICTS.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="top-body">Pokok Bahasan (Wajib)</label>
                <textarea class="textarea" id="top-body" required placeholder="Uraikan masalah bersama dan usulan tindakan warga."></textarea>
                <span class="field-error" id="top-err" hidden></span>
              </div>
              <div style="display:flex; gap:8px; justify-content:flex-end;">
                <button type="button" class="btn btn-outline" id="m-cancel">Batal</button>
                <button type="submit" class="btn btn-primary">Terbitkan Topik</button>
              </div>
            </form>
          `,
          (root) => {
            root.querySelector("#m-cancel").addEventListener("click", closeModal);
            root.querySelector("#topic-form").addEventListener("submit", (e) => {
              e.preventDefault();
              const title = root.querySelector("#top-title").value.trim();
              const district = root.querySelector("#top-dist").value;
              const body = root.querySelector("#top-body").value.trim();
              if (!title || !body) {
                const err = root.querySelector("#top-err");
                err.textContent = "Judul dan pokok bahasan wajib diisi.";
                err.hidden = false;
                return;
              }
              const id = `MSW-${String(state.discussions.length + 1).padStart(2, "0")}`;
              state.discussions.unshift({
                id,
                title,
                district,
                linkedReportId: null,
                authorLabel: `${getUser().name} (${getUser().shortRole})`,
                createdAt: nowLabel(),
                body,
                supportCount: 1,
                flagged: false,
                hiddenByModerator: false,
                comments: []
              });
              addAudit(`Topik musyawarah baru ${id} diterbitkan.`);
              saveState();
              closeModal();
              showToast("Topik musyawarah diterbitkan.");
              window.location.hash = `#musyawarah/${id}`;
            });
          }
        );
      });
    });
  }

