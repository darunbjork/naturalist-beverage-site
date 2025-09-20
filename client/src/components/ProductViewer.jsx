// File: client/src/components/ProductViewer.jsx

import React, { useState, useEffect, Suspense } from 'react';
import { useGLTF } from '@react-three/drei';

function ProductViewer() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch product data from our backend API
    const fetchProduct = async () => {
      try {
        const response = await fetch('http://localhost:5001/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch product data.');
        }
        const data = await response.json();
        // We'll just grab the first product for now
        setProduct(data.data[0]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, []);

  // Use a placeholder while data is loading
  if (loading) return <mesh><boxGeometry args={[1, 1, 1]} /><meshNormalMaterial /></mesh>;
  if (error) return <mesh><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="red" /></mesh>;
  if (!product) return null;

  // Render the 3D model component
  return (
    <Suspense fallback={null}>
      <ProductModel url={product.model.gltf} />
    </Suspense>
  );
}

// Separate component for the 3D model itself
function ProductModel({ url }) {
  // `useGLTF` is a hook from drei that handles loading .gltf/.glb models
  const gltf = useGLTF(url);

  // We are using `primitives` to directly render the loaded scene
  // This is a simple way to get started
  return <primitive object={gltf.scene} scale={1} />;
}

export default ProductViewer;
