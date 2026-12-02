import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Flame, Trophy, Zap, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/")({ component: Index });

const moves = [
  { name: "Ginga", points: 10, energy: 5, key: "A", symbol: "↔" },
  { name: "Meia-lua", points: 25, energy: 12, key: "S", symbol: "◒" },
  { name: "Armada", points: 35, energy: 15, key: "D", symbol: "⟳" },
  { name: "Au", points: 20, energy: 10, key: "F", symbol: "✣" },
];

function Index() {
  const [score, setScore] = useState(0);
  const [energy, setEnergy] = useState(100);
  const [combo, setCombo] = useState(0);
  const [last, setLast] = useState("A roda está esperando por você");
  const [moveTick, setMoveTick] = useState(0);

  function play(move: typeof moves[number]) {
    if (energy < move.energy) return;
    setScore((v) => v + move.points + Math.max(0, combo - 1) * 2);
    setEnergy((v) => v - move.energy);
    setCombo((v) => v + 1);
    setLast(move.name);
    setMoveTick((v) => v + 1);
  }
  function reset() { setScore(0); setEnergy(100); setCombo(0); setLast("A roda está esperando por você"); setMoveTick(0); }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      const move = moves.find((item) => item.key.toLowerCase() === event.key.toLowerCase());
      if (move) play(move);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [energy, combo]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#07130f] text-[#f4f0df]">
      <header className="mx-auto flex max-w-6xl items-center justify-between border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#d5b16b] font-serif text-lg text-[#d5b16b]">CL</span><div className="font-bold tracking-[.2em]">CAPOEIRA <span className="text-[#d5b16b]">LEGENDS</span><small className="mt-1 block text-[9px] tracking-[.3em] text-[#8fa094]">RESPEITO • RITMO • JOGO</small></div></div>
        <span className="text-xs tracking-widest text-[#a6b5a8]">● ARENA DE TREINO</span>
      </header>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 md:grid-cols-2">
        <div><p className="text-xs font-bold tracking-[.25em] text-[#d5b16b]">O JOGO DA RODA COMEÇA AQUI</p><h1 className="mt-6 font-serif text-6xl leading-[.98] md:text-8xl">Entre na roda.<br/><em className="text-[#d5b16b]">Faça história.</em></h1><p className="mt-6 max-w-md leading-7 text-[#9eafa4]">Domine os movimentos, aumente seu ritmo e construa sua lenda na capoeira. A roda é sua.</p><a href="#arena" className="mt-8 inline-block rounded-full bg-[#d5b16b] px-6 py-4 text-xs font-extrabold tracking-widest text-[#101810]">ENTRAR NA ARENA ↘</a></div>
        <div className="relative grid min-h-[320px] place-items-center"><div className="absolute h-72 w-72 rounded-full border border-dashed border-[#d5b16b]/50 shadow-[0_0_90px_#b58c4430]"/><div className="absolute h-52 w-52 rounded-full border border-[#d5b16b]/30"/><div className="text-center"><div className="text-8xl text-[#d5b16b]">✳</div><p className="mt-3 text-xs tracking-[.35em] text-[#d5b16b]">A ARTE EM MOVIMENTO</p><div className="mt-5 text-6xl">🥋</div></div></div>
      </section>
      <section id="arena" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-6 flex items-end justify-between"><div><p className="text-xs tracking-[.25em] text-[#d5b16b]">TREINO LIVRE</p><h2 className="mt-2 font-serif text-3xl">Sua primeira roda</h2></div><span className="text-xs tracking-widest text-[#9eafa4]">MODO ARENA</span></div>
        <div className="grid gap-4 md:grid-cols-[1.5fr_.8fr]">
          <div className="rounded-lg border border-white/10 bg-[#0c1c15] p-5"><div className="flex justify-between text-[10px] tracking-widest text-[#9eafa4]"><span>DOJO DIGITAL • RODA 01</span><span className="text-emerald-300">● AO VIVO</span></div><div className="relative mt-5 grid min-h-64 place-items-center overflow-hidden rounded-md bg-[radial-gradient(ellipse_at_center,#254832,#102218_70%)]"><div className="absolute h-56 w-56 rounded-full border border-[#d5b16b]/50"/><div className="absolute h-40 w-40 rounded-full border border-dashed border-[#d5b16b]/40"/><div className="z-10 text-center"><div key={moveTick} className="text-7xl motion-safe:animate-bounce">🥋</div><p className="mt-3 text-xs tracking-widest text-[#e2c27e]">{last}</p></div></div><div className="mt-4 flex justify-between text-[10px] tracking-widest text-[#d5b16b]"><span>♪ SINTA O RITMO</span><span>USE OS BOTÕES PARA JOGAR</span></div></div>
          <aside className="rounded-lg border border-white/10 bg-[#0c1c15] p-5"><div className="text-xs tracking-widest text-[#9eafa4]">SEU DESEMPENHO</div><div className="my-5 rounded-md border border-[#d5b16b]/20 bg-[#13281c] p-5"><p className="text-[10px] tracking-widest text-[#9eafa4]">PONTUAÇÃO</p><strong className="my-2 block font-serif text-5xl text-[#e2c27e]">{String(score).padStart(5,"0")}</strong><span className="text-[10px] text-[#d5b16b]"><Trophy className="mr-1 inline" size={13}/> PONTOS DE TREINO</span></div><div className="flex justify-between text-xs"><span><Zap className="mr-2 inline text-[#d5b16b]" size={14}/>ENERGIA</span><b>{energy}%</b></div><div className="mt-2 h-1.5 overflow-hidden rounded bg-[#26382c]"><div className="h-full bg-[#d5b16b] transition-all" style={{width:energy+"%"}}/></div><div className="mt-5 flex justify-between text-xs"><span><Flame className="mr-2 inline text-[#d5b16b]" size={14}/>COMBO</span><b>x{combo}</b></div><button onClick={reset} className="mt-7 flex w-full items-center justify-center gap-2 border border-[#d5b16b]/50 py-3 text-[10px] tracking-widest text-[#d5b16b]"><RotateCcw size={14}/> RECOMEÇAR TREINO</button></aside>
        </div>
        <div className="mb-5 mt-12 flex items-end justify-between"><div><p className="text-xs tracking-[.25em] text-[#d5b16b]">COMANDOS</p><h2 className="mt-2 font-serif text-3xl">Escolha seu movimento</h2></div><span className="text-[10px] tracking-widest text-[#9eafa4]">TECLADO: A / S / D / F • CELULAR: TOQUE</span></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{moves.map((m)=><button key={m.name} disabled={energy<m.energy} onClick={()=>play(m)} className="rounded-md border border-white/10 bg-[#0c1c15] p-5 text-left transition hover:-translate-y-1 hover:border-[#d5b16b]/70 disabled:opacity-40"><span className="float-right border border-white/20 px-2 py-1 text-xs">{m.key}</span><span className="block text-3xl text-[#d5b16b]">{m.symbol}</span><b className="mt-4 block font-serif text-xl">{m.name}</b><small className="mt-2 block text-xs text-[#d5b16b]">+{m.points} XP ↗</small></button>)}</div>
        <p className="mt-5 text-xs text-[#829286]">Treino livre demonstrativo. Continue praticando para aumentar sua pontuação.</p>
      </section>
      <footer className="border-t border-white/10 px-6 py-7 text-center text-[10px] tracking-[.2em] text-[#829286]">CAPOEIRA <b className="text-[#d5b16b]">LEGENDS</b> • FEITO PARA QUEM VIVE A RODA</footer>
    </main>
  );
}
