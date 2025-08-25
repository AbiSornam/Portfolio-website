
import { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

import planeScene from "../assets/3d/plane.glb";

// 3D Model from: https://sketchfab.com/3d-models/stylized-ww1-plane-c4edeb0e410f46e8a4db320879f0a1db
export function Plane({ isRotating, ...props }) {
  const ref = useRef();
  const { scene, animations } = useGLTF(planeScene);
  const { actions } = useAnimations(animations, ref);

  useEffect(() => {
    if (isRotating && actions["Take 001"]) {
      actions["Take 001"].play();
    } else if (actions["Take 001"]) {
      actions["Take 001"].stop();
    }
  }, [actions, isRotating]);

  // Animate the plane's position in a circle around the island
  useFrame(({ clock }) => {
    if (ref.current) {
      const radius = 10; // Distance from the island
      const speed = 1.0; // Faster revolution
      const angle = clock.getElapsedTime() * speed;
      ref.current.position.x = radius * Math.cos(angle);
      ref.current.position.z = radius * Math.sin(angle);
      ref.current.position.y = 1.5; // Fly a little down
      ref.current.rotation.y = -angle; // Make the plane face forward along the path
    }
  });

  // Use original GLB colors and materials
  return (
    <mesh ref={ref} scale={[2, 2, 2]} castShadow={false} receiveShadow={false}>
      <primitive object={scene} />
    </mesh>
  );
}
export default Plane;