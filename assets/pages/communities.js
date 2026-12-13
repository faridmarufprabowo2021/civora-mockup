"use strict";
  function renderCommunitiesView(main) {
    const u = getUser();
    const isStaffOnly = u.role === "petugas" || u.role === "admin";
    const allList = state.communities || DATA.COMMUNITIES;
    const allEvents = state.events || DATA.COMMUNITY_EVENTS;
    const selDistrict = ui.communityDistrict || "all";
    const selKelurahan = ui.communityKelurahan || "all";
    const selScope = ui.communityScope || "all";
    const kelurahanOpts = selDistrict !== "all" && DATA.KELURAHAN_BY_DISTRICT ? (DATA.KELURAHAN_BY_DISTRICT[selDistrict] || []) : [];
    const list = allList.filter((c) => selDistrict === "all" || c.district === selDistrict);
    const events = allEvents.filter((ev) => {
      if (selDistrict !== "all" && ev.district !== selDistrict) return false;
      if (selKelurahan !== "all" && !`${ev.location} ${ev.title}`.toLowerCase().includes(selKelurahan.replace(/^Kel\.\s*/i, "").toLowerCase())) return false;
      const evScope = ev.scope || "wilayah";
      if (selScope !== "all" && evScope !== selScope) return false;
      return true;
    });

    main.innerHTML = `
      <div class="container">
        <div class="page-head">
          <div>
            <h1>Komunitas Lapangan &amp; Kerja Bakti</h1>
            <p>Agenda kerja bakti RT/RW disaring per kecamatan agar warga hanya melihat kegiatan di wilayahnya (tidak menumpuk 1 kota).</p>
          </div>
          ${u.role === "komunitas" || u.role === "admin" ? `<button type="button" class="btn btn-primary" id="btn-create-event">${u.role === "admin" ? "Buat Agenda Skala Kota" : `Buat Kerja Bakti (${esc(u.wilayah || "Wilayah")})`}</button>` : ""}
        </div>

        <div class="panel panel-pad" style="padding:var(--s-3) var(--s-4); margin-bottom:var(--s-4); display:flex; flex-wrap:wrap; gap:var(--s-2); align-items:center;">
          <label class="field-label" for="com-district-filter" style="margin:0;">Wilayah Kecamatan:</label>
          <select class="select" id="com-district-filter" style="width:auto;" aria-label="Filter kecamatan komunitas dan kerja bakti">
            <option value="all" ${selDistrict === "all" ? "selected" : ""}>Semua Kecamatan (${allEvents.length} agenda)</option>
            ${DATA.DISTRICTS.map((d) => `<option value="${esc(d)}" ${selDistrict === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
          </select>
          ${
            kelurahanOpts.length > 0
              ? `<select class="select" id="com-kelurahan-filter" style="width:auto;" aria-label="Filter kelurahan">
                   <option value="all" ${selKelurahan === "all" ? "selected" : ""}>Semua Kelurahan (${kelurahanOpts.length})</option>
                   ${kelurahanOpts.map((k) => `<option value="${esc(k)}" ${selKelurahan === k ? "selected" : ""}>${esc(k)}</option>`).join("")}
                 </select>`
              : ""
          }
          <select class="select" id="com-scope-filter" style="width:auto;" aria-label="Filter skala kegiatan">
            <option value="all" ${selScope === "all" ? "selected" : ""}>Semua Skala</option>
            <option value="kota" ${selScope === "kota" ? "selected" : ""}>Skala Kecamatan / Kota</option>
            <option value="wilayah" ${selScope === "wilayah" ? "selected" : ""}>Swadaya RW / Kelurahan</option>
          </select>
          ${u.wilayah ? `<button type="button" class="btn btn-outline btn-sm" id="com-my-district">Hanya ${esc(u.wilayah)}</button>` : ""}
          <span class="tag-subtle tabular" style="margin-left:auto;">${list.length} komunitas &middot; ${events.length} agenda</span>
        </div>

        <div class="section-head"><h2>Komunitas Wilayah Terdaftar (${list.length})</h2></div>
        ${
          list.length === 0
            ? `<div class="empty-state" style="margin-bottom:28px;"><h3>Belum ada komunitas terdaftar di filter ini</h3><p>Pilih "Semua Kecamatan" untuk melihat komunitas wilayah lain di Kota Semarang.</p></div>`
            : `<div class="grid-cards grid-cards-3" style="margin-bottom:28px;">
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
                    <h3 style="font-size:var(--text-base);">${esc(c.name)}</h3>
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

        <div class="section-head"><h2>Agenda Kerja Bakti (${events.length})</h2></div>
        ${
          events.length === 0
            ? `<div class="empty-state"><h3>Belum ada jadwal kerja bakti di filter ini</h3><p>Ubah pilihan kecamatan atau skala kegiatan untuk melihat jadwal lainnya.</p></div>`
            : `<div class="ledger">
          ${events
            .map((ev) => {
              const joined = (state.joinedEventIds || []).includes(ev.id);
              const scopeBadge = (ev.scope || "wilayah") === "kota"
                ? `<span class="badge badge-tuntas">${esc(ev.scopeLabel || "Skala Kecamatan / Kota")}</span>`
                : `<span class="tag-subtle">${esc(ev.scopeLabel || "Swadaya RW / Kelurahan")}</span>`;
              return `
                <div class="ledger-row" style="align-items:center;">
                  <div class="date-stamp">
                    <span class="date-stamp-month">${esc(ev.month)}</span>
                    <span class="date-stamp-day tabular">${esc(ev.day)}</span>
                    <span class="date-stamp-time tabular">${esc(ev.time.replace(" WIB", ""))}</span>
                  </div>
                  <div class="ledger-main">
                    <div class="ledger-top">
                      <span class="badge badge-diverifikasi">${esc(ev.district)}</span>
                      ${scopeBadge}
                      ${ev.linkedReportId ? `<a href="#laporan/${esc(ev.linkedReportId)}" class="dossier-code">Terkait ${esc(ev.linkedReportId)}</a>` : ""}
                    </div>
                    <h3 class="ledger-title">${esc(ev.title)}</h3>
                    <div class="ledger-sub">${esc(ev.location)} &middot; ${esc(ev.organizer)} &middot; <strong class="tabular">${ev.participants}/${ev.quota}</strong> peserta</div>
                  </div>
                  ${
                    isStaffOnly
                      ? `<span class="tag-subtle">Khusus Warga</span>`
                      : `<button type="button" class="btn ${joined ? "btn-teal" : "btn-primary"} btn-sm" data-com-evt="${esc(ev.id)}">${joined ? "Terdaftar" : "Daftar Ikut"}</button>`
                  }
                </div>
              `;
            })
            .join("")}
        </div>`
        }
      </div>
    `;

    const distSel = document.getElementById("com-district-filter");
    if (distSel) distSel.addEventListener("change", (e) => { ui.communityDistrict = e.target.value; ui.communityKelurahan = "all"; renderRoute(); });
    const kelSel = document.getElementById("com-kelurahan-filter");
    if (kelSel) kelSel.addEventListener("change", (e) => { ui.communityKelurahan = e.target.value; renderRoute(); });
    const scopeSel = document.getElementById("com-scope-filter");
    if (scopeSel) scopeSel.addEventListener("change", (e) => { ui.communityScope = e.target.value; renderRoute(); });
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

    document.querySelectorAll("[data-com-evt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-com-evt");
        const ev = (state.events || []).find((x) => x.id === id);
        if (!ev) return;
        requireCapOrRun("mendaftar kerja bakti", "joinVolunteer", () => {
          state.joinedEventIds = state.joinedEventIds || [];
          if (state.joinedEventIds.includes(id)) {
            state.joinedEventIds = state.joinedEventIds.filter((x) => x !== id);
            ev.participants = Math.max(0, ev.participants - 1);
            showToast("Pendaftaran dibatalkan.");
          } else {
            state.joinedEventIds.push(id);
            ev.participants += 1;
            addNotification(`Terdaftar pada kerja bakti: ${ev.title}.`, "#akun");
            showToast(`Terdaftar pada ${ev.title}.`);
          }
          saveState();
          renderRoute();
        });
      });
    });

    const createEvtBtn = document.getElementById("btn-create-event");
    if (createEvtBtn) {
      createEvtBtn.addEventListener("click", () => {
        openModal(
          "Buat Jadwal Kerja Bakti",
          "Agenda baru otomatis tampil di halaman Komunitas dan Musyawarah Warga.",
          `
            <form id="evt-form" class="field" style="gap:12px;" novalidate>
              <div class="field"><label class="field-label" for="ev-title">Nama Kegiatan (Wajib)</label><input class="input" id="ev-title" autofocus required placeholder="Contoh: Pembersihan Saluran RW 02" /></div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                <div class="field"><label class="field-label" for="ev-day">Tanggal (Des)</label><input class="input tabular" id="ev-day" value="22" required /></div>
                <div class="field"><label class="field-label" for="ev-time">Jam Mulai</label><input class="input tabular" id="ev-time" value="07.30 WIB" required /></div>
              </div>
              <div class="field"><label class="field-label" for="ev-loc">Titik Kumpul (Wajib)</label><input class="input" id="ev-loc" required placeholder="Balai RW 04 Tembalang" /><span class="field-error" id="ev-err" hidden></span></div>
              <div style="display:flex; gap:8px; justify-content:flex-end;">
                <button type="button" class="btn btn-outline" id="m-cancel">Batal</button>
                <button type="submit" class="btn btn-primary">Terbitkan Jadwal</button>
              </div>
            </form>
          `,
          (root) => {
            root.querySelector("#m-cancel").addEventListener("click", closeModal);
            root.querySelector("#evt-form").addEventListener("submit", (e) => {
              e.preventDefault();
              const title = root.querySelector("#ev-title").value.trim();
              const loc = root.querySelector("#ev-loc").value.trim();
              if (!title || !loc) {
                const err = root.querySelector("#ev-err");
                err.textContent = "Nama kegiatan dan titik kumpul wajib diisi.";
                err.hidden = false;
                return;
              }
              state.events.unshift({
                id: "EVT-" + String(state.events.length + 1).padStart(2, "0"),
                month: "Des",
                day: root.querySelector("#ev-day").value.trim() || "22",
                time: root.querySelector("#ev-time").value.trim() || "07.30 WIB",
                title,
                district: u.wilayah || "Kec. Tembalang",
                scope: u.role === "admin" ? "kota" : "wilayah",
                scopeLabel: u.role === "admin" ? "Skala Kecamatan / Kota" : "Swadaya RW / Kelurahan",
                location: loc,
                organizer: u.name,
                linkedReportId: null,
                participants: 1,
                quota: 25,
                photo: "assets/img/prop-green.jpg"
              });
              addAudit(`Komunitas menerbitkan jadwal kerja bakti: ${title}.`);
              saveState();
              closeModal();
              showToast("Jadwal kerja bakti diterbitkan.");
              renderRoute();
            });
          }
        );
      });
    }
  }

  /* ========================================================================
     VIEW 5D: KAMPANYE & BUKTI TUNTAS (#aksi)
     ======================================================================== */
