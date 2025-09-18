#!/usr/bin/env python3
"""
Setup script for Groundwater Monitoring System
This script sets up the backend API and helps initialize the project
"""

import os
import sys
import subprocess
import json
from pathlib import Path

def print_banner():
    """Print setup banner"""
    print("=" * 60)
    print("🌊 GROUNDWATER MONITORING SYSTEM SETUP")
    print("=" * 60)
    print()

def check_python():
    """Check Python version"""
    if sys.version_info < (3, 8):
        print("❌ Error: Python 3.8 or higher is required")
        print(f"Current version: {sys.version}")
        return False
    print(f"✅ Python {sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro} found")
    return True

def setup_backend():
    """Setup Python backend environment"""
    print("\n🔧 Setting up Backend Environment...")
    
    backend_dir = Path("backend")
    backend_dir.mkdir(exist_ok=True)
    
    # Create virtual environment if it doesn't exist
    venv_path = backend_dir / "venv"
    if not venv_path.exists():
        print("📦 Creating virtual environment...")
        try:
            subprocess.run([sys.executable, "-m", "venv", str(venv_path)], check=True)
            print("✅ Virtual environment created")
        except subprocess.CalledProcessError:
            print("❌ Failed to create virtual environment")
            return False, None, None
    
    # Determine activation script path
    if os.name == 'nt':  # Windows
        activate_script = venv_path / "Scripts" / "activate.bat"
        pip_path = venv_path / "Scripts" / "pip.exe"
        python_path = venv_path / "Scripts" / "python.exe"
    else:  # Unix/Linux/MacOS
        activate_script = venv_path / "bin" / "activate"
        pip_path = venv_path / "bin" / "pip"
        python_path = venv_path / "bin" / "python"
    
    # Install requirements
    requirements_file = backend_dir / "requirements.txt"
    if requirements_file.exists():
        print("📥 Installing Python dependencies...")
        try:
            subprocess.run([str(pip_path), "install", "-r", str(requirements_file)], check=True)
            print("✅ Python dependencies installed")
        except subprocess.CalledProcessError:
            print("❌ Failed to install dependencies")
            return False, None, None
    
    return True, python_path, activate_script

def check_node():
    """Check if Node.js is installed"""
    try:
        result = subprocess.run(["node", "--version"], capture_output=True, text=True)
        if result.returncode == 0:
            print(f"✅ Node.js {result.stdout.strip()} found")
            return True
    except FileNotFoundError:
        pass
    
    print("❌ Node.js not found. Please install Node.js from https://nodejs.org/")
    return False

def setup_frontend():
    """Setup frontend dependencies"""
    print("\n🎨 Setting up Frontend Environment...")
    
    if not check_node():
        return False
    
    # Check for package.json
    package_json = Path("package.json")
    if not package_json.exists():
        print("⚠️  No package.json found. Creating basic setup...")
        create_package_json()
    
    # Install dependencies
    print("📥 Installing Node.js dependencies...")
    try:
        subprocess.run(["npm", "install"], check=True)
        print("✅ Node.js dependencies installed")
        return True
    except subprocess.CalledProcessError:
        print("❌ Failed to install Node.js dependencies")
        return False

def create_package_json():
    """Create a basic package.json with required dependencies"""
    package_data = {
        "name": "groundwater-monitoring-dashboard",
        "version": "1.0.0",
        "description": "Real-time groundwater monitoring and prediction system",
        "main": "index.js",
        "scripts": {
            "start": "react-scripts start",
            "build": "react-scripts build",
            "test": "react-scripts test",
            "eject": "react-scripts eject",
            "dev": "concurrently \"npm run start\" \"python backend/app.py\""
        },
        "dependencies": {
            "react": "^18.2.0",
            "react-dom": "^18.2.0",
            "react-scripts": "5.0.1",
            "chart.js": "^4.4.0",
            "react-chartjs-2": "^5.2.0",
            "leaflet": "^1.9.4",
            "react-leaflet": "^4.2.1",
            "framer-motion": "^10.16.4",
            "lucide-react": "^0.294.0",
            "recharts": "^2.8.0",
            "d3": "^7.8.5",
            "@visx/visx": "^3.5.0",
            "react-window": "^1.8.8",
            "react-intersection-observer": "^9.5.2",
            "react-hot-toast": "^2.4.1"
        },
        "devDependencies": {
            "concurrently": "^8.2.2",
            "web-vitals": "^3.5.0"
        },
        "browserslist": {
            "production": [
                ">0.2%",
                "not dead",
                "not op_mini all"
            ],
            "development": [
                "last 1 chrome version",
                "last 1 firefox version",
                "last 1 safari version"
            ]
        }
    }
    
    with open("package.json", "w") as f:
        json.dump(package_data, f, indent=2)
    
    print("✅ Created package.json")

def create_env_file():
    """Create .env file for configuration"""
    env_content = """# Backend Configuration
FLASK_ENV=development
FLASK_DEBUG=True
API_PORT=5000

# Frontend Configuration
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_VERSION=1.0.0
"""
    
    with open(".env", "w") as f:
        f.write(env_content)
    
    print("✅ Created .env file")

def print_usage_instructions(python_path, activate_script):
    """Print usage instructions"""
    print("\n" + "=" * 60)
    print("🎉 SETUP COMPLETE!")
    print("=" * 60)
    print("\n📋 Next Steps:")
    print("\n1. Start the Backend API:")
    if os.name == 'nt':
        print(f"   {activate_script}")
        print(f"   python backend/app.py")
    else:
        print(f"   source {activate_script}")
        print(f"   python backend/app.py")
    
    print("\n2. In a new terminal, start the Frontend:")
    print("   npm start")
    
    print("\n3. Open your browser to:")
    print("   Frontend: http://localhost:3000")
    print("   Backend API: http://localhost:5000")
    
    print("\n🔗 Available API Endpoints:")
    print("   GET  /                     - API information")
    print("   GET  /api/health           - Health check")  
    print("   POST /api/predict          - Get predictions")
    print("   GET  /api/wells            - List available wells")
    print("   GET  /api/demo             - Demo scenarios")
    print("   GET  /api/dashboard-data   - Dashboard summary")
    
    print("\n📁 Project Structure:")
    print("   backend/")
    print("   ├── app.py                 - Flask API server")
    print("   ├── requirements.txt       - Python dependencies")
    print("   └── venv/                  - Python virtual environment")
    print("   src/")
    print("   ├── components/")
    print("   │   ├── dashboard/")
    print("   │   │   ├── ApiIntegratedDashboard.jsx")
    print("   │   │   └── EnhancedDashboard.jsx")
    print("   │   ├── ui/")
    print("   │   ├── charts/")
    print("   │   └── notifications/")
    print("   └── services/")
    
    print("\n💡 Tips:")
    print("   - Use 'python setup.py' to re-run this setup")
    print("   - Backend runs on port 5000, frontend on port 3000") 
    print("   - Check backend/app.py for API documentation")
    print("   - Use ApiIntegratedDashboard.jsx for backend integration")

def main():
    """Main setup function"""
    print_banner()
    
    # Check prerequisites
    if not check_python():
        return 1
    
    # Setup backend
    backend_success, python_path, activate_script = setup_backend()
    if not backend_success:
        print("❌ Backend setup failed")
        return 1
    
    # Setup frontend
    if not setup_frontend():
        print("❌ Frontend setup failed") 
        return 1
    
    # Create environment file
    create_env_file()
    
    # Print instructions
    print_usage_instructions(python_path, activate_script)
    
    return 0

if __name__ == "__main__":
    sys.exit(main())