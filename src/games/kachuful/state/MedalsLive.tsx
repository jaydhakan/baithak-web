import { useMedalsFor } from './medals';
import { useReport, type TableMedals } from './medalsContext';
import { useApp } from './store';

/** MedalsProvider's lazy half: computes the table's medals and hands them up. Renders nothing. */
export default function MedalsLive({ onValue }: { onValue: (v: TableMedals) => void }) {
  const { state } = useApp();
  useReport(useMedalsFor(state.game, true, !!state.session, true), onValue);
  return null;
}
