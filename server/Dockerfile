# File: server/Dockerfile

# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory to /app
WORKDIR /app

# Copy package.json and package-lock.json to the work directory
COPY package*.json ./

# Install app dependencies
RUN npm install

# Copy app source code to the work directory
COPY . .

# Expose the port the app runs on
EXPOSE 5000

# Define the command to run the app
CMD ["node", "server.js"]
