import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { MedalMark } from '@/components/ui/MedalName';
import { NO_CROWNS, type TableCrowns } from '@/components/crowns/table';
import type { Banter } from '@/games/kachuful/domain/banter';
import { MedalsLive } from '@/games/kachuful/chunks';
import { useApp } from './store';

/** What the table knows about medals (REWARDS-PLAN §6.7); every map is keyed by the game's `Player.id`. */
export interface TableMedals extends TableCrowns {
  /** One line per round done (null where nothing fits). */
  banter: (Banter | null)[];
}

/** Nothing to show: no game at the table, or no board yet. */
export const NO_MEDALS: TableMedals = { ...NO_CROWNS, banter: [] };

const Ctx = createContext<TableMedals>(NO_MEDALS);

/**
 * Medals for the game at the table: the server's board signed in, this device's signed out. The rules that compute
 * them load only at the table (MedalsLive), beside the app rather than around it, so arriving never remounts it.
 */
export function MedalsProvider({ children }: { children: ReactNode }) {
  const { state } = useApp();
  const atTable = state.screen === 'round' || state.screen === 'winner';
  const [value, setValue] = useState(NO_MEDALS);
  return (
    <Ctx.Provider value={atTable ? value : NO_MEDALS}>
      {atTable && <MedalsLive onValue={setValue} />}
      {children}
    </Ctx.Provider>
  );
}

/** Reports a value up as it changes; the lazy half of MedalsProvider renders this. */
export function useReport<T>(value: T, onValue: (v: T) => void) {
  useEffect(() => onValue(value), [value, onValue]);
}

export const useMedals = (): TableMedals => useContext(Ctx);

/** A seat's medal and whether it is slipping, by the game's `Player.id`, for `MedalName`. */
export function useMedalOf(after = false) {
  const t = useMedals();
  return useCallback(
    (id: string): { mark: MedalMark | null; slipping: boolean } =>
      after
        ? { mark: t.after.get(id) ?? null, slipping: false }
        : { mark: t.held.get(id) ?? null, slipping: t.chase.slipping.has(id) },
    [t, after],
  );
}

/** The seated medallists for `Table`'s ring. */
export function useSeatMedals(): Record<string, 1 | 2 | 3> {
  const t = useMedals();
  return useMemo(() => Object.fromEntries([...t.held].map(([id, h]) => [id, h.medal])), [t]);
}

/** A fixed medals value, for tests and the moments lab. */
export function MedalsValue({ value, children }: { value: TableMedals; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
