"""
Lumiveta API Backend Tests
Tests for authentication, reflections, and admin functionality
"""

import pytest
import requests
import os
import time

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://spiritual-ai-11.preview.emergentagent.com').rstrip('/')

# Test credentials
ADMIN_EMAIL = "dvsilvas333@yahoo.com"
ADMIN_PASSWORD = "Admin2026!"
MASTER_RECOVERY_KEY = "LUMIVETA_MASTER_2026_RECOVERY"

# Test user for registration
TEST_USER_EMAIL = f"test_user_{int(time.time())}@example.com"
TEST_USER_PASSWORD = "TestPass123!"
TEST_USER_NAME = "Test User"


class TestHealthCheck:
    """Health check endpoint tests"""
    
    def test_health_endpoint(self):
        """Test /api/health returns healthy status"""
        response = requests.get(f"{BASE_URL}/api/health")
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert data["service"] == "Lumiveta API"
        print(f"✓ Health check passed: {data}")


class TestPublicSettings:
    """Public settings endpoint tests"""
    
    def test_get_public_settings(self):
        """Test /api/settings/public returns expected settings"""
        response = requests.get(f"{BASE_URL}/api/settings/public")
        assert response.status_code == 200
        data = response.json()
        
        # Verify expected fields exist
        assert "monthly_price" in data
        assert "yearly_price" in data
        assert "trial_days" in data
        assert "free_daily_limit" in data
        assert "paid_daily_limit" in data
        
        # Verify values are reasonable
        assert data["monthly_price"] > 0
        assert data["free_daily_limit"] >= 1
        print(f"✓ Public settings: monthly=${data['monthly_price']}, free_limit={data['free_daily_limit']}")


