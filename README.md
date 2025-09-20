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