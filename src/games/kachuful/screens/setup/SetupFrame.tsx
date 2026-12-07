import { SetupFrame as Frame, type SetupFrameProps } from '@/components/seating/SetupFrame';
import { useSetup } from './useSetup';
import { common as tCommon } from '@/strings/common';
import { setup as tSetup } from '@/strings/t/setup';

const t = { common: tCommon, setup: tSetup };

export { TableSlot } from '@/components/seating/SetupFrame';

/** Kachuful's setup frame: Back steps through setup to Home, asking first once anyone is seated. */
export function SetupFrame(p: SetupFrameProps) {
  const { su, actions } = useSetup();
  const back = () => {
    if (p.step > 1) actions.setupPatch({ step: (p.step - 1) as 1 | 2 });
    else if (su.seats.some(Boolean)) actions.ask('leaveSetup');
    else actions.go('home', -1);
  };
  return (
    <Frame
      {...p}
      onBack={back}
      backLabel={t.common.back}
      stepLabel={t.setup.stepOf(p.step)}
      dotId="step-dot"
    />
  );
}
