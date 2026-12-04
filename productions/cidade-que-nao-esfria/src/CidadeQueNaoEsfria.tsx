import {AbsoluteFill, Audio, Easing, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {staticFile} from 'remotion';

const looks = {
  emerald: {bg:'#101b1b', ink:'#f4ead5', hot:'#ef9a55', cool:'#6ed3ad', ground:'#243c36', accent:'#b9ddcc'},
  ember: {bg:'#241716', ink:'#fff0dc', hot:'#ff714d', cool:'#ffc27a', ground:'#52332a', accent:'#ffb281'},
  arctic: {bg:'#e7eff0', ink:'#173238', hot:'#e9854c', cool:'#3a9bb0', ground:'#c6d8d7', accent:'#267483'},
  sakura: {bg:'#241923', ink:'#f8e8ef', hot:'#ff9a72', cool:'#ee9ebd', ground:'#483543', accent:'#f4c8d7'},
  retro: {bg:'#202325', ink:'#f2e6bd', hot:'#e87952', cool:'#84a88e', ground:'#484438', accent:'#e7d29a'},
  editorial: {bg:'#eee8dc', ink:'#172c28', hot:'#bd5b35', cool:'#477e70', ground:'#c6bda9', accent:'#304f45'},
};
type Look = keyof typeof looks;
const starts = [0,4,9.6,10.72,15.04,18,21.5,29.94,33.5,36.02,39.76];
const ends = [4,9.6,10.72,15.04,18,21.5,29.94,33.5,36.02,39.76,43.9];
const clamp = {extrapolateLeft:'clamp' as const, extrapolateRight:'clamp' as const};
const shots = [
  {title:'A cidade que não esfria', kicker:'CALOR URBANO / 01', line:'O sol se põe. O calor fica.', kind:'city'},
  {title:'A rua guarda o dia', kicker:'ASFALTO + CONCRETO', line:'Superfícies densas absorvem energia.', kind:'road'},
  {title:'Liberação lenta', kicker:'DEPOIS DO PÔR DO SOL', line:'O calor volta ao ar durante a noite.', kind:'heat'},
  {title:'O ar encontra barreiras', kicker:'FORMA URBANA', line:'Prédios podem reduzir a circulação.', kind:'buildings'},
  {title:'Sombra que falta', kicker:'MENOS VEGETAÇÃO', line:'Menos árvores. Menos sombra.', kind:'trees'},
  {title:'Evaporação refresca', kicker:'ÁGUA + FOLHAS', line:'Vegetação também devolve umidade ao ar.', kind:'leaf'},
  {title:'Uma diferença mensurável', kicker:'EPA / ESTADOS UNIDOS', line:'Noites urbanas: cerca de 1–3 °C a mais.', kind:'chart'},
  {title:'Cada bairro responde', kicker:'O EFEITO VARIA', line:'Materiais, densidade e árvores mudam o resultado.', kind:'map'},
  {title:'Há caminhos para aliviar', kicker:'SOMBRA + REFLEXÃO', line:'Árvores e telhados refletivos ajudam.', kind:'coolroof'},
  {title:'Deixe a água atravessar', kicker:'SUPERFÍCIE PERMEÁVEL', line:'Pavimentos permeáveis reduzem calor armazenado.', kind:'permeable'},
  {title:'A rua ainda respira calor', kicker:'NO ESCURO, AINDA', line:'O asfalto continua liberando energia.', kind:'city'}
] as const;

function Skyline({look, kind, localFrame}:{look:Look;kind:string;localFrame:number}) {
 const c=looks[look]; const pulse=0.5+0.5*Math.sin(localFrame/18);
 return <>
  <ambientLight intensity={look==='editorial'?1.15:0.8}/>
  <directionalLight position={[-4,7,8]} intensity={2.4} color={c.ink}/>
  <pointLight position={[0,-1,3]} intensity={kind==='heat'?1.3:0.6} color={c.hot}/>
  <mesh position={[0,-1.72,-.5]} receiveShadow><boxGeometry args={[9,.32,1]}/><meshStandardMaterial color={c.ground} roughness={.92}/></mesh>
  {[[-2.9,.15],[-1.72,.48],[-.45,.08],[.9,.35],[2.2,.2],[3.15,.42]].map(([x,h],i)=><group key={i} position={[x,-.86+h,0]}>
    <mesh castShadow receiveShadow><boxGeometry args={[.72,1.7+h*1.8,.64]}/><meshStandardMaterial color={i%2?c.ground:c.cool} roughness={.78}/></mesh>
    {Array.from({length:4},(_,j)=><mesh key={j} position={[-.2+(j%2)*.4,.55-Math.floor(j/2)*.42,.33]}><planeGeometry args={[.12,.16]}/><meshBasicMaterial color={j===i%4?c.hot:c.ink} transparent opacity={j===i%4?.75:.2}/></mesh>)}
  </group>)}
  {(kind==='city'||kind==='heat'||kind==='road') && Array.from({length:5},(_,i)=><mesh key={'h'+i} position={[-1.9+i*.95,-1.34, .3]} scale={[1+pulse*.15,1,1]}>
   <torusGeometry args={[.3+i*.13,.026,8,48]}/><meshBasicMaterial color={c.hot} transparent opacity={.62-i*.08}/>
  </mesh>)}
  {kind==='leaf' && <mesh position={[1.65,.35,.7]} rotation={[0,0,.28]}><sphereGeometry args={[.55,10,8]}/><meshStandardMaterial color={c.cool} roughness={.7}/></mesh>}
 </>;
}

function Graphic({kind,look,frame,width,height,vertical}:{kind:string;look:Look;frame:number;width:number;height:number;vertical:boolean}) {
 const c=looks[look]; const move=interpolate(frame,[0,90],[0,1],{...clamp,easing:Easing.out(Easing.cubic)});
 if(kind==='chart') return <div style={{position:'absolute',right:vertical?width*.05:100,top:vertical?height*.58:235,width:380}}><div style={{height:220,borderLeft:`2px solid ${c.accent}`,borderBottom:`2px solid ${c.accent}`,position:'relative'}}><div style={{position:'absolute',left:44,bottom:36,width:230,height:110,borderTop:`4px solid ${c.hot}`,transform:`scaleX(${move})`,transformOrigin:'left'}}/><div style={{position:'absolute',left:42,bottom:18,fontSize:21}}>ÁREA VIZINHA</div><div style={{position:'absolute',left:42,bottom:146,color:c.hot,fontSize:21}}>NOITE URBANA</div><div style={{position:'absolute',right:8,top:62,fontSize:50,fontWeight:700}}>+1–3°C</div></div><div style={{marginTop:14,fontSize:21,letterSpacing:1,opacity:.75}}>EPA • EUA</div></div>;
 if(kind==='road') return <div style={{position:'absolute',right:vertical?width*.08:180,top:vertical?height*.68:250,width:vertical?width*.84:340,height:180,transform:`translateY(${(1-move)*24}px)`}}><div style={{height:100,background:c.ground,borderTop:`3px solid ${c.hot}`,transform:'skewY(-8deg)'}}/><div style={{position:'absolute',left:40,top:42,width:42,height:4,background:c.ink,opacity:.72}}/><div style={{position:'absolute',left:118,top:28,width:42,height:4,background:c.ink,opacity:.72}}/><div style={{position:'absolute',left:196,top:14,width:42,height:4,background:c.ink,opacity:.72}}/><span style={{fontSize:16,letterSpacing:3}}>CALOR ARMAZENADO</span></div>;
 if(kind==='heat') return <div style={{position:'absolute',right:vertical?width*.08:180,top:vertical?height*.68:250,width:vertical?width*.84:340,height:180}}><svg width="340" height="150" viewBox="0 0 340 150" style={{overflow:'visible'}}>{[0,1,2].map(i=><path key={i} d={`M ${52+i*92} 142 C ${26+i*92} 104, ${82+i*92} 88, ${54+i*92} 48 S ${84+i*92} 14, ${60+i*92} 2`} fill="none" stroke={c.hot} strokeWidth="5" strokeLinecap="round" strokeDasharray="180" strokeDashoffset={180*(1-move)} />)}</svg><span style={{fontSize:16,letterSpacing:3,color:c.hot}}>CALOR CEDIDO AO AR</span></div>;
 if(kind==='trees'||kind==='leaf') return <div style={{position:'absolute',right:vertical?width*.08:150,top:vertical?height*.68:250,width:390,height:220}}><div style={{position:'absolute',left:20,bottom:18,width:5,height:130,background:c.accent}}/><div style={{position:'absolute',left:0,top:0,width:170,height:150,borderRadius:'52% 48% 45% 55%',background:c.cool,opacity:.88,transform:`scale(${.86+move*.14})`}}/><div style={{position:'absolute',left:190,top:77,width:2,height:92,background:c.hot}}/><div style={{position:'absolute',left:210,top:80,fontSize:19,lineHeight:1.5}}>SOMBRA<br/>EVAPORAÇÃO</div></div>;
 if(kind==='buildings') return <div style={{position:'absolute',right:vertical?width*.08:150,top:vertical?height*.68:245,width:430,height:225,display:'flex',alignItems:'end',gap:10}}><div style={{width:115,height:190,background:c.ground,borderTop:`3px solid ${c.accent}`}}/><div style={{width:92,height:130,background:c.cool,borderTop:`3px solid ${c.accent}`}}/><div style={{position:'absolute',left:96,top:54,width:160,height:3,background:c.hot,transform:`scaleX(${move})`,transformOrigin:'left'}}/><div style={{position:'absolute',left:190,top:26,fontSize:17,color:c.hot}}>AR →</div></div>;
 if(kind==='map') return <div style={{position:'absolute',right:vertical?width*.08:155,top:vertical?height*.68:245,width:390,height:220,display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,transform:`translateY(${(1-move)*12}px)`}}>{[0,1,2,3,4,5].map(i=><div key={i} style={{borderBottom:`3px solid ${i===1||i===4?c.cool:c.ground}`,opacity:.55+i*.06,position:'relative'}}><div style={{position:'absolute',right:10,top:20,width:30,height:30,borderRadius:'50%',background:i===1||i===4?c.cool:c.hot}}/></div>)}</div>;
 if(kind==='coolroof') return <div style={{position:'absolute',right:vertical?width*.08:155,top:vertical?height*.68:265,width:430,height:180}}><div style={{width:260,height:110,background:c.ground,position:'absolute',left:0,bottom:0}}/><div style={{position:'absolute',left:-12,top:16,width:285,height:12,background:c.ink,transform:`translateY(${(1-move)*-8}px)`}}/><div style={{position:'absolute',left:300,bottom:0,width:64,height:95,borderRadius:'55% 55% 8% 8%',background:c.cool}}/><div style={{position:'absolute',left:300,top:8,fontSize:16,color:c.accent}}>REFLETE + SOMBREIA</div></div>;
 if(kind==='permeable') return <div style={{position:'absolute',right:vertical?width*.08:150,top:vertical?height*.68:265,width:430,height:190}}><div style={{position:'absolute',left:0,top:75,width:330,height:64,background:c.ground,transform:'skewY(-7deg)',borderTop:`3px solid ${c.hot}`}}/>{[0,1,2,3,4].map(i=><div key={i} style={{position:'absolute',left:28+i*55,top:62,width:8,height:8,borderRadius:'50%',background:c.ink,opacity:.85}}/>)}{[0,1,2].map(i=><div key={i} style={{position:'absolute',left:60+i*82,top:126,width:2,height:42,background:c.cool,transform:`scaleY(${move})`,transformOrigin:'top'}}/>)}<div style={{position:'absolute',left:0,bottom:0,fontSize:16,letterSpacing:2}}>ÁGUA INFILTRA</div></div>;
 return null;
}

export const CidadeQueNaoEsfria = ({look='emerald',sampleShot=0,sampler=false,vertical=false,verticalOffset=0}:{look?:Look;sampleShot?:number;sampler?:boolean;vertical?:boolean;verticalOffset?:number}) => {
 const frame=useCurrentFrame(); const {width,height}=useVideoConfig(); const timelineFrame=frame+verticalOffset; const active=ends.findIndex(end=>timelineFrame<end*30); const shotIndex=sampler?sampleShot:Math.max(0,active<0?shots.length-1:active); const selected=shots[shotIndex%shots.length]; const local=sampler?frame:timelineFrame-Math.round(starts[shotIndex]*30); const c=looks[look];
 const streetClose=selected.kind==='road'||selected.kind==='heat'||selected.kind==='permeable';
 const canyonClose=selected.kind==='buildings';
 const cameraPosition:[number,number,number]=streetClose?[0,-0.46,6.9]:canyonClose?[-0.18,0.08,7.5]:[0,0,8.6];
 const cameraFov=streetClose?40:38;
 return <AbsoluteFill style={{background:c.bg,color:c.ink,fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
  <ThreeCanvas width={width} height={height} camera={{position:cameraPosition,fov:cameraFov}} gl={{alpha:true,antialias:true}} style={{position:'absolute',inset:0,backgroundColor:'transparent'}}>
   <Skyline look={look} kind={selected.kind} localFrame={local}/>
  </ThreeCanvas>
  <div style={{position:'absolute',inset:0,pointerEvents:'none',background:`linear-gradient(90deg,${c.bg} 0%,${c.bg}d8 27%,transparent 75%),linear-gradient(0deg,${c.bg}88,transparent 42%)`}}/>
  <div style={{position:'absolute',left:vertical?width*.075:94,top:vertical?56:82,fontSize:14,letterSpacing:4,color:c.accent}}>BAREMAXIMUM&nbsp;&nbsp; / &nbsp;&nbsp;CLIMA COTIDIANO</div>
  <div style={{position:'absolute',left:vertical?width*.075:94,top:vertical?height*.27:232,width:vertical?width*.82:640}}>
   <div style={{fontSize:16,letterSpacing:3,color:c.hot,marginBottom:23}}>{selected.kicker}</div>
   <div style={{fontSize:vertical?42:selected.title.length>25?52:62,fontWeight:600,letterSpacing:-2,lineHeight:1.06,maxWidth:620}}>{selected.title}</div>
   <div style={{fontSize:vertical?19:23,marginTop:26,lineHeight:1.45,maxWidth:vertical?width*.78:510,color:c.accent}}>{selected.line}</div>
  </div>
  <Graphic kind={selected.kind} look={look} frame={local} width={width} height={height} vertical={vertical}/>
  <div style={{position:'absolute',left:94,bottom:64,fontSize:13,letterSpacing:2,opacity:.64}}>01 — {String(shotIndex+1).padStart(2,'0')} &nbsp; / &nbsp; CALOR URBANO</div>
  {!sampler&&<><Audio src={staticFile('local/cidade-voiceover.wav')} startFrom={vertical?verticalOffset:0}/><Audio src={staticFile('local/cidade-music.wav')} volume={() => {
    const seconds = timelineFrame / 30;
    const speech = [[0,3.62],[4.56,9.56],[10.72,14.2],[15.04,20.42],[21.5,29.2],[29.94,32.54],[33.5,39.76],[39.76,42.92]];
    return speech.some(([start,end]) => seconds >= start && seconds <= end) ? 0.055 : 0.13;
  }} startFrom={vertical?verticalOffset:0}/>{!vertical&&<Sequence from={645} durationInFrames={18}><Audio src={staticFile('local/cidade-pop.wav')} volume={0.42}/></Sequence>}</>}
 </AbsoluteFill>;
};
// The local narration is stored under ignored public/local; only this reference is versioned.
export const cityShots=shots;
export const styleNames=Object.keys(looks) as Look[];
