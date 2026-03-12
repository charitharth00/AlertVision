#!/usr/bin/env python3
"""
Installation verification script for AI Alert Vision
Checks if all dependencies are properly installed
"""

import sys
import subprocess
from pathlib import Path

def check_python_packages():
    """Check if required Python packages are installed"""
    print("\n🔍 Checking Python packages...")
    
    required_packages = {
        'flask': 'Flask',
        'flask_cors': 'Flask-CORS',
        'cv2': 'OpenCV',
        'mediapipe': 'MediaPipe',
        'numpy': 'NumPy',
        'scipy': 'SciPy',
    }
    
    missing = []
    for import_name, display_name in required_packages.items():
        try:
            __import__(import_name)
            print(f"  ✓ {display_name}")
        except ImportError:
            print(f"  ✗ {display_name} - MISSING")
            missing.append(display_name)
    
    return len(missing) == 0, missing

def check_nodejs():
    """Check if Node.js is installed"""
    print("\n🔍 Checking Node.js...")
    try:
        result = subprocess.run(['node', '--version'], 
                              capture_output=True, text=True)
        if result.returncode == 0:
            print(f"  ✓ Node.js {result.stdout.strip()}")
            return True
    except FileNotFoundError:
        print("  ✗ Node.js - NOT FOUND")
        return False

def check_npm():
    """Check if npm is installed"""
    print("\n🔍 Checking npm...")
    try:
        result = subprocess.run(['npm', '--version'], 
                              capture_output=True, text=True)
        if result.returncode == 0:
            print(f"  ✓ npm {result.stdout.strip()}")
            return True
    except FileNotFoundError:
        print("  ✗ npm - NOT FOUND")
        return False

def check_directories():
    """Check if all required directories exist"""
    print("\n🔍 Checking project structure...")
    
    required_dirs = [
        'backend',
        'backend/templates',
        'frontend/src',
        'frontend/src/components',
        'frontend/public'
    ]
    
    all_exist = True
    for dir_path in required_dirs:
        if Path(dir_path).exists():
            print(f"  ✓ {dir_path}")
        else:
            print(f"  ✗ {dir_path} - MISSING")
            all_exist = False
    
    return all_exist

def check_files():
    """Check if all required files exist"""
    print("\n🔍 Checking required files...")
    
    required_files = [
        'backend/app.py',
        'backend/requirements.txt',
        'backend/templates/index.html',
        'frontend/package.json',
        'frontend/src/App.js',
        'frontend/src/components/Dashboard.js',
        'README.md',
        'QUICKSTART.md',
    ]
    
    all_exist = True
    for file_path in required_files:
        if Path(file_path).exists():
            print(f"  ✓ {file_path}")
        else:
            print(f"  ✗ {file_path} - MISSING")
            all_exist = False
    
    return all_exist

def main():
    """Run all checks"""
    print("=" * 50)
    print("  AI Alert Vision - Installation Verification")
    print("=" * 50)
    
    all_good = True
    
    # Check directories
    if not check_directories():
        all_good = False
    
    # Check files
    if not check_files():
        all_good = False
    
    # Check Python packages
    python_ok, missing_packages = check_python_packages()
    if not python_ok:
        all_good = False
    
    # Check Node.js
    if not check_nodejs():
        all_good = False
    
    # Check npm
    if not check_npm():
        all_good = False
    
    # Summary
    print("\n" + "=" * 50)
    if all_good:
        print("✅ All checks passed! Ready to run.")
        print("\nNext steps:")
        print("1. cd backend")
        print("2. venv\\Scripts\\activate.bat  (Windows)")
        print("3. python app.py")
        print("\nIn another terminal:")
        print("1. cd frontend")
        print("2. npm start")
        return 0
    else:
        print("❌ Some checks failed. Please fix the issues above.")
        if missing_packages:
            print(f"\nMissing Python packages: {', '.join(missing_packages)}")
            print("Run: pip install -r backend/requirements.txt")
        return 1

if __name__ == '__main__':
    sys.exit(main())
