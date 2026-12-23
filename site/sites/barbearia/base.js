// Base dos sites: rolagem suave, entradas e atalhos. Respeita quem prefere menos movimento.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches, celular = matchMedia("(max-width:820px)").matches;
gsap.registerPlugin(ScrollTrigger); gsap.defaults({ ease: "power4.out", duration: 1 });
let lenis = null;
if (!calmo && matchMedia("(pointer:fine)").matches) { lenis = new Lenis({ duration: 1.05 }); lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey) return; const d = $(a.getAttribute("href")); if (!d) return; e.preventDefault(); lenis ? lenis.scrollTo(d, { offset: -70 }) : d.scrollIntoView({ behavior: calmo ? "auto" : "smooth" }); });
// data-s: sobe quando aparece. data-s="2" atrasa um pouco.
if (!calmo) $$("[data-s]").forEach(e => gsap.from(e, { y: 46, opacity: 0, duration: .95, delay: (+e.dataset.s || 0) * .09, scrollTrigger: { trigger: e, start: "top 88%" } }));
addEventListener("load", () => ScrollTrigger.refresh()); document.fonts?.ready.then(() => ScrollTrigger.refresh());
