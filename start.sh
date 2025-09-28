#!/bin/bash

# Install frontend dependencies and build
cd frontend
npm install
npm run build

# Copy built frontend to Rails public directory
cd ..
cp -r frontend/build/* public/

# Install Rails dependencies
bundle install

# Start Rails server
bundle exec rails server -p 3000 -b 0.0.0.0
