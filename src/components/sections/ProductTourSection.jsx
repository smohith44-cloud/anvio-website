import { useEffect, useRef, useState } from 'react';
import { useMotionControl } from '../../hooks/useMotionControl';
import { AptiNexusCardVisual, GridSentrixCardVisual } from './ProductCardVisuals';
import { cn } from '../../utils/cn';

function buildFeatureCaption(product, feature) {
  return `${feature} — part of ${product.name}: ${product.solution}`;
}

export function ProductTourSection({ product }) {
  const { paused: motionPaused } = useMotionControl();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isHoveringOrFocused, setIsHoveringOrFocused] = useState(false);
  const tabRefs = useRef([]);

  const features = product.features || [];
  const activeFeature = features[selectedIndex] || '';

  useEffect(() => {
    setSelectedIndex(0);
    setHasInteracted(false);
  }, [product.id]);

  useEffect(() => {
    if (
      hasInteracted ||
      isHoveringOrFocused ||
      motionPaused ||
      features.length <= 1
    ) {
      return undefined;
    }

    const id = window.setInterval(() => {
      if (!document.hidden) {
        setSelectedIndex((prev) => (prev + 1) % features.length);
      }
    }, 5000);

    return () => window.clearInterval(id);
  }, [hasInteracted, isHoveringOrFocused, motionPaused, features.length]);

  const handleSelect = (idx) => {
    setHasInteracted(true);
    setSelectedIndex(idx);
  };

  const handleKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % features.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + features.length) % features.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = features.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      handleSelect(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  if (features.length === 0) return null;

  return (
    <div
      className="grid items-start gap-8 lg:grid-cols-12"
      onMouseEnter={() => setIsHoveringOrFocused(true)}
      onMouseLeave={() => setIsHoveringOrFocused(false)}
      onFocusCapture={() => setIsHoveringOrFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsHoveringOrFocused(false);
        }
      }}
    >
      {/* Left Feature Tablist */}
      <div
        role="tablist"
        aria-label={`${product.name} features`}
        aria-orientation="vertical"
        className="flex flex-col gap-2 lg:col-span-5"
      >
        {features.map((feature, idx) => {
          const isSelected = idx === selectedIndex;
          const tabId = `${product.id}-tab-${idx}`;
          const panelId = `${product.id}-tour-panel`;

          return (
            <button
              key={feature}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => handleSelect(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                'flex items-center justify-between rounded-[10px] border px-4 py-3 text-left text-sm font-medium transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                isSelected
                  ? 'border-[#38BDF8]/50 bg-[#38BDF8]/10 text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              <span>{feature}</span>
              <span
                className={cn(
                  'font-mono text-xs',
                  isSelected ? 'text-[var(--accent-sky)]' : 'text-[var(--text-muted)]'
                )}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Right Interactive Mockup Panel */}
      <div
        id={`${product.id}-tour-panel`}
        role="tabpanel"
        aria-labelledby={`${product.id}-tab-${selectedIndex}`}
        className="space-y-4 lg:col-span-7"
      >
        {product.id === 'aptinexus' ? (
          <AptiNexusCardVisual
            screenshot={product.screenshots?.[0]}
            activeFeature={activeFeature}
          />
        ) : (
          <GridSentrixCardVisual
            screenshot={product.screenshots?.[0]}
            activeFeature={activeFeature}
          />
        )}

        <p className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--text-secondary)]">
          {buildFeatureCaption(product, activeFeature)}
        </p>
      </div>
    </div>
  );
}
