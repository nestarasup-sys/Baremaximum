import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// Integration probe, not the finished 20-second artwork.
// Author motion directly from frame, not from a wall-clock or accumulated state.
export const Seed = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const t = interpolate(frame, [0, 54], [0, 1], {...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1)});
  const title = interpolate(frame, [12, 42], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: '#11141a', overflow: 'hidden', color: '#f4f3f0', fontFamily: 'Arial, sans-serif'}}>
      <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 7], fov: 40}} gl={{alpha: true, antialias: true}} style={{backgroundColor: 'transparent'}}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 5, 5]} intensity={3} color="#e4edff" />
        <directionalLight position={[-4, -1, 2]} intensity={1.2} color="#f9d8b0" />
        <group position={[1.45, 0.12, 0]}>
          <mesh position={[0, -0.15 + 0.15 * t, 0]} rotation={[0.35, -0.55 + 0.2 * t, -0.14]}>
            <boxGeometry args={[1.5, 1.5, 0.48]} />
            <meshStandardMaterial color="#a6b4c6" roughness={0.52} metalness={0.15} />
          </mesh>
          <mesh position={[0.52, 0.4 + 0.18 * t, 0.65]} rotation={[0.2, 0.18, 0]}>
            <torusGeometry args={[0.63, 0.105, 16, 72]} />
            <meshStandardMaterial color="#e1cfad" roughness={0.39} metalness={0.2} />
          </mesh>
        </group>
      </ThreeCanvas>
      <div style={{position: 'absolute', left: width * 0.085, top: height * 0.39, opacity: title, transform: 'translateY(' + (1-title)*18 + 'px)', pointerEvents: 'none'}}>
        <div style={{fontSize: 20, letterSpacing: 4, color: '#a5b0bf', marginBottom: 20}}>BAREMAXIMUM / STUDY 01</div>
        <div style={{fontSize: 76, fontWeight: 600, letterSpacing: -3, lineHeight: 1}}>Forma.</div>
        <div style={{fontSize: 26, marginTop: 22, color: '#bac2ce'}}>Precisão em movimento.</div>
      </div>
    </AbsoluteFill>
  );
};
