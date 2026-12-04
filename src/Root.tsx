import {Composition} from 'remotion';
import {Seed} from './compositions/Seed';
import {Premium20} from './compositions/Premium20';
import {CidadeQueNaoEsfria} from '../productions/cidade-que-nao-esfria/src/CidadeQueNaoEsfria';
export const Root = () => <>
  <Composition id="Seed" component={Seed} width={1280} height={720} fps={30} durationInFrames={120} />
  <Composition id="Premium20" component={Premium20} width={1280} height={720} fps={30} durationInFrames={600} />
  <Composition id="CidadeQueNaoEsfria" component={CidadeQueNaoEsfria} width={1280} height={720} fps={30} durationInFrames={1317} defaultProps={{look:'emerald'}} />
  <Composition id="CidadeStyleSample" component={CidadeQueNaoEsfria} width={1280} height={720} fps={30} durationInFrames={120} defaultProps={{look:'emerald',sampleShot:0,sampler:true}} />
  <Composition id="CidadeVertical" component={CidadeQueNaoEsfria} width={540} height={960} fps={30} durationInFrames={300} defaultProps={{look:'emerald',vertical:true,verticalOffset:645}} />
</>;
