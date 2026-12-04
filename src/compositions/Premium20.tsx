import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, Easing, Interactive, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Plate = ({color = '#e4e5e1'}: {color?: string}) => {
  const geometry = useMemo(() => new RoundedBoxGeometry(2.72, 1.72, 0.28, 0.14, 6), []);
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.46} metalness={0.025} />
    </mesh>
  );
};

const Medallion = ({color = '#c4a77b'}: {color?: string}) => (
  <group rotation={[Math.PI / 2, 0, 0]}>
    <mesh castShadow receiveShadow>
      <cylinderGeometry args={[0.86, 0.86, 0.19, 96, 1]} />
      <meshPhysicalMaterial color={color} roughness={0.27} metalness={0.28} clearcoat={0.35} />
    </mesh>
    <mesh position={[0, 0.101, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.61, 0.018, 12, 96]} />
      <meshStandardMaterial color="#f2e8d4" roughness={0.29} metalness={0.22} />
    </mesh>
    <mesh position={[0, 0.102, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.055, 48]} />
      <meshStandardMaterial color="#f2e8d4" roughness={0.3} metalness={0.12} />
    </mesh>
  </group>
);

const Ring = ({color = '#d8c49e', radius = 0.78, tube = 0.075}: {color?: string; radius?: number; tube?: number}) => (
  <mesh castShadow receiveShadow>
    <torusGeometry args={[radius, tube, 24, 128]} />
    <meshPhysicalMaterial color={color} roughness={0.24} metalness={0.24} clearcoat={0.5} />
  </mesh>
);

const ShotOne = () => {
  const frame = useCurrentFrame();
  const settle = interpolate(frame, [0, 42], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  return (
    <group position={[1.92, -0.03 + (1 - settle) * -0.72, 0]} scale={0.96 + settle * 0.04}>
      <group rotation={[0.24, -0.34 + settle * 0.12, -0.12]}>
        <Plate />
        <group position={[0.68, 0.55, 0.25]} rotation={[0.12, 0.22 + settle * 0.08, -0.16]}>
          <Ring radius={0.56} tube={0.07} />
        </group>
      </group>
    </group>
  );
};

const ShotTwo = () => {
  const frame = useCurrentFrame();
  const arrive = interpolate(frame, [0, 34], [0.78, 1.17], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});
  return (
    <group position={[-1.72, -0.08, 0]} scale={arrive}>
      <group rotation={[0.1, -0.3 + frame * 0.0012, -0.08]}>
        <Medallion color="#c6a979" />
        <mesh position={[0.02, 0.13, 0.16]} rotation={[0.16, 0.28, 0.05]}>
          <torusGeometry args={[0.74, 0.035, 18, 120]} />
          <meshStandardMaterial color="#eee1c6" roughness={0.22} metalness={0.25} />
        </mesh>
      </group>
    </group>
  );
};

const ShotThree = () => {
  const frame = useCurrentFrame();
  const plateX = interpolate(frame, [0, 46], [-0.68, -0.24], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const ringY = interpolate(frame, [0, 48], [0.75, 0.42], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});
  const discY = interpolate(frame, [8, 54], [-0.84, -0.34], {...clamp, easing: Easing.bezier(0.2, 0.9, 0.3, 1)});
  return (
    <group>
      <group position={[plateX + 1.25, 0.02, -0.1]} rotation={[0.2, -0.55, -0.18]} scale={0.72}>
        <Plate color="#dce4e1" />
      </group>
      <group position={[1.65, ringY, 0.25]} rotation={[0.25, 0.18 + frame * 0.001, 0.16]}>
        <Ring color="#b89465" radius={0.58} tube={0.07} />
      </group>
      <group position={[0.22, discY, 0.05]} rotation={[0.22, 0.25, -0.08]} scale={0.62}>
        <Medallion color="#8d9e9a" />
      </group>
    </group>
  );
};

const ShotFour = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const assembly = spring({frame, fps, config: {damping: 200}});
  return (
    <group position={[2.0, 0, 0]}>
      <group position={[-0.14, -0.04 + (1 - assembly) * -0.46, -0.12]} rotation={[0.14, -0.26 + assembly * 0.13, 0.04]} scale={0.88 + assembly * 0.12}>
        <Plate color="#e1e4df" />
      </group>
      <group position={[0.27, 0.28 + (1 - assembly) * 0.48, 0.28]} rotation={[0.15, -0.15, -0.18 + assembly * 0.12]}>
        <Ring color="#b88f59" radius={0.69} tube={0.07} />
      </group>
      <group position={[-0.77 + (1 - assembly) * -0.4, -0.46, 0.36]} rotation={[0.14, 0.1, 0.04]} scale={0.56}>
        <Medallion color="#9aa9a8" />
      </group>
    </group>
  );
};

const ShotFive = () => (
  <group position={[2.35, -0.03, 0]} rotation={[0.08, -0.27, -0.1]} scale={0.76}>
    <Plate color="#c4cccd" />
    <group position={[0.62, 0.48, 0.25]} rotation={[0.12, 0.18, -0.18]}>
      <Ring color="#c6a977" radius={0.54} tube={0.06} />
    </group>
    <group position={[-0.62, -0.46, 0.19]} rotation={[0.12, 0.08, 0]} scale={0.47}>
      <Medallion color="#abb7b5" />
    </group>
  </group>
);

