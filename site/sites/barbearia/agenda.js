// Agenda ligada: o site (cliente) e o celular (profissional) usam o mesmo estado.
// Demonstracao: tudo vive na memoria da pagina. Num site real, G viria de um banco de dados.
function Agenda(c) {
  const NM = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"], dias = []; for (let i = 1; dias.length < 5; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (c.abre.includes(d.getDay())) dias.push([NM[d.getDay()], d.getDate()]); }
  const st = { q: 0, d: 0, h: null, sel: new Set(c.sel), estilo: "", fase: "", tab: "ag", msg: "", pisca: null, nota: null }, NOMES = c.nomes;
  const G = c.quem.map((_, q) => dias.map((_, d) => c.horas.map((_, h) => (h * 5 + d * 3 + q * 4) % 7 < 2 ? { t: "cli", n: NOMES[(h + d * 2 + q * 3) % NOMES.length], s: c.serv[(h + d) % c.serv.length][0] } : null)));
  const g = h => G[st.q][st.d][h], livre = () => { if (st.h === null || (g(st.h) && !(st.fase && g(st.h).meu))) st.h = c.horas.findIndex((_, i) => !g(i)); if (st.h < 0) st.h = null; };
  const total = () => [...st.sel].reduce((a, i) => a + c.serv[i][2], 0), tempo = () => [...st.sel].reduce((a, i) => a + c.serv[i][3], 0), nomes = () => [...st.sel].sort().map(i => c.serv[i][0]).join(" e ");
  const chip = (k, i, on, tx, x = "") => `<button type="button" data-k="${k}" data-i="${i}" aria-pressed="${on}" ${x}>${tx}</button>`, dia = d => `${dias[d][0]} ${dias[d][1]}`;
  const cli = $("#cli"), cel = $("#cel"), lado = $("#lado");
  const pintaCli = () => {
    $("[data-r=quem]", cli).innerHTML = c.quem.map((x, i) => chip("q", i, st.q === i, x)).join("");
    $("[data-r=dia]", cli).innerHTML = dias.map((x, i) => chip("d", i, st.d === i, dia(i))).join("");
    $("[data-r=hora]", cli).innerHTML = c.horas.map((x, i) => { const o = g(i), meu = o?.meu && st.h === i; return chip("h", i, st.h === i, x, `${o && !meu ? "disabled" : ""} class="${st.pisca === i ? "pisca" : ""}"`); }).join("");
    const s = $("[data-r=serv]", cli); if (s) s.innerHTML = c.serv.map((x, i) => chip("s", i, st.sel.has(i), `${x[0]} <b>R$ ${x[2]}</b>`)).join("");
    const f = st.fase, l = [...st.sel].sort().map(i => c.serv[i]);
    $("[data-r=res]", cli).innerHTML = (l.length ? l.map(x => `<div><dt>${x[0]}</dt><dd>R$ ${x[2]}</dd></div>`).join("") : "<div><dt>Escolha um serviço</dt><dd></dd></div>") + (st.estilo ? `<div><dt>Estilo</dt><dd>${st.estilo}</dd></div>` : "") + `<div><dt>Com</dt><dd>${c.quem[st.q]}</dd></div><div><dt>Quando</dt><dd>${st.h === null ? "Dia cheio" : dia(st.d) + ", " + c.horas[st.h]}</dd></div><div><dt>Tempo</dt><dd>${tempo()} min</dd></div><div class="tot"><dt>Total</dt><dd>R$ ${total()}</dd></div>`;
    const b = $("[data-r=ok]", cli); b.disabled = !l.length || st.h === null || f === "esp"; b.textContent = f === "esp" ? "Esperando confirmação" : f === "ok" ? "Confirmado" : "Reservar";
    $("[data-r=msg]", cli).textContent = st.msg || "Demonstração: nada é enviado de verdade."; cli.classList.toggle("feito", f === "ok");
  };
  const mini = i => i === "x" ? '<path d="M6 6l12 12M18 6 6 18"/>' : i === "ok" ? '<path d="m5 12 5 5L19 7"/>' : '<path d="M12 5v14M5 12h14"/>', ic = i => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">${mini(i)}</svg>`;
  const pintaCel = () => {
    const fechado = c.horas.every((_, i) => g(i)), oc = c.horas.filter((_, i) => g(i)?.t === "cli").length, sc = $(".lst", cel)?.scrollTop || 0;
    cel.innerHTML = `<div class="ent"><div class="bar"><span>${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span><i></i><svg viewBox="0 0 44 14" aria-hidden="true"><path d="M2 12h3V8H2zM7 12h3V5H7zM12 12h3V2h-3z" fill="currentColor"/><rect x="22" y="2" width="18" height="10" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M24 4h11v6H24zM41.500 5v4" stroke="currentColor" fill="currentColor"/></svg></div>
    <div class="cab"><div><b>${st.tab === "ag" ? "Agenda de " + c.quem[st.q] : "Preços no site"}</b><span>${st.tab === "ag" ? `${oc} ${oc === 1 ? "pessoa marcada" : "pessoas marcadas"}` : "Mudou aqui, mudou lá"}</span></div></div>
    ${st.tab === "ag" ? `<div class="ds">${dias.map((x, i) => `<button type="button" data-a="d" data-i="${i}" aria-pressed="${st.d === i}"><small>${x[0]}</small>${x[1]}</button>`).join("")}</div>
    <div class="lst">${c.horas.map((x, i) => { const o = g(i); return `<button type="button" data-a="h" data-i="${i}" class="ln ${o ? o.t : "liv"} ${st.pisca === i ? "pisca" : ""}" ${o && o.t !== "blk" ? "disabled" : ""}><time>${x}</time><span><b>${!o ? "Livre" : o.t === "blk" ? "Fechado por você" : o.n}</b><small>${!o ? "Toque para fechar" : o.t === "blk" ? "Toque para abrir" : o.s}</small></span></button>`; }).join("")}</div>
    <button type="button" class="fd" data-a="f">${fechado ? "Abrir o dia de novo" : "Fechar o dia inteiro"}</button>` : `<div class="lst pc">${c.serv.map((x, i) => `<div class="ln"><span><b>${x[0]}</b><small>${x[3]} min</small></span><div><button type="button" data-a="m" data-i="${i}" aria-label="Diminuir preço de ${x[0]}">−</button><strong>R$ ${x[2]}</strong><button type="button" data-a="p" data-i="${i}" aria-label="Aumentar preço de ${x[0]}">+</button></div></div>`).join("")}</div>`}
    <div class="tb"><button type="button" data-a="t" data-i="ag" aria-pressed="${st.tab === "ag"}">Agenda</button><button type="button" data-a="t" data-i="pr" aria-pressed="${st.tab === "pr"}">Preços</button></div>
    ${st.nota ? `<div class="nov"><b>Pedido novo pelo site</b><p>${st.nota.s}. ${dia(st.nota.d)}, ${c.horas[st.nota.h]}.</p><div><button type="button" data-a="nao">Recusar</button><button type="button" data-a="sim">Confirmar</button></div></div>` : ""}</div>`;
    const l = $(".lst", cel); if (l) l.scrollTop = sc; $("#bola").hidden = !st.nota;
  };
  const pinta = () => { livre(); pintaCli(); pintaCel(); c.muda?.(A); };
  const pisca = i => { st.pisca = i; pinta(); st.pisca = null; };
  const solta = () => { if (st.fase !== "esp") { st.fase = ""; st.msg = ""; } };
  const ve = v => { lado.dataset.v = v; $$("#troca button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); };
  cli.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const { k, i } = b.dataset;
    if (k && st.fase === "esp") { st.msg = `Espere ${c.quem[st.nota.q]} confirmar no celular.`; return pinta(); }
    if (k === "q" || k === "d") { solta(); st[k] = +i; st.h = null; pinta(); c.troca?.(); } else if (k === "h") { solta(); st.h = +i; pinta(); c.troca?.(); } else if (k === "s") { A.serv(+i); }
    else if (b.dataset.r === "ok" && st.fase !== "ok") { st.nota = { q: st.q, d: st.d, h: st.h, s: nomes() }; G[st.q][st.d][st.h] = { t: "novo", n: "Pedido do site", s: nomes(), meu: true }; st.tab = "ag"; st.fase = "esp"; st.msg = celular ? "O pedido chegou no outro celular. Toque em cima para trocar de lado." : "O pedido chegou no celular ao lado. Confirme por lá."; pinta(); if (!calmo) gsap.from(".nov", { yPercent: -140, duration: .6, ease: "back.out(1.3)" }); } });
  cel.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const { a, i } = b.dataset, n = st.nota;
    if (a === "sim") { G[n.q][n.d][n.h] = { t: "cli", n: "Cliente do site", s: n.s, meu: true }; Object.assign(st, { q: n.q, d: n.d, h: n.h, nota: null, fase: "ok", msg: `${c.quem[n.q]} confirmou agora pelo celular.` }); pisca(n.h); c.ok?.(); if (celular) setTimeout(() => ve("cli"), 900); return; }
    if (a === "nao") { G[n.q][n.d][n.h] = { t: "blk" }; Object.assign(st, { q: n.q, d: n.d, nota: null, fase: "", h: null, msg: "Esse horário não deu. Já deixei outro separado para você." }); pinta(); return; }
    if (a === "t") { st.tab = i; return pinta(); }
    if (n) return;
    if (a === "d") { solta(); st.d = +i; st.h = null; pinta(); c.troca?.(); }
    if (a === "h") { const o = g(+i); solta(); G[st.q][st.d][i] = o ? null : { t: "blk" }; st.msg = `${c.quem[st.q]} ${o ? "abriu" : "fechou"} ${c.horas[i]} agora, pelo celular.`; pisca(+i); }
    if (a === "f") { solta(); const t = c.horas.every((_, h) => g(h)); c.horas.forEach((_, h) => { const o = g(h); if (t ? o?.t === "blk" : !o) G[st.q][st.d][h] = t ? null : { t: "blk" }; }); st.msg = t ? "O dia abriu de novo." : "Dia fechado no celular. No site, ninguém mais marca."; pinta(); }
    if (a === "m" || a === "p") { const x = c.serv[+i]; x[2] = Math.max(5, x[2] + (a === "p" ? 5 : -5)); st.msg = `${x[0]} agora custa R$ ${x[2]} no site.`; pinta(); } });
  $("#troca").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; ve(b.dataset.v); const y = lado.getBoundingClientRect().top + scrollY - (c.topo || 76); if (scrollY > y) scrollTo({ top: y, behavior: "instant" }); });
  const A = { st, c, serv(i) { if (st.fase === "esp") return; solta(); c.regra?.(i, st.sel); st.sel.has(i) ? st.sel.delete(i) : st.sel.add(i); pinta(); c.troca?.(); }, estilo(n) { solta(); st.estilo = n; pinta(); }, pinta };
  ve("cli"); pinta(); return A;
}
