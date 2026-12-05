import React, { useEffect, useRef, useState } from 'react';

export default function SpaceScene() {
  const host = useRef(null);
  const controller = useRef(null);
  const [status, setStatus] = useState('loading');
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pausedRef = useRef(paused);

  useEffect(() => {
    let disposed = false;
    const initialize = async () => {
      try {
        const { createSpaceScene } = await import('./space-renderer');
        if (disposed) return;
        const scene = await createSpaceScene(host.current, {
          paused: pausedRef.current,
          onError: () => { if (!disposed) setStatus('unavailable'); },
        });
        if (disposed) { scene.dispose(); return; }
        controller.current = scene;
        scene.setPaused(pausedRef.current);
        setStatus('ready');
      } catch { if (!disposed) setStatus('unavailable'); }
    };
    // The page and header photo render before the optional 3D code is fetched.
    const timer = window.setTimeout(initialize, 250);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    controller.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = e => { if (e.matches) setPaused(true); };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  return <figure className="space-scene" aria-label="Interactive space scene from my original portfolio">
    <div ref={host} className="space-canvas" tabIndex={status === 'ready' ? 0 : -1} role="img" aria-label="A small figure surrounded by floating planets and orbit rings. Drag or use the left and right arrow keys to orbit." onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        controller.current?.rotate(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }} />
    {status !== 'ready' && <div className="space-placeholder"><div className="orbit-placeholder" aria-hidden="true"><span /><i /></div><p role="status">{status === 'loading' ? 'A little space to explore…' : 'A little curiosity, a whole universe.'}</p></div>}
    <figcaption className="space-caption">
      <div><span className="space-title">A little space to explore.</span><span className="space-hint">{status === 'ready' ? 'Drag to orbit' : 'From my original portfolio'}</span></div>
      <div className="space-actions">
        {status === 'ready' && <><button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play scene rotation' : 'Pause scene rotation'}>{paused ? 'Play' : 'Pause'}</button><button type="button" onClick={() => controller.current?.reset()}>Reset view</button></>}
        <details className="scene-credit"><summary>Artwork credit</summary><p>Adapted from <a href="https://sketchfab.com/3d-models/space-boi-f6a8c6a6727b4f2cb020c8b50bb2ee60" target="_blank" rel="noreferrer">“space boi”</a> by <a href="https://sketchfab.com/silvercrow101" target="_blank" rel="noreferrer">silvercrow101</a>, <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a>. Colors and presentation adapted.</p></details>
      </div>
    </figcaption>
  </figure>;
}
