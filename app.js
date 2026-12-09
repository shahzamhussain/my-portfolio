const loader = document.querySelector(".loader");
const finishLoading = () => window.setTimeout(() => loader?.classList.add("is-done"), 500);
window.addEventListener("load", finishLoading, { once: true });
window.setTimeout(finishLoading, 2400);

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const closeMenu = () => {
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
  mainNav?.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  mainNav?.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
});
mainNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => { if (window.innerWidth > 800) closeMenu(); });

const progress = document.querySelector(".scroll-progress");
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.body.classList.add("cursor-active");
  window.addEventListener("pointermove", (event) => {
    if (cursorDot) cursorDot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    if (cursorRing) cursorRing.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  }, { passive: true });
  document.querySelectorAll("a, button, input, textarea").forEach((item) => {
    item.addEventListener("pointerenter", () => document.body.classList.add("cursor-hover"));
    item.addEventListener("pointerleave", () => document.body.classList.remove("cursor-hover"));
  });
}

const revealElements = document.querySelectorAll(".section-kicker, .display-heading, .timeline-item, .skill-item, .project-empty, .contact-form, .fact-strip");
if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    revealElements.forEach((element) => {
      gsap.fromTo(element, { autoAlpha: 0, y: 22 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
    document.documentElement.classList.add("reveal-ready");
  }
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let valid = true;
  fields.forEach((field) => {
    const fieldValid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!fieldValid));
    if (!fieldValid) valid = false;
  });
  if (!valid) {
    formStatus.textContent = "Please enter a valid name, email, and message.";
    formStatus.classList.remove("success");
    contactForm.querySelector(":invalid")?.focus();
    return;
  }
  const formData = new FormData(contactForm);
  const subject = `Portfolio enquiry from ${formData.get("name")}`;
  const body = `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`;
  formStatus.textContent = "Opening your email app with this message…";
  formStatus.classList.add("success");
  window.location.href = `mailto:Shahzaimhussain@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
contactForm?.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    if (field.checkValidity()) field.setAttribute("aria-invalid", "false");
  });
});

const canvas = document.querySelector("#scene-canvas");
if (canvas) {
  import("three").then((THREE) => {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 8.2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 600 ? 1.35 : 1.8));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const core = new THREE.Group();
    scene.add(core);
    const metal = new THREE.MeshStandardMaterial({ color: 0x829c88, metalness: 0.78, roughness: 0.27 });
    const lightMetal = new THREE.MeshStandardMaterial({ color: 0xc2d0b8, metalness: 0.6, roughness: 0.22 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x30443a, metalness: 0.8, roughness: 0.3 });
    const signal = new THREE.MeshStandardMaterial({ color: 0xb7ee78, emissive: 0x608833, emissiveIntensity: 1.25, metalness: 0.35, roughness: 0.25 });
    const warmSignal = new THREE.MeshStandardMaterial({ color: 0xe27e58, emissive: 0x7f3421, emissiveIntensity: 0.9, metalness: 0.4, roughness: 0.24 });

    const torus = (radius, tube, material, rotation = [0, 0, 0]) => {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 16, 120), material);
      mesh.rotation.set(...rotation);
      core.add(mesh);
      return mesh;
    };
    torus(1.72, 0.045, darkMetal, [0.35, 0.2, 0.2]);
    torus(1.48, 0.026, signal, [1.1, 0.4, 0.1]);
    torus(1.16, 0.075, metal, [0.5, 0.85, 0.45]);
    torus(0.82, 0.035, warmSignal, [0.9, 0.2, 0.7]);

    const center = new THREE.Mesh(new THREE.IcosahedronGeometry(0.64, 2), lightMetal);
    core.add(center);
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 1), darkMetal);
    core.add(inner);

    const armGeometry = new THREE.CylinderGeometry(0.055, 0.055, 1.06, 12);
    for (let index = 0; index < 6; index += 1) {
      const angle = (index / 6) * Math.PI * 2;
      const arm = new THREE.Mesh(armGeometry, index % 2 ? darkMetal : metal);
      arm.position.set(Math.cos(angle) * 1.06, Math.sin(angle) * 1.06, 0);
      arm.rotation.z = angle + Math.PI / 2;
      core.add(arm);
      const pin = new THREE.Mesh(new THREE.SphereGeometry(index % 2 ? 0.095 : 0.12, 16, 12), index % 2 ? warmSignal : signal);
      pin.position.set(Math.cos(angle) * 1.58, Math.sin(angle) * 1.58, 0.04);
      core.add(pin);
    }

    const pipeMaterial = new THREE.MeshStandardMaterial({ color: 0x557268, metalness: 0.7, roughness: 0.31 });
    for (let index = 0; index < 3; index += 1) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.8, 14), pipeMaterial);
      pipe.rotation.set(Math.PI / 2 + index * 0.32, index * 0.85, index * 0.6);
      core.add(pipe);
    }

    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(180 * 3);
    for (let index = 0; index < 180; index += 1) {
      const radius = 2.15 + Math.random() * 2.5;
      const angle = Math.random() * Math.PI * 2;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    particles.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleField = new THREE.Points(particles, new THREE.PointsMaterial({ color: 0xb7ee78, size: 0.018, transparent: true, opacity: 0.62, sizeAttenuation: true }));
    scene.add(particleField);

    scene.add(new THREE.AmbientLight(0xc8dfd1, 1.25));
    const keyLight = new THREE.PointLight(0xb7ee78, 42, 12);
    keyLight.position.set(3.3, 2.5, 4);
    scene.add(keyLight);
    const warmLight = new THREE.PointLight(0xe27e58, 27, 10);
    warmLight.position.set(-3.5, -1.5, 2);
    scene.add(warmLight);
    const rimLight = new THREE.DirectionalLight(0xd0e4d5, 2.2);
    rimLight.position.set(-2, 4, -3);
    scene.add(rimLight);

    const pointer = { x: 0, y: 0 };
    const handlePointer = (event) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointer, { passive: true });

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      camera.aspect = bounds.width / bounds.height;
      camera.position.x = bounds.width < 500 ? 0.1 : 0.2;
      camera.updateProjectionMatrix();
      renderer.setSize(bounds.width, bounds.height, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    let frame = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      if (!reduceMotion) {
        core.rotation.y += 0.0026;
        core.rotation.x += (pointer.y * 0.16 - core.rotation.x) * 0.012;
        core.rotation.z += (pointer.x * 0.12 - core.rotation.z) * 0.012;
        particleField.rotation.y -= 0.0002;
      }
      renderer.render(scene, camera);
    };
    animate();
    window.addEventListener("pagehide", () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointer);
      renderer.dispose();
    }, { once: true });
  }).catch(() => {
    canvas.parentElement?.classList.add("scene-fallback");
    canvas.setAttribute("aria-label", "3D scene unavailable; portfolio content remains fully accessible");
  });
}