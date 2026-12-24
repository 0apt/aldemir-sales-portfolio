// Os projetos vem do dados.js. Projeto sem "celular" aparece so no notebook.
// O topo mostra so os destaques (no maximo 5). Todos os projetos ficam na tela "Todos os projetos".
const DEST = (l => l.length ? l.sort((a, b) => a.destaque - b.destaque) : [...PROJETOS])(PROJETOS.filter(p => p.destaque)).slice(0, 5);
const n = DEST.length; document.documentElement.style.setProperty("--n", n);
const tl = (p, on = "", z = "") => `<button type="button" class="${on}" ${p.imagens.length ? `data-ver="${p.id}" aria-label="Ver imagens de ${p.nome}"` : "disabled"}>${midia(p, z)}</button>`;
const cl = (p, on = "", z = "") => `<button type="button" class="${on}" data-ver="${p.id}" aria-label="Ver imagens de ${p.nome}"><img src="img/${p.celular}" alt="${p.nome} no celular" ${z}></button>`;
// Computador: lista de destaques de um lado, aparelhos e legenda do outro
$("#idx").innerHTML = `<p>Destaques <span><svg class="rato" viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><circle class="ar" cx="16" cy="16" r="15" stroke-width="1.300"/><g class="co"><g class="ck"><path class="bo" d="M16 8a5 5 0 0 0-5 5v3h5Z" fill="currentColor" stroke="none"/><rect x="11" y="8" width="10" height="16" rx="5" stroke-width="1.700"/><path class="rd" d="M16 11.600v2.200" stroke-width="2"/></g></g></svg><span class="tx"><b class="t1">Role</b> ou <b class="t2">clique</b><i class="pt"> para trocar</i></span></span></p>${DEST.map((p, i) => `<button type="button" data-ir="${i}">${p.nome}</button>`).join("")}`;
$("#cena").innerHTML = `<div class="apar"><div class="note"><div class="tl"><div>${DEST.map(p => tl(p)).join("")}</div></div><div class="cel"><div>${DEST.map(p => p.celular ? cl(p) : "<button hidden></button>").join("")}</div></div></div></div>
<div class="fichas">${DEST.map(p => `<div><div><h3>${p.nome} <span>${p.tipo}</span></h3><p>${p.texto}</p></div>${botoes(p)}</div>`).join("")}</div>`;
// Celular: cartoes de arrastar para o lado
$("#fita").innerHTML = `<div class="tit"><h2>Destaques</h2><span><svg class="arr" viewBox="0 0 30 28" width="29" height="27" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="ra" d="M10 14h14" stroke-width="7"/><g class="rd"><circle cx="24" cy="14" r="5.500" fill="currentColor" stroke="none"/></g></svg><span class="tx">Arraste para o lado</span></span></div><div class="cards" id="cards">${DEST.map((p, i) => { const z = i ? 'loading="lazy"' : ""; return `<article class="pj" style="--cor:${p.cor || "#15181b"}"><div class="apar"><div class="note${p.celular ? "" : " solo"}"><div class="tl"><div>${tl(p, "on", z)}</div></div>${p.celular ? `<div class="cel"><div>${cl(p, "on", z)}</div></div>` : ""}</div></div><h3>${p.nome}</h3><p class="s">${p.tipo}</p><p class="de">${p.texto}</p>${botoes(p)}</article>`; }).join("")}<a class="pj fimf" href="#todos" data-todos><b>${PROJETOS.length}</b>projetos no total<span class="bt p">Ver todos</span></a></div><div class="pts" id="pts" aria-hidden="true">${"<i></i>".repeat(n + 1)}</div>`;
// ---------- Movimento ----------
const suave = "cubic-bezier(.2,.8,.2,1)";
document.documentElement.classList.add("js");
const h1 = $(".quem h1"); h1.setAttribute("aria-label", h1.textContent); { let k = 0; h1.innerHTML = h1.textContent.split(" ").map(w => `<span aria-hidden="true">${[...w].map(c => `<i style="--i:${k++}">${c}</i>`).join("")}</span>`).join(" "); }

// So o notebook toca video. O celular fica parado, para nao disputar atencao.
const rolando = new Map();
const rolar = (b, atraso = 900) => { const v = $("video", b); if (calmo || !v || rolando.has(b)) return; v.preload = "auto"; const t = setTimeout(() => toca(v), atraso); rolando.set(b, () => { clearTimeout(t); volta(v); }); };
const parar = b => { rolando.get(b)?.(); rolando.delete(b); };

