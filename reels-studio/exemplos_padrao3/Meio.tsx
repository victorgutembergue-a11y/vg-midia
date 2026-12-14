import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {EndCard} from './EndCard';
import {GOLD, WHITE, GRAY, BG, fontCss, clamp, easeOut, Background, Header, Sweep, brl} from './Reel';

const RED = '#F05252', GREEN = '#22C55E';

// texto que entra uma vez e fica parado (legível)
const T: React.FC<{at?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at = 0, children, style}) => {
  const f = useCurrentFrame();
  const t = interpolate(f - at, [0, 12], [0, 1], {...clamp, easing: easeOut});
  return <div style={{position: 'absolute', left: 90, right: 90, opacity: t, transform: `translateY(${(1 - t) * 30}px)`, ...style}}>{children}</div>;
};
const Out: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: interpolate(f, [dur - 10, dur], [1, 0], clamp)}}>{children}</AbsoluteFill>;
};
const Count: React.FC<{to: number; at: number; dur?: number; dec?: number; pre?: string; suf?: string; style?: React.CSSProperties}> = ({to, at, dur = 35, dec = 0, pre = '', suf = '', style}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + dur], [0, to], {...clamp, easing: easeOut});
  return <span style={style}>{pre}{v.toLocaleString('pt-BR', {minimumFractionDigits: dec, maximumFractionDigits: dec})}{suf}</span>;
};
const Src: React.FC<{t: string; at?: number}> = ({t, at = 20}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 90, right: 90, top: 1310, fontSize: 28, color: '#6B7280', opacity: interpolate(f, [at, at + 12], [0, 1], clamp)}}>{t}</div>;
};
const Shell: React.FC<{total: number; cuts: number[]; children: React.ReactNode; frase: string; foto: string}> = ({total, cuts, children, frase, foto}) => {
  const f = useCurrentFrame();
  const end = cuts[cuts.length - 1];
  return (
    <AbsoluteFill style={{fontFamily: 'Inter', backgroundColor: BG}}>
      <style>{fontCss}</style>
      <Background />
      <AbsoluteFill style={{transform: `scale(${1 + 0.03 * ((f % 200) / 200)}) translateY(170px)`}}>{children}</AbsoluteFill>
      {f < end && <Header total={end} />}
      {cuts.slice(0, -1).map((x) => <Sweep key={x} at={x} />)}
      <Sequence from={end} durationInFrames={total - end}><EndCard frase={frase} foto={foto} /></Sequence>
    </AbsoluteFill>
  );
};

// ======================= REEL A — CEIA DE NATAL =======================
const A = {hook: 0, total: 105, pessoa: 285, app: 465, vilao: 645, dica: 825, end: 990};
export const CEIA_TOTAL = 1080;

const Prato: React.FC<{w: number}> = ({w}) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 200 120">
    <ellipse cx="100" cy="88" rx="92" ry="22" fill="rgba(255,255,255,0.12)" />
    <ellipse cx="100" cy="80" rx="80" ry="18" fill="rgba(255,255,255,0.2)" />
    <path d="M45 78 Q50 30 100 26 Q150 30 155 78 Z" fill={GOLD} />
    <path d="M100 26 Q103 14 112 10" stroke={GOLD} strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M70 60 Q100 50 130 60" stroke="rgba(0,0,0,0.25)" strokeWidth="4" fill="none" />
  </svg>
);

