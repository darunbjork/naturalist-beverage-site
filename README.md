# Week 1, Day 1 — Initial Project Setup & Security
---
🎯 **Feature Built**
Implemented the foundational project structure for a MERN stack application. Set up a basic, secure Express server and containerized it with Docker and docker-compose. Configured initial security middleware and environment variable management.

🎬 **Animation Details**
None yet. This is the architectural groundwork for what's to come.

💡 **Engineering Decisions**
- **Docker**: Chosen to ensure a consistent, reproducible development environment. This prevents "it works on my machine" issues and streamlines future CI/CD processes.
- **Project Structure**: Adopted a clear separation of concerns (frontend/backend, MVC-like structure) to make the codebase scalable and easy to navigate.
- **Security First**: Implemented `helmet` and `cors` from the start to establish a secure foundation. Security isn't an afterthought; it's a core requirement.

⚡ **Performance Results**
N/A. Base application footprint is minimal. Future work will include performance benchmarks.

✅ **Functionality Working**
The Express server runs successfully within its Docker container and connects to the MongoDB container. Visiting `http://localhost:5000` shows the welcome message.

🔒 **Security Additions**
- **Helmet**: Adds security headers like `X-Content-Type-Options`, `Strict-Transport-Security`, and others.
- **CORS**: Correctly configured to handle requests from our future React frontend.
- **.env and .gitignore**: Prevents sensitive database credentials from being exposed in version control.

🧪 **Tests**
No formal tests yet, but confirmed functionality with `docker-compose up` and a cURL request to the endpoint.

📊 **Logs & Monitoring**
`morgan` is currently logging HTTP requests to the console, providing basic observability.

🐳 **Docker & CI Status**
- `docker-compose up --build` successfully builds and runs both the Node.js server and MongoDB containers.
- Server logs are visible in the terminal.

🗂️ **Git Summary**
- Branch: `main`
- Commit: `feat: initial project setup with Express server and Docker`

🚀 **Production Considerations**
- The `.env` file will need to be managed securely in production (e.g., using AWS Secrets Manager or environment variables in a hosting service).
- The `morgan` logger will be replaced with a more robust solution like `winston` that can handle production logging and rotation.

📈 **Tomorrow's Focus**
**Day 2: Product Catalog API + MongoDB + 3D Model Management**. We will define our database schema for products, create API endpoints for CRUD operations, and establish a plan for managing our 3D model data. This will lay the groundwork for our e-commerce functionality.

---

# Week 1, Day 2 — Product Catalog API & 3D Model Management
---
🎯 **Feature Built**
Implemented a complete CRUD API for managing products. The API now has endpoints for creating, retrieving, updating, and deleting products.

🎬 **Animation Details**
Designed the database schema to store crucial 3D asset data: `gltf` model paths, LOD variations, and texture maps. This is the first step toward building our dynamic animation system.

💡 **Engineering Decisions**
- **Rich Schema**: Instead of a generic product schema, we've included specific fields for 3D assets. This prevents us from hardcoding asset paths on the frontend, making the site dynamic and easier to manage.
- **RESTful API**: Following a RESTful design pattern makes our API predictable and easy to use for the frontend.
- **Data Validation**: Using Mongoose's built-in validation ensures that all product data is correctly formatted before it's saved to the database.

⚡ **Performance Results**
N/A. Current performance is focused on backend API latency. Once populated, we will add indices for faster query times.

✅ **Functionality Working**
The API endpoints are fully functional. Products can be created, retrieved, and modified via HTTP requests. The data is persisted in the MongoDB container.

🔒 **Security Additions**
Input validation via Mongoose helps prevent malformed data from entering our database, reducing potential attack vectors.

🧪 **Tests**
Manually tested all CRUD endpoints using cURL/Postman. Confirmed that a new product can be created and is saved to the database.

📊 **Logs & Monitoring**
`morgan` logs each API request (POST, GET, etc.), allowing us to monitor traffic and API usage.

🐳 **Docker & CI Status**
The `docker-compose` setup continues to work seamlessly, with the Express server connecting to the MongoDB container. No changes were needed to the Docker files.

🗂️ **Git Summary**
- Branch: `main`
- Commit: `feat: setup product catalog API with 3D model data schema`

