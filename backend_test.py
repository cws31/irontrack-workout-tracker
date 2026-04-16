#!/usr/bin/env python3

import requests
import json
import sys
from datetime import datetime, timedelta

class WorkoutTrackerAPITester:
    def __init__(self, base_url="https://gymlog-system.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.admin_token = None
        self.user_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []
        
        # Test credentials
        self.admin_creds = {"email": "admin@workouttracker.com", "password": "admin123"}
        self.user_creds = {"email": "user@workouttracker.com", "password": "user123"}
        
    def log_test(self, name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name}")
        else:
            self.failed_tests.append({"test": name, "details": details})
            print(f"❌ {name} - {details}")
    
    def make_request(self, method, endpoint, data=None, token=None, expected_status=200):
        """Make HTTP request with proper headers"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if token:
            headers['Authorization'] = f'Bearer {token}'
            
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)
            
            success = response.status_code == expected_status
            return success, response
            
        except Exception as e:
            return False, str(e)
    
    def test_auth_endpoints(self):
        """Test authentication endpoints"""
        print("\n🔐 Testing Authentication Endpoints...")
        
        # Test admin login
        success, response = self.make_request('POST', 'auth/login', self.admin_creds)
        if success and hasattr(response, 'json'):
            try:
                data = response.json()
                if data.get('success') and data.get('data', {}).get('token'):
                    self.admin_token = data['data']['token']
                    self.log_test("Admin Login", True)
                else:
                    self.log_test("Admin Login", False, "No token in response")
            except:
                self.log_test("Admin Login", False, "Invalid JSON response")
        else:
            self.log_test("Admin Login", False, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        # Test user login
        success, response = self.make_request('POST', 'auth/login', self.user_creds)
        if success and hasattr(response, 'json'):
            try:
                data = response.json()
                if data.get('success') and data.get('data', {}).get('token'):
                    self.user_token = data['data']['token']
                    self.log_test("User Login", True)
                else:
                    self.log_test("User Login", False, "No token in response")
            except:
                self.log_test("User Login", False, "Invalid JSON response")
        else:
            self.log_test("User Login", False, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        # Test registration with new user
        test_user = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": f"test{datetime.now().strftime('%H%M%S')}@test.com",
            "password": "TestPass123!"
        }
        success, response = self.make_request('POST', 'auth/register', test_user, expected_status=200)
        self.log_test("User Registration", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
    
    def test_exercise_endpoints(self):
        """Test exercise endpoints"""
        print("\n💪 Testing Exercise Endpoints...")
        
        # Test public exercises (no auth required)
        success, response = self.make_request('GET', 'exercises/public')
        if success and hasattr(response, 'json'):
            try:
                data = response.json()
                exercises = data.get('data', [])
                self.log_test("Get Public Exercises", len(exercises) > 0, f"Found {len(exercises)} exercises")
            except:
                self.log_test("Get Public Exercises", False, "Invalid JSON response")
        else:
            self.log_test("Get Public Exercises", False, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        # Test authenticated exercise endpoints
        if self.user_token:
            success, response = self.make_request('GET', 'exercises', token=self.user_token)
            self.log_test("Get All Exercises (Auth)", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
            
            success, response = self.make_request('GET', 'exercises/custom', token=self.user_token)
            self.log_test("Get Custom Exercises", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
            
            # Test create custom exercise
            custom_exercise = {
                "name": f"Test Exercise {datetime.now().strftime('%H%M%S')}",
                "description": "Test exercise description",
                "category": "STRENGTH",
                "muscleGroups": ["CHEST"],
                "equipment": "BARBELL"
            }
            success, response = self.make_request('POST', 'exercises', custom_exercise, token=self.user_token, expected_status=201)
            self.log_test("Create Custom Exercise", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
    
    def test_workout_endpoints(self):
        """Test workout endpoints"""
        print("\n🏋️ Testing Workout Endpoints...")
        
        if not self.user_token:
            print("⚠️ Skipping workout tests - no user token")
            return
        
        # Test get user workouts
        success, response = self.make_request('GET', 'workouts', token=self.user_token)
        self.log_test("Get User Workouts", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        # Test create workout
        workout_data = {
            "name": f"Test Workout {datetime.now().strftime('%H%M%S')}",
            "date": datetime.now().strftime('%Y-%m-%d'),
            "exercises": [
                {
                    "exerciseId": "test-exercise-id",
                    "sets": [
                        {"reps": 10, "weight": 100.0, "restTime": 60}
                    ]
                }
            ]
        }
        success, response = self.make_request('POST', 'workouts', workout_data, token=self.user_token, expected_status=201)
        workout_id = None
        if success and hasattr(response, 'json'):
            try:
                data = response.json()
                workout_id = data.get('data', {}).get('id')
                self.log_test("Create Workout", True, f"Created workout ID: {workout_id}")
            except:
                self.log_test("Create Workout", False, "Invalid JSON response")
        else:
            self.log_test("Create Workout", False, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        # Test delete workout if created
        if workout_id:
            success, response = self.make_request('DELETE', f'workouts/{workout_id}', token=self.user_token)
            self.log_test("Delete Workout", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
    
    def test_admin_endpoints(self):
        """Test admin endpoints"""
        print("\n👑 Testing Admin Endpoints...")
        
        if not self.admin_token:
            print("⚠️ Skipping admin tests - no admin token")
            return
        
        # Test get all users
        success, response = self.make_request('GET', 'admin/users', token=self.admin_token)
        self.log_test("Admin Get All Users", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        # Test admin exercise creation
        admin_exercise = {
            "name": f"Admin Exercise {datetime.now().strftime('%H%M%S')}",
            "description": "Admin created exercise",
            "category": "CARDIO",
            "muscleGroups": ["LEGS"],
            "equipment": "NONE"
        }
        success, response = self.make_request('POST', 'admin/exercises', admin_exercise, token=self.admin_token)
        exercise_id = None
        if success and hasattr(response, 'json'):
            try:
                data = response.json()
                exercise_id = data.get('data', {}).get('id')
                self.log_test("Admin Create Exercise", True, f"Created exercise ID: {exercise_id}")
            except:
                self.log_test("Admin Create Exercise", False, "Invalid JSON response")
        else:
            self.log_test("Admin Create Exercise", False, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        # Test admin exercise deletion if created
        if exercise_id:
            success, response = self.make_request('DELETE', f'admin/exercises/{exercise_id}', token=self.admin_token)
            self.log_test("Admin Delete Exercise", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
    
    def test_stats_endpoints(self):
        """Test statistics endpoints"""
        print("\n📊 Testing Statistics Endpoints...")
        
        if self.user_token:
            success, response = self.make_request('GET', 'stats/dashboard', token=self.user_token)
            self.log_test("Get Dashboard Stats", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
        
        if self.admin_token:
            success, response = self.make_request('GET', 'admin/stats', token=self.admin_token)
            self.log_test("Get Admin Stats", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
    
    def test_personal_records(self):
        """Test personal records endpoints"""
        print("\n🏆 Testing Personal Records Endpoints...")
        
        if self.user_token:
            success, response = self.make_request('GET', 'personal-records', token=self.user_token)
            self.log_test("Get Personal Records", success, f"Status: {response.status_code if hasattr(response, 'status_code') else response}")
    
    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Workout Tracker API Tests...")
        print(f"Testing against: {self.base_url}")
        
        self.test_auth_endpoints()
        self.test_exercise_endpoints()
        self.test_workout_endpoints()
        self.test_admin_endpoints()
        self.test_stats_endpoints()
        self.test_personal_records()
        
        # Print summary
        print(f"\n📊 Test Summary:")
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {len(self.failed_tests)}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        if self.failed_tests:
            print(f"\n❌ Failed Tests:")
            for test in self.failed_tests:
                print(f"  - {test['test']}: {test['details']}")
        
        return len(self.failed_tests) == 0

def main():
    tester = WorkoutTrackerAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())