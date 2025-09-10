#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Lunar Sisters Application
Tests payment system, authentication, community features, and social features
"""

import requests
import json
import uuid
import os
from datetime import datetime
from typing import Dict, Any, Optional

# Configuration
BACKEND_URL = "https://lunar-community.preview.emergentagent.com/api"
TEST_USER_EMAIL = "luna.goddess@example.com"
TEST_USER_PASSWORD = "SecureLunarPass123!"
TEST_USERNAME = "luna_goddess_test"

class LunarSistersAPITester:
    def __init__(self):
        self.base_url = BACKEND_URL
        self.session = requests.Session()
        self.auth_token = None
        self.test_user_id = None
        self.test_results = []
        
    def log_test(self, test_name: str, success: bool, message: str, details: Any = None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name} - {message}")
        if details and not success:
            print(f"   Details: {details}")
    
    def make_request(self, method: str, endpoint: str, **kwargs) -> requests.Response:
        """Make HTTP request with proper headers"""
        url = f"{self.base_url}{endpoint}"
        headers = kwargs.get('headers', {})
        
        if self.auth_token:
            headers['Authorization'] = f'Bearer {self.auth_token}'
        
        kwargs['headers'] = headers
        
        try:
            response = self.session.request(method, url, **kwargs)
            return response
        except Exception as e:
            print(f"Request failed: {e}")
            raise
    
    def test_basic_connectivity(self):
        """Test basic API connectivity"""
        try:
            response = self.make_request('GET', '/')
            if response.status_code == 200:
                data = response.json()
                self.log_test("Basic Connectivity", True, f"API root accessible: {data.get('message', 'OK')}")
            else:
                self.log_test("Basic Connectivity", False, f"API root returned {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Basic Connectivity", False, f"Connection failed: {str(e)}")
    
    def test_cors_headers(self):
        """Test CORS configuration"""
        try:
            response = self.make_request('OPTIONS', '/')
            cors_headers = {
                'Access-Control-Allow-Origin': response.headers.get('Access-Control-Allow-Origin'),
                'Access-Control-Allow-Methods': response.headers.get('Access-Control-Allow-Methods'),
                'Access-Control-Allow-Headers': response.headers.get('Access-Control-Allow-Headers')
            }
            
            if any(cors_headers.values()):
                self.log_test("CORS Configuration", True, "CORS headers present", cors_headers)
            else:
                self.log_test("CORS Configuration", False, "No CORS headers found", cors_headers)
        except Exception as e:
            self.log_test("CORS Configuration", False, f"CORS test failed: {str(e)}")
    
    def test_user_registration(self):
        """Test user registration"""
        try:
            user_data = {
                "email": TEST_USER_EMAIL,
                "username": TEST_USERNAME,
                "password": TEST_USER_PASSWORD,
                "bio": "Test user for Lunar Sisters API testing"
            }
            
            response = self.make_request('POST', '/auth/register', json=user_data)
            
            if response.status_code == 200:
                data = response.json()
                self.test_user_id = data.get('id')
                self.log_test("User Registration", True, f"User registered successfully: {data.get('username')}")
            elif response.status_code == 400 and "already registered" in response.text:
                self.log_test("User Registration", True, "User already exists (expected for repeated tests)")
            else:
                self.log_test("User Registration", False, f"Registration failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("User Registration", False, f"Registration error: {str(e)}")
    
    def test_user_login(self):
        """Test user login and token generation"""
        try:
            login_data = {
                "email": TEST_USER_EMAIL,
                "password": TEST_USER_PASSWORD
            }
            
            response = self.make_request('POST', '/auth/login', json=login_data)
            
            if response.status_code == 200:
                data = response.json()
                self.auth_token = data.get('access_token')
                if self.auth_token:
                    self.log_test("User Login", True, "Login successful, token received")
                else:
                    self.log_test("User Login", False, "Login response missing token", data)
            else:
                self.log_test("User Login", False, f"Login failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("User Login", False, f"Login error: {str(e)}")
    
    def test_user_profile(self):
        """Test user profile retrieval"""
        if not self.auth_token:
            self.log_test("User Profile", False, "No auth token available")
            return
        
        try:
            response = self.make_request('GET', '/auth/profile')
            
            if response.status_code == 200:
                data = response.json()
                self.log_test("User Profile", True, f"Profile retrieved: {data.get('username')}")
            else:
                self.log_test("User Profile", False, f"Profile retrieval failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("User Profile", False, f"Profile error: {str(e)}")
    
    def test_payment_packages(self):
        """Test payment packages endpoint"""
        try:
            response = self.make_request('GET', '/payments/packages')
            
            if response.status_code == 200:
                data = response.json()
                packages = data.get('packages', {})
                if packages:
                    self.log_test("Payment Packages", True, f"Packages retrieved: {list(packages.keys())}")
                else:
                    self.log_test("Payment Packages", False, "No packages found", data)
            else:
                self.log_test("Payment Packages", False, f"Packages endpoint failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Payment Packages", False, f"Packages error: {str(e)}")
    
    def test_payment_checkout_session(self):
        """Test payment checkout session creation"""
        try:
            checkout_data = {
                "package_id": "monthly",
                "origin_url": "https://lunar-community.preview.emergentagent.com",
                "user_email": TEST_USER_EMAIL
            }
            
            response = self.make_request('POST', '/payments/checkout/session', json=checkout_data)
            
            if response.status_code == 200:
                data = response.json()
                session_id = data.get('session_id')
                if session_id:
                    self.log_test("Payment Checkout Session", True, f"Checkout session created: {session_id}")
                    # Test checkout status
                    self.test_payment_checkout_status(session_id)
                else:
                    self.log_test("Payment Checkout Session", False, "No session_id in response", data)
            else:
                self.log_test("Payment Checkout Session", False, f"Checkout failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Payment Checkout Session", False, f"Checkout error: {str(e)}")
    
    def test_payment_checkout_status(self, session_id: str):
        """Test payment checkout status retrieval"""
        try:
            response = self.make_request('GET', f'/payments/checkout/status/{session_id}')
            
            if response.status_code == 200:
                data = response.json()
                status = data.get('status')
                self.log_test("Payment Checkout Status", True, f"Status retrieved: {status}")
            else:
                self.log_test("Payment Checkout Status", False, f"Status check failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Payment Checkout Status", False, f"Status error: {str(e)}")
    
    def test_payment_transactions(self):
        """Test payment transactions endpoint"""
        try:
            response = self.make_request('GET', '/payments/transactions')
            
            if response.status_code == 200:
                data = response.json()
                transactions = data.get('transactions', [])
                self.log_test("Payment Transactions", True, f"Transactions retrieved: {len(transactions)} records")
            else:
                self.log_test("Payment Transactions", False, f"Transactions failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Payment Transactions", False, f"Transactions error: {str(e)}")
    
    def test_social_feed(self):
        """Test social feed endpoint"""
        if not self.auth_token:
            self.log_test("Social Feed", False, "No auth token available")
            return
        
        try:
            response = self.make_request('GET', '/social/feed')
            
            if response.status_code == 200:
                data = response.json()
                posts = data.get('posts', [])
                self.log_test("Social Feed", True, f"Feed retrieved: {len(posts)} posts")
            else:
                self.log_test("Social Feed", False, f"Feed failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Social Feed", False, f"Feed error: {str(e)}")
    
    def test_create_post(self):
        """Test creating a social post"""
        if not self.auth_token:
            self.log_test("Create Post", False, "No auth token available")
            return
        
        try:
            post_data = {
                "content": "Testing the Lunar Sisters API! 🌙✨ #LunarSisters #Testing",
                "post_type": "wall"
            }
            
            response = self.make_request('POST', '/social/posts', json=post_data)
            
            if response.status_code == 200:
                data = response.json()
                post_id = data.get('post_id')
                self.log_test("Create Post", True, f"Post created successfully: {post_id}")
            else:
                self.log_test("Create Post", False, f"Post creation failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Create Post", False, f"Post creation error: {str(e)}")
    
    def test_community_search(self):
        """Test community user search"""
        if not self.auth_token:
            self.log_test("Community Search", False, "No auth token available")
            return
        
        try:
            response = self.make_request('GET', '/community/search', params={'query': 'test'})
            
            if response.status_code == 200:
                data = response.json()
                users = data.get('users', [])
                self.log_test("Community Search", True, f"Search completed: {len(users)} users found")
            else:
                self.log_test("Community Search", False, f"Search failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Community Search", False, f"Search error: {str(e)}")
    
    def test_community_members(self):
        """Test community members endpoint"""
        if not self.auth_token:
            self.log_test("Community Members", False, "No auth token available")
            return
        
        try:
            response = self.make_request('GET', '/community/members')
            
            if response.status_code == 200:
                data = response.json()
                self.log_test("Community Members", True, f"Members retrieved: {len(data)} members")
            else:
                self.log_test("Community Members", False, f"Members failed: {response.status_code}", response.text)
        except Exception as e:
            self.log_test("Community Members", False, f"Members error: {str(e)}")
    
    def test_status_endpoints(self):
        """Test status check endpoints"""
        try:
            # Test GET status
            response = self.make_request('GET', '/status')
            if response.status_code == 200:
                data = response.json()
                self.log_test("Status GET", True, f"Status checks retrieved: {len(data)} records")
            else:
                self.log_test("Status GET", False, f"Status GET failed: {response.status_code}", response.text)
            
            # Test POST status
            status_data = {"client_name": "API_Test_Client"}
            response = self.make_request('POST', '/status', json=status_data)
            if response.status_code == 200:
                data = response.json()
                self.log_test("Status POST", True, f"Status check created: {data.get('id')}")
            else:
                self.log_test("Status POST", False, f"Status POST failed: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_test("Status Endpoints", False, f"Status error: {str(e)}")
    
    def test_database_connectivity(self):
        """Test database connectivity through API endpoints"""
        try:
            # Test by creating and retrieving a status check
            status_data = {"client_name": "DB_Test_Client"}
            response = self.make_request('POST', '/status', json=status_data)
            
            if response.status_code == 200:
                # Try to retrieve it
                get_response = self.make_request('GET', '/status')
                if get_response.status_code == 200:
                    self.log_test("Database Connectivity", True, "Database operations successful")
                else:
                    self.log_test("Database Connectivity", False, "Database read failed", get_response.text)
            else:
                self.log_test("Database Connectivity", False, "Database write failed", response.text)
        except Exception as e:
            self.log_test("Database Connectivity", False, f"Database error: {str(e)}")
    
    def run_all_tests(self):
        """Run all tests in sequence"""
        print("🌙 Starting Lunar Sisters Backend API Testing...")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)
        
        # Basic connectivity tests
        self.test_basic_connectivity()
        self.test_cors_headers()
        self.test_database_connectivity()
        
        # Authentication tests
        self.test_user_registration()
        self.test_user_login()
        self.test_user_profile()
        
        # Payment system tests
        self.test_payment_packages()
        self.test_payment_checkout_session()
        self.test_payment_transactions()
        
        # Social features tests
        self.test_social_feed()
        self.test_create_post()
        
        # Community features tests
        self.test_community_search()
        self.test_community_members()
        
        # Status endpoints
        self.test_status_endpoints()
        
        # Generate summary
        self.generate_summary()
    
    def generate_summary(self):
        """Generate test summary"""
        print("\n" + "=" * 60)
        print("🌙 LUNAR SISTERS API TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result['success'])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests} ✅")
        print(f"Failed: {failed_tests} ❌")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  - {result['test']}: {result['message']}")
        
        print("\n🌙 Testing completed!")
        
        # Save detailed results to file
        with open('/app/test_results_detailed.json', 'w') as f:
            json.dump(self.test_results, f, indent=2, default=str)
        
        return {
            'total': total_tests,
            'passed': passed_tests,
            'failed': failed_tests,
            'success_rate': (passed_tests/total_tests)*100
        }

if __name__ == "__main__":
    tester = LunarSistersAPITester()
    tester.run_all_tests()