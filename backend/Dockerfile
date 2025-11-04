# Use Node.js LTS version
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Expose port 3000
EXPOSE 3000

# Set environment variables
ENV NODE_ENV=development
ENV PORT=3000
ENV DB_HOST=host.docker.internal
ENV DB_PORT=3006
ENV DB_USER=root
ENV DB_PASSWORD=root
ENV DB_NAME=pdc
ENV JWT_SECRET=your_jwt_secret_key_here
ENV JWT_EXPIRES_IN=24h
ENV EMAIL_USER=churrasquinhoteste@gmail.com
ENV EMAIL_PASS=ninfbnvpmxewsieu
ENV FRONTEND_URL=http://localhost:4100

# Start the server directly
CMD ["npm", "start"] 