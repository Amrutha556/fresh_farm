import { useEffect, useRef, useState } from "react";

interface AnimateOnScrollProps {
  children: React.ReactNode;
  animation: string; 
}

const AnimateOnScroll: React.FC<AnimateOnScrollProps> = ({ children, animation }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target); // run once
          }
        });
      },
      { threshold: 0.2 } // triggers when 20% of the element is visible
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`animate__animated ${isVisible ? animation : "opacity-0"}`}
    >
      {children}
    </div>
  );
};

export default AnimateOnScroll;
