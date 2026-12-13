"use strict";
  function renderCommunitiesView(main) {
    const u = getUser();
    const isStaffOnly = u.role === "petugas" || u.role === "admin";
    const allList = state.communities || DATA.COMMUNITIES;
    const selDistrict = ui.communityDistrict || "all";
    const list = allList.filter((c) => selDistrict === "all" || c.district === selDistrict);

    main.innerHTML = `
      <div class="container">
        <div class="page-head">
          <div>
            <h1>Komunitas Wilayah</h1>
            <p>Relawan dan pengurus wilayah terdaftar per kecamatan yang membantu verifikasi lapangan laporan warga.</p>
          </div>
        </div>

        <div class="panel panel-pad" style="padding:var(--s-3) var(--s-4); margin-bottom:var(--s-4); display:flex; flex-wrap:wrap; gap:var(--s-2); align-items:center;">
          <label class="field-label" for="com-district-filter" style="margin:0;">Wilayah Kecamatan:</label>
          <select class="select" id="com-district-filter" style="width:auto;" aria-label="Filter kecamatan komunitas">
            <option value="all" ${selDistrict === "all" ? "selected" : ""}>Semua Kecamatan (${allList.length})</option>
            ${DATA.DISTRICTS.map((d) => `<option value="${esc(d)}" ${selDistrict === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
          </select>
          ${u.wilayah ? `<button type="button" class="btn btn-outline btn-sm" id="com-my-district">Hanya ${esc(u.wilayah)}</button>` : ""}
          <span class="tag-subtle tabular" style="margin-left:auto;">${list.length} komunitas aktif</span>
        </div>

        ${
          list.length === 0
            ? `<div class="empty-state"><h2>Belum ada komunitas terdaftar di kecamatan ini</h2><p>Pilih "Semua Kecamatan" untuk melihat komunitas wilayah lain di Kota Semarang.</p></div>`
            : `<div class="grid-cards grid-cards-3">
          ${list
            .map((c) => {
              const joined = (state.joinedCommunityIds || []).includes(c.id);
              return `
                <article class="panel" style="display:flex; flex-direction:column;">
                  <div style="aspect-ratio:16/9; background:var(--surface-panel); border-bottom:1px solid var(--border-hairline); overflow:hidden;">
                    <img src="${esc(c.photo)}" alt="${esc(c.name)}" width="400" height="225" loading="lazy" style="width:100%; height:100%; object-fit:cover; display:block;" />
                  </div>
                  <div style="padding:var(--s-4); display:flex; flex-direction:column; gap:8px; flex:1;">
                    <div class="ledger-top">
                      <span class="badge badge-tuntas">${esc(c.district)}</span>
                      <span class="tag-subtle">${esc(c.focus)}</span>
                    </div>
                    <h2 style="font-size:var(--text-base);">${esc(c.name)}</h2>
                    <p style="font-size:var(--text-xs); color:var(--ink-700);">${esc(c.description)}</p>
                    <div class="svc-foot" style="margin-top:auto;">
                      <span class="tag-subtle tabular"><strong>${c.members}</strong> anggota &middot; ${c.verifiedReports} verifikasi</span>
                      ${
                        isStaffOnly
                          ? `<span class="tag-subtle">Mode Pantau</span>`
                          : `<button type="button" class="btn ${joined ? "btn-teal" : "btn-outline"} btn-sm" data-join-com="${esc(c.id)}">${joined ? "Bergabung" : "Gabung"}</button>`
                      }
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

    const distSel = document.getElementById("com-district-filter");
    if (distSel) distSel.addEventListener("change", (e) => { ui.communityDistrict = e.target.value; renderRoute(); });
    const myDistBtn = document.getElementById("com-my-district");
    if (myDistBtn) myDistBtn.addEventListener("click", () => { ui.communityDistrict = u.wilayah; renderRoute(); });

    document.querySelectorAll("[data-join-com]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-join-com");
        const c = (state.communities || []).find((x) => x.id === id);
        if (!c) return;
        requireCapOrRun("bergabung ke komunitas", "joinVolunteer", () => {
          state.joinedCommunityIds = state.joinedCommunityIds || [];
          if (state.joinedCommunityIds.includes(id)) {
            state.joinedCommunityIds = state.joinedCommunityIds.filter((x) => x !== id);
            c.members = Math.max(0, c.members - 1);
            showToast(`Keluar dari ${c.name}.`);
          } else {
            state.joinedCommunityIds.push(id);
            c.members += 1;
            showToast(`Bergabung ke ${c.name}.`);
          }
          saveState();
          renderRoute();
        });
      });
    });
  }

  /* ========================================================================
     VIEW 5D: KAMPANYE & BUKTI TUNTAS (#aksi)
     ======================================================================== */
