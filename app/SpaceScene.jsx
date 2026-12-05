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
    // Render the introduction before fetching the optional 3D code.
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
    <div ref={host} className="space-canvas" tabIndex={status === 'ready' ? 0 : -1} role="img" aria-label="A small figure surrounded by floating planets and orbit rings. Drag or use arrow keys to rotate. Press Space to pause or resume, or Home to reset." onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        controller.current?.rotate(event.key === 'ArrowLeft' ? -1 : 1);
      } else if (event.key === ' ') {
        event.preventDefault();
        setPaused(value => !value);
      } else if (event.key === 'Home') {
        event.preventDefault();
        controller.current?.reset();
      }
    }} />
    {status !== 'ready' && <div className="space-placeholder" aria-hidden="true"><div className="orbit-placeholder"><span /><i /></div></div>}
  </figure>;
}
