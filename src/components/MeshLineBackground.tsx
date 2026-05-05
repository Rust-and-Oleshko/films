import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AnimatedMeshLine {
  mesh: THREE.Line;
  material: THREE.LineBasicMaterial;
  speed: number;
  dyingAt: number;
  diedAt: number;
  dead: boolean;
}

export default function MeshLineBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const linesRef = useRef<AnimatedMeshLine[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const w = container.offsetWidth || window.innerWidth;
    const h = container.offsetHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(50, w / h, 1, 1000);
    camera.position.set(0, 0, 6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create animated line
    function createLine(): AnimatedMeshLine {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i < 5; i++) {
        points.push(
          new THREE.Vector3(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            0
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(points);
      const curvePoints = curve.getPoints(100);
      const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);

      // Create line material
      const material = new THREE.LineBasicMaterial({
        color: new THREE.Color('#4d4d4d'),
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });

      const line = new THREE.Line(geometry, material);
      scene.add(line);

      const speed = 0.003 + Math.random() * 0.002;
      const dyingAt = 1;
      const diedAt = dyingAt + speed * 100;

      return {
        mesh: line,
        material,
        speed,
        dyingAt,
        diedAt,
        dead: false,
      };
    }

    // Initialize with 3 lines
    for (let i = 0; i < 3; i++) {
      const line = createLine();
      line.material.opacity = 0.3 + Math.random() * 0.3;
      linesRef.current.push(line);
    }

    // Line generator
    let canAdd = true;
    const lineGenerator = setInterval(() => {
      if (canAdd && Math.random() > 0.5) {
        const line = createLine();
        linesRef.current.push(line);
        canAdd = false;
        setTimeout(() => {
          canAdd = true;
        }, 2000);
      }
    }, 100);

    // Animation loop
    let time = 0;
    function animate() {
      time += 0.01;
      rafRef.current = requestAnimationFrame(animate);

      // Animate lines
      linesRef.current.forEach((line) => {
        if (line.dead) return;

        // Fade in/out
        const fadeIn = Math.min(time * line.speed * 10, 0.5);
        const fadeOut = line.dyingAt > 0 ? 1 : Math.max(0, 1 - (time - line.diedAt) * 0.1);
        line.material.opacity = fadeIn * fadeOut;

        // Mark as dead
        if (time > line.diedAt) {
          line.dead = true;
          line.material.opacity = 0;
        }

        // Subtle movement
        line.mesh.rotation.z = Math.sin(time * line.speed) * 0.02;
      });

      // Remove dead lines
      linesRef.current = linesRef.current.filter((line) => {
        if (line.dead) {
          scene.remove(line.mesh);
          line.mesh.geometry.dispose();
          line.material.dispose();
          return false;
        }
        return true;
      });

      renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    const handleResize = () => {
      const nw = container.offsetWidth || window.innerWidth;
      const nh = container.offsetHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearInterval(lineGenerator);
      window.removeEventListener('resize', handleResize);
      linesRef.current.forEach((line) => {
        scene.remove(line.mesh);
        line.mesh.geometry.dispose();
        line.material.dispose();
      });
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="meshline-canvas"
    />
  );
}
