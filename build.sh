# Remove any existing docker image
docker rmi vtaxer-ui

# Build the Docker image
docker build -t vtaxer-ui .

# Run the container
# docker run -p 3000:80 vtaxer-ui
