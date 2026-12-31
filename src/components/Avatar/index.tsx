import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildCharacter } from "./model";

gsap.registerPlugin(ScrollTrigger);

// "desktop": one fixed character driven by the whole page.
// "hero" and "desk": the two inline scenes used on phones and tablets.
const Avatar = ({ variant = "desktop" }: { variant?: "desktop" | "hero" | "desk" }) => {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return; // no WebGL: the site stays usable without the character
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
    const { root, desk, neck, lids, poseArms, glow } = buildCharacter();
    scene.add(root);

    scene.add(new THREE.HemisphereLight("#fff4ee", "#6a5a80", 1.5));
    const key = new THREE.DirectionalLight("#fff3ea", 2);
    key.position.set(2, 4, 6);
    const rimRight = new THREE.DirectionalLight("#ff6fd8", 2.2);
    rimRight.position.set(5, 3, -4);
    const rimLeft = new THREE.DirectionalLight("#7a55ff", 2.2);
    rimLeft.position.set(-5, 2, -3);
    scene.add(key, rimRight, rimLeft);

    // Values animated by the scroll
    const view = variant === "desk"
      ? { dist: 17, lookY: 1.4, turn: 0.55, desk: 0, look: 0.2 }
      : { dist: variant === "hero" ? 9.6 : 8.8, lookY: 2.78, turn: 0, desk: 0, look: 1 };
    const intro = { y: -1.6 };
    gsap.to(intro, { y: 0, duration: 1.6, delay: variant === "desktop" ? 2.4 : variant === "hero" ? 0.4 : 0, ease: "power3.out" });

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0, y: 0 };
    let lastMove = -10000;
    const onMove = (e: PointerEvent) => {
      lastMove = performance.now();
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onMove);

    const scroll = gsap.context(() => {
      const scrub = (trigger: Element | string, start: string, end: string) => ({ trigger, start, end, scrub: 1 });
      if (variant === "hero") {
        gsap.to(view, { turn: 0.75, dist: 11.5, ease: "none", scrollTrigger: scrub(el, "top 10%", "bottom top") });
        return;
      }
      if (variant === "desk") {
        gsap.to(view, { desk: 1, turn: 0.95, ease: "none", scrollTrigger: scrub(el, "top 90%", "center 55%") });
        return;
      }
      const tl = (trigger: string, start: string) =>
        gsap.timeline({
          defaults: { ease: "none", immediateRender: false },
          scrollTrigger: { trigger, start, end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      // 1. leaving the landing: slide left and turn
      tl(".landing-section", "top top")
        .fromTo(view, { turn: 0, dist: 8.8 }, { turn: 0.55, dist: 11, duration: 1 }, 0)
        .fromTo(el, { xPercent: -50, x: "0vw" }, { x: "-25vw", duration: 1 }, 0)
        .fromTo(".landing-container", { opacity: 1, y: "0%" }, { opacity: 0, y: "40%", duration: 0.6 }, 0);
      // 2. pull back: full character sits down to work
      tl(".about-section", "center 55%")
        .fromTo(view, { dist: 11, lookY: 2.78, turn: 0.55, desk: 0, look: 1 },
          { dist: 19, lookY: 1.55, turn: 0.95, desk: 1, look: 0.15, duration: 1 }, 0)
        .fromTo(el, { x: "-25vw" }, { x: "-20vw", duration: 1 }, 0)
        .fromTo(".about-section", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.7);
      // 3. leave by the top with the page
      tl(".whatIDO", "top top").fromTo(el, { yPercent: 0 }, { yPercent: -110, duration: 1 }, 0);
    });

    const clock = new THREE.Clock();
    let frame = 0;
    // skip drawing while the canvas is off screen (saves phone battery)
    let onScreen = true;
    const observer = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting));
    observer.observe(el);
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!onScreen) return;
      const t = clock.getElapsedTime();

      camera.position.set(0, view.lookY + 0.15 + view.desk * 1.6, view.dist);
      camera.lookAt(0, view.lookY, 0);
      // on a narrow canvas, recentre on the desk in front of the character
      if (variant === "desk") camera.position.x = camera.position.x + 0.8 * view.desk, camera.lookAt(0.8 * view.desk, view.lookY, 0);
      root.rotation.y = view.turn;
      root.position.y = intro.y + Math.sin(t * 1.6) * 0.015;

      // without a mouse or finger, the character looks around by himself
      if (performance.now() - lastMove > 2500) {
        mouse.x = Math.sin(t * 0.7) * 0.6;
        mouse.y = Math.sin(t * 1.1) * 0.25;
      }
      neck.rotation.y += (mouse.x * 0.55 * view.look - neck.rotation.y) * 0.08;
      neck.rotation.x += (mouse.y * 0.28 * view.look + view.desk * 0.12 - neck.rotation.x) * 0.08;

      const blink = t % 3.8 < 0.14;
      for (const lid of lids) {
        lid.scale.y = blink ? 0.8 : 0.16;
        lid.position.y = blink ? 0.025 : 0.1;
      }
      desk.visible = view.desk > 0.02;
      desk.scale.setScalar(0.6 + 0.4 * view.desk);
      desk.position.y = (1 - view.desk) * -2.5;
      glow.emissiveIntensity = 0.8 + Math.sin(t * 9) * 0.12;
      poseArms(view.desk, t);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      scroll.revert();
      scene.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant]);

  return <div className={variant === "desktop" ? "avatar-3d" : `avatar-inline avatar-${variant}`} ref={host} />;
};

export default Avatar;
