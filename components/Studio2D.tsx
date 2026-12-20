'use client';
import type { ObjetStudio } from './Studio3D';

// Version illustrée 2D du studio (repli sans WebGL, ou au choix de l'utilisateur).
// Chaque plan (sol, murs) est dessiné à plat puis projeté en isométrie par une matrice SVG.
const S = 30;
const sol = (x: number, z: number) => `matrix(${0.866 * S} ${0.5 * S} ${-0.866 * S} ${0.5 * S} ${x} ${z})`;

type Props = { stade: number; onChoisir: (o: ObjetStudio) => void };

function Bouton({ nom, label, actif, onChoisir, children }: { nom: ObjetStudio; label: string; actif: boolean; onChoisir: Props['onChoisir']; children: React.ReactNode }) {
  if (!actif) return null;
  return (
    <g role="button" tabIndex={0} aria-label={label} className="cursor-pointer [&:hover>*]:opacity-90 focus:outline-none"
      onClick={() => onChoisir(nom)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChoisir(nom); } }}>
      <title>{label}</title>
      {children}
    </g>
  );
}

/** Boîte isométrique : centre au sol (x, z), dimensions l (x) × p (z) × h. */
function Boite({ x, z, l, p, h, haut, face, cote, y = 0 }: { x: number; z: number; l: number; p: number; h: number; haut: string; face: string; cote: string; y?: number }) {
  const pt = (px: number, py: number, pz: number) => [(px - pz) * 0.866 * S, (px + pz) * 0.5 * S - py * S];
  const x0 = x - l / 2, x1 = x + l / 2, z0 = z - p / 2, z1 = z + p / 2, y0 = y, y1 = y + h;
  const poly = (pts: number[][]) => pts.map(p => p.join(',')).join(' ');
  return (
    <g>
      <polygon points={poly([pt(x0, y1, z0), pt(x1, y1, z0), pt(x1, y1, z1), pt(x0, y1, z1)])} fill={haut} />
      <polygon points={poly([pt(x0, y1, z1), pt(x1, y1, z1), pt(x1, y0, z1), pt(x0, y0, z1)])} fill={face} />
      <polygon points={poly([pt(x1, y1, z0), pt(x1, y1, z1), pt(x1, y0, z1), pt(x1, y0, z0)])} fill={cote} />
    </g>
  );
}

const app = (v: boolean) => ({ style: { opacity: v ? 1 : 0, transform: v ? 'translateY(0)' : 'translateY(-14px)', transition: 'opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)' } });

