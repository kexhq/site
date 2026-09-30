// An illustrative one-for-one supervision simulation, independent of the Kex runtime.
const root = document.querySelector<HTMLElement>('.beam-visual');
if (root) {
  const names = ['http', 'session', 'queue', 'tasks'];
  const nodes = [...root.querySelectorAll<SVGGElement>('[data-worker]')];
  const paths = [...root.querySelectorAll<SVGPathElement>('.message-wires path')];
  const supervisors = [...root.querySelectorAll<SVGGElement>('.supervisor')].slice(1);
  const packetLayer = root.querySelector<SVGGElement>('.beam-packets')!;
  const motion = root.querySelector<HTMLButtonElement>('#beam-motion')!;
  const send = root.querySelector<HTMLButtonElement>('#beam-send')!;
  const crash = root.querySelector<HTMLButtonElement>('#beam-crash')!;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const workers = names.map(() => ({ downAt: null as number | null, flashUntil: 0 }));
  type Message = { from: number; to: number; started: number; circle: SVGCircleElement; path: SVGPathElement; reverse: boolean; manual: boolean };
  let packets: Message[] = [];
  let selected = 0, time = 0, lastFrame = 0, lastSend = 0, delivered = 0, restarts = 0, nextWorker = 0;
  let paused = preference.matches;
  const setText = (id: string, text: string) => { root.querySelector(id)!.textContent = text; };
  const announce = (text: string) => setText('#beam-event', text);
  const alive = (index: number) => workers[index].downAt === null;
  function render() {
    nodes.forEach((node, i) => {
      const downAt = workers[i].downAt;
      const state = downAt === null ? 'alive' : time - downAt < 800 ? 'crashed' : 'restarting';
      node.dataset.state = state;
      node.classList.toggle('is-selected', i === selected);
      node.classList.toggle('is-receiving', workers[i].flashUntil > time);
      node.setAttribute('aria-pressed', String(i === selected));
      node.setAttribute('aria-label', `${names[i]}, ${state}. Select and send a message.`);
      node.querySelector('.node-id')!.textContent = state === 'alive' ? 'WORKER' : state.toUpperCase();
    });
    supervisors.forEach((node, i) => node.classList.toggle('is-restarting', workers.slice(i * 2, i * 2 + 2).some(w => w.downAt !== null)));
    setText('#beam-selected', `${names[selected]} selected`);
    setText('#beam-alive', String(workers.filter(w => w.downAt === null).length));
    setText('#beam-delivered', String(delivered));
    setText('#beam-restarts', String(restarts));
    send.disabled = paused || !alive(selected) || !alive(selected === 0 ? 1 : selected - 1);
    crash.disabled = paused || !alive(selected);
    motion.textContent = paused ? 'Resume ▶' : 'Pause Ⅱ';
    motion.setAttribute('aria-pressed', String(paused));
    motion.setAttribute('aria-label', paused ? 'Resume simulation' : 'Pause simulation');
  }
  function sendTo(to: number, manual = false) {
    const from = to === 0 ? 1 : to - 1;
    if (paused || !alive(from) || !alive(to) || packets.length >= 12) return;
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', '4');
    const path = paths[Math.min(from, to)];
    const point = path.getPointAtLength(to === 0 ? path.getTotalLength() : 0);
    circle.setAttribute('cx', String(point.x)); circle.setAttribute('cy', String(point.y));
    packetLayer.append(circle);
    packets.push({ from, to, started: time, circle, path, reverse: to === 0, manual });
    if (manual) announce(`${names[from]} → ${names[to]}: message sent.`);
  }
  nodes.forEach((node, index) => {
    const select = () => { selected = index; sendTo(index, true); render(); };
    node.addEventListener('click', select);
    node.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); }
    });
  });
  send.addEventListener('click', () => sendTo(selected, true));
  crash.addEventListener('click', () => {
    if (paused || !alive(selected)) return;
    workers[selected].downAt = time;
    packets = packets.filter(packet => {
      if (packet.from !== selected && packet.to !== selected) return true;
      packet.circle.remove(); return false;
    });
    announce(`${names[selected]} crashed. ${selected < 2 ? 'requests' : 'jobs'}.sup will restart it. Other workers keep running.`);
    render();
  });
  motion.addEventListener('click', () => { paused = !paused; render(); });
  preference.addEventListener('change', () => { paused = preference.matches; render(); });
  function frame(now: number) {
    const delta = lastFrame ? Math.min(now - lastFrame, 80) : 0;
    lastFrame = now;
    if (!paused && !document.hidden) {
      time += delta;
      if (!preference.matches && time - lastSend >= 1400) { sendTo(nextWorker++ % 4); lastSend = time; }
      workers.forEach((worker, i) => {
        if (worker.downAt !== null && time - worker.downAt >= 2200) {
          worker.downAt = null; worker.flashUntil = time + 600; restarts++;
          announce(`${names[i]} restarted by ${i < 2 ? 'requests' : 'jobs'}.sup. Its siblings stayed running.`);
        }
      });
      packets = packets.filter(packet => {
        const progress = Math.min(1, (time - packet.started) / (preference.matches ? 1 : 850));
        const point = packet.path.getPointAtLength(packet.path.getTotalLength() * (packet.reverse ? 1 - progress : progress));
        packet.circle.setAttribute('cx', String(point.x)); packet.circle.setAttribute('cy', String(point.y));
        if (progress < 1) return true;
        packet.circle.remove(); delivered++; workers[packet.to].flashUntil = time + 400;
        if (packet.manual) announce(`${names[packet.to]} received the message from ${names[packet.from]}.`);
        return false;
      });
      render();
    }
    requestAnimationFrame(frame);
  }
  render();
  requestAnimationFrame(frame);
}
