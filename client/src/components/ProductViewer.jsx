import React, { useState, useEffect, Suspense } from 'react';
import { useGLTF } from '@react-three/drei';
import { Physics, RigidBody } from '@react-three/rapier';
import BeverageParticles from './BeverageParticles';

function ProductModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1} />;
}

export default function ProductViewer() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5001/api/products') // Corrected port to 5001
      .then(r => r.json())
      .then(d => d.data[0])
      .then(p => setProduct(p))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <mesh><boxGeometry /><meshNormalMaterial /></mesh>;
  if (!product) return null;

  return (
    <Suspense fallback={null}>
      <Physics gravity={[0, -9.81, 0]}>
        {/* physical bottle */}
        <RigidBody colliders="hull" restitution={0.5} mass={2} position={[0, 2, 0]}>
          <ProductModel url={product.model.gltf} />
        </RigidBody>

        {/* bubbles inside the bottle */}
        <BeverageParticles count={600} />

        {/* invisible ground */}
        <RigidBody type="fixed" position={[0, -1, 0]}>
          <mesh>
            <boxGeometry args={[10, 0.1, 10]} />
            <meshStandardMaterial transparent opacity={0} />
          </mesh>
        </RigidBody>
      </Physics>
    </Suspense>
  );
}