import { Results } from './Results';
import { Summary } from './Summary';
import { Turn } from './Turn';

/** The round's three phone screens in one chunk: Home is the usual first screen, so a first load skips them. */
export default function PhoneRound({ view }: { view: 'summary' | 'turn' | 'results' }) {
  return view === 'summary' ? <Summary /> : view === 'turn' ? <Turn /> : <Results />;
}
