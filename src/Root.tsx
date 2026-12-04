import {Composition} from 'remotion';
import {Seed} from './compositions/Seed';

export const Root = () => (
  <Composition id="Seed" component={Seed} width={1280} height={720} fps={30} durationInFrames={120} />
);
