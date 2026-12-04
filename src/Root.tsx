import {Composition} from 'remotion';
import {Seed} from './compositions/Seed';
import {Premium20} from './compositions/Premium20';

export const Root = () => (
  <>
    <Composition id="Seed" component={Seed} width={1280} height={720} fps={30} durationInFrames={120} />
    <Composition id="Premium20" component={Premium20} width={1280} height={720} fps={30} durationInFrames={600} />
  </>
);
