// Illustrations SŌMA (SVG). Elles tiennent la place des photographies éditoriales
// et pourront être remplacées par de vraies photos sans toucher à la mise en page.

const C = {
  wall: '#E9DFD1', wallLight: '#F1E9DD', floor: '#C7A687', floorDark: '#B08D6D', plank: '#B9977A',
  frame: '#F5F0E8', glass: '#FBF6EC', sky: '#F3EADB', sage: '#A8B09A', olive: '#5E6650', oliveDeep: '#454D3B',
  linen: '#F5F0E7', fold: '#E1D6C6', wood: '#B88D66', woodDark: '#8E6A4C', pad: '#EEE6DA', terracotta: '#B87960',
  rose: '#D8B8AD', espresso: '#392E28', ceramic: '#EDE5D8', shadow: '#9C7C60',
};

/** Le studio baigné de soleil, en hauteur (hero). */
export function SceneStudio({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 760" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration d'un studio de Pilates baigné de soleil : fenêtre en arche, rideau de lin, reformer en bois et olivier en pot">
      <defs>
        <linearGradient id="sw-wall" x1="0" x2="1">
          <stop offset="0" stopColor={C.wall} /><stop offset=".55" stopColor={C.wallLight} /><stop offset="1" stopColor={C.wall} />
        </linearGradient>
        <linearGradient id="sw-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.floorDark} /><stop offset="1" stopColor={C.floor} />
        </linearGradient>
        <linearGradient id="sw-ray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF9EE" stopOpacity=".9" /><stop offset="1" stopColor="#FFF9EE" stopOpacity="0" />
        </linearGradient>
        <clipPath id="sw-win"><path d="M150 470V250a110 110 0 0 1 220 0v220z" /></clipPath>
      </defs>

      {/* Mur et sol */}
      <rect width="600" height="560" fill="url(#sw-wall)" />
      <rect y="560" width="600" height="200" fill="url(#sw-floor)" />
      {[600, 640, 690, 750].map(y => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke={C.plank} strokeWidth="1" opacity=".6" />)}
      {[-200, -40, 120, 280, 440, 600, 760].map((x, i) => <line key={i} x1={300 + (x - 300) * 0.35} y1="560" x2={x} y2="760" stroke={C.plank} strokeWidth="1" opacity=".45" />)}
      <rect y="552" width="600" height="8" fill="#DCCFBE" />

      {/* Fenêtre en arche */}
      <path d="M138 478V250a122 122 0 0 1 244 0v228z" fill={C.frame} />
      <g clipPath="url(#sw-win)">
        <rect x="150" y="130" width="220" height="340" fill={C.sky} />
        <ellipse cx="300" cy="455" rx="140" ry="40" fill={C.sage} opacity=".55" />
        {/* Olivier dehors */}
        <path d="M232 470c6-40 2-70-10-96" stroke={C.olive} strokeWidth="3" fill="none" opacity=".5" />
        {[[210, 360, 34], [240, 340, 28], [200, 392, 26], [255, 372, 24]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={C.sage} opacity=".55" />)}
        <rect x="150" y="130" width="220" height="340" fill="#FFFDF7" opacity=".35" className="animate-sunray" />
      </g>
      <path d="M150 470V250a110 110 0 0 1 220 0v220" fill="none" stroke="#E6DCCD" strokeWidth="3" />
      <line x1="260" y1="140" x2="260" y2="470" stroke="#E6DCCD" strokeWidth="3" />
      <line x1="150" y1="330" x2="370" y2="330" stroke="#E6DCCD" strokeWidth="3" />
      <rect x="128" y="476" width="264" height="10" fill="#E8DFD2" />

      {/* Rayons de soleil sur le sol */}
      <g className="animate-sunray">
        <path d="M150 478 L370 478 L560 760 L220 760 Z" fill="url(#sw-ray)" opacity=".55" />
        <path d="M262 560 L372 560 L470 700 L330 700 Z" fill="#FFF6E6" opacity=".35" />
        <path d="M262 560 L262 700" stroke={C.shadow} strokeWidth="5" opacity=".12" />
        <path d="M296 640 L420 640" stroke={C.shadow} strokeWidth="5" opacity=".12" />
      </g>

      {/* Rideau de lin */}
      <path d="M392 96c-6 120 10 260-4 380 6 40 30 60 66 74 12-130-4-300 6-454z" fill={C.linen} />
      {[408, 424, 440].map((x, i) => <path key={i} d={`M${x} 100c-4 120 8 260-2 420`} stroke={C.fold} strokeWidth="2" fill="none" />)}
      <line x1="120" y1="94" x2="480" y2="94" stroke={C.woodDark} strokeWidth="3" strokeLinecap="round" />

      {/* Vase et eucalyptus */}
      <g>
        <ellipse cx="88" cy="560" rx="34" ry="6" fill={C.shadow} opacity=".2" />
        <path d="M64 556c-8-30-6-58 8-76h32c14 18 16 46 8 76z" fill={C.ceramic} />
        <path d="M72 480h32" stroke="#DCD1C1" strokeWidth="2" />
        {[[-24, -120], [-6, -150], [14, -136], [28, -100]].map(([dx, dy], i) => (
          <g key={i}>
            <path d={`M88 482q${dx / 2} ${dy / 2} ${dx} ${dy}`} stroke={C.olive} strokeWidth="1.4" fill="none" />
            {[0.3, 0.5, 0.7, 0.9].map(t => <ellipse key={t} cx={88 + dx * t} cy={482 + dy * t} rx="6" ry="4.5" fill={C.sage} opacity=".85" />)}
          </g>
        ))}
      </g>

      {/* Reformer en bois */}
      <g>
        <ellipse cx="300" cy="690" rx="230" ry="16" fill={C.shadow} opacity=".22" />
        <rect x="80" y="626" width="430" height="22" rx="4" fill={C.wood} />
        <rect x="80" y="644" width="430" height="5" fill={C.woodDark} opacity=".5" />
        {[96, 290, 494].map(x => <rect key={x} x={x - 8} y="646" width="16" height="38" rx="3" fill={C.woodDark} />)}
        <rect x="220" y="604" width="150" height="24" rx="6" fill={C.pad} />
        <rect x="250" y="596" width="40" height="12" rx="5" fill={C.pad} />
        <path d="M120 626V560a14 14 0 0 1 28 0v66" fill="none" stroke={C.woodDark} strokeWidth="6" strokeLinecap="round" />
        <path d="M470 626l18-70" stroke={C.woodDark} strokeWidth="5" strokeLinecap="round" />
        <path d="M488 556c-60 18-120 36-200 48" stroke={C.espresso} strokeWidth="1.2" fill="none" opacity=".55" />
        <circle cx="488" cy="556" r="5" fill={C.espresso} opacity=".7" />
      </g>

      {/* Olivier en pot, premier plan */}
      <g>
        <ellipse cx="540" cy="752" rx="52" ry="8" fill={C.shadow} opacity=".25" />
        <path d="M494 660h92l-10 92h-72z" fill={C.terracotta} />
        <rect x="490" y="652" width="100" height="12" rx="2" fill="#A86C55" />
        <path d="M540 654c-6-50 10-90-8-140 -8-22 4-40 12-60" stroke={C.woodDark} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M534 560c-20-10-34-30-38-52M538 520c18-6 32-24 38-44" stroke={C.woodDark} strokeWidth="3" fill="none" strokeLinecap="round" />
        {[[500, 500], [522, 470], [556, 452], [580, 476], [596, 512], [568, 530], [512, 536], [548, 494], [490, 470], [530, 440]].map(([x, y], i) => (
          <g key={i} transform={`rotate(${(i * 37) % 80 - 40} ${x} ${y})`}>
            <ellipse cx={x} cy={y} rx="22" ry="7" fill={i % 3 ? C.sage : C.olive} opacity={i % 3 ? '.95' : '.8'} />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Détail serré : une main sur la barre du reformer et la lumière (parcours, étape 2). */
export function SceneDetail({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 500" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Détail illustré : barre de reformer en bois, sangle et ombre de fenêtre">
      <rect width="400" height="500" fill="#E6DBCC" />
      <path d="M0 330 L400 250 L400 500 L0 500z" fill="#CFB295" />
      <g opacity=".35"><path d="M40 0 L190 0 L320 500 L120 500z" fill="#FFF8EB" /><path d="M110 0 L120 0 L250 500 L235 500z" fill={C.shadow} opacity=".4" /></g>
      <path d="M60 470 C 120 300, 180 210, 330 160" stroke={C.woodDark} strokeWidth="22" fill="none" strokeLinecap="round" />
      <path d="M60 470 C 120 300, 180 210, 330 160" stroke={C.wood} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M210 210 C 230 300, 250 380, 300 470" stroke={C.espresso} strokeWidth="5" fill="none" opacity=".7" />
      <rect x="196" y="196" width="26" height="30" rx="6" fill={C.espresso} opacity=".75" />
      <circle cx="330" cy="160" r="14" fill={C.woodDark} />
    </svg>
  );
}

/** Porte ouverte sur la lumière (parcours, étape 3). */
export function SceneAccueil({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 520" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration : une porte en arche ouverte, un tapis roulé et une serviette pliée">
      <rect width="400" height="520" fill="#EFE7DB" />
      <path d="M100 440V200a100 100 0 0 1 200 0v240z" fill="#F9F3E8" />
      <path d="M100 440V200a100 100 0 0 1 200 0v240" stroke="#D9CBB7" strokeWidth="3" fill="none" />
      <path d="M100 440 L300 440 L380 520 L20 520z" fill="#FFF8EC" opacity=".7" />
      <rect y="440" width="400" height="80" fill="#D8C2A6" opacity=".55" />
      <g transform="translate(250 380)">
        <rect width="34" height="72" rx="17" fill="#A8B09A" />
        <ellipse cx="17" cy="4" rx="17" ry="6" fill="#BFC6B2" />
        <circle cx="17" cy="4" r="5" fill="none" stroke="#8C957E" />
      </g>
      <g transform="translate(120 420)">
        <rect width="80" height="14" rx="3" fill="#F5F0E7" />
        <rect y="10" width="80" height="12" rx="3" fill="#D8B8AD" />
      </g>
      <path d="M330 60c-10 40 4 70-6 110" stroke="#6E7760" strokeWidth="1.5" fill="none" />
      {[0.2, 0.4, 0.6, 0.8].map(t => <ellipse key={t} cx={330 - 6 * t} cy={60 + 110 * t} rx="7" ry="5" fill="#A8B09A" />)}
    </svg>
  );
}

/** Pratique : petite illustration pour les cartes du quiz. */
export function IllusPratique({ type, className = '' }: { type: string; className?: string }) {
  const fond: Record<string, string> = { reformer: '#E6D8C6', yoga: '#E3E2D6', sol: '#EDE2D8', barre: '#EAD9D2', multi: '#E5DED1' };
  return (
    <svg viewBox="0 0 300 220" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="220" fill={fond[type] ?? '#EFE7DB'} />
      <path d="M0 160 L300 140 L300 220 L0 220z" fill="#D2B79C" opacity=".6" />
      <path d="M40 0 L130 0 L220 220 L100 220z" fill="#FFF8EC" opacity=".35" />
      {type === 'reformer' && (
        <g>
          <rect x="40" y="150" width="220" height="12" rx="3" fill={C.wood} />
          {[52, 150, 248].map(x => <rect key={x} x={x - 5} y="160" width="10" height="22" rx="2" fill={C.woodDark} />)}
          <rect x="110" y="138" width="80" height="14" rx="4" fill={C.pad} />
          <path d="M64 150V112a10 10 0 0 1 20 0v38" stroke={C.woodDark} strokeWidth="4" fill="none" />
        </g>
      )}
      {type === 'yoga' && (
        <g>
          <path d="M60 168 L240 160 L250 172 L68 180z" fill={C.sage} />
          <rect x="226" y="120" width="26" height="44" rx="13" fill="#BFC6B2" />
          <rect x="70" y="140" width="40" height="22" rx="4" fill="#CBB49A" />
        </g>
      )}
      {type === 'sol' && (
        <g>
          <path d="M50 170 L250 164 L256 178 L56 184z" fill={C.rose} />
          <circle cx="210" cy="148" r="16" fill="#C9D0BE" />
          <circle cx="90" cy="156" r="8" fill={C.terracotta} opacity=".8" />
          <circle cx="110" cy="156" r="8" fill={C.terracotta} opacity=".8" />
        </g>
      )}
      {type === 'barre' && (
        <g>
          <rect x="30" y="40" width="240" height="110" fill="#F4EEE5" stroke="#DCCFBE" />
          <line x1="30" y1="110" x2="270" y2="110" stroke={C.woodDark} strokeWidth="6" strokeLinecap="round" />
          {[60, 240].map(x => <line key={x} x1={x} y1="110" x2={x} y2="150" stroke={C.woodDark} strokeWidth="3" />)}
        </g>
      )}
      {type === 'multi' && (
        <g>
          <path d="M40 176 L140 172 L144 182 L44 186z" fill={C.sage} />
          <rect x="160" y="160" width="110" height="10" rx="3" fill={C.wood} />
          <rect x="196" y="150" width="40" height="11" rx="3" fill={C.pad} />
          <circle cx="110" cy="150" r="12" fill="#C9D0BE" />
          <rect x="60" y="148" width="26" height="22" rx="3" fill="#CBB49A" />
        </g>
      )}
    </svg>
  );
}

/** Branche botanique qui pousse avec la progression (0 à 1). */
export function Branche({ progression, className = '' }: { progression: number; className?: string }) {
  const feuilles = [
    [70, 46, -30], [118, 30, 25], [166, 50, -20], [214, 28, 30], [262, 48, -25], [310, 30, 20], [358, 46, -30],
  ];
  const visibles = Math.round(progression * feuilles.length);
  return (
    <svg viewBox="0 0 400 80" className={className} aria-hidden="true">
      <path d="M10 44 C 90 36, 150 52, 220 40 S 340 46, 392 38" fill="none" stroke="#DED8CF" strokeWidth="1.5" />
      <path d="M10 44 C 90 36, 150 52, 220 40 S 340 46, 392 38" fill="none" stroke="#454D3B" strokeWidth="1.5"
        pathLength={1} strokeDasharray="1" strokeDashoffset={1 - progression} style={{ transition: 'stroke-dashoffset .8s cubic-bezier(.22,1,.36,1)' }} />
      {feuilles.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="11" ry="4.5" transform={`rotate(${r} ${x} ${y})`} fill={i % 2 ? '#A8B09A' : '#454D3B'}
          style={{ opacity: i < visibles ? 1 : 0, transform: i < visibles ? 'scale(1)' : 'scale(.4)', transformOrigin: `${x}px ${y}px`, transformBox: 'view-box', transition: 'opacity .6s, transform .6s cubic-bezier(.22,1,.36,1)' }} />
      ))}
    </svg>
  );
}

/** Capture d'écran annotée (illustrée) pour les guides. */
export function EcranAnnote({ titre, zones }: { titre: string; zones: string[] }) {
  return (
    <figure className="card p-4">
      <svg viewBox="0 0 480 270" className="w-full h-auto" role="img" aria-label={`Capture annotée de démonstration : ${titre}`}>
        <rect width="480" height="270" rx="6" fill="#FDFBF8" stroke="#DED8CF" />
        <rect width="480" height="28" rx="6" fill="#EFE7DB" />
        {[16, 30, 44].map(x => <circle key={x} cx={x} cy="14" r="4" fill="#DED8CF" />)}
        <text x="70" y="18" fontSize="11" fill="#6E6259" fontFamily="Manrope Variable, sans-serif">{titre}</text>
        <rect x="16" y="44" width="110" height="210" rx="3" fill="#F8F5EF" />
        {[60, 82, 104, 126].map(y => <rect key={y} x="28" y={y} width="76" height="8" rx="4" fill="#E1D2BF" />)}
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect x="142" y={48 + i * 70} width="322" height="56" rx="3" fill={i === 1 ? '#F3EFE6' : '#FDFBF8'} stroke="#DED8CF" />
            <rect x="156" y={62 + i * 70} width={120 + i * 30} height="9" rx="4" fill="#DED8CF" />
            <rect x="156" y={80 + i * 70} width="80" height="8" rx="4" fill="#EFE7DB" />
            <rect x="384" y={62 + i * 70} width="64" height="26" rx="2" fill={i === 2 ? '#454D3B' : '#E8DED2'} />
            <circle cx="452" cy={50 + i * 70} r="11" fill="#B87960" />
            <text x="452" y={54 + i * 70} fontSize="11" textAnchor="middle" fill="#FDFBF8" fontFamily="Manrope Variable, sans-serif" fontWeight="700">{i + 1}</text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 grid gap-1 text-[13px] text-muted">
        {zones.map((z, i) => (
          <span key={z} className="flex gap-2 items-center"><span className="w-5 h-5 rounded-full bg-terracotta text-porcelain text-[11px] font-bold grid place-content-center">{i + 1}</span>{z}</span>
        ))}
        <span className="mt-1 italic">Capture de démonstration, à remplacer par l’écran réel du logiciel pilote.</span>
      </figcaption>
    </figure>
  );
}