// Troca de projeto conforme a pagina rola
const tr = $(".trilha"), pal = $(".palco"), fichas = $$(".fichas>div"), telas = $$("#cena .tl button"), cels = $$("#cena .cel button"), idx = $$("#idx button"); let at = -1;
// Notebook: comeca fechado, visto de cima; a camera desce enquanto a tampa sobe. Tudo em px e graus, calculado aqui
const pecas = n => ["tl", "tampa", "mesa", "frente"].map(k => $("." + k, n)), io = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
const pose = (n, u) => { const cs = getComputedStyle(n), H = $(".tl", n).offsetHeight, P = H * (parseFloat(cs.getPropertyValue("--pf")) || 5.6) / .634, t = Math.max(0, (u - .12) / .88), s = io(t), cam = 54 * (1 - s), a = -90 * (1 - s) - cam, y = -.88 * H * (1 - s) ** 1.12, b = `perspective(${P.toFixed(1)}px) translateY(${y.toFixed(2)}px) `;
  return { H, capa: a < -90 - Math.atan(-y / P) * 180 / Math.PI, tl: `${b}rotateX(${a.toFixed(3)}deg)`, tampa: `${b}rotateX(${a.toFixed(3)}deg) translateY(${-H / 2}px) rotateX(180deg) translateY(${H / 2}px)`, mesa: `${b}rotateX(${(-90 - cam).toFixed(3)}deg)`, frente: `${b}rotateX(${(-cam).toFixed(3)}deg) translateZ(${H}px)` }; };
const fecha = n => { const p = pose(n, 0), [, tp, ms, fr] = pecas(n); if (!tp || !p.H) return; tp.style.height = ms.style.height = p.H + "px"; tp.style.transform = p.tampa; ms.style.transform = p.mesa; fr.style.transform = p.frente; };
const abreNote = (n, delay = 0) => { const [tl, tp, ms, fr] = pecas(n); if (!tp || n.dataset.abriu) return; n.dataset.abriu = 1; fecha(n);
  const N = 60, Q = Array.from({ length: N + 1 }, (_, i) => pose(n, i / N)), vira = Q.findIndex(q => !q.capa) / N, o = { duration: 1900, delay, fill: "both" }, k = nome => Q.map(q => ({ transform: q[nome] })), op = (el, L, x) => el.animate(L, { ...o, ...x });
  tl.animate(k("tl"), o); tp.animate(k("tampa"), o); ms.animate(k("mesa"), o); fr.animate(k("frente"), o);
  op(tl, [{ opacity: 0 }, { opacity: 0, offset: vira }, { opacity: 1, offset: vira }, { opacity: 1 }]); op(tp, [{ opacity: 1 }, { opacity: 1, offset: vira }, { opacity: 0, offset: vira }, { opacity: 0 }]);
  const some = [{ opacity: 1 }, { opacity: 1, offset: .92 }, { opacity: 0 }]; op(ms, some); op(fr, some);
  op(n, [{ opacity: 0 }, { opacity: 0, offset: .88 }, { opacity: 1, offset: .92 }, { opacity: 1 }], { pseudoElement: "::after" }).onfinish = () => { n.classList.remove("fechado"); [tp, ms, fr].forEach(e => e.remove()); n.getAnimations({ subtree: true }).forEach(x => x.effect.target === tl && !x.animationName && x.cancel() || x.effect.target === n && !x.animationName && x.cancel()); }; };
// Nos cartoes do celular so o primeiro notebook tem a abertura. Os outros ja aparecem abertos
const prim = $("#fita .note"), abrem = $$(".note").filter(n => n === prim || !n.closest("#fita"));
if (!calmo) { abrem.forEach(n => { n.insertAdjacentHTML("beforeend", `<i class="mesa" aria-hidden="true"></i><i class="frente" aria-hidden="true"></i><i class="tampa" aria-hidden="true">${logoS()}</i>`); n.classList.add("fechado"); });
  const mede = new ResizeObserver(es => es.forEach(e => e.target.dataset.abriu || fecha(e.target))); abrem.forEach(n => { fecha(n); mede.observe(n); }); }
$("#cena .note").classList.add("abre");
const curso = () => tr.offsetHeight - pal.offsetHeight, topo = () => tr.offsetTop - 76;
const troca = (L, a, i, dir, ms) => { L.forEach((b, j) => { b.classList.toggle("on", j === i); b.classList.toggle("sai", j === a); if (j !== i && j !== a) parar(b); });
  if (a < 0) return rolar(L[i], 2300); rolar(L[i], 900); if (calmo) return parar(L[a]);
  L[i].animate([{ transform: `translateY(${dir * 100}%)` }, { transform: "none" }], { duration: ms, easing: suave });
  L[a].animate([{ transform: "none" }, { transform: `translateY(${dir * -30}%)` }], { duration: ms, easing: suave }).onfinish = () => { if (at !== a) { L[a].classList.remove("sai"); parar(L[a]); } }; };
