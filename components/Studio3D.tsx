'use client';
import { Canvas, useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import { Html, OrbitControls, OrthographicCamera } from '@react-three/drei';
import { ReactNode, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

export type ObjetStudio = 'reformer' | 'accueil' | 'calendrier' | 'miroir';

const M = {
  floor: '#CDB497', wall: '#EBE2D5', travertine: '#E2D6C3', frame: '#F4EEE5', wood: '#B88D66', woodDark: '#8C6A4D',
  pad: '#EFE7DB', linen: '#F6F1E8', sage: '#A8B09A', olive: '#5F6851', terracotta: '#B87960', rose: '#D8B8AD',
  ceramic: '#EEE6DA', mirror: '#DCE0DA', glass: '#FFF6E4', espresso: '#392E28',
};

function mat(color: string, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return <meshStandardMaterial color={color} roughness={0.85} metalness={0} {...extra} />;
}

/** Fait apparaître doucement un groupe d'objets quand le stade est atteint. */
function Apparition({ visible, delai = 0, children }: { visible: boolean; delai?: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const t = useRef(0);
  useFrame((_, dt) => {
    const g = ref.current; if (!g) return;
    t.current = visible ? t.current + dt : 0;
    const cible = visible && t.current > delai ? 1 : 0;
    const s = THREE.MathUtils.damp(g.scale.x, cible, 6, dt);
    g.scale.setScalar(Math.max(s, 0.0001));
    g.visible = s > 0.01;
    g.position.y = (1 - s) * 0.6;
  });
  return <group ref={ref} scale={0.0001}>{children}</group>;
}

/** Objet cliquable avec étiquette au survol. */
function Cliquable({ nom, label, onChoisir, actif, children }: { nom: ObjetStudio; label: string; onChoisir: (o: ObjetStudio) => void; actif: boolean; children: ReactNode }) {
  const [survol, setSurvol] = useState(false);
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    const cible = survol && actif ? 1.04 : 1;
    ref.current.scale.setScalar(THREE.MathUtils.damp(ref.current.scale.x, cible, 8, dt));
  });
  const entrer = (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); if (actif) { setSurvol(true); document.body.style.cursor = 'pointer'; } };
  const sortir = () => { setSurvol(false); document.body.style.cursor = ''; };
  return (
    <group ref={ref} onPointerOver={entrer} onPointerOut={sortir}
      onClick={e => { e.stopPropagation(); if (actif) onChoisir(nom); }}>
      {children}
      {survol && actif && (
        <Html center position={[0, 2.1, 0]} style={{ pointerEvents: 'none' }}>
          <div style={{ background: '#FDFBF8', border: '1px solid #DED8CF', padding: '6px 10px', fontSize: 12, fontFamily: 'Manrope Variable, sans-serif', whiteSpace: 'nowrap', color: '#392E28' }}>{label}</div>
        </Html>
      )}
    </group>
  );
}

function MurAvecArches({ largeur, arches, position, rotation }: { largeur: number; arches: number[]; position: [number, number, number]; rotation?: [number, number, number] }) {
  const geo = useMemo(() => {
    const h = 5;
    const s = new THREE.Shape();
    s.moveTo(-largeur / 2, 0); s.lineTo(largeur / 2, 0); s.lineTo(largeur / 2, h); s.lineTo(-largeur / 2, h); s.lineTo(-largeur / 2, 0);
    arches.forEach(cx => {
      const p = new THREE.Path();
      const w = 0.8, bas = 1.1, haut = 3.1;
      p.moveTo(cx - w, bas); p.lineTo(cx + w, bas); p.lineTo(cx + w, haut);
      p.absarc(cx, haut, w, 0, Math.PI, false);
      p.lineTo(cx - w, bas);
      s.holes.push(p);
    });
    return new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: false });
  }, [largeur, arches]);
  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geo} receiveShadow castShadow>{mat(M.wall)}</mesh>
      {arches.map(cx => (
        <group key={cx}>
          {/* Lumière du dehors */}
          <mesh position={[cx, 2.5, 0.05]}>
            <planeGeometry args={[1.6, 3.6]} />
            <meshBasicMaterial color={M.glass} />
          </mesh>
          {/* Petits bois */}
          <mesh position={[cx, 2.4, 0.12]}><boxGeometry args={[0.05, 2.9, 0.04]} />{mat(M.frame)}</mesh>
          <mesh position={[cx, 2.3, 0.12]}><boxGeometry args={[1.6, 0.05, 0.04]} />{mat(M.frame)}</mesh>
          <mesh position={[cx, 1.08, 0.3]}><boxGeometry args={[1.9, 0.08, 0.36]} />{mat(M.travertine)}</mesh>
        </group>
      ))}
    </group>
  );
}

