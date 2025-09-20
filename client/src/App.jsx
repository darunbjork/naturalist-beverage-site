// File: client/src/App.jsx

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import ProductViewer from './components/ProductViewer';
import './App.css'; // We'll add some basic styles here

function App() {
  return (
    <Canvas
      shadows // Enables shadows in the scene
      dpr={[1, 2]} // Device pixel ratio for crisp rendering on high-res displays
      camera={{ position: [0, 0, 5], fov: 50 }} // Sets the camera's initial position
    >
      {/* The Stage component provides a nice pre-configured lighting and environment setup.
        It's a great "quality of life" helper from `drei`.
      */}
      <Stage environment="apartment" intensity={0.5}>
        {/* Our main product viewer component */}
        <ProductViewer />
      </Stage>

      {/* OrbitControls allows us to rotate, zoom, and pan the camera with the mouse.
        This is crucial for inspecting our 3D models.
      */}
      <OrbitControls autoRotate enablePan={false} maxDistance={10} minDistance={2} />
    </Canvas>
  );
}

export default App;