const TitleOne = () => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div name="Título — Menos ruído" style={{position: 'absolute', left: 112, top: 274, maxWidth: 540, color: '#19232c', fontFamily: 'Arial, sans-serif', fontSize: 82, fontWeight: 500, letterSpacing: -2.8, lineHeight: 0.98, opacity: interpolate(frame, [4, 25], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [4, 25], ['0px 22px', '0px 0px'], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Menos ruído.</Interactive.Div>
  );
};

const TitleTwo = () => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div name="Título — Mais intenção" style={{position: 'absolute', right: 106, top: 294, width: 500, color: '#f3f1ec', fontFamily: 'Arial, sans-serif', fontSize: 78, fontWeight: 500, letterSpacing: -2.6, lineHeight: 1.02, textAlign: 'right', opacity: interpolate(frame, [5, 25], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [5, 25], ['22px 0px', '0px 0px'], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Mais intenção.</Interactive.Div>
  );
};

const TitleThree = () => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div name="Título — Forma. Luz. Ritmo." style={{position: 'absolute', left: 112, top: 220, width: 430, color: '#17232a', fontFamily: 'Arial, sans-serif', fontSize: 70, fontWeight: 500, letterSpacing: -2.4, lineHeight: 1.06, opacity: interpolate(frame, [3, 24], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [3, 24], ['0px 24px', '0px 0px'], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Forma.<br />Luz.<br />Ritmo.</Interactive.Div>
  );
};

const TitleFour = () => {
  const frame = useCurrentFrame();
  return (
    <Interactive.Div name="Título — Tudo em equilíbrio" style={{position: 'absolute', left: 112, top: 286, width: 600, color: '#22272a', fontFamily: 'Arial, sans-serif', fontSize: 68, fontWeight: 500, letterSpacing: -2.2, lineHeight: 1.02, opacity: interpolate(frame, [5, 28], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)}), translate: interpolate(frame, [5, 28], ['0px 20px', '0px 0px'], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>Tudo em equilíbrio.</Interactive.Div>
  );
};

const TitleFive = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 112, top: 286, color: '#f4f2ed', fontFamily: 'Arial, sans-serif', opacity: interpolate(frame, [0, 24], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)})}}>
      <Interactive.Div name="Wordmark — Baremaximum" style={{fontSize: 70, fontWeight: 500, letterSpacing: -2.2, lineHeight: 1}}>Baremaximum</Interactive.Div>
      <Interactive.Div name="Assinatura — Motion, designed by code" style={{marginTop: 22, color: '#aeb7bd', fontSize: 30, fontWeight: 400, letterSpacing: 0.3}}>Motion, designed by code.</Interactive.Div>
    </div>
  );
};

const Backdrop = ({background}: {background: string}) => (
  <AbsoluteFill style={{background, overflow: 'hidden'}} />
);

export const Premium20 = () => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#efede6'}}>
      <Sequence from={0} durationInFrames={120}><Backdrop background="radial-gradient(ellipse at 73% 45%, #faf8f2 0%, #ece8df 74%)" /></Sequence>
      <Sequence from={120} durationInFrames={120}><Backdrop background="radial-gradient(ellipse at 30% 50%, #29445c 0%, #182a3a 64%, #14212e 100%)" /></Sequence>
      <Sequence from={240} durationInFrames={120}><Backdrop background="radial-gradient(ellipse at 70% 52%, #e6ece8 0%, #d3ddd9 70%, #c9d3ce 100%)" /></Sequence>
      <Sequence from={360} durationInFrames={120}><Backdrop background="radial-gradient(ellipse at 69% 50%, #e5dfd3 0%, #cfc7b8 72%, #c4bdaf 100%)" /></Sequence>
      <Sequence from={480} durationInFrames={120}><Backdrop background="radial-gradient(ellipse at 75% 50%, #24313c 0%, #131c25 65%, #10171e 100%)" /></Sequence>

      <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 8.3], fov: 38}} gl={{alpha: true, antialias: true}} shadows="soft">
        <ambientLight intensity={0.9} color="#e6e9ec" />
        <directionalLight position={[-3.5, 4.8, 6]} intensity={2.5} color="#fff4df" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-normalBias={0.02} />
        <directionalLight position={[0, 1.5, 7]} intensity={1.25} color="#fff9ed" />
        <directionalLight position={[4.5, 0.8, 3]} intensity={1.35} color="#d4e3f0" />
        <pointLight position={[0, -3.2, 4]} intensity={0.62} color="#f3dcc1" />
        <Sequence from={0} durationInFrames={120} layout="none" name="Plano 01 — Menos ruído"><ShotOne /></Sequence>
        <Sequence from={120} durationInFrames={120} layout="none" name="Plano 02 — Mais intenção"><ShotTwo /></Sequence>
        <Sequence from={240} durationInFrames={120} layout="none" name="Plano 03 — Forma, luz, ritmo"><ShotThree /></Sequence>
        <Sequence from={360} durationInFrames={120} layout="none" name="Plano 04 — Equilíbrio"><ShotFour /></Sequence>
        <Sequence from={480} durationInFrames={120} layout="none" name="Plano 05 — Assinatura"><ShotFive /></Sequence>
      </ThreeCanvas>

      <Sequence from={0} durationInFrames={120} name="Título 01"><TitleOne /></Sequence>
      <Sequence from={120} durationInFrames={120} name="Título 02"><TitleTwo /></Sequence>
      <Sequence from={240} durationInFrames={120} name="Título 03"><TitleThree /></Sequence>
      <Sequence from={360} durationInFrames={120} name="Título 04"><TitleFour /></Sequence>
      <Sequence from={480} durationInFrames={120} name="Assinatura"><TitleFive /></Sequence>
    </AbsoluteFill>
  );
};
