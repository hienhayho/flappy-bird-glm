"""
Simple test script to verify the API is working.
Run this after starting the FastAPI server.
"""
import requests
import json

API_BASE_URL = "http://localhost:8000"

def test_health():
    """Test the health endpoint."""
    response = requests.get(f"{API_BASE_URL}/health")
    print(f"Health Check: {response.status_code}")
    print(f"Response: {response.json()}")
    return response.status_code == 200

def test_save_score():
    """Test saving a score."""
    test_data = {
        "username": "test_player",
        "score": 100
    }
    response = requests.post(f"{API_BASE_URL}/api/scores", json=test_data)
    print(f"\nSave Score: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2, default=str)}")
    return response.status_code == 200

def test_leaderboard():
    """Test fetching the leaderboard."""
    response = requests.get(f"{API_BASE_URL}/api/leaderboard?limit=10")
    print(f"\nLeaderboard: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2, default=str)}")
    return response.status_code == 200

if __name__ == "__main__":
    print("Testing Flappy Bird API")
    print("=" * 50)
    
    try:
        health_ok = test_health()
        save_ok = test_save_score()
        leaderboard_ok = test_leaderboard()
        
        print("\n" + "=" * 50)
        if health_ok and save_ok and leaderboard_ok:
            print("✅ All tests passed!")
        else:
            print("❌ Some tests failed!")
    except requests.exceptions.ConnectionError:
        print("❌ Could not connect to API. Is the server running?")