import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const lenis = useLenis();

  // Route change: Reset scroll position and recalculate ScrollTrigger markers
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo(0, 0);

    // Give DOM a small frame to settle layout before recalculating ScrollTrigger heights
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname, lenis]);

  // Sync GSAP ticker and Lenis smooth scroll
  useEffect(() => {
    if (!lenis) return;

    // Use GSAP's custom high-precision ticker to update the Lenis RAF loop
    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);

    // Update ScrollTrigger calculations on every Lenis scroll tick
    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", onScroll);

    // Properly clean up both tickers and event listeners on unmount or instance change
    return () => {
      gsap.ticker.remove(update);
      lenis.off("scroll", onScroll);
    };
  }, [lenis]);

  return null;
}
