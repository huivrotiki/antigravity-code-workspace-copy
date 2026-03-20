import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSettings } from '../contexts/SettingsContext';
import { vertexShader, fragmentShader } from '../lib/shaders';

export default function OrbBackground() {
  const containerRef = useRef(null);
  const { shaderMatRef, orbBlurMaxRef } = useSettings();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(innerWidth, innerHeight);
    container.appendChild(renderer.domElement);
    Object.assign(renderer.domElement.style, {
      position: 'absolute', inset: '0', width: '100%', height: '100%'
    });

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geo = new THREE.PlaneGeometry(2, 2);

    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uRes: { value: new THREE.Vector2(innerWidth, innerHeight) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uNoiseVal: { value: 0.18 },
        uBgColor: { value: new THREE.Color(0x060606) },
        uLightColor: { value: new THREE.Color(0xe8e4df) },
      },
    });
    shaderMatRef.current = mat;

    scene.add(new THREE.Mesh(geo, mat));

    function onResize() {
      renderer.setSize(innerWidth, innerHeight);
      mat.uniforms.uRes.value.set(innerWidth, innerHeight);
    }
    window.addEventListener('resize', onResize);

    // Smooth mouse
    const tMouse = new THREE.Vector2(0.5, 0.5);
    function onMouseMove(e) {
      tMouse.x = e.clientX / innerWidth;
      tMouse.y = 1 - (e.clientY / innerHeight);
    }
    function onTouchMove(e) {
      if (e.touches[0]) {
        tMouse.x = e.touches[0].clientX / innerWidth;
        tMouse.y = 1 - (e.touches[0].clientY / innerHeight);
      }
    }
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const clock = new THREE.Clock();
    let animId;
    function frame() {
      animId = requestAnimationFrame(frame);
      mat.uniforms.uTime.value = clock.getElapsedTime();
      mat.uniforms.uMouse.value.lerp(tMouse, 0.07);
      renderer.render(scene, camera);
    }
    frame();

    // Orb parallax on scroll
    let rafPending = false;
    function updateOrbParallax() {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const progress = Math.min(scrollY / max, 1);
      const blurAmt = progress * (orbBlurMaxRef.current || 4);
      container.style.transform = `translateY(${scrollY * -0.08}px) scale(${1 + progress * 0.05})`;
      container.style.filter = blurAmt > 0.1 ? `blur(${blurAmt}px)` : 'none';
      rafPending = false;
    }
    function onScroll() {
      if (!rafPending) { rafPending = true; requestAnimationFrame(updateOrbParallax); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    updateOrbParallax();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      shaderMatRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return <div id="neon-bg" ref={containerRef} />;
}