🚀 **Production Considerations**
- For a production environment, we would protect the `POST`, `PUT`, and `DELETE` endpoints with authentication and authorization middleware.
- The `gltf` and texture paths will need to be served from a high-performance content delivery network (CDN) like AWS S3 or Cloudflare for fast loading times.

📈 **Tomorrow's Focus**
**Day 3: E-commerce Authentication + JWT + Cart Persistence**. We will implement a secure authentication system using JWT (JSON Web Tokens) and start building out the shopping cart functionality, persisting it in Redis for a fast user experience.

---

# Week 1, Day 3 — E-commerce Authentication & Cart Persistence
---
🎯 **Feature Built**
Implemented a secure user authentication system with JWT. Created user registration and login endpoints. Implemented a Redis-backed shopping cart to ensure high performance and session-based persistence.

🎬 **Animation Details**
N/A. This work is foundational for the e-commerce side, enabling us to handle user sessions before we can build a personalized, animated user experience.

💡 **Engineering Decisions**
- **JWT**: Chosen for its stateless nature, which is ideal for a scalable API. It offloads session management from the server.
- **Bcrypt**: A strong hashing algorithm to protect user passwords, a non-negotiable security practice.
- **Redis**: Selected for cart persistence to leverage its in-memory speed. This is a crucial performance optimization, as cart operations are frequent and latency-sensitive. It also allows us to handle temporary data without cluttering our main MongoDB database.

⚡ **Performance Results**
Initial performance is excellent. Cart operations are now in-memory, bypassing slower disk I/O. The `redis-benchmark` tool could be used to quantify this performance gain in the future.

✅ **Functionality Working**
Users can register and log in, receiving a JWT. Protected routes (like our cart endpoints) correctly validate the token. A user's cart is successfully stored in and retrieved from Redis.

🔒 **Security Additions**
- **Password Hashing**: Passwords are no longer stored in plain text.
- **JWT**: Ensures that API requests are authenticated and authorized via a secure, signed token.
- **Middleware**: The `protect` middleware centralizes authentication logic, preventing unauthorized access to protected routes.

🧪 **Tests**
Manually tested user registration and login endpoints with cURL. Used the returned JWT to successfully add an item to the cart and retrieve it, confirming the authentication flow works.

📊 **Logs & Monitoring**
`morgan` logs each auth and cart API call. Redis connection status is logged at startup.

🐳 **Docker & CI Status**
`docker-compose up` now brings up three services: `mongo`, `redis`, and our `server`. All containers are successfully communicating.

🗂️ **Git Summary**
- Branch: `main`
- Commit: `feat: implement JWT auth and Redis-based cart persistence`

🚀 **Production Considerations**
- For better security, we would implement refresh tokens to prevent JWT expiration issues and force re-authentication periodically.
- We would also use a more sophisticated error-handling middleware.
- Redis could be made more resilient with replication and persistence settings.

📈 **Tomorrow's Focus**
**Day 4: Three.js Scene Setup + WebGL Optimization + Product Viewer**. We will shift our focus to the frontend. We'll set up a basic React application, configure a Three.js scene, and build our first interactive 3D product viewer. We'll also start applying core WebGL optimization principles.

---

# Week 1, Day 4 — Three.js Scene Setup & Product Viewer
---
🎯 **Feature Built**
Scaffolded a React application using Vite. Created a foundational 3D scene using `@react-three/fiber` and `@react-three/drei`. Built a `ProductViewer` component that fetches product data from our API and renders a 3D model.

🎬 **Animation Details**
Established the core 3D rendering pipeline. The `ProductViewer` component can now dynamically load any 3D model specified in our database. The scene includes `OrbitControls` for interactive camera movement.

💡 **Engineering Decisions**
- **Vite**: Chosen for its speed and simplicity, making frontend development efficient.
- **R3F**: Opted for this library because it integrates seamlessly with React's component model and state management, providing a familiar developer experience.
- **Dynamic Loading**: We're fetching the 3D model URL from the API, which means we can change the product model on the backend without changing the frontend code. This is a core principle of our enterprise architecture.
- **Initial Optimization**: Included `dpr` limiting and `Suspense` for a better user experience from the start.