const mostra = i => { if (i === at) return; queueMicrotask(() => pinta()); const px = $("video", telas[i + 1] || telas[i]); if (px && !calmo) px.preload = "auto"; const a = at, dir = i > a ? 1 : -1; at = i; fichas.forEach((e, j) => e.classList.toggle("on", j === i)); troca(telas, a, i, dir, 620); troca(cels, a, i, dir, 780);
  $("#cena .cel").classList.toggle("sem", !DEST[i].celular); pal.style.setProperty("--cor", DEST[i].cor || "#15181b"); idx.forEach((b, j) => b.setAttribute("aria-current", j === i)); };
const casa = $("main"), largo = matchMedia("(min-width:900px)");
const le = () => { if (largo.matches) mostra(Math.max(0, Math.min(n - 1, Math.floor((scrollY - topo()) / Math.max(1, curso()) * n)))); };
addEventListener("scroll", le, { passive: true }); addEventListener("resize", le); le();
idx.forEach((b, i) => b.onclick = () => scrollTo({ top: topo() + (i + .5) / n * curso() }));

// No celular: o primeiro notebook abre; em todos a tela rola quando aparece
const obP = new IntersectionObserver(es => es.forEach(e => { const bs = $$("button.on", e.target); const p = e.target === prim; if (e.isIntersecting) { if (p) { e.target.classList.add("abre"); calmo || abreNote(e.target); } bs.forEach(b => rolar(b, p ? 1900 : 700)); } else bs.forEach(parar); }), { threshold: .35 });
$$("#fita .note").forEach(x => obP.observe(x));
const cards = $("#cards"), pts = $$("#pts i"), ponto = () => { const L = [...cards.children], fim = cards.scrollLeft > cards.scrollWidth - cards.clientWidth - 8, k = fim ? L.length - 1 : L.reduce((m, e, i) => Math.abs(e.offsetLeft - L[0].offsetLeft - cards.scrollLeft) < Math.abs(L[m].offsetLeft - L[0].offsetLeft - cards.scrollLeft) ? i : m, 0); pts.forEach((p, i) => p.classList.toggle("on", i === k)); }; cards.addEventListener("scroll", ponto, { passive: true }); ponto();

