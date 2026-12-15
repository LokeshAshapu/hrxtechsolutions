'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    THREE?: any;
  }
}

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId = 0;
    let cleanup = () => {};

    const initThree = () => {
      const THREE = window.THREE;
      if (!THREE) return false;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 30;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const onResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', onResize);

      // AI Particle Universe
      const particleCount = 1500;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const color1 = new THREE.Color('#00b4d8');
      const color2 = new THREE.Color('#00f5d4');

      for (let i = 0; i < particleCount * 3; i += 3) {
        const radius = Math.random() * 40 + 10;
        const theta = THREE.MathUtils.randFloatSpread(360);
        const phi = THREE.MathUtils.randFloatSpread(180);

        positions[i] = radius * Math.sin(theta) * Math.cos(phi);
        positions[i + 1] = radius * Math.sin(theta) * Math.sin(phi);
        positions[i + 2] = radius * Math.cos(theta);

        const mixedColor = color1.clone().lerp(color2, Math.random());
        colors[i] = mixedColor.r;
        colors[i + 1] = mixedColor.g;
        colors[i + 2] = mixedColor.b;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 0.18,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const particleSystem = new THREE.Points(geometry, material);
      scene.add(particleSystem);

      // Wireframe Geometries
      const wireframeGroup = new THREE.Group();
      scene.add(wireframeGroup);

      const torusGeom = new THREE.TorusGeometry(12, 3, 16, 100);
      const wireframeMat = new THREE.MeshBasicMaterial({
        color: 0x0077b6,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      });
      const torus = new THREE.Mesh(torusGeom, wireframeMat);
      wireframeGroup.add(torus);

      const octaGeom = new THREE.OctahedronGeometry(6, 1);
      const octaMat = new THREE.MeshBasicMaterial({
        color: 0x00f5d4,
        wireframe: true,
        transparent: true,
        opacity: 0.12,
      });
      const coreNode = new THREE.Mesh(octaGeom, octaMat);
      wireframeGroup.add(coreNode);

      // Adaptive Logo Watermark
      const logoImage = new Image();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let processedTexture: any = null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let logoMesh: any = null;

      const processLogoTexture = () => {
        if (!logoImage.complete || logoImage.width === 0) return;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

        const offscreenCanvas = document.createElement('canvas');
        const offCtx = offscreenCanvas.getContext('2d');
        if (!offCtx) return;
        offscreenCanvas.width = logoImage.width;
        offscreenCanvas.height = logoImage.height;
        offCtx.drawImage(logoImage, 0, 0);

        const imgData = offCtx.getImageData(0, 0, offscreenCanvas.width, offscreenCanvas.height);
        const data = imgData.data;
        let nonWhiteCount = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          if (a < 10 || (r > 220 && g > 220 && b > 220)) {
            data[i + 3] = 0;
          } else if (r < 120 && g > 110 && b > 140) {
            data[i] = 0;
            data[i + 1] = 180;
            data[i + 2] = 216;
            data[i + 3] = 255;
            nonWhiteCount++;
          } else {
            nonWhiteCount++;
            if (isDark) {
              data[i] = 255;
              data[i + 1] = 255;
              data[i + 2] = 255;
              data[i + 3] = 255;
            } else {
              data[i] = 10;
              data[i + 1] = 25;
              data[i + 2] = 47;
              data[i + 3] = 255;
            }
          }
        }

        if (nonWhiteCount === 0) return;
        offCtx.putImageData(imgData, 0, 0);

        if (logoMesh) {
          scene.remove(logoMesh);
          logoMesh.geometry.dispose();
          logoMesh.material.dispose();
        }
        if (processedTexture) processedTexture.dispose();

        processedTexture = new THREE.CanvasTexture(offscreenCanvas);
        const logoGeom = new THREE.PlaneGeometry(28, 8);
        const newLogoMat = new THREE.MeshBasicMaterial({
          map: processedTexture,
          transparent: true,
          opacity: isDark ? 0.15 : 0.35,
          depthWrite: false,
        });

        logoMesh = new THREE.Mesh(logoGeom, newLogoMat);
        logoMesh.position.set(0, 0, -6);
        scene.add(logoMesh);
      };

      logoImage.onload = processLogoTexture;
      logoImage.src = '/static/images/logo.png';

      const onThemeChange = () => {
        setTimeout(processLogoTexture, 120);
      };
      window.addEventListener('hrx-theme-changed', onThemeChange);

      const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
      const onMouseMove = (event: MouseEvent) => {
        mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
      };
      window.addEventListener('mousemove', onMouseMove);

      let scrollSpeed = 0;
      let lastScroll = window.scrollY;
      const onScroll = () => {
        const currentScroll = window.scrollY;
        scrollSpeed = (currentScroll - lastScroll) * 0.05;
        lastScroll = currentScroll;
      };
      window.addEventListener('scroll', onScroll, { passive: true });

      const clock = new THREE.Clock();
      const animateLoop = () => {
        const elapsedTime = clock.getElapsedTime();

        particleSystem.rotation.y = elapsedTime * 0.03;
        particleSystem.rotation.x = elapsedTime * 0.01;

        mouse.x += (mouse.targetX - mouse.x) * 0.05;
        mouse.y += (mouse.targetY - mouse.y) * 0.05;

        camera.position.x = mouse.x * 5;
        camera.position.y = mouse.y * 5;
        camera.lookAt(scene.position);

        torus.rotation.y = elapsedTime * 0.06 + scrollSpeed * 0.1;
        torus.rotation.x = elapsedTime * 0.03;
        coreNode.rotation.y = -elapsedTime * 0.09;

        if (logoMesh) {
          logoMesh.rotation.z = Math.sin(elapsedTime * 0.15) * 0.03;
          logoMesh.position.y = Math.sin(elapsedTime * 0.3) * 0.5;
        }

        scrollSpeed *= 0.95;
        renderer.render(scene, camera);
        animId = requestAnimationFrame(animateLoop);
      };

      animateLoop();

      cleanup = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('hrx-theme-changed', onThemeChange);
        renderer.dispose();
      };
      return true;
    };

    if (!initThree()) {
      const interval = setInterval(() => {
        if (initThree()) clearInterval(interval);
      }, 200);
      return () => {
        clearInterval(interval);
        cleanup();
      };
    }

    return () => cleanup();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="three-bg"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        opacity: 0.85,
      }}
    />
  );
}
