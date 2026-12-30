import { Suspense, useEffect, useRef, useState } from 'react';
import './LazyMount.css';

const LazyMount = ({ id, children, minHeight = 200 }) => {
  const ref = useRef(null);
  const [shouldRender, setShouldRender] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || shouldRender) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender]);

  return (
    <div
      id={id}
      ref={ref}
      className="lazy-section"
      style={shouldRender ? undefined : { minHeight }}
    >
      {shouldRender && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
};

export default LazyMount;