// Entradas suaves e contagem das horas
// ---------- Monte o seu ----------
const TIPOS = { Loja: ["Novidade toda semana.", "Escolha, pague e receba em casa.", "Ver produtos", ["Lançamentos", "Ofertas", "Entrega"]], Restaurante: ["Comida boa, pedido fácil.", "Cardápio completo e pedido pelo WhatsApp.", "Ver cardápio", ["Pratos", "Bebidas", "Sobremesas"]], Barbearia: ["Corte marcado, sem fila.", "Escolha o horário e só apareça.", "Agendar horário", ["Corte", "Barba", "Combo"]], Academia: ["Seu treino começa aqui.", "Escolha o plano e comece hoje.", "Conhecer planos", ["Musculação", "Funcional", "Aulas"]], Outro: ["Feito do seu jeito.", "Conte o que você faz e o site se adapta.", "Falar agora", ["Quem somos", "Serviços", "Contato"]] };
const CORES = [["Vermelho", "#d9281c"], ["Azul", "#1746e0"], ["Verde", "#0c7a4a"], ["Amarelo", "#ffc91f"], ["Roxo", "#6a2be0"]];
const claroOuEscuro = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); return r * .299 + g * .587 + b * .114 > 150 ? "#14120a" : "#fff"; };
const PROJ = { "Landing page": "Uma página só, direta, feita para vender ou captar contato.", "Site completo": "Várias seções ou páginas para apresentar o negócio inteiro.", "Sistema": "Ferramenta com login e painel para o dia a dia da empresa." };
const REC = ["Botão do WhatsApp", "Catálogo", "Agendamento", "Galeria de fotos", "Mapa", "Formulário", "Pagamento", "Painel para eu editar"], PRAZO = ["Sem pressa", "Este mês", "O quanto antes"];
const dominio = n => (n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "") || "suamarca") + ".com.br";
const bot = (id, l, k) => $(id).innerHTML = l.map(t => `<button type="button" class="bt" data-${k}="${t}">${t}</button>`).join("");
const eu = { q: "Landing page", r: new Set(["Botão do WhatsApp"]), z: "Este mês", t: "Loja", c: "#d9281c", nc: "Vermelho", e: "Claro" }, mn = $("#mn"), mo = $("#mo"), mm = $("#mm"), mcel = $("#mcel");
$("#mt").innerHTML = Object.keys(TIPOS).map(t => `<button type="button" class="bt" data-t="${t}">${t}</button>`).join("");
$("#me").innerHTML = ["Claro", "Escuro"].map(t => `<button type="button" class="bt" data-e="${t}">${t}</button>`).join("");
$("#mc").innerHTML = CORES.map(([n, c]) => `<button type="button" data-c="${c}" data-n="${n}" aria-label="${n}" style="--c:${c}"></button>`).join("") + `<label class="livre" title="Escolher outra cor"><input type="color" id="ml" value="#ff6a00" aria-label="Escolher outra cor"></label>`;
$("#mq").insertAdjacentHTML("afterbegin", icone("whatsapp"));
let passo = 0;
const monta = nova => { const [h, d, b, l] = TIPOS[eu.t], ct = claroOuEscuro(eu.c), nome = mn.value.trim() || "Sua Marca", oq = mo.value.trim(), out = eu.t === "Outro";
  $$(".site").forEach(s => { s.style.setProperty("--c", eu.c); s.style.setProperty("--ct", ct); s.classList.toggle("esc", eu.e === "Escuro"); if (nova || !s.firstChild) s.innerHTML = `<div class="url"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z"/></svg><span data-dom></span></div><div class="sn"><b data-nm></b><i>${b}</i></div><div class="sh"><div><strong>${h}</strong><span data-sb></span><i>${b}</i></div><em data-in></em></div><div class="sc">${l.map(x => `<div><u></u><b>${x}</b></div>`).join("")}</div>`; $("[data-nm]", s).textContent = nome; $("[data-in]", s).textContent = [...nome][0].toUpperCase(); $("[data-sb]", s).textContent = out && oq ? oq[0].toUpperCase() + oq.slice(1) + "." : d; });
  [["#mt", "t"], ["#me", "e"], ["#mq1", "q"], ["#mz", "z"]].forEach(([q, k]) => $$("button", $(q)).forEach(x => { const on = x.dataset[k] === eu[k]; x.classList.toggle("p", on); x.setAttribute("aria-pressed", on); }));
  $$("#mc button").forEach(x => x.setAttribute("aria-pressed", x.dataset.c === eu.c)); $(".livre").classList.toggle("on", eu.nc === "outra"); $("#mob").classList.toggle("ab", out); mo.tabIndex = out ? 0 : -1;
  $$("#mr button").forEach(x => { const on = eu.r.has(x.dataset.r); x.classList.toggle("p", on); x.setAttribute("aria-pressed", on); }); $("#mex").textContent = PROJ[eu.q]; const dm = dominio(nome), pres = eu.q !== "Sistema"; $$("[data-dom]").forEach(x => x.textContent = dm);
  $("#mnt").textContent = passo < 2 ? (pres ? `Presente: 1º ano de ${dm} por minha conta, se o nome estiver livre.` : "") : "Abre o WhatsApp com tudo escrito. Você confere antes de enviar.";
  const vl = $$("[data-v]"); vl[0].textContent = eu.q; vl[1].innerHTML = `<u style="background:${eu.c}"></u>${eu.e}`; vl[2].textContent = visto.has(2) ? `${eu.r.size} ${eu.r.size === 1 ? "item" : "itens"}` : "Falta este";
  $("[data-b=nome]").textContent = nome; $("[data-b=cor]").innerHTML = `<u style="background:${eu.c}"></u>${eu.nc === "outra" ? "Sua cor" : eu.nc}`; $("[data-b=tipo]").textContent = eu.t;
  const msg = `Oi, Aldemir! Montei uma ideia no seu portfólio e quero um orçamento.\n\nNome: ${nome}\nProjeto: ${eu.q}\nNegócio: ${out ? oq || "outro" : eu.t}\nVisual: ${eu.nc === "outra" ? eu.c : eu.nc.toLowerCase()}, fundo ${eu.e.toLowerCase()}\nPrecisa ter: ${[...eu.r].join(", ") || "a combinar"}\nPrazo: ${eu.z.toLowerCase()}${pres ? `\nPresente: 1º ano do domínio ${dm}, se estiver livre` : ""}${mm.value.trim() ? "\n\n" + mm.value.trim() : ""}`;
  $("#mp").textContent = msg; $("#mq").href = zap(msg); };
