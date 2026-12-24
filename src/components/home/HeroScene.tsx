'use client';

import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useTheme } from 'next-themes';
import dynamic from 'next/dynamic';
import { Component, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { PipelineFigure } from './CaseFigures';
import CountUp from './CountUp';

const PipelineScene = dynamic(() => import('./PipelineScene'), { ssr: false });

// No WebGL, or the chunk failed to load: show the flat drawing instead of taking the page down.
class SceneBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? <PipelineFigure className="absolute inset-0 m-auto w-full" />
      : this.props.children;
  }
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const still = useReducedMotion() ?? false;
  const { resolvedTheme } = useTheme();
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div
        ref={ref}
        aria-hidden
        className="relative h-[260px] [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:h-[480px]"
      >
        <SceneBoundary>
          <PipelineScene dark={resolvedTheme !== 'light'} still={still} paused={paused} visible={visible} />
        </SceneBoundary>
      </div>
      <div className="mt-4 flex items-end justify-between gap-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          className="-ml-3.5 size-11 text-faint motion-reduce:invisible"
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play aria-hidden strokeWidth={1.5} /> : <Pause aria-hidden strokeWidth={1.5} />}
        </Button>
        <p className="text-right font-mono">
          <span className="block text-2xl md:text-3xl"><CountUp value={13_000_000} duration={4} /></span>
          <span className="mt-1 block text-xs text-faint">assessments processed in 3 days</span>
        </p>
      </div>
    </div>
  );
}
