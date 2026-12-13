"use strict";
  function renderServicesView(main) {
    const q = ui.serviceFilters.q.trim().toLowerCase();
    const list = DATA.SERVICES.filter((s) => {
      if (ui.serviceFilters.type !== "all" && s.type !== ui.serviceFilters.type) return false;
      if (q && !`${s.title} ${s.category} ${s.summary} ${s.agency}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const digitalList = list.filter((s) => s.type === "formulir_digital");
    const loketList = list.filter((s) => s.type === "katalog_loket");

    main.innerHTML = `
      <div class="container">
        <section class="svc-intro svc-intro-centered" aria-label="Pengantar layanan harian">
          <div class="svc-intro-copy">
            <span class="tag-subtle" style="font-weight:700; color:var(--teal-700); text-transform:uppercase; letter-spacing:0.06em;">Layanan Publik Kota Semarang</span>
            <h1>Layanan Harian Warga</h1>
            <p>Akses pengajuan daring nyata (Si D'nOK Disdukcapil, Angkut Sampah DLH, Usulan Kerja Bakti Wilayah) serta direktori loket MPP &amp; Puskesmas Kota Semarang.</p>
            <div class="svc-intro-actions">
              <label for="svc-search" style="position:absolute; width:1px; height:1px; overflow:hidden;">Cari layanan</label>
              <input type="search" class="input" id="svc-search" style="width:min(320px, 100%);" placeholder="Cari Si D'nOK, sampah, kerja bakti, MPP..." value="${esc(ui.serviceFilters.q)}" />
              <a href="#akun" class="btn btn-outline btn-sm" id="svc-track-btn">Lacak Pengajuan (${state.serviceTickets.length})</a>
              <a href="#komunitas" class="btn btn-teal btn-sm">Jadwal Kerja Bakti (${(state.events || []).length})</a>
            </div>
            <div class="svc-official-shortcuts" aria-label="Pintasan portal resmi Kota Semarang">
              <span class="tag-subtle" style="font-weight:700;">Pintasan Web Resmi:</span>
              <a href="https://sidnok.semarangkota.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Si D'nOK &#8599;</a>
              <a href="https://dlh.semarangkota.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">DLH Semarang &#8599;</a>
              <a href="https://mpp.semarangkota.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">MPP Semarang &#8599;</a>
              <a href="https://dinkes.semarangkota.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Dinkes &#8599;</a>
              <a href="https://e-pbb.semarangkota.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">e-PBB &#8599;</a>
              <a href="https://laporsemar.semarangkota.go.id/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Lapor Semar &#8599;</a>
            </div>
          </div>
        </section>

        <div class="chip-group" style="margin-bottom:20px;" role="group" aria-label="Filter jenis layanan">
          <button type="button" class="chip-btn ${ui.serviceFilters.type === "all" ? "is-active" : ""}" data-stype="all" aria-pressed="${ui.serviceFilters.type === "all"}">Semua (${DATA.SERVICES.length})</button>
          <button type="button" class="chip-btn ${ui.serviceFilters.type === "formulir_digital" ? "is-active" : ""}" data-stype="formulir_digital" aria-pressed="${ui.serviceFilters.type === "formulir_digital"}">Formulir Digital</button>
          <button type="button" class="chip-btn ${ui.serviceFilters.type === "katalog_loket" ? "is-active" : ""}" data-stype="katalog_loket" aria-pressed="${ui.serviceFilters.type === "katalog_loket"}">Katalog &amp; Loket</button>
        </div>

        ${
          list.length === 0
            ? `<div class="empty-state">
                 <h2>Layanan tidak ditemukan</h2>
                 <p>Tidak ada layanan yang cocok dengan kata kunci tersebut.</p>
                 <button type="button" class="btn btn-outline btn-sm" id="svc-reset">Tampilkan Semua Layanan</button>
               </div>`
            : `
              ${
                digitalList.length > 0
                  ? `
                    <section style="margin-bottom:28px;">
                      <div class="section-head">
                        <h2>Pengajuan Daring &amp; Pelacakan</h2>
                        <span class="tag-subtle">Formulir terintegrasi dengan nomor lacak akun</span>
                      </div>
                      <div class="grid-cards">
                        ${digitalList
                          .map(
                            (s) => `
                            <article class="svc-digital-card">
                              <div class="svc-digital-media">
                                <img src="${esc(s.illustration || "assets/img/svc-admin.jpg")}" alt="${esc(s.title)}" width="380" height="240" loading="lazy" />
                              </div>
                              <div class="svc-digital-body">
                                <div>
                                  <div class="ledger-top" style="margin-bottom:6px;">
                                    <span class="badge badge-tuntas">${esc(s.typeLabel)}</span>
                                    <span class="tag-subtle">${esc(s.agency)}</span>
                                  </div>
                                  <h3 style="margin-bottom:6px;">${esc(s.title)}</h3>
                                  <p style="font-size:var(--text-sm);">${esc(s.summary)}</p>
                                </div>
                                <div class="svc-foot">
                                  <span class="tag-subtle">${esc(s.sla)}</span>
                                  <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                    ${s.officialUrl ? `<a href="${esc(s.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Web Resmi &#8599;</a>` : ""}
                                    <a href="#layanan/${esc(s.slug)}" class="btn btn-primary btn-sm">Isi Formulir</a>
                                  </div>
                                </div>
                              </div>
                            </article>
                          `
                          )
                          .join("")}
                      </div>
                    </section>
                  `
                  : ""
              }

              ${
                loketList.length > 0
                  ? `
                    <section>
                      <div class="section-head">
                        <h2>Direktori Syarat &amp; Loket Tatap Muka</h2>
                        <span class="tag-subtle">Panduan dokumen resmi sebelum datang ke loket</span>
                      </div>
                      <div class="ledger">
                        ${loketList
                          .map(
                            (s) => `
                            <div class="ledger-row" style="align-items:center;">
                              <div class="thumb-md"><img src="${esc(s.illustration || "assets/img/svc-health.jpg")}" alt="" width="72" height="72" loading="lazy" /></div>
                              <div class="ledger-main">
                                <div class="ledger-top">
                                  <span class="badge badge-diverifikasi">${esc(s.typeLabel)}</span>
                                  <span class="tag-subtle">${esc(s.agency)} &middot; ${esc(s.sla)}</span>
                                </div>
                                <h3 class="ledger-title">${esc(s.title)}</h3>
                                <div class="ledger-sub">${esc(s.summary)} Lokasi: <strong>${esc(s.loketAddress)}</strong></div>
                              </div>
                              <div style="display:flex; gap:6px; flex-wrap:wrap; flex-shrink:0;">
                                ${s.officialUrl ? `<a href="${esc(s.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Web Resmi &#8599;</a>` : ""}
                                <a href="#layanan/${esc(s.slug)}" class="btn btn-outline btn-sm">Syarat &amp; Peta</a>
                              </div>
                            </div>
                          `
                          )
                          .join("")}
                      </div>
                    </section>
                  `
                  : ""
              }
            `
        }
      </div>
    `;

    document.getElementById("svc-search").addEventListener("input", (e) => {
      const pos = e.target.selectionStart || e.target.value.length;
      ui.serviceFilters.q = e.target.value;
      renderRoute();
      const next = document.getElementById("svc-search");
      if (next) {
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch (_) {}
      }
    });
    document.querySelectorAll("[data-stype]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.serviceFilters.type = btn.getAttribute("data-stype");
        renderRoute();
      });
    });
    const trackBtn = document.getElementById("svc-track-btn");
    if (trackBtn) trackBtn.addEventListener("click", () => { ui.akunTab = "layanan"; });
    const rst = document.getElementById("svc-reset");
    if (rst) rst.addEventListener("click", () => { ui.serviceFilters = { q: "", type: "all" }; renderRoute(); });
  }