function Rideau({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {[0, 1, 2, 3, 4].map(i => (
        <mesh key={i} position={[i * 0.13, 2.25, (i % 2) * 0.07]} castShadow>
          <boxGeometry args={[0.14, 4.3, 0.03]} />{mat(M.linen)}
        </mesh>
      ))}
    </group>
  );
}

function Reformer({ position, anime }: { position: [number, number, number]; anime: boolean }) {
  const chariot = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (chariot.current) chariot.current.position.x = anime ? Math.sin(clock.elapsedTime * 0.9) * 0.25 : 0;
  });
  return (
    <group position={position}>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow><boxGeometry args={[2.6, 0.12, 0.72]} />{mat(M.wood)}</mesh>
      {[-1.2, 1.2].flatMap(x => [-0.3, 0.3].map(z => (
        <mesh key={`${x}${z}`} position={[x, 0.18, z]} castShadow><boxGeometry args={[0.1, 0.36, 0.1]} />{mat(M.woodDark)}</mesh>
      )))}
      <group ref={chariot}>
        <mesh position={[-0.1, 0.55, 0]} castShadow><boxGeometry args={[0.9, 0.14, 0.62]} />{mat(M.pad)}</mesh>
        <mesh position={[-0.5, 0.68, 0]}><boxGeometry args={[0.22, 0.12, 0.5]} />{mat(M.pad)}</mesh>
        {anime && (
          <group position={[-0.1, 0.74, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.14, 0.7, 6, 12]} />{mat(M.rose)}</mesh>
            <mesh position={[-0.6, 0.05, 0]} castShadow><sphereGeometry args={[0.13, 16, 16]} />{mat('#C9A48F')}</mesh>
          </group>
        )}
      </group>
      <mesh position={[1.25, 0.82, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[0.3, 0.035, 8, 24, Math.PI]} />{mat(M.woodDark)}</mesh>
    </group>
  );
}

function Tapis({ position, couleur }: { position: [number, number, number]; couleur: string }) {
  return <mesh position={position} receiveShadow castShadow><boxGeometry args={[0.7, 0.03, 1.9]} />{mat(couleur)}</mesh>;
}

function Olivier({ position, taille = 1 }: { position: [number, number, number]; taille?: number }) {
  const feuilles = useMemo(() => [[0, 2.05, 0, 0.5], [0.35, 1.85, 0.15, 0.38], [-0.32, 1.9, -0.1, 0.4], [0.1, 2.35, -0.2, 0.34], [-0.15, 1.65, 0.25, 0.3]], []);
  return (
    <group position={position} scale={taille}>
      <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.34, 0.26, 0.6, 24]} />{mat(M.terracotta)}</mesh>
      <mesh position={[0, 1.1, 0]} rotation={[0, 0, 0.12]} castShadow><cylinderGeometry args={[0.04, 0.07, 1.2, 8]} />{mat(M.woodDark)}</mesh>
      {feuilles.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <icosahedronGeometry args={[r, 1]} />
          {mat(i % 2 ? M.sage : M.olive, { flatShading: true })}
        </mesh>
      ))}
    </group>
  );
}

function Vase({ position, hauteur = 0.6 }: { position: [number, number, number]; hauteur?: number }) {
  const geo = useMemo(() => {
    const pts = [[0, 0], [0.16, 0], [0.22, 0.15], [0.2, 0.4], [0.1, 0.55], [0.12, 0.62], [0, 0.62]].map(([x, y]) => new THREE.Vector2(x, y * hauteur / 0.62));
    return new THREE.LatheGeometry(pts, 32);
  }, [hauteur]);
  return (
    <group position={position}>
      <mesh geometry={geo} castShadow>{mat(M.ceramic, { roughness: 0.6 })}</mesh>
      {[[-0.12, 0.3], [0.1, 0.4], [0.02, 0.5]].map(([dx, h], i) => (
        <mesh key={i} position={[dx, hauteur + h / 2, 0]} rotation={[0, 0, -dx * 2]}><cylinderGeometry args={[0.008, 0.008, h, 4]} />{mat(M.olive)}</mesh>
      ))}
    </group>
  );
}

