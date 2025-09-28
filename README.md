# Mars Word Solver - Replit Deployment

A full-stack jumble word solver with Mars-themed UI, built with Ruby on Rails API and React frontend.

## Features

- 🚀 Mars-themed design with realistic background
- ⚡ Real-time word solving as you type
- 🎯 No CTA button - instant suggestions
- 📱 Responsive design for all devices
- 🌍 Full-stack deployment on Replit

## How to Deploy on Replit

1. **Create a new Repl**
   - Go to [replit.com](https://replit.com)
   - Click "Create Repl"
   - Choose "Import from GitHub" or "Blank Repl"

2. **Upload the code**
   - Upload all files from this directory
   - Make sure the structure is:
   ```
   jumble_solver_replit/
   ├── .replit
   ├── replit.nix
   ├── start.sh
   ├── Gemfile
   ├── app/
   ├── config/
   ├── frontend/
   │   ├── src/
   │   ├── package.json
   │   └── ...
   └── ...
   ```

3. **Run the application**
   - Click the "Run" button in Replit
   - The app will automatically:
     - Install Node.js dependencies
     - Build the React frontend
     - Install Ruby gems
     - Start the Rails server

4. **Access your app**
   - Your app will be available at the Replit URL
   - Share this URL with friends!

## Local Development

```bash
# Install dependencies
cd frontend && npm install
cd .. && bundle install

# Build frontend
cd frontend && npm run build
cd .. && cp -r frontend/build/* public/

# Start server
bundle exec rails server
```

## API Endpoints

- `GET /api/v1/jumble/solve?word=cat` - Solve jumbled words
- `GET /` - Serve React frontend

## Tech Stack

- **Backend**: Ruby on Rails 8.0.3
- **Frontend**: React 18
- **Styling**: Custom CSS with Mars theme
- **Deployment**: Replit (full-stack)

Enjoy solving jumbled words from Mars! 🚀