bot("#mq1", Object.keys(PROJ), "q"); bot("#mr", REC, "r"); bot("#mz", PRAZO, "z");
$("#mq1").onclick = e => { const b = e.target.closest("[data-q]"); if (b) { eu.q = b.dataset.q; monta(); } };
$("#mz").onclick = e => { const b = e.target.closest("[data-z]"); if (b) { eu.z = b.dataset.z; monta(); } };
$("#mr").onclick = e => { const b = e.target.closest("[data-r]"); if (b) { const r = b.dataset.r; eu.r.has(r) ? eu.r.delete(r) : eu.r.add(r); monta(); } };
const visto = new Set([0]), vaiP = p => { passo = Math.max(0, Math.min(2, p)); visto.add(passo); $$(".pn").forEach((x, i) => x.classList.toggle("on", i === passo)); $$("#etp button").forEach((x, i) => { x.classList.toggle("on", i === passo); x.classList.toggle("ok", i !== passo && visto.has(i)); $("i", x).innerHTML = i !== passo && visto.has(i) ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg>` : i + 1; x.setAttribute("aria-current", i === passo ? "step" : "false"); }); $("#mvo").hidden = !passo; $("#mav").hidden = passo > 1; $("#mav").textContent = `Próximo: ${["", "Visual", "Detalhes"][passo + 1] || ""}`; $("#mq").hidden = passo < 2; papoOn(passo > 1); monta(); };
$("#etp").onclick = e => { const b = e.target.closest("[data-p]"); if (b) vaiP(+b.dataset.p); }; $("#mav").onclick = () => vaiP(passo + 1); $("#mvo").onclick = () => vaiP(passo - 1);
// Lapis em cima do site: muda direto na tela e mostra onde fica no formulario
const pisca = e => { if (!calmo) e.animate([{ boxShadow: "0 0 0 0 #f4f4f2" }, { boxShadow: "0 0 0 5px #f4f4f2" }, { boxShadow: "0 0 0 9px transparent" }], { duration: 750, easing: "ease-out" }); };
$("#lap").onclick = e => { const b = e.target.closest("[data-l]"); if (!b) return; const l = b.dataset.l; $("#lap").classList.add("usou");
  if (l === "nome") { vaiP(0); mn.focus({ preventScroll: true }); mn.select(); return pisca(mn); }
  vaiP(1); if (l === "cor") { const i = CORES.findIndex(c => c[1] === eu.c), [nm, c] = CORES[(i + 1) % CORES.length]; eu.c = c; eu.nc = nm; monta(); pisca($(`#mc [data-c="${c}"]`)); }
  else { const T = Object.keys(TIPOS); eu.t = T[(T.indexOf(eu.t) + 1) % T.length]; monta(true); pisca($(`#mt [data-t="${eu.t}"]`)); } };
// No celular: tres botoes grandes grudados no site. Muda ali mesmo, sem pular a pagina.
const bn = $("#bn"), bnf = $("#bnf"), fechaN = () => { bnf.hidden = true; $(".monte").classList.remove("digi"); $$("#barm>button").forEach(b => b.hidden = false); };
$("#barm").onclick = e => { const b = e.target.closest("[data-l]"); if (!b) return; const l = b.dataset.l; papoOn(false);
  if (l === "nome") { $$("#barm>button").forEach(x => x.hidden = true); bnf.hidden = false; $(".monte").classList.add("digi"); const y = $(".mcab").getBoundingClientRect().bottom + scrollY - 52; if (scrollY < y) scrollTo({ top: y, behavior: "instant" }); bn.value = mn.value === "Sua Marca" ? "" : mn.value; return bn.focus({ preventScroll: true }); }
  if (l === "cor") { const [nm, c] = CORES[(CORES.findIndex(c => c[1] === eu.c) + 1) % CORES.length]; eu.c = c; eu.nc = nm; monta(); } else { const T = Object.keys(TIPOS); eu.t = T[(T.indexOf(eu.t) + 1) % T.length]; monta(true); } pisca(b); };
bn.oninput = () => { mn.value = bn.value; monta(); }; bnf.onsubmit = e => { e.preventDefault(); bn.blur(); }; bn.onblur = () => setTimeout(fechaN, 120);
const papoOn = on => mcel.classList.toggle("conv", on);
$("#mt").onclick = e => { const b = e.target.closest("[data-t]"); if (b) { eu.t = b.dataset.t; papoOn(false); monta(true); if (eu.t === "Outro") mo.focus({ preventScroll: true }); } };
$("#me").onclick = e => { const b = e.target.closest("[data-e]"); if (b) { eu.e = b.dataset.e; papoOn(false); monta(); } };
$("#mc").onclick = e => { const b = e.target.closest("[data-c]"); if (b) { eu.c = b.dataset.c; eu.nc = b.dataset.n; papoOn(false); monta(); } };
$("#ml").oninput = e => { eu.c = e.target.value; eu.nc = "outra"; monta(); };
mn.oninput = mo.oninput = mm.oninput = () => monta(); mn.onfocus = () => { papoOn(false); mn.value === "Sua Marca" && mn.select(); }; mo.onfocus = () => papoOn(false);
$("#mf").onsubmit = e => { e.preventDefault(); if (passo < 2) vaiP(passo + 1); }; monta(true); vaiP(0);
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("abre"); calmo || abreNote(e.target); o.disconnect(); } }), { threshold: .35 }).observe($("#monte .note"));