function Accueil() {
  return (
    <group>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow><boxGeometry args={[2, 1, 0.7]} />{mat(M.travertine)}</mesh>
      <mesh position={[0, 1.03, 0]} castShadow><boxGeometry args={[2.15, 0.06, 0.82]} />{mat('#D9CBB4')}</mesh>
      <mesh position={[0.5, 1.2, 0]} castShadow><boxGeometry args={[0.5, 0.3, 0.03]} />{mat(M.espresso)}</mesh>
      <mesh position={[-0.6, 1.08, 0.1]}><boxGeometry args={[0.4, 0.04, 0.3]} />{mat(M.rose)}</mesh>
      <Vase position={[-0.2, 1.06, -0.15]} hauteur={0.35} />
    </group>
  );
}

function Calendrier() {
  return (
    <group>
      <mesh castShadow><boxGeometry args={[1.3, 1, 0.05]} />{mat(M.frame)}</mesh>
      <mesh position={[0, 0.38, 0.03]}><boxGeometry args={[1.3, 0.16, 0.02]} />{mat(M.olive)}</mesh>
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh key={i} position={[-0.46 + (i % 5) * 0.23, 0.12 - Math.floor(i / 5) * 0.22, 0.03]}>
          <boxGeometry args={[0.17, 0.15, 0.02]} />{mat(i === 7 ? M.terracotta : i % 3 === 0 ? M.sage : '#EDE5D8')}
        </mesh>
      ))}
    </group>
  );
}

function Miroir() {
  const forme = useMemo(() => {
    const s = new THREE.Shape(); const w = 0.55;
    s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(w, 2); s.absarc(0, 2, w, 0, Math.PI, false); s.lineTo(-w, 0);
    return new THREE.ShapeGeometry(s, 24);
  }, []);
  return (
    <group>
      <mesh geometry={forme} position={[0, 0, 0.01]}>
        <meshStandardMaterial color={M.mirror} roughness={0.15} metalness={0.4} />
      </mesh>
      <mesh geometry={forme} scale={1.08} position={[0, -0.08, 0]}>{mat(M.wood)}</mesh>
    </group>
  );
}

function Suspension({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.6, 0]}><cylinderGeometry args={[0.01, 0.01, 1.2, 4]} />{mat(M.espresso)}</mesh>
      <mesh><sphereGeometry args={[0.22, 24, 16]} /><meshStandardMaterial color="#FFF1D6" emissive="#FFD9A0" emissiveIntensity={1.6} /></mesh>
      <pointLight color="#FFD8A8" intensity={2.2} distance={5} decay={2} />
    </group>
  );
}

function Serviettes({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow><boxGeometry args={[1, 0.5, 0.45]} />{mat(M.wood)}</mesh>
      {[M.linen, M.rose, M.sage].map((c, i) => (
        <mesh key={i} position={[0, 0.56 + i * 0.09, 0]} castShadow><boxGeometry args={[0.55, 0.08, 0.38]} />{mat(c)}</mesh>
      ))}
    </group>
  );
}

function Lumieres({ stade }: { stade: number }) {
  const amb = useRef<THREE.AmbientLight>(null);
  useFrame((_, dt) => {
    if (amb.current) amb.current.intensity = THREE.MathUtils.damp(amb.current.intensity, stade >= 5 ? 0.85 : 0.65, 2, dt);
  });
  return (
    <>
      <ambientLight ref={amb} intensity={0.65} color="#FFF3E2" />
      <hemisphereLight args={['#FFF6E8', '#B89A7C', 0.45]} />
      <directionalLight position={[6, 10, 7]} intensity={2.1} color="#FFE7C4" castShadow
        shadow-mapSize={[1024, 1024]} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-bias={-0.0005} />
    </>
  );
}

function Camera() {
  const { size } = useThree();
  const zoom = Math.min(size.width, size.height * 1.15) / (size.width < 600 ? 15 : 12.5);
  return <OrthographicCamera makeDefault position={[11, 9.5, 11]} zoom={zoom} near={-50} far={100} />;
}