⚡ **Performance Results**
Initial performance is good. The base scene is lightweight. The `OrbitControls` run smoothly. We'll start monitoring WebGL metrics (draw calls, frame time) on subsequent days.

✅ **Functionality Working**
The React application renders a 3D canvas. The `ProductViewer` component fetches data from the backend. The placeholder cube appears, confirming our scene is working and ready to load real assets.

🔒 **Security Additions**
Added `path` to the Express server to serve static assets, but this is an initial development setup. In production, we'll use a CDN.

🧪 **Tests**
Manually verified that the frontend can connect to the backend and that a 3D scene is rendering correctly in the browser.

📊 **Logs & Monitoring**
Vite's dev server provides real-time logs. The backend logs show a successful `GET` request to the products endpoint.

🐳 **Docker & CI Status**
Our `docker-compose` setup is stable. The frontend now runs on its own dev server, separate from the backend container.

🗂️ **Git Summary**
- Branch: `main`
- Commit: `feat: setup react frontend with three.js product viewer`

🚀 **Production Considerations**
- The dummy `.gltf` file will be replaced with properly optimized, compressed assets.
- We will need a production build process for our React app.
- Assets will be served from a CDN, not directly from our backend server.

📈 **Tomorrow's Focus**
**Day 5: Physics Integration + Particle Systems + Shader Effects**. This is where we make our animations come alive. We will add realistic physics to our 3D models and implement custom particle systems for effects like bubbles or splashes, using a physics library and custom shaders.

---

# Week 1, Day 5 — Physics & Particle Systems
---
🎯 **Feature Built**
Integrated ` @react-three/rapier` to enable realistic physics simulations. Created a custom, performant particle system using `Three.js Points` and GLSL shaders to simulate effervescence.

🎬 **Animation Details**
- **Physics**: Product models now react to gravity and can collide with other objects, providing a tangible, realistic feel.
- **Particle System**: The particles are rendered using a highly optimized shader material, creating a convincing bubble effect that animates on a per-frame basis.
- **GLSL Shaders**: We wrote custom vertex and fragment shaders for precise control over the visual effect.

💡 **Engineering Decisions**
- **Rapier**: Chosen for its WebAssembly-based, high-performance engine that doesn't block the main thread. Its `React Three Fiber` integration is excellent.
- **Instanced Rendering**: We used `Three.js Points` and `BufferGeometry` for the particles. This is a crucial optimization technique for rendering a high number of repeated objects with minimal draw calls.
- **GLTF Optimization**: Used `gltf-pipeline` to compress the 3D model with Draco, ensuring a fast initial load time for our main product asset.

⚡ **Performance Results**
The physics and particle systems run smoothly. The draw call count remains low due to the instanced nature of the particle system. The core animation loop remains within the 16.67ms frame budget.

✅ **Functionality Working**
The product model now falls and interacts with the scene. The particle system is visible and animating correctly.

🔒 **Security Additions**
No new security features added today. Focus was on 3D performance and architecture.

🧪 **Tests**
Manually tested the physics by changing the `RigidBody`'s mass and position. Verified the particle system is active and rendering correctly by checking the scene graph in the R3F DevTools.

📊 **Logs & Monitoring**
Checked browser DevTools (Performance tab) to ensure the render loop wasn't dropping frames. Confirmed that the physics simulation is not causing any noticeable lag.

🐳 **Docker & CI Status**
No changes to the Docker setup. The frontend dev server and backend containers continue to run independently.

🗂️ **Git Summary**
- Branch: `main`
- Commit: `feat: add rapier physics, custom glsl particle system, and gltf optimization`

🚀 **Production Considerations**
- For more complex scenes, we'll need to implement an **LOD (Level of Detail)** system and **frustum culling** to ensure only visible objects are rendered.
- We will integrate an **OffscreenCanvas** for physics simulation on a separate worker thread to prevent the main thread from being blocked, ensuring butter-smooth performance.

📈 **Tomorrow's Focus**
**Day 6: Performance Monitoring + WebGL Metrics + Error Handling**. We will install and configure monitoring tools to get a granular view of our application's performance. We'll set up `Sentry` for error tracking and **Core Web Vitals** to measure the user experience. This moves us from building to observing and optimizing.