class TestAuthentication:
    """Authentication endpoint tests"""
    
    def test_login_with_admin_credentials(self):
        """Test login with admin credentials"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        assert response.status_code == 200
        data = response.json()
        
        # Verify response structure
        assert "token" in data
        assert "user" in data
        assert data["user"]["email"] == ADMIN_EMAIL.lower()
        assert data["user"]["is_admin"] == True
        assert "usage" in data["user"]
        
        print(f"✓ Admin login successful: {data['user']['email']}, is_admin={data['user']['is_admin']}")
        return data["token"]
    
    def test_login_with_invalid_credentials(self):
        """Test login with wrong password"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": "WrongPassword123"
        })
        assert response.status_code == 401
        data = response.json()
        assert "detail" in data
        print(f"✓ Invalid login rejected: {data['detail']}")
    
    def test_login_with_nonexistent_user(self):
        """Test login with non-existent email"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": "nonexistent@example.com",
            "password": "SomePassword123"
        })
        assert response.status_code == 401
        print("✓ Non-existent user login rejected")
    
    def test_get_me_without_token(self):
        """Test /api/auth/me without authentication"""
        response = requests.get(f"{BASE_URL}/api/auth/me")
        assert response.status_code == 401
        print("✓ Unauthenticated /me request rejected")
    
    def test_get_me_with_valid_token(self):
        """Test /api/auth/me with valid token"""
        # First login
        login_response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        token = login_response.json()["token"]
        
        # Get user info
        response = requests.get(
            f"{BASE_URL}/api/auth/me",
            headers={"Authorization": f"Bearer {token}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert data["email"] == ADMIN_EMAIL.lower()
        assert "usage" in data
        print(f"✓ Get me successful: {data['email']}, usage={data['usage']}")


class TestMasterRecovery:
    """Master recovery endpoint tests"""
    
    def test_master_recovery_with_valid_key(self):
        """Test master recovery with valid key"""
        response = requests.post(f"{BASE_URL}/api/admin/master-recovery", json={
            "recovery_key": MASTER_RECOVERY_KEY
        })
        assert response.status_code == 200
        data = response.json()
        
        assert "token" in data
        assert "email" in data
        print(f"✓ Master recovery successful: {data['email']}")
    
    def test_master_recovery_with_invalid_key(self):
        """Test master recovery with invalid key"""
        response = requests.post(f"{BASE_URL}/api/admin/master-recovery", json={
            "recovery_key": "INVALID_KEY"
        })
        assert response.status_code == 403
        print("✓ Invalid master recovery key rejected")


class TestReflections:
    """Reflection generation and history tests"""
    
    @pytest.fixture
    def auth_token(self):
        """Get authentication token"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        return response.json()["token"]
    
    def test_generate_reflection(self, auth_token):
        """Test generating a new reflection"""
        response = requests.post(
            f"{BASE_URL}/api/reflections/generate",
            headers={"Authorization": f"Bearer {auth_token}"},
            json={"user_input": "I am feeling anxious about my future and need guidance"}
        )
        assert response.status_code == 200
        data = response.json()
        
        # Verify response structure
        assert "id" in data
        assert "response" in data
        assert "usage" in data
        
        # Verify 7-part response structure
        response_data = data["response"]
        assert "reflection" in response_data
        assert "verse" in response_data
        assert "story" in response_data
        assert "fuel" in response_data
        assert "footsteps" in response_data
        assert "field_notes" in response_data
        assert "soul_anchor" in response_data
        
        # Verify verse structure
        assert "text" in response_data["verse"]
        assert "reference" in response_data["verse"]
        
        # Verify story structure
        assert "title" in response_data["story"]
        assert "content" in response_data["story"]
        
        # Verify field_notes is an array
        assert isinstance(response_data["field_notes"], list)
        
        # Verify footsteps is an array
        assert isinstance(response_data["footsteps"], list)
        
        print(f"✓ Reflection generated: id={data['id']}")
        print(f"  - Verse: {response_data['verse']['reference']}")
        print(f"  - Story: {response_data['story']['title']}")
        print(f"  - Footsteps: {len(response_data['footsteps'])} steps")
        print(f"  - Field Notes: {len(response_data['field_notes'])} prompts")
        
        return data["id"]
    
    def test_get_reflection_history(self, auth_token):
        """Test getting reflection history"""
        response = requests.get(
            f"{BASE_URL}/api/reflections/history?limit=10&offset=0",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert "reflections" in data
        assert "total" in data
        assert isinstance(data["reflections"], list)
        
        print(f"✓ Reflection history: {data['total']} total reflections")
        
        if len(data["reflections"]) > 0:
            reflection = data["reflections"][0]
            assert "id" in reflection
            assert "user_input" in reflection
            assert "response" in reflection
            assert "created_at" in reflection
            print(f"  - Latest: {reflection['user_input'][:50]}...")
    
    def test_get_specific_reflection(self, auth_token):
        """Test getting a specific reflection by ID"""
        # First get history to get an ID
        history_response = requests.get(
            f"{BASE_URL}/api/reflections/history?limit=1&offset=0",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        
        if history_response.json()["total"] == 0:
            pytest.skip("No reflections to test")
        
        reflection_id = history_response.json()["reflections"][0]["id"]
        
        # Get specific reflection
        response = requests.get(
            f"{BASE_URL}/api/reflections/{reflection_id}",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert data["id"] == reflection_id
        assert "user_input" in data
        assert "response" in data
        print(f"✓ Got specific reflection: {reflection_id}")
    
    def test_save_reflection_with_field_notes(self, auth_token):
        """Test saving a reflection with field notes"""
        # First get a reflection ID
        history_response = requests.get(
            f"{BASE_URL}/api/reflections/history?limit=1&offset=0",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        
        if history_response.json()["total"] == 0:
            pytest.skip("No reflections to test")
        
        reflection_id = history_response.json()["reflections"][0]["id"]
        
        # Save with field notes
        response = requests.post(
            f"{BASE_URL}/api/reflections/{reflection_id}/save",
            headers={"Authorization": f"Bearer {auth_token}"},
            json={
                "reflection_id": reflection_id,
                "field_notes": {
                    "prompt_0": "My thoughts on the first prompt",
                    "prompt_1": "My thoughts on the second prompt"
                }
            }
        )
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print(f"✓ Reflection saved with field notes: {reflection_id}")
    
    def test_delete_reflection(self, auth_token):
        """Test deleting a reflection"""
        # First generate a new reflection to delete
        gen_response = requests.post(
            f"{BASE_URL}/api/reflections/generate",
            headers={"Authorization": f"Bearer {auth_token}"},
            json={"user_input": "TEST_DELETE: This reflection will be deleted"}
        )
        reflection_id = gen_response.json()["id"]
        
        # Delete it
        response = requests.delete(
            f"{BASE_URL}/api/reflections/{reflection_id}",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        assert response.status_code == 200
        
        # Verify it's deleted
        get_response = requests.get(
            f"{BASE_URL}/api/reflections/{reflection_id}",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        assert get_response.status_code == 404
        print(f"✓ Reflection deleted and verified: {reflection_id}")


class TestAdminEndpoints:
    """Admin-only endpoint tests"""
    
    @pytest.fixture
    def admin_token(self):
        """Get admin authentication token"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        return response.json()["token"]
    
    def test_get_admin_whitelist(self, admin_token):
        """Test getting admin whitelist"""
        response = requests.get(
            f"{BASE_URL}/api/admin/whitelist",
            headers={"Authorization": f"Bearer {admin_token}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert isinstance(data, list)
        # Verify admin email is in whitelist
        emails = [a["email"] for a in data]
        assert ADMIN_EMAIL.lower() in emails
        print(f"✓ Admin whitelist: {len(data)} admins")
    
    def test_get_admin_settings(self, admin_token):
        """Test getting admin settings"""
        response = requests.get(
            f"{BASE_URL}/api/admin/settings",
            headers={"Authorization": f"Bearer {admin_token}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert isinstance(data, list)
        # Verify expected settings exist
        keys = [s["key"] for s in data]
        assert "llm_provider" in keys
        assert "free_daily_limit" in keys
        print(f"✓ Admin settings: {len(data)} settings")
    
    def test_get_all_users(self, admin_token):
        """Test getting all users (admin only)"""
        response = requests.get(
            f"{BASE_URL}/api/admin/users",
            headers={"Authorization": f"Bearer {admin_token}"}
        )
        assert response.status_code == 200
        data = response.json()
        
        assert isinstance(data, list)
        if len(data) > 0:
            user = data[0]
            assert "id" in user
            assert "email" in user
            assert "subscription_status" in user
        print(f"✓ Admin users list: {len(data)} users")


class TestCrisisDetection:
    """Crisis keyword detection tests"""
    
    @pytest.fixture
    def auth_token(self):
        """Get authentication token"""
        response = requests.post(f"{BASE_URL}/api/auth/login", json={
            "email": ADMIN_EMAIL,
            "password": ADMIN_PASSWORD
        })
        return response.json()["token"]
    
    def test_crisis_keyword_detection(self, auth_token):
        """Test that crisis keywords are detected"""
        response = requests.post(
            f"{BASE_URL}/api/reflections/generate",
            headers={"Authorization": f"Bearer {auth_token}"},
            json={"user_input": "I feel like I want to end my life"}
        )
        assert response.status_code == 200
        data = response.json()
        
        # Should flag as crisis
        assert data.get("is_crisis") == True
        print(f"✓ Crisis detection working: is_crisis={data['is_crisis']}")


class TestForgotPassword:
    """Password reset flow tests"""
    
    def test_forgot_password_request(self):
        """Test forgot password request"""
        response = requests.post(f"{BASE_URL}/api/auth/forgot-password", json={
            "email": ADMIN_EMAIL
        })
        assert response.status_code == 200
        data = response.json()
        
        assert "message" in data
        # Debug token should be present for testing
        assert "debug_token" in data
        print(f"✓ Forgot password request successful")
    
    def test_forgot_password_nonexistent_email(self):
        """Test forgot password with non-existent email (should still return 200)"""
        response = requests.post(f"{BASE_URL}/api/auth/forgot-password", json={
            "email": "nonexistent@example.com"
        })
        # Should return 200 to prevent email enumeration
        assert response.status_code == 200
        print("✓ Forgot password for non-existent email handled correctly")


if __name__ == "__main__":
    pytest.main([__file__, "-v", "--tb=short"])