const CeiaHook: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 2, fps, config: {damping: 12}});
  return (
    <Out dur={A.total}>
      <div style={{position: 'absolute', left: 90, top: 470, transform: `scale(${s})`, transformOrigin: 'left center'}}><Prato w={360} /></div>
      <T at={4} style={{top: 720, fontSize: 92, fontWeight: 900, color: WHITE, lineHeight: 1.08}}>Quanto custa a <span style={{color: GOLD}}>ceia de Natal</span> pra 8 pessoas?</T>
      <T at={45} style={{top: 1080, fontSize: 52, fontWeight: 700, color: GRAY}}>Chuta aí nos comentários 👇</T>
    </Out>
  );
};
const CeiaTotal: React.FC = () => (
  <Out dur={A.pessoa - A.total}>
    <T at={0} style={{top: 520, fontSize: 56, fontWeight: 700, color: GRAY}}>Em média, no Brasil:</T>
    <div style={{position: 'absolute', left: 82, top: 610, fontSize: 210, fontWeight: 900, color: GOLD, letterSpacing: -8, textShadow: '0 0 60px rgba(232,176,75,0.45)', fontVariantNumeric: 'tabular-nums'}}>
      <Count to={591} at={8} pre="R$ " />
    </div>
    <T at={60} style={{top: 900, fontSize: 60, fontWeight: 800, color: WHITE}}>3,3% mais caro que em 2025.</T>
    <Src t="Fonte: InfoPrice, cesta de Natal 2026 (ceia para 8 pessoas: R$ 591,14)." at={70} />
  </Out>
);
const CeiaPessoa: React.FC = () => (
  <Out dur={A.app - A.pessoa}>
    <T at={0} style={{top: 520, fontSize: 60, fontWeight: 700, color: GRAY}}>Dividindo por 8:</T>
    <div style={{position: 'absolute', left: 82, top: 610, fontSize: 200, fontWeight: 900, color: WHITE, letterSpacing: -8, fontVariantNumeric: 'tabular-nums'}}><Count to={74} at={6} pre="R$ " /><div style={{fontSize: 64, color: GRAY, letterSpacing: 0, marginTop: -10}}>por pessoa</div></div>
    <T at={60} style={{top: 980, fontSize: 64, fontWeight: 800, color: WHITE, lineHeight: 1.15}}>E o tio ainda pergunta se <span style={{color: GOLD}}>tem mais farofa.</span> 😅</T>
  </Out>
);
const CeiaApp: React.FC = () => {
  const f = useCurrentFrame();
  const W = 860;
  const g1 = interpolate(f, [20, 50], [0, 1], {...clamp, easing: easeOut});
  const g2 = interpolate(f, [40, 70], [0, 1], {...clamp, easing: easeOut});
  return (
    <Out dur={A.vilao - A.app}>
      <T at={0} style={{top: 480, fontSize: 70, fontWeight: 900, color: WHITE}}>A mesma ceia:</T>
      {[{l: 'Na loja', v: 551, g: g1, c: GREEN, y: 640}, {l: 'No app de entrega', v: 601, g: g2, c: RED, y: 800}].map((b) => (
        <div key={b.l} style={{position: 'absolute', left: 90, top: b.y}}>
          <div style={{fontSize: 44, color: GRAY, fontWeight: 600, marginBottom: 12}}>{b.l}</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <div style={{width: (b.v / 650) * W * b.g * 0.75, height: 70, borderRadius: 16, background: b.c}} />
            <div style={{fontSize: 64, fontWeight: 900, color: WHITE, fontVariantNumeric: 'tabular-nums'}}>{brl(b.v * b.g)}</div>
          </div>
        </div>
      ))}
      <T at={85} style={{top: 1060, fontSize: 70, fontWeight: 900, color: WHITE, lineHeight: 1.12}}>O motoboy custou <span style={{color: RED}}>R$ 50.</span></T>
      <Src t="InfoPrice: R$ 551,07 nas lojas físicas e R$ 601,16 nos apps (9,1% a mais)." at={90} />
    </Out>
  );
};
const CeiaVilao: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 30, fps, config: {damping: 9, stiffness: 160}});
  return (
    <Out dur={A.dica - A.vilao}>
      <T at={0} style={{top: 500, fontSize: 64, fontWeight: 800, color: GRAY}}>O vilão da mesa este ano:</T>
      <T at={15} style={{top: 610, fontSize: 130, fontWeight: 900, color: WHITE, letterSpacing: -4}}>Bacalhau</T>
      <div style={{position: 'absolute', left: 90, top: 790, transform: `scale(${s})`, transformOrigin: 'left center', fontSize: 170, fontWeight: 900, color: RED, letterSpacing: -6, textShadow: '0 0 50px rgba(240,82,82,0.5)'}}>+19,4%</div>
      <T at={70} style={{top: 1020, fontSize: 56, fontWeight: 700, color: WHITE}}>em um ano. Vai de frango? 🐔</T>
      <Src t="InfoPrice, cesta de Natal 2026." at={70} />
    </Out>
  );
};
const CeiaDica: React.FC = () => (
  <Out dur={A.end - A.dica}>
    <T at={0} style={{top: 520, fontSize: 46, fontWeight: 800, color: GOLD, letterSpacing: 2}}>DICA DE EMPRESÁRIO</T>
    <T at={10} style={{top: 600, fontSize: 76, fontWeight: 900, color: WHITE, lineHeight: 1.12}}>Faz a lista, compra na loja e divide no Pix com a família.</T>
    <T at={70} style={{top: 1000, fontSize: 54, fontWeight: 700, color: GRAY}}>Marca quem vai fazer a ceia esse ano 👇</T>
  </Out>
);
export const Ceia: React.FC = () => (
  <Shell total={CEIA_TOTAL} cuts={[A.total, A.pessoa, A.app, A.vilao, A.dica, A.end]} frase="Dinheiro do dia a dia, com conta de verdade e bom humor." foto="victor_terno.png">
    <Sequence from={A.hook} durationInFrames={A.total}><CeiaHook /></Sequence>
    <Sequence from={A.total} durationInFrames={A.pessoa - A.total}><CeiaTotal /></Sequence>
    <Sequence from={A.pessoa} durationInFrames={A.app - A.pessoa}><CeiaPessoa /></Sequence>
    <Sequence from={A.app} durationInFrames={A.vilao - A.app}><CeiaApp /></Sequence>
    <Sequence from={A.vilao} durationInFrames={A.dica - A.vilao}><CeiaVilao /></Sequence>
    <Sequence from={A.dica} durationInFrames={A.end - A.dica}><CeiaDica /></Sequence>
  </Shell>
);

