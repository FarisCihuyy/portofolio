import { Route, Routes, useLocation } from "react-router-dom";
import { Suspense, lazy, useLayoutEffect, useRef, useState } from "react";
import Home from "./pages/home";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Projects = lazy(() => import("./pages/projects"));
const About = lazy(() => import("./pages/about"));
const NotFound = lazy(() => import("./pages/notFound"));

function App() {
  const location = useLocation();
  const container = useRef(null);
  const comp = useRef(null);
  const validRoutes = ["/", "/projects", "/about"];
  const hideIntro = !validRoutes.includes(location.pathname);
  const [introDone, setIntroDone] = useState(
    () =>
      typeof window !== "undefined" &&
      sessionStorage.getItem("intro_seen") === "1",
  );
  const showIntro = !hideIntro && !introDone;

  useLayoutEffect(() => {
    if (!showIntro) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("intro_seen", "1");
          setIntroDone(true);
        },
      });

      tl.from("#title", {
        opacity: 0,
        y: 24,
        duration: 1,
        delay: 0.15,
        ease: "power2.out",
      })
        .to("#title", {
          opacity: 0,
          y: -20,
          duration: 0.3,
          delay: 0.35,
          ease: "power2.in",
        })
        .to("#intro-slider", {
          xPercent: -100,
          duration: 0.6,
          ease: "power3.inOut",
        });
    }, comp);

    return () => ctx.revert();
  }, [showIntro]);

  useGSAP(() => {
    gsap.fromTo(
      container.current,
      { opacity: 0 },
      {
        opacity: 1,
        delay: 0.2,
        duration: 0.5,
        ease: "power2.out",
      },
    );
  }, [location.pathname]);

  return (
    <div className="relative" ref={comp}>
      {showIntro && (
        <div
          id="intro-slider"
          className="h-screen p-8 bg-txtPrimary text-bgPrimary fixed inset-0 font-CabinetGrotesk z-99999 w-full flex justify-center items-center tracking-tight"
        >
          <h1 id="title" className="text-[14cqw]">
            Hi There!
          </h1>
        </div>
      )}
      <div id="page" ref={container}>
        <Suspense fallback={<div className="h-screen bg-bgPrimary" />}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

export default App;
