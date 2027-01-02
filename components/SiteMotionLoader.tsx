'use client';

import dynamic from 'next/dynamic';
import { useSyncExternalStore } from 'react';

const SiteMotion = dynamic(() => import('./SiteMotion'), { ssr: false });

function subscribe() {
  return () => {};
}

function motionAllowed() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function motionAllowedOnServer() {
  return false;
}

export default function SiteMotionLoader() {
  const ready = useSyncExternalStore(subscribe, motionAllowed, motionAllowedOnServer);
  if (!ready) return null;
  return <SiteMotion />;
}
