// Pecas usadas nas duas versoes: botoes, listas e a galeria "Ver imagens".
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
const iImg = `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 17 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="8.8" r="1.5" fill="currentColor"/></svg>`;
const iMouse = `<svg viewBox="0 0 30 46" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="26" height="42" rx="13"/><path class="dn" d="M15 11v15m-5-5 5 5 5-5"/></svg>`;
const bSite = p => p.site ? `<a class="bt p" href="${p.site}" target="_blank" rel="noopener">Abrir site ${seta}</a>` : "";
const bCod = p => p.repo ? `<a class="bt" href="${p.repo}" target="_blank" rel="noopener">${icone("github")} Código</a>` : "";
const bImg = p => !p.imagens.length ? "" : `<button type="button" class="bt${p.site ? "" : " p"}" data-ver="${p.id}">${iImg} Ver imagens</button>`;
// Tela do projeto. A imagem fica sempre embaixo e o video so aparece quando ja tem quadro pronto, para nao piscar.
const midia = (p, z = "") => p.video ? `<img src="img/${p.capa}" alt="Tela do projeto ${p.nome}" ${z}><video muted loop playsinline preload="none" tabindex="-1" disablepictureinpicture src="img/${p.video}" aria-hidden="true"></video>` : p.imagens.length ? `<img src="img/${p.imagens[0][0]}" alt="Tela do projeto ${p.nome}" ${z}>` : `<span class="breve"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p.icone || "M3 5h18v12H3zM8 21h8"}"/></svg>Fotos em breve</span>`;
const toca = v => { if (calmo || !v) return; v.muted = true; v.preload = "auto"; const ok = () => v.classList.add("ok"); v.requestVideoFrameCallback ? v.requestVideoFrameCallback(ok) : v.addEventListener("timeupdate", ok, { once: true }); v.play().catch(() => {}); };
const volta = v => { v.pause(); v.classList.remove("ok"); if (v.readyState) v.currentTime = 0; };
const zap = t => `https://wa.me/${PERFIL.whatsapp}?text=${encodeURIComponent(t)}`;
const botoes = p => `<div class="bts">${bSite(p)}${bImg(p)}${bCod(p)}</div>`;
const horas = PERFIL.cursos.reduce((s, c) => s + c[2], 0);

$$("[data-logo]").forEach(e => e.innerHTML = logoS());
const item = ([t, o, q, d]) => `<li><span class="qd">${q}</span><div><h3>${t}</h3><p class="s">${o}</p>${d ? `<p>${d}</p>` : ""}</div></li>`;
$$("[data-experiencia]").forEach(e => e.innerHTML = PERFIL.experiencia.map(item).join(""));
$$("[data-formacao]").forEach(e => e.innerHTML = PERFIL.formacao.map(item).join(""));
$$("[data-idiomas]").forEach(e => e.textContent = PERFIL.idiomas);
const e_ = l => l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l.at(-1) : l[0];
const usei = (nome, nota) => { if (nota) return nota; const l = PROJETOS.filter(p => /^Git(Hub)?$/.test(nome) ? p.repo : p.tec.includes(nome)).map(p => p.nome); return l.length ? "Usei em " + e_(l) + "." : ""; };
$$("[data-habilidades]").forEach(e => e.innerHTML = PERFIL.habilidades.map(h => `<li>${h}</li>`).join(""));
$$("[data-horas]").forEach(e => e.textContent = horas);
$$("[data-contato]").forEach(e => e.innerHTML = `<a class="mail" href="mailto:${PERFIL.email}">${PERFIL.email.replace("@", "<wbr>@")}</a><div class="bts ctt"><button type="button" class="bt p" data-copiar>Copiar e-mail</button><a class="bt" href="${zap("Oi, Aldemir! Vi seu portfólio e quero falar com você.")}" target="_blank" rel="noopener">${icone("whatsapp")} WhatsApp</a><a class="bt" href="${PERFIL.github}" target="_blank" rel="noopener">${icone("github")} GitHub</a><a class="bt" href="${PERFIL.linkedin}" target="_blank" rel="noopener">${icone("linkedin")} LinkedIn</a></div>`);

// Galeria
const gal = document.createElement("dialog"); gal.className = "gal"; document.body.append(gal);
const abrir = p => {
  const fotos = [...(p.video ? [[p.video, "Em uso"]] : []), ...p.imagens], n = fotos.length;
  gal.setAttribute("aria-label", "Imagens de " + p.nome);
  gal.innerHTML = `<header><div><b>${p.nome}</b><span class="leg" aria-live="polite"></span></div><button type="button" class="fx" aria-label="Fechar"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m5 5 14 14M19 5 5 19"/></svg></button></header>
  <div class="fila" tabindex="0">${fotos.map(([a, l]) => `<figure>${/mp4$/.test(a) ? `<video muted loop playsinline ${calmo ? "controls" : "autoplay"} style="background:url(img/${p.capa}) center/100% 100%" src="img/${a}" aria-label="${p.nome} em uso"></video>` : `<img src="img/${a}" alt="${p.nome}: ${l}">`}</figure>`).join("")}</div>
  <footer><div class="bts"><button type="button" class="bt" data-m="-1">Anterior</button><button type="button" class="bt" data-m="1">Próxima</button></div><div class="bts">${bSite(p)}${bCod(p)}</div></footer>`;
  const f = $(".fila", gal), leg = $(".leg", gal), [a, b] = $$("[data-m]", gal); let i = 0;
  const at = () => { i = Math.round(f.scrollLeft / f.clientWidth) || 0; leg.textContent = `${fotos[i][1]}, ${i + 1} de ${n}`; a.disabled = i < 1; b.disabled = i > n - 2; };
  const ir = d => f.scrollTo({ left: Math.max(0, Math.min(n - 1, i + d)) * f.clientWidth, behavior: calmo ? "auto" : "smooth" });
  f.onscroll = at; a.onclick = () => ir(-1); b.onclick = () => ir(1);
  gal.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); ir(d); } };
  document.documentElement.style.overflow = "hidden"; gal.showModal(); f.scrollLeft = 0; at(); f.focus({ preventScroll: true });
};
gal.addEventListener("close", () => { document.documentElement.style.overflow = ""; $("video", gal)?.pause(); });
gal.addEventListener("click", e => { if (e.target.closest(".fx") || e.target.tagName === "FIGURE") gal.close(); });
document.addEventListener("click", async e => {
  const v = e.target.closest("[data-ver]"); if (v) return abrir(PROJETOS.find(p => p.id === v.dataset.ver));
  const c = e.target.closest("[data-copiar]"); if (c) { try { await navigator.clipboard.writeText(PERFIL.email); c.textContent = "E-mail copiado"; } catch { c.textContent = "Copie o e-mail ao lado"; } setTimeout(() => c.textContent = "Copiar e-mail", 2200); }
});
// O contorno de foco so aparece para quem navega com Tab, nunca no clique
addEventListener("keydown", e => { if (e.key === "Tab") document.documentElement.classList.add("teclado"); }, true); addEventListener("pointerdown", () => document.documentElement.classList.remove("teclado"), true);
