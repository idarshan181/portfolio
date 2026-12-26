/** People in line. A big search takes much longer than a small one, and everybody behind it waits. */
type Person = { big: boolean; lane: 0 | 1; at: 'line' | 'desk' | 'away'; x: number; y: number; done: number; /** Speed over the last seconds: 1 is a free walk, 0 is standing still. */ speed: number; /** Had to stop, so they wait until it is their turn. */ held: boolean; walk: number };

const EVERY = { small: 0.42, big: 3.4 };
/** Seconds at the desk. Together they need more time than there is, so the line grows. Apart, both keep up. */
const TAKES = { small: 0.16, big: 3.1 };

export function queue(canvas: HTMLCanvasElement) {
  const x = canvas.getContext('2d')!;
  const css = getComputedStyle(canvas);
  const color = (name: string) => css.getPropertyValue(`--color-${name}`);
  const [white, yellow, floor, ink] = [color('white'), color('yellow'), color('ink-2'), color('ink')];
  let W = 0;
  let H = 0;
  let split = false;
  /** 1 is a normal day. */
  let load = 1;
  let people: Person[] = [];
  let nextSmall = 0;
  let nextBig = 1;
  const desks: [Person | null, Person | null] = [null, null];

  const small = () => H < 350;
  /** The height of a person. */
  const tall = () => small() ? 56 : 112;
  const ground = (lane: number) => split ? H * (lane ? 0.97 : 0.46) : H * 0.75;
  const deskX = () => W * (small() ? 0.6 : 0.68);
  const deskW = () => small() ? 118 : 270;
  /** How much of the line a person takes up. */
  const room = (p: Person) => tall() * (p.big ? 1.42 : 0.52);
  const stand = (p: Person) => deskX() + deskW() / 2 + (p.big ? tall() * 0.3 : 0);

  const lastIn = (lane: number) => people.findLast(p => p.at === 'line' && p.lane === lane);
  const laneOf = (big: boolean) => big && split ? 1 : 0;
  /** Nobody joins a line that already goes well out of the picture. */
  const full = (big: boolean) => (lastIn(laneOf(big))?.x ?? 0) < -tall() * 2.5;
  const enter = (big: boolean) => {
    const lane = laneOf(big);
    const last = lastIn(lane);
    const p: Person = { big, lane, at: 'line', x: 0, y: ground(lane), done: 0, speed: 1, held: false, walk: 0 };
    p.x = Math.min(-room(p) / 2, last ? last.x - (room(last) + room(p)) / 2 : 0);
    people.push(p);
  };

  const step = (dt: number) => {
    // The clocks wait while a line is full, so the mix of small and big stays the same.
    nextBig -= full(true) ? 0 : dt;
    nextSmall -= full(false) ? 0 : dt;
    if (nextBig <= 0 && !full(true)) {
      enter(true);
      nextBig = EVERY.big / load;
    }
    if (nextSmall <= 0 && !full(false)) {
      enter(false);
      nextSmall = EVERY.small / load;
    }
    const pace = Math.max(150, W * 0.2);
    for (const lane of [0, 1] as const) {
      let edge = deskX() - (small() ? 4 : 10);
      people.filter(p => p.at === 'line' && p.lane === lane).forEach((p, i) => {
        const spot = edge - room(p) / 2;
        edge -= room(p);
        const move = Math.max(-pace * 2, Math.min(spot - p.x, pace * dt));
        p.x += move;
        const arrived = spot - p.x < 3;
        p.speed += (Math.min(1, move / (pace * dt)) - p.speed) * Math.min(1, dt / 2);
        p.held ||= p.speed < 0.6;
        p.walk += Math.abs(move);
        if (i === 0 && arrived && !desks[lane]) {
          p.at = 'desk';
          desks[lane] = p;
        }
      });
      const p = desks[lane];
      if (p) {
        const to = stand(p);
        const move = Math.min(to - p.x, pace * 2.2 * dt);
        p.x += move;
        p.walk += Math.abs(move);
        p.done += dt / (p.big ? TAKES.big : TAKES.small);
        if (p.done >= 1) {
          p.at = 'away';
          desks[lane] = null;
        }
      }
    }
    for (const p of people) {
      p.y += (ground(p.lane) - p.y) * Math.min(1, dt * 7);
      if (p.at === 'away') {
        p.x += pace * 1.5 * dt;
        p.walk += pace * 1.5 * dt;
      }
    }
    people = people.filter(p => p.x < W + tall() * 1.5);
  };

  const shape = (fill: string, path: () => void) => {
    x.fillStyle = fill;
    x.beginPath();
    path();
    x.fill();
  };
  const person = (p: Person) => {
    const t = tall();
    const swing = Math.sin(p.walk / t * 5.2);
    const left = p.big ? p.x - t * 0.42 : p.x;
    const base = p.y - Math.abs(swing) * t * 0.03;
    const paint = p.big ? yellow : white;
    // Legs
    x.strokeStyle = paint;
    x.lineWidth = t * 0.115;
    x.lineCap = 'round';
    for (const s of [-1, 1]) {
      x.beginPath();
      x.moveTo(left, base - t * 0.36);
      x.lineTo(left + s * (0.05 + Math.abs(swing) * 0.1) * t * Math.sign(swing || 1), p.y - t * 0.06);
      x.stroke();
    }
    shape(paint, () => x.roundRect(left - t * 0.15, base - t * 0.74, t * 0.3, t * 0.46, t * 0.13));
    shape(paint, () => x.arc(left, base - t * 0.87, t * 0.125, 0, 7));
    if (!p.big) {
      return;
    }
    // A cart with everything they asked for
    const cart = left + t * 0.26;
    x.lineWidth = t * 0.05;
    x.beginPath();
    x.moveTo(left + t * 0.06, base - t * 0.56);
    x.lineTo(cart, base - t * 0.5);
    x.lineTo(cart + t * 0.03, p.y - t * 0.15);
    x.lineTo(cart + t * 0.76, p.y - t * 0.15);
    x.stroke();
    for (const [bx, by, bw] of [[0.07, 0, 0.33], [0.42, 0, 0.33], [0.07, 1, 0.33], [0.42, 1, 0.33], [0.2, 2, 0.36], [0.24, 3, 0.28]]) {
      shape(yellow, () => x.roundRect(cart + bx * t, p.y - t * (0.4 + by * 0.235), bw * t, t * 0.215, t * 0.025));
      shape(ink, () => x.rect(cart + (bx + bw / 2 - 0.05) * t, p.y - t * (0.4 + by * 0.235), 0.1 * t, t * 0.05));
    }
    for (const s of [0.16, 0.64]) {
      shape(yellow, () => x.arc(cart + s * t, p.y - t * 0.065, t * 0.065, 0, 7));
    }
  };

  const desk = (lane: 0 | 1, name: string) => {
    const [dx, dw, y, t] = [deskX(), deskW(), ground(lane), tall()];
    const top = y - t * 1.62;
    const p = desks[lane];
    shape(lane ? yellow : white, () => x.roundRect(dx, top, dw, t * 0.4, t * 0.06));
    shape(lane ? yellow : white, () => x.rect(dx, top + t * 0.3, t * 0.06, y - top - t * 0.3));
    shape(lane ? yellow : white, () => x.rect(dx + dw - t * 0.06, top + t * 0.3, t * 0.06, y - top - t * 0.3));
    x.fillStyle = ink;
    x.font = `750 ${small() ? 13 : 24}px ${css.fontFamily}`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(name, dx + dw / 2, top + t * 0.2);
    // How far along the search is
    if (p?.big) {
      shape(floor, () => x.roundRect(dx + t * 0.16, top + t * 0.5, dw - t * 0.32, t * 0.08, t * 0.04));
      shape(yellow, () => x.roundRect(dx + t * 0.16, top + t * 0.5, Math.max(t * 0.08, (dw - t * 0.32) * Math.min(1, p.done)), t * 0.08, t * 0.04));
    }
  };

  return {
    resize() {
      const k = Math.min(devicePixelRatio, 2);
      const [w, h] = [canvas.clientWidth, canvas.clientHeight];
      if (w === W && h === H) {
        return;
      }
      [W, H] = [w, h];
      canvas.width = w * k;
      canvas.height = h * k;
      x.setTransform(k, 0, 0, k, 0, 0);
      people.forEach(p => (p.y = ground(p.lane)));
    },
    /** Runs the line for a while without showing it. */
    skip(seconds: number) {
      for (let t = 0; t < seconds; t += 1 / 60) {
        step(1 / 60);
      }
    },
    step,
    /** How busy it is. */
    busy(times: number) {
      // The change shows at once: the next ones come sooner, or the ones still out of the picture stay home.
      nextBig *= load / times;
      nextSmall *= load / times;
      if (times < load) {
        people = people.filter(p => p.at !== 'line' || p.x > -room(p) / 2);
      }
      load = times;
    },
    split(on: boolean) {
      split = on;
      for (const p of people) {
        if (p.big && p.at === 'line') {
          p.lane = on ? 1 : 0;
        }
      }
      // Back in one line: whoever is at the second desk leaves.
      if (!on && desks[1]) {
        desks[1].at = 'away';
        desks[1] = null;
      }
      if (!on) {
        people.forEach(p => (p.lane = 0));
        const line = people.filter(p => p.at === 'line').sort((a, b) => b.x - a.x);
        people = [...people.filter(p => p.at !== 'line'), ...line];
      }
    },
    /** Small ones who are held up. */
    waiting: () => people.filter(p => p.at === 'line' && !p.big && p.held).length,
    draw() {
      x.clearRect(0, 0, W, H);
      for (const lane of split ? [0, 1] : [0]) {
        shape(floor, () => x.rect(0, ground(lane), W, small() ? 4 : 6));
      }
      desk(0, small() ? 'Everyone' : 'Everything else');
      if (split) {
        desk(1, 'Big searches');
      }
      people.forEach(person);
      if (!split) {
        desk(0, small() ? 'One line' : 'One line for all');
      }
    },
  };
}