// ---------- Teclado de stacks ----------
const tecl = $("#tecl"), usadas = new Set(), TEC = PERFIL.stacks.flatMap(([g, , l]) => l.map(([i, nm, x]) => { const k = [...nm.toLowerCase()].find(c => /[a-z]/.test(c) && !usadas.has(c)); usadas.add(k); return { g, i, nm, k, u: usei(nm, x) }; }));
tecl.innerHTML = TEC.map((t, j) => `<button type="button" class="tk" data-k="${t.k}" data-j="${j}"><kbd>${t.k.toUpperCase()}</kbd>${icone(t.i)}<span>${t.nm}</span></button>`).join("") + `<div class="esp" id="esp" aria-live="polite"><span>Aperte uma tecla</span></div>`;
const esp = $("#esp"); let ult = -1;
const aperta = j => { const t = TEC[j]; $$(".tk", tecl).forEach((b, x) => b.classList.toggle("on", x === j)); if (j !== ult) esp.innerHTML = `<span><b>${t.nm}</b> ${t.u || t.g + "."}</span>`; ult = j; };
// Sozinho, o teclado troca de tecla com calma (RITMO em ms) e para de vez quando a pessoa mexe.
const RITMO = 3200; let demo = 0, mexeu = false, teclVis = false;
const paraDemo = () => { mexeu = true; clearTimeout(demo); };
const segue = () => { clearTimeout(demo); if (mexeu || calmo || !teclVis) return; demo = setTimeout(() => { aperta((ult + 1) % TEC.length); segue(); }, RITMO); };
$$(".tk", tecl).forEach((b, j) => { b.onclick = b.onfocus = () => { paraDemo(); aperta(j); }; b.onpointerenter = e => { if (e.pointerType === "mouse") { paraDemo(); aperta(j); } }; });
aperta(0);
new IntersectionObserver(([e]) => { teclVis = e.isIntersecting; segue(); }, { threshold: .4 }).observe(tecl);
addEventListener("keydown", e => { if (!teclVis || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return; const j = TEC.findIndex(t => t.k === e.key.toLowerCase()); if (j >= 0) { paraDemo(); aperta(j); } });

// ---------- Tela bloqueada com a hora do Rio ----------
const relogio = () => { const d = new Date(), z = { timeZone: "America/Sao_Paulo" }; $("#hora").textContent = d.toLocaleTimeString("pt-BR", { ...z, hour: "2-digit", minute: "2-digit" }); $("#dia").textContent = d.toLocaleDateString("pt-BR", { ...z, weekday: "long", day: "numeric", month: "long" }); };
relogio(); setInterval(relogio, 15000);

// ---------- Cursos como armazenamento ----------
const TOM = ["#3f6bff", "#ff5a3c", "#ffc91f", "#2fc27a", "#b48cff", "#f4f4f2"];
$("#barra").innerHTML = PERFIL.cursos.map((c, i) => `<i data-j="${i}" style="--w:${c[2]};--c:${TOM[i % 6]};--o:${i}"></i>`).join("");
$("#cursos").innerHTML = PERFIL.cursos.map((c, i) => `<li data-j="${i}" style="--c:${TOM[i % 6]};--o:${i}"><b>${c[0]}</b><em><i>${c[2]}</i> h</em><span>${c[1]}, ${c[3]}</span></li>`).join("");
const luz = j => $$("#barra i,#cursos li").forEach(x => x.classList.toggle("ap", j !== null && x.dataset.j !== j));
$$("#barra i,#cursos li").forEach(x => { x.onpointerenter = e => e.pointerType === "mouse" && luz(x.dataset.j); x.onpointerleave = () => luz(null); });

// ---------- Conversa do contato ----------
const papo = $("#papo"), ops = $("#ops"), OPS = [["Tenho uma vaga de estágio", "Oi, Aldemir! Vi seu portfólio e tenho uma vaga de estágio para te mostrar."], ["Quero um site", "Oi, Aldemir! Vi seu portfólio e quero um site."], ["Quero um sistema", "Oi, Aldemir! Vi seu portfólio e preciso de um sistema."], ["Só trocar uma ideia", "Oi, Aldemir! Vi seu portfólio e quero trocar uma ideia sobre tecnologia."]];
const diz = (t, c = "") => { const p = document.createElement("p"); p.className = c; p.innerHTML = t; papo.append(p); papo.scrollTop = papo.scrollHeight; return p; };
const comeca = () => { papo.innerHTML = ""; diz("Oi! Obrigado por ver até aqui."); diz("O que te trouxe?"); ops.innerHTML = OPS.map((o, i) => `<button type="button" data-o="${i}">${o[0]}</button>`).join(""); };
ops.onclick = e => { if (e.target.closest("[data-r]")) return comeca(); const b = e.target.closest("[data-o]"); if (!b) return; const o = OPS[b.dataset.o]; ops.innerHTML = ""; diz(o[0], "vc"); const d = diz("<i></i><i></i><i></i>", "dig");
  setTimeout(() => { d.remove(); diz("Boa! Sua mensagem já está pronta, é só enviar que eu te respondo por lá."); ops.innerHTML = `<a class="bt p" href="${zap(o[1])}" target="_blank" rel="noopener">${icone("whatsapp")} Enviar no WhatsApp</a><button type="button" data-r>Voltar</button>`; papo.scrollTop = papo.scrollHeight; $("a", ops).focus({ preventScroll: true }); }, calmo ? 0 : 1100); };
comeca();

// Quem sai da aba recebe um recado
const tit = document.title; document.addEventListener("visibilitychange", () => document.title = document.hidden ? "Volta, ainda tem projeto" : tit);

const conta = e => { const f = +e.textContent, t0 = performance.now(); if (calmo || !f) return; (function q(t) { const k = Math.min(1, Math.max(0, (t - t0) / 1100)); e.textContent = Math.round(f * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(q); })(t0); };
const obE = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { obE.unobserve(e.target); e.target.classList.add("vi"); $$(".ch", e.target).forEach(conta); } }), { threshold: .15 });
$$(".sobe,.bloq,#cursos,.cursos h2").forEach(e => obE.observe(e));

