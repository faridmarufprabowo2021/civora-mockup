"use strict";
  function renderCreateReportView(main) {
    const u = getUser();
    if (!canRole(u.role, "createReport")) {
      main.innerHTML = `
        <div class="container">
          <section class="panel panel-pad" style="max-width:640px; margin:24px auto;">
            <span class="badge badge-ditolak" style="margin-bottom:10px;">Pemisahan Kewenangan (RBAC)</span>
            <h1 style="margin-bottom:8px;">Akses Buat Laporan Dibatasi untuk Peran ${esc(u.shortRole)}</h1>
            <p style="margin-bottom:16px; color:var(--ink-700);">
              Sesuai prinsip tata kelola CIVORA, akun <strong>${esc(u.shortRole)}</strong> bertugas memverifikasi, menindaklanjuti, atau memoderasi laporan—bukan membuat laporan warga baru.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <a href="#laporan" class="btn btn-primary">Buka Daftar Laporan</a>
              <a href="#dashboard" class="btn btn-outline">Kembali ke Ringkasan</a>
            </div>
          </section>
        </div>
      `;
      return;
    }

    let rawSaved = null;
    try { rawSaved = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch (_) {}
    const draftState = rawSaved || {
      lat: -6.9906,
      lng: 110.4231,
      district: "Kec. Semarang Tengah",
      kelurahan: "Kel. Karangkidul",
      address: "Kawasan Simpang Lima, Kec. Semarang Tengah",
      category: "jalan",
      urgency: "normal",
      title: "",
      description: "",
      photoDataUrl: ""
    };
    const getKelurahanOptions = (dist) => (DATA.KELURAHAN_BY_DISTRICT && DATA.KELURAHAN_BY_DISTRICT[dist]) || [];
    if (!draftState.kelurahan || !getKelurahanOptions(draftState.district).includes(draftState.kelurahan)) {
      draftState.kelurahan = getKelurahanOptions(draftState.district)[0] || "";
    }

    let step = ui.reportStep && [1, 2, 3].includes(ui.reportStep) ? ui.reportStep : 1;

    const stepsMeta = [
      { num: 1, title: "Lokasi & Duplikat" },
      { num: 2, title: "Masalah & Foto" },
      { num: 3, title: "Tinjau & Kirim" }
    ];

    function persistDraft() {
      saveDraft(draftState);
      const ind = document.getElementById("draft-indicator");
      if (ind) ind.textContent = `Draf tersimpan ${nowLabel().slice(11)}`;
    }

    function goToStep(nextStep) {
      step = nextStep;
      ui.reportStep = nextStep;
      destroyMaps();
      renderStep();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function renderNearbyDuplicatesHtml() {
      const nearby = state.reports
        .filter(
          (r) =>
            r.status !== "tuntas" &&
            r.status !== "ditolak" &&
            r.status !== "digabung" &&
            haversineMeters(draftState.lat, draftState.lng, r.lat, r.lng) <= 350
        )
        .map((r) => ({
          r,
          distM: Math.round(haversineMeters(draftState.lat, draftState.lng, r.lat, r.lng)),
          sameCat: r.category === draftState.category
        }))
        .sort((a, b) => (a.sameCat !== b.sameCat ? (a.sameCat ? -1 : 1) : a.distM - b.distM));

      if (nearby.length === 0) return "";
      const top = nearby.slice(0, 3);
      return `
        <div class="banner banner-warning" style="flex-direction:column; align-items:stretch; gap:8px;">
          <div>
            <strong>Ditemukan ${nearby.length} laporan aktif dalam radius 350 m:</strong>
            Periksa daftar di bawah sebelum membuat laporan baru agar tidak duplikat.
          </div>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${top
              .map(
                ({ r, distM, sameCat }) => `
              <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; padding-top:6px; border-top:1px solid var(--warning-border);">
                <div style="font-size:var(--text-xs);">
                  <strong>${esc(r.id)}</strong> (~${distM} m${sameCat ? " · Kategori sama" : ""}): "${esc(r.title)}" (${esc(DATA.STATUS_META[r.status].label)})
                </div>
                <a href="#laporan/${esc(r.id)}" class="btn btn-outline btn-sm">Ikut Pantau ${esc(r.id)}</a>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
    }

    function renderStep() {
      const catObj = getCategory(draftState.category);
      const urgLabel = draftState.urgency === "kritis" ? "Kritis" : draftState.urgency === "tinggi" ? "Tinggi" : "Normal";

      let stepBody = "";
      if (step === 1) {
        stepBody = `
          <section class="panel">
            <div class="panel-head">
              <h2 class="panel-title">Langkah 1: Tandai Titik Lokasi</h2>
              <button type="button" class="btn btn-outline btn-sm" id="btn-browser-gps">Gunakan Lokasi Saya</button>
            </div>
            <div style="padding:10px var(--s-4); border-bottom:1px solid var(--border-hairline); display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
              <span class="tag-subtle">Lompat cepat:</span>
              ${LANDMARKS.map((lm, idx) => `<button type="button" class="pulse-pause-btn" data-lm-idx="${idx}">${esc(lm.label)}</button>`).join("")}
            </div>
            <div style="height:280px; border-bottom:1px solid var(--border);">
              <div id="picker-map"></div>
            </div>
            <div class="panel-pad" style="display:flex; flex-direction:column; gap:14px;">
              <p class="field-hint">Geser pin utama atau ketuk peta untuk menandai titik tepat masalah. Pin kecil menunjukkan laporan aktif warga lain.</p>
              <div id="dup-warning-box">${renderNearbyDuplicatesHtml()}</div>
              <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px;">
                <div class="field">
                  <label class="field-label" for="rep-district">Kecamatan</label>
                  <select class="select" id="rep-district">
                    ${DATA.DISTRICTS.map((d) => `<option value="${esc(d)}" ${draftState.district === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="field-label" for="rep-kelurahan">Kelurahan</label>
                  <select class="select" id="rep-kelurahan">
                    ${getKelurahanOptions(draftState.district).map((k) => `<option value="${esc(k)}" ${draftState.kelurahan === k ? "selected" : ""}>${esc(k)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="field-label" for="rep-coords">Koordinat Terkunci</label>
                  <input class="input tabular" id="rep-coords" readonly value="${draftState.lat.toFixed(5)}, ${draftState.lng.toFixed(5)}" />
                </div>
              </div>
              <div class="field">
                <label class="field-label" for="rep-address">Patokan Lokasi / Nama Jalan (Wajib)</label>
                <input class="input" id="rep-address" required value="${esc(draftState.address)}" placeholder="Contoh: Depan Halte Jl. Pandanaran KM 2" />
                <span class="field-error" id="err-address" hidden></span>
              </div>
              <div class="wiz-foot">
                <button type="button" class="btn btn-outline" id="btn-save-draft">Simpan Draf</button>
                <button type="button" class="btn btn-primary" id="btn-step1-next">Lanjut: Detail Masalah &rarr;</button>
              </div>
            </div>
          </section>
        `;
      } else if (step === 2) {
        stepBody = `
          <section class="panel">
            <div class="panel-head">
              <h2 class="panel-title">Langkah 2: Jelaskan Masalah &amp; Lampirkan Foto</h2>
            </div>
            <div class="panel-pad" style="display:flex; flex-direction:column; gap:16px;">
              <div class="field">
                <span class="field-label" id="cat-group-lbl">Kategori Masalah</span>
                <div class="chip-group" role="group" aria-labelledby="cat-group-lbl" id="cat-chips">
                  ${DATA.CATEGORIES.map(
                    (c) => `<button type="button" class="chip-btn ${draftState.category === c.id ? "is-active" : ""}" data-cat="${esc(c.id)}" aria-pressed="${draftState.category === c.id}">
                      <span class="cat-dot" style="background:${c.color}; display:inline-block; margin-right:6px;"></span>${esc(c.label)}
                    </button>`
                  ).join("")}
                </div>
              </div>

              <div class="field">
                <label class="field-label" for="rep-urgency">Tingkat Urgensi Lapangan</label>
                <select class="select" id="rep-urgency">
                  <option value="normal" ${draftState.urgency === "normal" ? "selected" : ""}>Normal (keluhan rutin fasilitas atau kebersihan)</option>
                  <option value="tinggi" ${draftState.urgency === "tinggi" ? "selected" : ""}>Tinggi (mengganggu kelancaran akses harian warga)</option>
                  <option value="kritis" ${draftState.urgency === "kritis" ? "selected" : ""}>Kritis (membahayakan keselamatan langsung)</option>
                </select>
              </div>

              <div class="field">
                <label class="field-label" for="rep-desc">Deskripsi Kondisi (Wajib, maks. 280 karakter)</label>
                <textarea class="textarea" id="rep-desc" maxlength="280" required placeholder="Jelaskan kondisi dan ukuran masalah agar petugas membawa peralatan yang tepat.">${esc(draftState.description)}</textarea>
                <div style="display:flex; justify-content:space-between; gap:8px;">
                  <span class="field-error" id="err-desc" hidden></span>
                  <span class="field-hint tabular" style="margin-left:auto;" id="desc-count">${(draftState.description || "").length}/280</span>
                </div>
              </div>

              <div class="field">
                <label class="field-label" for="rep-title">Judul Singkat (Opsional)</label>
                <input class="input" id="rep-title" maxlength="90" value="${esc(draftState.title)}" placeholder="Kosongkan bila ingin dibuat otomatis dari kategori &amp; alamat" />
              </div>

              <div class="field">
                <label class="field-label" for="rep-photo">Foto Kondisi Lapangan (Opsional)</label>
                <input class="input" id="rep-photo" type="file" accept="image/*" />
                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-top:4px;">
                  <button type="button" class="btn btn-outline btn-sm" id="btn-sample-photo">Gunakan Foto Contoh</button>
                  ${draftState.photoDataUrl ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-photo">Hapus Foto</button>` : ""}
                  <span class="field-hint" id="rep-photo-status">${draftState.photoDataUrl ? "Foto siap dikirim (EXIF dihapus)." : "Belum ada foto dipilih."}</span>
                </div>
                ${
                  draftState.photoDataUrl
                    ? `<div style="margin-top:8px; max-width:260px; border-radius:var(--r-sm); overflow:hidden; border:1px solid var(--border);"><img src="${esc(draftState.photoDataUrl)}" alt="Pratinjau foto laporan" style="width:100%; aspect-ratio:16/10; object-fit:cover; display:block;" /></div>`
                    : ""
                }
                <p class="field-hint" style="margin-top:4px;">Metadata GPS dan kamera dihapus otomatis sebelum unggah. Hindari memotret wajah warga atau pelat nomor dari dekat.</p>
              </div>

              <div class="wiz-foot">
                <button type="button" class="btn btn-outline" id="btn-step2-prev">&larr; Ubah Lokasi</button>
                <button type="button" class="btn btn-primary" id="btn-step2-next">Lanjut: Tinjau Laporan &rarr;</button>
              </div>
            </div>
          </section>
        `;
      } else {
        const autoTitle = draftState.title.trim() || `${catObj.label} di ${draftState.address.trim().slice(0, 48)}`;
        stepBody = `
          <section class="panel">
            <div class="panel-head">
              <h2 class="panel-title">Langkah 3: Tinjau &amp; Kirim Laporan</h2>
            </div>
            <div class="panel-pad" style="display:flex; flex-direction:column; gap:16px;">
              <div class="wiz-review-card">
                <div class="wiz-review-row">
                  <span>Lokasi</span>
                  <div>
                    <strong>${esc(draftState.address)}</strong>
                    <div class="tag-subtle">${esc(draftState.kelurahan ? `${draftState.kelurahan}, ` : "")}${esc(draftState.district)} &middot; <span class="tabular">${draftState.lat.toFixed(5)}, ${draftState.lng.toFixed(5)}</span></div>
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm" data-jump-step="1">Ubah</button>
                </div>
                <div class="wiz-review-row">
                  <span>Masalah</span>
                  <div>
                    <strong>${esc(autoTitle)}</strong>
                    <div class="tag-subtle">${esc(catObj.label)} &middot; Urgensi ${esc(urgLabel)}</div>
                    <p style="font-size:var(--text-sm); margin-top:4px;">${esc(draftState.description)}</p>
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm" data-jump-step="2">Ubah</button>
                </div>
                <div class="wiz-review-row">
                  <span>Bukti Foto</span>
                  <div>
                    ${
                      draftState.photoDataUrl
                        ? `<img src="${esc(draftState.photoDataUrl)}" alt="Foto laporan" style="width:180px; aspect-ratio:16/10; object-fit:cover; border-radius:var(--r-sm); border:1px solid var(--border); display:block;" />`
                        : `<span class="tag-subtle">Tanpa lampiran foto</span>`
                    }
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm" data-jump-step="2">Ubah</button>
                </div>
              </div>

              <label style="display:flex; align-items:flex-start; gap:10px; font-size:var(--text-sm); color:var(--ink-700); cursor:pointer;">
                <input type="checkbox" id="rep-consent" style="margin-top:3px; width:18px; height:18px; flex-shrink:0;" />
                <span>Saya menyatakan laporan ini sesuai kondisi lapangan dan dapat dipertanggungjawabkan.</span>
              </label>
              <span class="field-error" id="err-consent" hidden></span>

              <div class="wiz-foot">
                <button type="button" class="btn btn-outline" id="btn-step3-prev">&larr; Kembali</button>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-outline" id="btn-save-draft">Simpan Draf</button>
                  <button type="button" class="btn btn-action" id="btn-submit-report">Kirim Laporan</button>
                </div>
              </div>
            </div>
          </section>
        `;
      }

      main.innerHTML = `
        <div class="container" style="max-width:820px;">
          <div class="page-head">
            <div>
              <h1>Buat Laporan Baru</h1>
              <p>Ikuti 3 langkah singkat: tandai titik lokasi, jelaskan masalah, lalu tinjau sebelum kirim.</p>
            </div>
            <span class="dossier-code" id="draft-indicator">Langkah ${step} dari 3</span>
          </div>

          <div class="banner banner-danger" style="margin-bottom:16px;" role="alert">
            <div>
              <strong>Keadaan darurat jiwa (kebakaran, kecelakaan berat, medis)?</strong>
              Hubungi langsung <strong>Call Center 112</strong>, jangan menunggu antrean peta.
            </div>
          </div>

          <nav class="wiz-stepper" aria-label="Tahapan buat laporan">
            ${stepsMeta
              .map((s) => {
                const stateCls = s.num < step ? "is-done" : s.num === step ? "is-active" : "";
                const clickable = s.num < step;
                return `
                  <button type="button" class="wiz-step ${stateCls}" ${clickable ? `data-jump-step="${s.num}"` : "disabled"} aria-current="${s.num === step ? "step" : "false"}">
                    <span class="wiz-step-num tabular">${s.num < step ? "&#10003;" : s.num}</span>
                    <span class="wiz-step-lbl">${esc(s.title)}</span>
                  </button>
                `;
              })
              .join("")}
          </nav>

          ${stepBody}
        </div>
      `;

      main.querySelectorAll("[data-jump-step]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = Number(btn.getAttribute("data-jump-step"));
          if (target >= 1 && target <= 3) goToStep(target);
        });
      });

      const saveBtn = document.getElementById("btn-save-draft");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          persistDraft();
          showToast("Draf tersimpan di perangkat untuk dilanjutkan kapan saja.");
        });
      }

      if (step === 1) {
        let marker = null;
        const map = createLeafletMap("picker-map", [draftState.lat, draftState.lng], 15, "standard");
        if (map) {
          state.reports
            .filter((r) => r.status !== "ditolak" && r.status !== "digabung")
            .forEach((r) => {
              window.L.marker([r.lat, r.lng], { icon: createPinIcon(r, true) })
                .addTo(map)
                .bindPopup(
                  `<div style="max-width:200px; font-family:var(--font-sans);">
                    <div style="font-size:11px; font-weight:700; color:#4E6072;">Laporan Aktif: ${esc(r.id)}</div>
                    <div style="font-size:12px; font-weight:700; margin:3px 0 6px;">${esc(r.title)}</div>
                    <a href="#laporan/${esc(r.id)}" style="font-size:11.5px; font-weight:700; color:#12355B; text-decoration:underline;">Ikut Pantau Laporan Ini</a>
                  </div>`
                );
            });

          marker = window.L.marker([draftState.lat, draftState.lng], {
            draggable: true,
            zIndexOffset: 500,
            icon: createPinIcon({ category: draftState.category, status: "diterima", urgency: draftState.urgency || "normal" })
          }).addTo(map);

          const onMove = (latlng) => {
            draftState.lat = latlng.lat;
            draftState.lng = latlng.lng;
            const coords = document.getElementById("rep-coords");
            if (coords) coords.value = `${latlng.lat.toFixed(5)}, ${latlng.lng.toFixed(5)}`;
            const dupBox = document.getElementById("dup-warning-box");
            if (dupBox) dupBox.innerHTML = renderNearbyDuplicatesHtml();
            persistDraft();
          };
          marker.on("dragend", () => onMove(marker.getLatLng()));
          map.on("click", (e) => {
            marker.setLatLng(e.latlng);
            onMove(e.latlng);
          });
        }

        main.querySelectorAll("[data-lm-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const lm = LANDMARKS[Number(btn.getAttribute("data-lm-idx"))];
            if (!lm) return;
            draftState.lat = lm.lat;
            draftState.lng = lm.lng;
            draftState.district = lm.district;
            draftState.kelurahan = getKelurahanOptions(lm.district)[0] || "";
            draftState.address = lm.address;
            document.getElementById("rep-district").value = lm.district;
            const kelSel = document.getElementById("rep-kelurahan");
            if (kelSel) {
              kelSel.innerHTML = getKelurahanOptions(lm.district).map((k) => `<option value="${esc(k)}">${esc(k)}</option>`).join("");
              kelSel.value = draftState.kelurahan;
            }
            document.getElementById("rep-address").value = lm.address;
            document.getElementById("rep-coords").value = `${lm.lat.toFixed(5)}, ${lm.lng.toFixed(5)}`;
            if (map && marker) {
              marker.setLatLng([lm.lat, lm.lng]);
              map.setView([lm.lat, lm.lng], 15);
            }
            const dupBox = document.getElementById("dup-warning-box");
            if (dupBox) dupBox.innerHTML = renderNearbyDuplicatesHtml();
            persistDraft();
          });
        });

        document.getElementById("btn-browser-gps").addEventListener("click", () => {
          const applyLoc = (lat, lng, msg) => {
            draftState.lat = lat;
            draftState.lng = lng;
            if (map && marker) {
              marker.setLatLng([lat, lng]);
              map.setView([lat, lng], 16);
            }
            const coords = document.getElementById("rep-coords");
            if (coords) coords.value = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
            const dupBox = document.getElementById("dup-warning-box");
            if (dupBox) dupBox.innerHTML = renderNearbyDuplicatesHtml();
            persistDraft();
            showToast(msg);
          };
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              (pos) => applyLoc(pos.coords.latitude, pos.coords.longitude, "Titik dipusatkan ke lokasi perangkat Anda."),
              () => applyLoc(-6.9905, 110.4230, "Akses GPS tidak diizinkan; dipusatkan ke Simpang Lima.")
            );
          } else {
            applyLoc(-6.9905, 110.4230, "Dipusatkan ke titik referensi Simpang Lima.");
          }
        });

        document.getElementById("rep-district").addEventListener("change", (e) => {
          draftState.district = e.target.value;
          const opts = getKelurahanOptions(draftState.district);
          draftState.kelurahan = opts[0] || "";
          const kelSel = document.getElementById("rep-kelurahan");
          if (kelSel) {
            kelSel.innerHTML = opts.map((k) => `<option value="${esc(k)}">${esc(k)}</option>`).join("");
            kelSel.value = draftState.kelurahan;
          }
          persistDraft();
        });
        document.getElementById("rep-kelurahan").addEventListener("change", (e) => {
          draftState.kelurahan = e.target.value;
          persistDraft();
        });
        document.getElementById("rep-address").addEventListener("input", (e) => {
          draftState.address = e.target.value;
          document.getElementById("err-address").hidden = true;
          persistDraft();
        });

        document.getElementById("btn-step1-next").addEventListener("click", () => {
          draftState.district = document.getElementById("rep-district").value;
          draftState.address = document.getElementById("rep-address").value.trim();
          if (!draftState.address) {
            const el = document.getElementById("err-address");
            el.textContent = "Isi patokan lokasi atau nama jalan agar petugas menemukan titik masalah.";
            el.hidden = false;
            document.getElementById("rep-address").focus();
            return;
          }
          persistDraft();
          goToStep(2);
        });
      } else if (step === 2) {
        main.querySelectorAll("#cat-chips .chip-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            draftState.category = btn.getAttribute("data-cat");
            main.querySelectorAll("#cat-chips .chip-btn").forEach((b) => {
              const active = b === btn;
              b.classList.toggle("is-active", active);
              b.setAttribute("aria-pressed", String(active));
            });
            persistDraft();
          });
        });

        document.getElementById("rep-urgency").addEventListener("change", (e) => {
          draftState.urgency = e.target.value;
          persistDraft();
        });
        document.getElementById("rep-title").addEventListener("input", (e) => {
          draftState.title = e.target.value;
          persistDraft();
        });
        document.getElementById("rep-desc").addEventListener("input", (e) => {
          draftState.description = e.target.value;
          document.getElementById("err-desc").hidden = true;
          document.getElementById("desc-count").textContent = `${e.target.value.length}/280`;
          persistDraft();
        });

        document.getElementById("btn-sample-photo").addEventListener("click", () => {
          draftState.photoDataUrl = "assets/img/report-pju.jpg";
          persistDraft();
          renderStep();
        });
        const clearPhotoBtn = document.getElementById("btn-clear-photo");
        if (clearPhotoBtn) {
          clearPhotoBtn.addEventListener("click", () => {
            draftState.photoDataUrl = "";
            persistDraft();
            renderStep();
          });
        }
        document.getElementById("rep-photo").addEventListener("change", async (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          try {
            draftState.photoDataUrl = await stripExifAndCompress(file);
            persistDraft();
            renderStep();
          } catch (err) {
            showToast(err.message);
          }
        });

        document.getElementById("btn-step2-prev").addEventListener("click", () => goToStep(1));
        document.getElementById("btn-step2-next").addEventListener("click", () => {
          draftState.description = document.getElementById("rep-desc").value.trim();
          draftState.title = document.getElementById("rep-title").value.trim();
          if (!draftState.description) {
            const el = document.getElementById("err-desc");
            el.textContent = "Tuliskan deskripsi singkat kondisi di lapangan.";
            el.hidden = false;
            document.getElementById("rep-desc").focus();
            return;
          }
          persistDraft();
          goToStep(3);
        });
      } else {
        document.getElementById("btn-step3-prev").addEventListener("click", () => goToStep(2));
        document.getElementById("btn-submit-report").addEventListener("click", () => {
          const consent = document.getElementById("rep-consent");
          const err = document.getElementById("err-consent");
          if (consent && !consent.checked) {
            err.textContent = "Centang pernyataan kebenaran laporan sebelum mengirim.";
            err.hidden = false;
            return;
          }
          if (err) err.hidden = true;

          requireLoginOrRun("mengirim laporan baru", () => {
            const cObj = getCategory(draftState.category);
            const nextNum = String(state.reports.length + 1).padStart(3, "0");
            const newId = `CVR-${nextNum}`;
            const t = nowLabel();
            const newReport = {
              id: newId,
              title: draftState.title.trim() || `${cObj.label} di ${draftState.address.trim().slice(0, 48)}`,
              category: draftState.category,
              urgency: draftState.urgency || "normal",
              status: "diterima",
              district: draftState.district,
              address: draftState.address.trim(),
              lat: draftState.lat,
              lng: draftState.lng,
              createdAt: t,
              updatedAt: t,
              description: draftState.description.trim(),
              reporterId: getUser().id,
              reporterPublicLabel: "Pelapor Terverifikasi (Identitas Dilindungi)",
              assignedTo: cObj.defaultAgency,
              verifierId: null,
              closerId: null,
              followers: 1,
              beforePhoto: draftState.photoDataUrl || null,
              afterPhoto: null,
              transferCount: 0,
              isOverdue: false,
              escalatedToAdmin: false,
              mergedInto: null,
              previousStatus: null,
              rejectReason: null,
              appealStatus: "none",
              appealReason: null,
              timeline: [
                {
                  at: t,
                  status: "diterima",
                  actor: "Sistem CIVORA",
                  note: "Laporan masuk dari warga (identitas dilindungi, metadata EXIF dibersihkan otomatis)."
                }
              ]
            };
            state.reports.unshift(newReport);
            state.followedIds.push(newId);
            addAudit(`Warga mengirim laporan baru ${newId} (${draftState.district}).`);
            addNotification(`Laporan ${newId} diterima dan menunggu pemeriksaan awal.`, `#laporan/${newId}`);
            saveState();
            clearDraft();
            ui.reportStep = 1;
            showToast(`Laporan ${newId} tercatat.`);
            window.location.hash = `#laporan/${newId}`;
          });
        });
      }
    }

    renderStep();
  }

  /* ========================================================================
     VIEW 4: LAYANAN HARIAN SATU PINTU (#layanan & #layanan/:slug)
     Research Basis: Distinct structures for Digital Form vs Directory Ledger
     ======================================================================== */
