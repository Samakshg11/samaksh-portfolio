import * as THREE from "three";
import gsap from "gsap";

let clearCharTimeline: (() => void) | null = null;
let clearAllTimeline: (() => void) | null = null;

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  clearCharTimeline?.();
  const tl1 = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: 0.65,
      invalidateOnRefresh: true,
    },
  });
  const tl2 = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: 0.75,
      invalidateOnRefresh: true,
    },
  });
  const tl3 = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });
  const timelines: gsap.core.Timeline[] = [tl1, tl2, tl3];
  let flickerTimeline: gsap.core.Timeline | null = null;
  let screenLight: THREE.Mesh | null = null;
  let monitor: THREE.Mesh | null = null;
  character?.children.forEach((object) => {
    if (object.name === "Plane004") {
      object.children.forEach((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const material = child.material;
        if (Array.isArray(material)) return;
        material.transparent = true;
        material.opacity = 0;
        if (material.name === "Material.018") {
          monitor = child;
          (material as THREE.MeshStandardMaterial).color.set("#FFFFFF");
        }
      });
    }
    if (object.name === "screenlight" && object instanceof THREE.Mesh) {
      const material = object.material;
      if (Array.isArray(material)) return;
      const emissiveMaterial = material as THREE.MeshStandardMaterial;
      emissiveMaterial.transparent = true;
      emissiveMaterial.opacity = 0;
      emissiveMaterial.emissive.set("#B0F5EA");
      flickerTimeline = gsap.timeline({ repeat: -1, repeatRefresh: true }).to(
        emissiveMaterial,
        {
          emissiveIntensity: () => Math.random() * 8,
          duration: () => Math.random() * 0.6,
          delay: () => Math.random() * 0.1,
        }
      );
      screenLight = object;
    }
  });
  const neckBone = character?.getObjectByName("spine005");
  if (window.innerWidth > 1024) {
    if (character) {
      tl1
        .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
        .to(camera.position, { z: 22 }, 0)
        .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
        .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
        .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
        .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0);

      tl2
        .to(
          camera.position,
          { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
          0
        )
        .to(".about-section", { y: "30%", duration: 6 }, 0)
        .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
        .fromTo(
          ".character-model",
          { pointerEvents: "inherit" },
          { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 },
          0
        )
        .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0)
        .to(neckBone!.rotation, { x: 0.6, delay: 2, duration: 3 }, 0)
        .to(monitor!.material as THREE.Material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
        .to(
          screenLight!.material as THREE.Material,
          { opacity: 1, duration: 0.8, delay: 4.5 },
          0
        )
        .fromTo(
          ".what-box-in",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.2, delay: 6, pointerEvents: "auto" },
          0
        )
        .fromTo(
          monitor!.position,
          { y: -10, z: 2 },
          { y: 0, z: 0, delay: 1.5, duration: 3 },
          0
        )
        .fromTo(
          ".character-rim",
          { opacity: 1, scaleX: 1.4 },
          { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
          0.3
        );

      tl3
        .fromTo(
          ".character-model",
          { y: "0%" },
          { y: "-100%", duration: 4, ease: "none", delay: 1 },
          0
        )
        .fromTo(".whatIDO", { y: 0 }, { y: "15%", duration: 2 }, 0)
        .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
    }
  } else {
    if (character) {
      const tM2 = gsap.timeline({
        scrollTrigger: {
          trigger: ".what-box-in",
          start: "top 70%",
          end: "bottom top",
        },
      });
      timelines.push(tM2);
      tM2.to(".what-box-in", { autoAlpha: 1, pointerEvents: "auto", duration: 0.2 }, 0);
    }
  }

  clearCharTimeline = () => {
    timelines.forEach((timeline) => timeline.kill());
    flickerTimeline?.kill();
  };

  return clearCharTimeline;
}

export function setAllTimeline() {
  clearAllTimeline?.();
  const careerTimeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 30%",
      end: "100% center",
      scrub: 0.65,
      invalidateOnRefresh: true,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { scaleY: 0.1, opacity: 0.25, transformOrigin: "top center" },
      { scaleY: 1, opacity: 1, duration: 0.6 },
      0
    )
    .fromTo(
      ".career-info-box",
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.55 },
      0
    )
    .fromTo(
      ".career-dot",
      { scale: 0.85, autoAlpha: 0.55 },
      { scale: 1, autoAlpha: 1, duration: 0.5 },
      0
    );

  if (window.innerWidth > 1024) {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: "20%", duration: 0.5, delay: 0.2 },
      0
    );
  } else {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: 0, duration: 0.5, delay: 0.2 },
      0
    );
  }

  clearAllTimeline = () => {
    careerTimeline.kill();
  };

  return clearAllTimeline;
}