// O topo acompanha a cor de onde a pessoa esta
const barra = $(".topo");
if (!largo.matches) pal.style.setProperty("--cor", PROJETOS[0].cor || "#15181b");
const pinta = () => { barra.style.background = largo.matches && !casa.hidden && scrollY + 77 < tr.offsetTop + tr.offsetHeight ? DEST[at].cor || "" : ""; };
addEventListener("scroll", pinta, { passive: true }); addEventListener("resize", pinta); pinta();

// O notebook inclina de leve com o mouse
const cena = $("#cena"), nb = $("#cena .note"); nb.classList.add("inclina");
if (!calmo && matchMedia("(pointer:fine)").matches) { pal.addEventListener("pointermove", e => { if (nb.classList.contains("fechado")) return; const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; nb.style.transform = `perspective(1600px) rotateY(${x * 7}deg) rotateX(${y * -4}deg)`; }); pal.addEventListener("pointerleave", () => nb.style.transform = ""); }

// ---------- Todos os projetos ----------
const total = PROJETOS.length, todos = $("#todos"), grade = $("#grade"), GR = [...new Set(PROJETOS.map(p => p.grupo || "Outros"))];
let grupo = "", busca = "", altura = 0; const lisa = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const lista = () => { const L = PROJETOS.filter(p => (!grupo || (p.grupo || "Outros") === grupo) && (!busca || lisa([p.nome, p.tipo, p.texto, ...p.tec].join(" ")).includes(busca)));
  $("#filt").innerHTML = ["", ...GR].map(g => `<button type="button" class="bt" data-g="${g}" aria-pressed="${g === grupo}">${g || "Todos"} <span>${g ? PROJETOS.filter(p => (p.grupo || "Outros") === g).length : total}</span></button>`).join("");
  $("#qts").textContent = L.length ? "" : "Nenhum projeto com esse nome. Tente outra palavra.";
  grade.innerHTML = L.map((p, i) => `<li style="--cor:${p.cor || "#15181b"};--o:${Math.min(i, 8)}"><button type="button" class="tela" ${p.imagens.length ? `data-ver="${p.id}" aria-label="Ver imagens de ${p.nome}"` : "disabled"}>${midia(p, 'loading="lazy"')}</button><div><h3>${p.nome}</h3><p class="s">${p.tipo}</p>${botoes(p)}</div></li>`).join(""); };