function Piece({ stade, onChoisir, anime }: { stade: number; onChoisir: (o: ObjetStudio) => void; anime: boolean }) {
  const groupe = useRef<THREE.Group>(null);
  useLayoutEffect(() => { groupe.current?.position.set(0, -1.2, 0); }, []);
  return (
    <group ref={groupe}>
      {/* Sol en bois */}
      <mesh position={[0, -0.05, 0]} receiveShadow><boxGeometry args={[10, 0.1, 8]} />{mat(M.floor)}</mesh>
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[-4 + i, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.012, 8]} /><meshBasicMaterial color="#B6977A" /></mesh>
      ))}
      {/* Taches de soleil */}
      {[-2, 2].map(x => (
        <mesh key={x} position={[x + 0.6, 0.004, -1.6]} rotation={[-Math.PI / 2, 0, 0.25]}>
          <planeGeometry args={[1.5, 3.4]} /><meshBasicMaterial color="#FFF4DE" transparent opacity={0.45} />
        </mesh>
      ))}
      {/* Murs */}
      <MurAvecArches largeur={10} arches={[-2.2, 2.2]} position={[0, 0, -4.22]} />
      <MurAvecArches largeur={8.44} arches={[0.6]} position={[-5.22, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      <mesh position={[0, 5.02, -4.11]}><boxGeometry args={[10, 0.05, 0.3]} />{mat(M.frame)}</mesh>
      <Rideau position={[-3.6, 0, -3.95]} />
      <Rideau position={[3.05, 0, -3.95]} />

      {/* Stade 2 : reformers et tapis */}
      <Apparition visible={stade >= 2}>
        <Cliquable nom="reformer" label="Configurer un cours" onChoisir={onChoisir} actif={stade >= 2}>
          <Reformer position={[-1.6, 0, -0.6]} anime={anime && stade >= 5} />
          <Reformer position={[1.9, 0, -0.6]} anime={false} />
        </Cliquable>
      </Apparition>
      <Apparition visible={stade >= 2} delai={0.25}>
        <Tapis position={[-3.6, 0.015, 1.6]} couleur={M.sage} />
        <Tapis position={[-2.6, 0.015, 1.6]} couleur={M.rose} />
      </Apparition>

      {/* Stade 3 : plantes, miroir, céramiques */}
      <Apparition visible={stade >= 3}>
        <Olivier position={[4.1, 0, -3.2]} />
        <Olivier position={[-4.3, 0, 3.1]} taille={0.85} />
      </Apparition>
      <Apparition visible={stade >= 3} delai={0.2}>
        <group position={[-5.05, 0.3, 2]} rotation={[0, Math.PI / 2, 0]}>
          <Cliquable nom="miroir" label="Profil du studio" onChoisir={onChoisir} actif={stade >= 3}><Miroir /></Cliquable>
        </group>
      </Apparition>
      <Apparition visible={stade >= 3} delai={0.35}>
        <Vase position={[0, 0, -3.7]} hauteur={0.7} />
        <Vase position={[0.45, 0, -3.75]} hauteur={0.45} />
      </Apparition>

      {/* Stade 4 : accueil et planning */}
      <Apparition visible={stade >= 4}>
        <group position={[3, 0, 2.6]}>
          <Cliquable nom="accueil" label="Réglages des réservations" onChoisir={onChoisir} actif={stade >= 4}><Accueil /></Cliquable>
        </group>
      </Apparition>
      <Apparition visible={stade >= 4} delai={0.2}>
        <group position={[0, 2.6, -3.97]}>
          <Cliquable nom="calendrier" label="Planning des cours" onChoisir={onChoisir} actif={stade >= 4}><Calendrier /></Cliquable>
        </group>
      </Apparition>

      {/* Stade 5 : lumière chaude et vie */}
      <Apparition visible={stade >= 5}>
        <Suspension position={[-1.6, 3.4, -0.6]} />
        <Suspension position={[1.9, 3.4, -0.6]} />
        <Serviettes position={[4.2, 0, 0.6]} />
      </Apparition>
    </group>
  );
}

export default function Studio3D({ stade, onChoisir, rotationAuto = true }: { stade: number; onChoisir: (o: ObjetStudio) => void; rotationAuto?: boolean }) {
  return (
    <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }} style={{ touchAction: 'pan-y' }}>
      <Camera />
      <Lumieres stade={stade} />
      <Piece stade={stade} onChoisir={onChoisir} anime={rotationAuto} />
      <OrbitControls enablePan={false} enableZoom={false} target={[0, 0.4, 0]}
        minAzimuthAngle={-0.15} maxAzimuthAngle={1.65} minPolarAngle={0.75} maxPolarAngle={1.15}
        autoRotate={false} enableDamping dampingFactor={0.08} />
    </Canvas>
  );
}
