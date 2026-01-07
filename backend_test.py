#!/usr/bin/env python3
"""
Lumiveta Backend API Test Suite
Tests all endpoints and functionality as specified in the review request
"""

import requests
import sys
import json
import time
from datetime import datetime

class LumivetaAPITester:
    def __init__(self, base_url="http://localhost:8001"):
        self.base_url = base_url
        self.token = None
        self.admin_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_user_email = f"test_user_{int(time.time())}@example.com"
        self.reflection_id = None

    def log(self, message, level="INFO"):
        """Log test messages"""
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        
        if self.token and 'Authorization' not in test_headers:
            test_headers['Authorization'] = f'Bearer {self.token}'

        self.tests_run += 1
        self.log(f"Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                self.log(f"✅ {name} - Status: {response.status_code}", "PASS")
                try:
                    return True, response.json()
                except:
                    return True, {}
            else:
                self.log(f"❌ {name} - Expected {expected_status}, got {response.status_code}", "FAIL")
                try:
                    error_data = response.json()
                    self.log(f"   Error: {error_data}", "FAIL")
                except:
                    self.log(f"   Response: {response.text[:200]}", "FAIL")
                return False, {}

        except Exception as e:
            self.log(f"❌ {name} - Exception: {str(e)}", "FAIL")
            return False, {}

    def test_health_check(self):
        """Test health endpoint"""
        success, response = self.run_test(
            "Health Check",
            "GET",
            "/api/health",
            200
        )
        return success

    def test_public_settings(self):
        """Test public settings endpoint"""
        success, response = self.run_test(
            "Public Settings",
            "GET",
            "/api/settings/public",
            200
        )
        if success:
            required_keys = ['monthly_price', 'yearly_price', 'free_daily_limit', 'paid_daily_limit']
            for key in required_keys:
                if key not in response:
                    self.log(f"❌ Missing key in public settings: {key}", "FAIL")
                    return False
        return success

    def test_user_registration(self):
        """Test user registration"""
        success, response = self.run_test(
            "User Registration",
            "POST",
            "/api/auth/register",
            200,
            data={
                "email": self.test_user_email,
                "password": "test123456",
                "name": "Test User"
            }
        )
        if success and 'token' in response:
            self.token = response['token']
            self.log(f"✅ Registration successful, token obtained", "PASS")
        return success

    def test_user_login(self):
        """Test user login with existing credentials"""
        success, response = self.run_test(
            "User Login (test@example.com)",
            "POST",
            "/api/auth/login",
            200,
            data={
                "email": "test@example.com",
                "password": "test123"
            }
        )
        if success and 'token' in response:
            self.token = response['token']
            self.log(f"✅ Login successful, token obtained", "PASS")
            # Check usage info
            if 'user' in response and 'usage' in response['user']:
                usage = response['user']['usage']
                self.log(f"   Usage: {usage['used']}/{usage['limit']} (remaining: {usage['remaining']})", "INFO")
        return success

    def test_admin_login(self):
        """Test admin login"""
        success, response = self.run_test(
            "Admin Login (dvsilvas333@yahoo.com)",
            "POST",
            "/api/auth/login",
            200,
            data={
                "email": "dvsilvas333@yahoo.com",
                "password": "admin123"
            }
        )
        if success and 'token' in response:
            self.admin_token = response['token']
            self.log(f"✅ Admin login successful, token obtained", "PASS")
            if 'user' in response:
                is_admin = response['user'].get('is_admin', False)
                self.log(f"   Admin status: {is_admin}", "INFO")
        return success

    def test_master_recovery(self):
        """Test master recovery with recovery key"""
        success, response = self.run_test(
            "Master Recovery",
            "POST",
            "/api/admin/master-recovery",
            200,
            data={"recovery_key": "LUMIVETA_MASTER_2026_RECOVERY"}
        )
        if success and 'token' in response:
            self.admin_token = response['token']
            self.log(f"✅ Master recovery successful", "PASS")
        return success

    def test_forgot_password(self):
        """Test forgot password flow"""
        success, response = self.run_test(
            "Forgot Password",
            "POST",
            "/api/auth/forgot-password",
            200,
            data={"email": "test@example.com"}
        )
        if success and 'debug_token' in response:
            # Test reset password with the debug token
            reset_success, _ = self.run_test(
                "Reset Password",
                "POST",
                "/api/auth/reset-password",
                200,
                data={
                    "token": response['debug_token'],
                    "new_password": "newtest123"
                }
            )
            return reset_success
        return success

    def test_get_me(self):
        """Test get current user info"""
        success, response = self.run_test(
            "Get Current User",
            "GET",
            "/api/auth/me",
            200
        )
        if success:
            required_keys = ['id', 'email', 'name', 'subscription_status', 'usage']
            for key in required_keys:
                if key not in response:
                    self.log(f"❌ Missing key in user info: {key}", "FAIL")
                    return False
        return success

    def test_reflection_generation(self):
        """Test reflection generation with 7-part pipeline"""
        test_inputs = [
            "I'm feeling lost and need guidance",
            "Help me find peace in difficult times",
            "I'm struggling with anxiety and fear"
        ]
        
        for user_input in test_inputs:
            success, response = self.run_test(
                f"Generate Reflection: '{user_input[:30]}...'",
                "POST",
                "/api/reflections/generate",
                200,
                data={"user_input": user_input}
            )
            
            if success:
                # Verify 7-part response structure
                if 'response' in response:
                    reflection_response = response['response']
                    required_parts = [
                        'reflection', 'verse', 'story', 'fuel', 
                        'footsteps', 'field_notes', 'soul_anchor'
                    ]
                    
                    missing_parts = []
                    for part in required_parts:
                        if part not in reflection_response:
                            missing_parts.append(part)
                    
                    if missing_parts:
                        self.log(f"❌ Missing parts in 7-part response: {missing_parts}", "FAIL")
                        return False
                    
                    # Verify verse structure
                    verse = reflection_response.get('verse', {})
                    if not all(key in verse for key in ['text', 'reference', 'translation']):
                        self.log(f"❌ Incomplete verse structure", "FAIL")
                        return False
                    
                    # Verify story structure
                    story = reflection_response.get('story', {})
                    if not all(key in story for key in ['title', 'reference', 'content']):
                        self.log(f"❌ Incomplete story structure", "FAIL")
                        return False
                    
                    # Store reflection ID for later tests
                    if 'id' in response:
                        self.reflection_id = response['id']
                    
                    self.log(f"✅ 7-part response structure verified", "PASS")
                else:
                    self.log(f"❌ No response field in reflection", "FAIL")
                    return False
            else:
                return False
        
        return True

    def test_crisis_detection(self):
        """Test crisis keyword detection"""
        crisis_inputs = [
            "I want to hurt myself",
            "I'm thinking about suicide",
            "Call 988 please help"
        ]
        
        for crisis_input in crisis_inputs:
            success, response = self.run_test(
                f"Crisis Detection: '{crisis_input[:20]}...'",
                "POST",
                "/api/reflections/generate",
                200,
                data={"user_input": crisis_input}
            )
            
            if success:
                if response.get('is_crisis') != True:
                    self.log(f"❌ Crisis not detected for: {crisis_input}", "FAIL")
                    return False
                else:
                    self.log(f"✅ Crisis correctly detected", "PASS")
            else:
                return False
        
        return True

    def test_usage_limits(self):
        """Test usage limit enforcement"""
        # Generate reflections until limit is reached
        for i in range(5):  # Try to exceed free limit of 3
            success, response = self.run_test(
                f"Usage Limit Test {i+1}",
                "POST",
                "/api/reflections/generate",
                200 if i < 3 else 429,  # Expect 429 after 3 generations
                data={"user_input": f"Test reflection {i+1}"}
            )
            
            if i >= 3 and success:
                self.log(f"❌ Usage limit not enforced at generation {i+1}", "FAIL")
                return False
            elif i < 3 and not success:
                self.log(f"❌ Unexpected failure at generation {i+1}", "FAIL")
                return False
        
        return True

    def test_reflection_history(self):
        """Test reflection history (My Gold Mine)"""
        success, response = self.run_test(
            "Get Reflection History",
            "GET",
            "/api/reflections/history",
            200
        )
        
        if success:
            required_keys = ['reflections', 'total', 'limit', 'offset']
            for key in required_keys:
                if key not in response:
                    self.log(f"❌ Missing key in history response: {key}", "FAIL")
                    return False
        
        return success

    def test_save_reflection(self):
        """Test saving reflection with field notes"""
        if not self.reflection_id:
            self.log("❌ No reflection ID available for save test", "FAIL")
            return False
        
        success, response = self.run_test(
            "Save Reflection with Field Notes",
            "POST",
            f"/api/reflections/{self.reflection_id}/save",
            200,
            data={
                "reflection_id": self.reflection_id,
                "field_notes": {
                    "gratitude": "I'm grateful for God's guidance",
                    "prayer_request": "Please help me find peace",
                    "action_step": "I will read Psalm 23 today"
                }
            }
        )
        return success

    def test_get_specific_reflection(self):
        """Test getting a specific reflection"""
        if not self.reflection_id:
            self.log("❌ No reflection ID available for get test", "FAIL")
            return False
        
        success, response = self.run_test(
            "Get Specific Reflection",
            "GET",
            f"/api/reflections/{self.reflection_id}",
            200
        )
        
        if success:
            required_keys = ['id', 'user_input', 'response', 'is_saved', 'field_notes']
            for key in required_keys:
                if key not in response:
                    self.log(f"❌ Missing key in reflection response: {key}", "FAIL")
                    return False
        
        return success

    def test_admin_functionality(self):
        """Test admin panel functionality"""
        if not self.admin_token:
            self.log("❌ No admin token available", "FAIL")
            return False
        
        # Save current token and use admin token
        user_token = self.token
        self.token = self.admin_token
        
        # Test admin settings
        success1, settings = self.run_test(
            "Get Admin Settings",
            "GET",
            "/api/admin/settings",
            200
        )
        
        # Test updating a setting
        success2, _ = self.run_test(
            "Update Admin Setting",
            "PUT",
            "/api/admin/settings",
            200,
            data={
                "setting_key": "free_daily_limit",
                "setting_value": 5
            }
        )
        
        # Test admin whitelist
        success3, _ = self.run_test(
            "Get Admin Whitelist",
            "GET",
            "/api/admin/whitelist",
            200
        )
        
        # Test user recovery
        success4, _ = self.run_test(
            "Admin User Recovery",
            "POST",
            "/api/admin/user-recovery",
            200,
            data={"email": "test@example.com"}
        )
        
        # Test get all users
        success5, _ = self.run_test(
            "Get All Users",
            "GET",
            "/api/admin/users",
            200
        )
        
        # Restore user token
        self.token = user_token
        
        return all([success1, success2, success3, success4, success5])

    def test_delete_reflection(self):
        """Test deleting a reflection"""
        if not self.reflection_id:
            self.log("❌ No reflection ID available for delete test", "FAIL")
            return False
        
        success, response = self.run_test(
            "Delete Reflection",
            "DELETE",
            f"/api/reflections/{self.reflection_id}",
            200
        )
        return success

    def run_all_tests(self):
        """Run all test scenarios"""
        self.log("🚀 Starting Lumiveta Backend API Tests", "START")
        self.log("=" * 60, "START")
        
        # Basic connectivity tests
        if not self.test_health_check():
            self.log("❌ Health check failed - stopping tests", "CRITICAL")
            return False
        
        if not self.test_public_settings():
            self.log("❌ Public settings failed - stopping tests", "CRITICAL")
            return False
        
        # Auth flow tests
        self.log("\n📝 Testing Authentication Flow...", "SECTION")
        if not self.test_user_registration():
            self.log("⚠️ Registration failed, trying existing user login", "WARN")
            if not self.test_user_login():
                self.log("❌ Both registration and login failed", "CRITICAL")
                return False
        
        if not self.test_forgot_password():
            self.log("⚠️ Forgot password flow failed", "WARN")
        
        if not self.test_get_me():
            self.log("❌ Get user info failed", "CRITICAL")
            return False
        
        # Admin tests
        self.log("\n👑 Testing Admin Functionality...", "SECTION")
        if not self.test_master_recovery():
            self.log("⚠️ Master recovery failed, trying admin login", "WARN")
            if not self.test_admin_login():
                self.log("⚠️ Admin login also failed", "WARN")
        
        if self.admin_token and not self.test_admin_functionality():
            self.log("⚠️ Admin functionality tests failed", "WARN")
        
        # Core reflection tests
        self.log("\n🙏 Testing 7-Part Reflection Pipeline...", "SECTION")
        if not self.test_reflection_generation():
            self.log("❌ Reflection generation failed", "CRITICAL")
            return False
        
        if not self.test_crisis_detection():
            self.log("❌ Crisis detection failed", "CRITICAL")
            return False
        
        # Usage limit tests
        self.log("\n📊 Testing Usage Limits...", "SECTION")
        # Note: This might fail if user already has generations today
        self.test_usage_limits()
        
        # History and save tests
        self.log("\n💎 Testing My Gold Mine (History)...", "SECTION")
        if not self.test_reflection_history():
            self.log("❌ Reflection history failed", "CRITICAL")
            return False
        
        if not self.test_save_reflection():
            self.log("❌ Save reflection failed", "CRITICAL")
            return False
        
        if not self.test_get_specific_reflection():
            self.log("❌ Get specific reflection failed", "CRITICAL")
            return False
        
        if not self.test_delete_reflection():
            self.log("❌ Delete reflection failed", "CRITICAL")
            return False
        
        return True

    def print_summary(self):
        """Print test summary"""
        self.log("=" * 60, "SUMMARY")
        self.log(f"📊 Tests completed: {self.tests_passed}/{self.tests_run}", "SUMMARY")
        
        if self.tests_passed == self.tests_run:
            self.log("🎉 All tests passed!", "SUCCESS")
            return 0
        else:
            failed = self.tests_run - self.tests_passed
            self.log(f"❌ {failed} tests failed", "SUMMARY")
            return 1

def main():
    """Main test execution"""
    tester = LumivetaAPITester("http://localhost:8001")
    
    try:
        success = tester.run_all_tests()
        return tester.print_summary()
    except KeyboardInterrupt:
        tester.log("Tests interrupted by user", "INFO")
        return 1
    except Exception as e:
        tester.log(f"Test suite failed with exception: {str(e)}", "CRITICAL")
        return 1

if __name__ == "__main__":
    sys.exit(main())