import { act, render } from '@testing-library/react';
import { archive, type PlayerRec } from '@/state/archive';
import { ep } from '@/sync/endpoints';
import { Avatar, tierOf } from './Avatar';

// One fake observer the whole file shares, like the app's: tests resize avatars by calling its callback.
const made: FakeRO[] = [];
class FakeRO {
  els = new Set<Element>();
  constructor(public cb: ResizeObserverCallback) {
    made.push(this);
  }
  observe(el: Element) {
    this.els.add(el);
  }
  unobserve(el: Element) {
    this.els.delete(el);
  }
  disconnect() {}
  resize(el: Element, width: number) {
    act(() =>
      this.cb([{ target: el, contentRect: { width } } as unknown as ResizeObserverEntry], this),
    );
  }
}
Object.assign(globalThis, { ResizeObserver: FakeRO });

const look = {
  outfit: { id: 'kurta', v: 1 },
  headwear: { id: 'cricket_cap', v: 0 },
  frame: { id: 'gold_ring', v: 0 },
};
const riya = { emoji: '🦊', color: '#E8A87C', look };
const tierEl = (c: HTMLElement) => c.querySelector<HTMLElement>('[data-tier]')!;

describe('avatar tiers', () => {
  it('sizes tiers at 32, 48 and 72px', () => {
    expect([20, 31.9, 32, 47, 48, 71, 72, 220].map(tierOf)).toEqual([
      'dot',
      'dot',
      'seat',
      'seat',
      'hero',
      'hero',
      'stage',
      'stage',
    ]);
  });

  it('draws a player without a look exactly as before, and observes nothing', () => {
    const { container } = render(<Avatar p={{ emoji: '🐯', color: '#7FB3D5' }} />);
    expect(container.querySelector('[data-tier]')).toBeNull();
    expect(container.textContent).toBe('🐯');
  });

  it('rings a dressed seat in the frame colour and adds art from hero size', async () => {
    const { container } = render(<Avatar p={riya} />);
    const host = tierEl(container);
    expect(host.dataset.tier).toBe('seat');
    expect(host.style.boxShadow).toContain('var(--medal-gold)');
    const ro = made[made.length - 1];
    ro.resize(host, 26);
    expect(host.dataset.tier).toBe('dot');
    expect(host.style.boxShadow).toContain('2px');
    ro.resize(host, 52);
    expect(host.dataset.tier).toBe('hero');
    await vi.waitFor(() => expect(host.querySelector('svg')).not.toBeNull());
    ro.resize(host, 96);
    expect(host.dataset.tier).toBe('stage');
    await vi.waitFor(() => expect(host.querySelectorAll('svg')).toHaveLength(2));
  });

  it('shares one observer between every avatar on screen', () => {
    const before = made.length;
    render(
      <>
        <Avatar p={riya} />
        <Avatar p={riya} />
        <Avatar p={riya} />
      </>,
    );
    expect(made.length - before).toBeLessThanOrEqual(1);
    expect(made[0].els.size).toBeGreaterThanOrEqual(3);
  });

  it("finds the look on the registry's player when the face has none", () => {
    archive.put('players', {
      id: 'pl-1',
      displayName: 'Dev',
      nameKey: 'dev',
      emoji: '🐯',
      color: '#7FB3D5',
      createdAt: 0,
      updatedAt: 0,
      local: false,
      look: { frame: { id: 'neon_ring', v: 1 } },
    } satisfies PlayerRec);
    const { container } = render(
      <Avatar p={{ emoji: '🐯', color: '#7FB3D5', playerId: 'pl-1' }} />,
    );
    expect(tierEl(container).style.boxShadow).toContain('var(--cloth-8)');
  });

  it('fades a photo in the first time, then shows it at once wherever it mounts again', () => {
    const p = { emoji: '🐯', color: '#7FB3D5', photoUrl: '/api/players/pl-9/photo?v=1' };
    const first = render(<Avatar p={p} />);
    const img = first.container.querySelector('img')!;
    expect(img.getAttribute('loading')).toBeNull();
    expect(img.className).toContain('opacity-0');
    act(() => img.dispatchEvent(new Event('load')));
    expect(img.className).toContain('opacity-100');
    first.unmount();
    const again = render(<Avatar p={p} />).container.querySelector('img')!;
    expect(again.className).toContain('opacity-100');
    expect(again.className).not.toContain('transition-opacity');
  });

  it('puts a pip top-right, decorative', () => {
    const { container } = render(<Avatar p={{ emoji: '🐯', color: '#7FB3D5' }} pip="👑" />);
    const pip = container.querySelector('[data-pip]');
    expect(pip?.textContent).toBe('👑');
    expect(pip?.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('photos the registry does not know', () => {
  const A = '11111111-1111-4111-8111-111111111111';
  const B = '22222222-2222-4222-8222-222222222222';

  it('asks the server once for the seats on screen, together, and draws what it answers', async () => {
    const spy = vi
      .spyOn(ep, 'playerPhotos')
      .mockResolvedValue({ items: [{ playerId: A, photoUrl: `/api/players/${A}/photo?v=4` }] });
    const { container } = render(
      <>
        <Avatar p={{ id: 'p1', playerId: A, emoji: '🐯', color: '#7FB3D5' }} />
        <Avatar p={{ id: 'p2', playerId: B, emoji: '🦊', color: '#E8A87C' }} />
        <Avatar p={{ id: 'p3', playerId: A, emoji: '🐯', color: '#7FB3D5' }} />
        <Avatar p={{ id: 'p4', emoji: '🐼', color: '#E8A87C' }} />
      </>,
    );

    await vi.waitFor(() => expect(container.querySelectorAll('img')).toHaveLength(2));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0].sort()).toEqual([A, B]);
    expect(container.querySelector('img')?.getAttribute('src')).toBe(`/api/players/${A}/photo?v=4`);
    spy.mockRestore();
  });

  it("doesn't ask when the face or the server's registry row already answers", () => {
    const spy = vi.spyOn(ep, 'playerPhotos');
    const C = '33333333-3333-4333-8333-333333333333';
    archive.put('players', {
      id: C,
      displayName: 'Kim',
      nameKey: 'kim',
      emoji: '🐯',
      color: '#7FB3D5',
      createdAt: 0,
      updatedAt: 0,
      local: false,
      photoUrl: null,
    } satisfies PlayerRec);
    render(
      <>
        <Avatar p={{ playerId: C, emoji: '🐯', color: '#7FB3D5' }} />
        <Avatar p={{ playerId: A, photoUrl: null, emoji: '🐯', color: '#7FB3D5' }} />
      </>,
    );
    return new Promise((done) =>
      setTimeout(() => {
        expect(spy).not.toHaveBeenCalled();
        spy.mockRestore();
        done(undefined);
      }, 10),
    );
  });
});