export default function Studio2D({ stade, onChoisir }: Props) {
  return (
    <svg viewBox="-330 -250 660 500" className="w-full h-full" role="img" aria-label={`Studio miniature illustré, stade ${stade} sur 5`}>
      {/* Sol */}
      <g transform={sol(0, 0)}>
        <rect x="-5" y="-4" width="10" height="8" fill="#C9A889" />
        {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-4 + i} x2={-4 + i} y1="-4" y2="4" stroke="#B6977A" strokeWidth=".02" />)}
        {[-2.2, 2.2].map(x => <path key={x} d={`M${x - 0.6} -4 L${x + 0.9} -4 L${x + 1.8} -0.6 L${x} -0.6z`} fill="#FFF4DE" opacity=".5" />)}
      </g>
      {/* Mur du fond (plan x/y) */}
      <g transform={`translate(${(0 + 4) * 0.866 * S} ${(0 - 4) * 0.5 * S}) matrix(${0.866} ${0.5} 0 1 0 0)`}>
        <rect x={-5 * S} y={-5 * S} width={10 * S} height={5 * S} fill="#EBE2D5" />
        {[-2.2, 2.2].map(x => (
          <g key={x}>
            <path d={`M${(x - 0.8) * S} ${-1.1 * S} V${-3.1 * S} a${0.8 * S} ${0.8 * S} 0 0 1 ${1.6 * S} 0 V${-1.1 * S}z`} fill="#FFF6E4" stroke="#F4EEE5" strokeWidth="5" />
            <line x1={x * S} x2={x * S} y1={-1.1 * S} y2={-3.9 * S} stroke="#F4EEE5" strokeWidth="3" />
            <rect x={(x + 1) * S} y={-4.4 * S} width={0.6 * S} height={4.3 * S} fill="#F6F1E8" />
          </g>
        ))}
        <g {...app(stade >= 4)}>
          <Bouton nom="calendrier" label="Planning des cours" actif={stade >= 4} onChoisir={onChoisir}>
            <rect x={-0.65 * S} y={-3.1 * S} width={1.3 * S} height={1 * S} fill="#F4EEE5" stroke="#DED8CF" />
            <rect x={-0.65 * S} y={-3.1 * S} width={1.3 * S} height={0.16 * S} fill="#5F6851" />
            {Array.from({ length: 15 }).map((_, i) => <rect key={i} x={(-0.55 + (i % 5) * 0.23) * S} y={(-2.85 + Math.floor(i / 5) * 0.22) * S} width={0.17 * S} height={0.15 * S} fill={i === 7 ? '#B87960' : i % 3 === 0 ? '#A8B09A' : '#EDE5D8'} />)}
          </Bouton>
        </g>
      </g>
      {/* Mur de gauche (plan z/y) */}
      <g transform={`translate(${-5 * 0.866 * S} ${-2.5 * S}) matrix(-0.866 0.5 0 1 0 0)`}>
        <rect x={-4 * S} y={-5 * S} width={8 * S} height={5 * S} fill="#E3D9CB" />
        <path d={`M${(0.6 - 0.8) * S} ${-1.1 * S} V${-3.1 * S} a${0.8 * S} ${0.8 * S} 0 0 1 ${1.6 * S} 0 V${-1.1 * S}z`} fill="#FFF6E4" stroke="#F4EEE5" strokeWidth="5" />
        <g {...app(stade >= 3)}>
          <Bouton nom="miroir" label="Profil du studio" actif={stade >= 3} onChoisir={onChoisir}>
            <path d={`M${(2 - 0.55) * S} ${-0.3 * S} V${-2.3 * S} a${0.55 * S} ${0.55 * S} 0 0 1 ${1.1 * S} 0 V${-0.3 * S}z`} fill="#DCE0DA" stroke="#B88D66" strokeWidth="5" />
          </Bouton>
        </g>
      </g>

      {/* Stade 2 */}
      <g {...app(stade >= 2)}>
        <Boite x={-3.6} z={1.6} l={0.7} p={1.9} h={0.04} haut="#A8B09A" face="#949C86" cote="#8E967F" />
        <Boite x={-2.6} z={1.6} l={0.7} p={1.9} h={0.04} haut="#D8B8AD" face="#C6A397" cote="#BE9B8F" />
        <Bouton nom="reformer" label="Configurer un cours" actif={stade >= 2} onChoisir={onChoisir}>
          {[-1.6, 1.9].map(x => (
            <g key={x}>
              <Boite x={x} z={-0.6} l={2.6} p={0.72} h={0.12} y={0.36} haut="#B88D66" face="#9C7756" cote="#8C6A4D" />
              <Boite x={x - 0.1} z={-0.6} l={0.9} p={0.62} h={0.14} y={0.48} haut="#EFE7DB" face="#DDD3C5" cote="#D4C9BA" />
            </g>
          ))}
        </Bouton>
      </g>
      {/* Stade 3 */}
      <g {...app(stade >= 3)}>
        {[[4.1, -3.2], [-4.3, 3.1]].map(([x, z]) => (
          <g key={x}>
            <Boite x={x} z={z} l={0.6} p={0.6} h={0.6} haut="#A86C55" face="#B87960" cote="#9E6550" />
            {[[0, 2], [0.3, 1.8], [-0.3, 1.85], [0.05, 2.3]].map(([dx, h], i) => {
              const [px, py] = [((x + dx) - z) * 0.866 * S, ((x + dx) + z) * 0.5 * S - h * S];
              return <circle key={i} cx={px} cy={py} r={0.42 * S} fill={i % 2 ? '#A8B09A' : '#5F6851'} opacity=".95" />;
            })}
          </g>
        ))}
      </g>
      {/* Stade 4 */}
      <g {...app(stade >= 4)}>
        <Bouton nom="accueil" label="Réglages des réservations" actif={stade >= 4} onChoisir={onChoisir}>
          <Boite x={3} z={2.6} l={2} p={0.7} h={1} haut="#D9CBB4" face="#E2D6C3" cote="#CFC1AB" />
        </Bouton>
      </g>
      {/* Stade 5 */}
      <g {...app(stade >= 5)}>
        {[-1.6, 1.9].map(x => {
          const [px, py] = [(x + 0.6) * 0.866 * S, (x - 0.6) * 0.5 * S - 3.4 * S];
          return (
            <g key={x}>
              <line x1={px} x2={px} y1={py - 40} y2={py} stroke="#392E28" strokeWidth="1" />
              <circle cx={px} cy={py} r="9" fill="#FFF1D6" />
              <circle cx={px} cy={py} r="30" fill="#FFD9A0" opacity=".25" className="animate-breathe" />
            </g>
          );
        })}
        <Boite x={4.2} z={0.6} l={1} p={0.45} h={0.5} haut="#B88D66" face="#9C7756" cote="#8C6A4D" />
        <Boite x={4.2} z={0.6} l={0.55} p={0.38} h={0.22} y={0.5} haut="#F6F1E8" face="#D8B8AD" cote="#A8B09A" />
      </g>
    </svg>
  );
}