$("#acha").hidden = total <= 20; // a busca so aparece quando ha projeto demais para achar no olho
$("#acha input").oninput = e => { busca = lisa(e.target.value.trim()); lista(); };
$("#filt").onclick = e => { const b = e.target.closest("[data-g]"); if (!b) return; grupo = b.dataset.g; lista(); $(`#filt [data-g="${grupo}"]`).focus({ preventScroll: true }); };
if (matchMedia("(hover:hover)").matches && !calmo) { grade.addEventListener("pointerover", e => { const b = e.target.closest(".tela"); if (b && !b.contains(e.relatedTarget)) toca($("video", b)); }); grade.addEventListener("pointerout", e => { const b = e.target.closest(".tela"), v = b && $("video", b); if (v && !b.contains(e.relatedTarget)) volta(v); }); }
const pula = y => { const v = () => scrollTo({ top: y, behavior: "instant" }); v(); requestAnimationFrame(() => requestAnimationFrame(v)); }; history.scrollRestoration = "manual";
const navP = $(".topo nav a"), tela = (on, y) => { if (on === !todos.hidden) { if (on) pula(0); return; } on ? navP.setAttribute("aria-current", "page") : navP.removeAttribute("aria-current"); if (on) { altura = scrollY; lista(); } todos.hidden = !on; casa.hidden = on; $$("#cena video,#fita video").forEach(v => on && v.pause()); pinta(); pula(on ? 0 : y ?? altura); if (on) $("h2", todos).focus({ preventScroll: true }); else { le(); pinta(); if (largo.matches) toca($("video", telas[at])); } };
const marca = h => { try { history.pushState(null, "", h); } catch {} };
document.addEventListener("click", e => { if (e.metaKey || e.ctrlKey) return; if (e.target.closest("[data-todos]")) { e.preventDefault(); tela(true); marca("#todos"); return; }
  if (e.target.closest("[data-volta]")) { tela(false); marca("#projetos"); return; }
  const a = e.target.closest('a[href^="#"]'); if (a && !todos.hidden) { e.preventDefault(); const h = a.getAttribute("href"); tela(false, 0); marca(h); setTimeout(() => $(h)?.scrollIntoView({ behavior: "instant" }), 60); } });
addEventListener("popstate", () => tela(location.hash === "#todos")); if (location.hash === "#todos") tela(true);

// ---------- Rodape ----------
$(".rod .lg").innerHTML = logoS(); const rj = () => { const o = { timeZone: "America/Sao_Paulo" }, d = new Date(); $("#rj").textContent = d.toLocaleTimeString("pt-BR", { ...o, hour: "2-digit", minute: "2-digit" }); $("#ano").textContent = d.toLocaleDateString("pt-BR", { ...o, year: "numeric" }); }; rj(); setInterval(rj, 20000);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { $("#rod").classList.add("vi"); o.disconnect(); } }, { threshold: .3 }).observe($("#rod"));
new IntersectionObserver(e => document.documentElement.classList.toggle("nofim", e[0].isIntersecting)).observe($("#rod"));

// ---------- Barra do menu: marca a secao que esta na tela ----------
const ondes = [["stacks", "stacks"], ["sobre", "sobre"], ["cursos-h", "sobre"], ["monte", "monte"], ["presente", "monte"], ["contato", "contato"]].map(([s, m]) => [document.getElementById(s), $(`.topo nav a[href="#${m}"]`)]);
let presa = 0;
const barraEm = l => $$(".topo nav a").slice(1).forEach(a => a === l ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"));
const onde = () => { if (!todos.hidden) return barraEm(null); if (performance.now() < presa) return; let l = null; for (const [s, a] of ondes) if (s.getBoundingClientRect().top <= innerHeight * .45) l = a; barraEm(l); };
$$('.topo nav a:not([data-todos]), .rod nav a:not([data-todos])').forEach(a => a.addEventListener("click", () => { presa = performance.now() + 1100; setTimeout(() => barraEm($(`.topo nav a[href="${a.getAttribute("href")}"]`)), 0); setTimeout(onde, 1150); }));
addEventListener("scroll", onde, { passive: true }); addEventListener("resize", onde); new MutationObserver(onde).observe(todos, { attributes: true, attributeFilter: ["hidden"] }); onde();

// ---------- Abertura: espera a fonte e a aba visivel para ninguem perder ----------
{ const raiz = document.documentElement; let foi = false;
  const vai = () => { if (foi || document.hidden) return; foi = true; requestAnimationFrame(() => requestAnimationFrame(() => (raiz.classList.add("vai"), calmo || abreNote($("#cena .note"), 350)))); setTimeout(() => raiz.classList.add("foi"), 3700); };
  const solta = setTimeout(vai, 1200); document.fonts.ready.then(() => { clearTimeout(solta); setTimeout(vai, 180); }); document.addEventListener("visibilitychange", vai);
  $(".topo [data-logo]").addEventListener("click", e => { if (calmo || !raiz.classList.contains("foi")) return; const l = e.currentTarget, o = { duration: 900, easing: "cubic-bezier(.2,1.2,.3,1)" }; $(".ab", l).animate([{ transform: "translateX(56px)" }, { transform: "none" }], o); $(".fe", l).animate([{ transform: "translateX(-56px)" }, { transform: "none" }], o); $(".es", l).animate([{ opacity: 0 }, { opacity: 0, offset: .28 }, { opacity: 1, offset: .7 }, { opacity: 1 }], 900); }); }
