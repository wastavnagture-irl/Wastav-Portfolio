import { useCallback, useRef, useState } from 'react';

export default function Dock({ tabs, activeTab, onSelectTab }) {
  const [hoveredDock, setHoveredDock] = useState(null);
  const [motionKit, setMotionKit] = useState(null);
  const loadingMotionRef = useRef(false);

  const ensureMotionLoaded = useCallback(() => {
    if (motionKit || loadingMotionRef.current) return;
    loadingMotionRef.current = true;
    import('framer-motion')
      .then((mod) => {
        setMotionKit({
          LazyMotion: mod.LazyMotion,
          MotionConfig: mod.MotionConfig,
          domAnimation: mod.domAnimation,
          AnimatePresence: mod.AnimatePresence,
          m: mod.m
        });
      })
      .catch(() => {
        loadingMotionRef.current = false;
      });
  }, [motionKit]);

  const renderButtons = () =>
    tabs.map((tab) => {
      const Icon = tab.icon;
      const isActive = activeTab === tab.id;
      const isHovered = hoveredDock === tab.id;

      return (
        <div
          key={tab.id}
          className="v22-dock-item-rel"
          onMouseEnter={() => {
            ensureMotionLoaded();
            setHoveredDock(tab.id);
          }}
          onMouseLeave={() => setHoveredDock(null)}
        >
          <button
            type="button"
            className={`v22-dock-btn ${isActive ? 'is-active' : ''}`}
            onClick={() => {
              ensureMotionLoaded();
              onSelectTab(tab.id);
            }}
            onFocus={() => {
              ensureMotionLoaded();
              setHoveredDock(tab.id);
            }}
            onBlur={() => setHoveredDock(null)}
            aria-label={tab.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="v22-dock-btn-icon">
              <Icon size={19} aria-hidden="true" />
            </span>
            {isActive &&
              (motionKit ? (
                <motionKit.m.span
                  layoutId="activeDockIcon"
                  className="v22-dock-active-indicator"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              ) : (
                <span className="v22-dock-active-indicator" />
              ))}
          </button>

          {motionKit ? (
            <motionKit.AnimatePresence>
              {isHovered && (
                <motionKit.m.div
                  className="v22-dock-tooltip"
                  role="tooltip"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.14 }}
                >
                  {tab.label}
                </motionKit.m.div>
              )}
            </motionKit.AnimatePresence>
          ) : (
            isHovered && (
              <div className="v22-dock-tooltip" role="tooltip">
                {tab.label}
              </div>
            )
          )}
        </div>
      );
    });

  return (
    <aside className="v22-dock-wrapper" aria-label="Spatial Navigation Dock">
      <nav className="v22-dock-pill" aria-label="Portfolio sections">
        {motionKit ? (
          <motionKit.MotionConfig reducedMotion="user">
            <motionKit.LazyMotion features={motionKit.domAnimation}>
              {renderButtons()}
            </motionKit.LazyMotion>
          </motionKit.MotionConfig>
        ) : (
          renderButtons()
        )}
      </nav>
    </aside>
  );
}
