import { DeskSummary } from './DeskSummary';
import { DeskWinner } from './DeskWinner';
import { Workspace } from './Workspace';

/** The large screen's in-game screens in one chunk: Home is the usual first screen, so a first load skips them. */
export default function DeskRound({ view }: { view: 'round' | 'summary' | 'winner' }) {
  return view === 'winner' ? <DeskWinner /> : view === 'summary' ? <DeskSummary /> : <Workspace />;
}