// ======================= REEL B — JANEIRO =======================
const B = {hook: 0, boletos: 120, atraso: 390, dica: 600, cta: 810, end: 930};
export const JAN_TOTAL = 1020;
const BOL = [{l: 'IPVA', at: 50}, {l: 'IPTU', at: 85}, {l: 'Material escolar', at: 120}, {l: 'Fatura do cartão de dezembro', at: 155}];

const JanHook: React.FC = () => (
  <Out dur={B.boletos}>
    <T at={0} style={{top: 600, fontSize: 104, fontWeight: 900, color: WHITE, lineHeight: 1.05}}>Janeiro começa com <span style={{color: GOLD}}>fogos</span>…</T>
    <T at={50} style={{top: 900, fontSize: 104, fontWeight: 900, color: RED, lineHeight: 1.05}}>e termina com boletos.</T>
  </Out>
);
const JanBoletos: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Out dur={B.atraso - B.boletos}>
      <T at={0} style={{top: 480, fontSize: 66, fontWeight: 900, color: WHITE}}>A fila de janeiro:</T>
      {BOL.map((b, i) => {
        const s = spring({frame: f - b.at, fps, config: {damping: 12, stiffness: 140}});
        return (
          <div key={b.l} style={{position: 'absolute', left: 90, right: 90, top: 620 + i * 150, transform: `translateX(${(1 - s) * 600}px) rotate(${(1 - s) * 4}deg)`, opacity: s}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '26px 34px', borderRadius: 24, background: 'linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))', border: '1.5px solid rgba(255,255,255,0.16)'}}>
              <div style={{width: 64, height: 64, borderRadius: 14, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 900, color: WHITE}}>!</div>
              <div style={{fontSize: 52, fontWeight: 800, color: WHITE}}>{b.l}</div>
            </div>
          </div>
        );
      })}
    </Out>
  );
};
const JanAtraso: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [15, 60], [0, 0.48], {...clamp, easing: easeOut});
  const R = 150, C = 2 * Math.PI * R;
  return (
    <Out dur={B.dica - B.atraso}>
      <svg width={380} height={380} style={{position: 'absolute', left: 90, top: 500}} viewBox="0 0 380 380">
        <circle cx="190" cy="190" r={R} stroke="rgba(255,255,255,0.12)" strokeWidth="36" fill="none" />
        <circle cx="190" cy="190" r={R} stroke={RED} strokeWidth="36" fill="none" strokeDasharray={`${C * p} ${C}`} transform="rotate(-90 190 190)" strokeLinecap="round" style={{filter: `drop-shadow(0 0 14px ${RED})`}} />
        <text x="190" y="215" textAnchor="middle" fontSize="88" fontWeight="900" fill={WHITE} fontFamily="Inter">{Math.round(p * 100)}%</text>
      </svg>
      <T at={30} style={{top: 940, fontSize: 70, fontWeight: 900, color: WHITE, lineHeight: 1.12}}>já deixaram o <span style={{color: RED}}>IPVA atrasar</span> alguma vez.</T>
      <Src t="Pesquisa Serasa e Opinion Box, dezembro de 2025." at={40} />
    </Out>
  );
};
const JanDica: React.FC = () => (
  <Out dur={B.cta - B.dica}>
    <T at={0} style={{top: 520, fontSize: 46, fontWeight: 800, color: GOLD, letterSpacing: 2}}>DICA DE EMPRESÁRIO</T>
    <T at={10} style={{top: 600, fontSize: 80, fontWeight: 900, color: WHITE, lineHeight: 1.1}}>O 13º não é bônus.</T>
    <T at={75} style={{top: 820, fontSize: 70, fontWeight: 800, color: GRAY, lineHeight: 1.15}}>É o dinheiro de janeiro <span style={{color: GOLD}}>chegando adiantado.</span></T>
  </Out>
);
const JanCta: React.FC = () => (
  <Out dur={B.end - B.cta}>
    <T at={0} style={{top: 680, fontSize: 80, fontWeight: 900, color: WHITE, lineHeight: 1.1}}>Manda pra quem já gastou o 13º 😅</T>
  </Out>
);
export const Janeiro: React.FC = () => (
  <Shell total={JAN_TOTAL} cuts={[B.boletos, B.atraso, B.dica, B.cta, B.end]} frase="Dinheiro do dia a dia, com conta de verdade e bom humor." foto="victor_preto.png">
    <Sequence from={B.hook} durationInFrames={B.boletos}><JanHook /></Sequence>
    <Sequence from={B.boletos} durationInFrames={B.atraso - B.boletos}><JanBoletos /></Sequence>
    <Sequence from={B.atraso} durationInFrames={B.dica - B.atraso}><JanAtraso /></Sequence>
    <Sequence from={B.dica} durationInFrames={B.cta - B.dica}><JanDica /></Sequence>
    <Sequence from={B.cta} durationInFrames={B.end - B.cta}><JanCta /></Sequence>
  </Shell>
);
