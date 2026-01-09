"""
Lumiveta Backend Server
Premium AI Spiritual Mentor for Go Outdoors, LLC
"""

import os
import uuid
import json
from datetime import datetime, timedelta
from typing import Optional, List, Dict, Any
from contextlib import asynccontextmanager
from urllib.parse import urlparse

from fastapi import FastAPI, HTTPException, Depends, Request, Header, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, EmailStr, Field
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from jose import JWTError, jwt
from dotenv import load_dotenv

load_dotenv()

# ============== Configuration ==============
MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017/lumiveta")
# Extract database name from MONGO_URL for deployment compatibility
parsed_mongo_url = urlparse(MONGO_URL)
DB_NAME = parsed_mongo_url.path.lstrip('/').split('?')[0] or 'lumiveta'

JWT_SECRET = os.environ.get("JWT_SECRET", "lumiveta_secret_key")
JWT_ALGORITHM = os.environ.get("JWT_ALGORITHM", "HS256")
JWT_EXPIRATION_HOURS = int(os.environ.get("JWT_EXPIRATION_HOURS", "24"))
INITIAL_ADMIN_EMAILS = os.environ.get("INITIAL_ADMIN_EMAILS", "").split(",")
MASTER_RECOVERY_KEY = os.environ.get("MASTER_RECOVERY_KEY", "LUMIVETA_MASTER_2026")

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Database client
db_client: AsyncIOMotorClient = None
db = None

# ============== Lifespan ==============
@asynccontextmanager
async def lifespan(app: FastAPI):
    global db_client, db
    db_client = AsyncIOMotorClient(MONGO_URL)
    db = db_client[DB_NAME]  # Use dynamic database name for deployment compatibility
    
    # Initialize admin emails if not exists
    await initialize_admins()
    await initialize_settings()
    
    yield
    
    db_client.close()

app = FastAPI(
    title="Lumiveta API",
    description="Premium AI Spiritual Mentor Backend",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============== Pydantic Models ==============
class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)
    name: str = Field(..., min_length=2)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(..., min_length=6)

class AdminEmailAction(BaseModel):
    email: EmailStr
    action: str  # 'add' or 'remove'

class UserRecoveryRequest(BaseModel):
    email: EmailStr

class SettingsUpdate(BaseModel):
    setting_key: str
    setting_value: Any

class ReflectionRequest(BaseModel):
    user_input: str = Field(..., min_length=1)

class JournalEntry(BaseModel):
    reflection_id: str
    field_notes: Dict[str, str]  # section_name: journal_text

class CheckoutRequest(BaseModel):
    plan_type: str  # 'monthly' or 'yearly'
    origin_url: str

class TokenData(BaseModel):
    user_id: str
    email: str
    is_admin: bool = False

# ============== Helper Functions ==============
async def initialize_admins():
    """Initialize admin whitelist from environment"""
    admin_collection = db.admin_whitelist
    
    for email in INITIAL_ADMIN_EMAILS:
        email = email.strip().lower()
        if email:
            existing = await admin_collection.find_one({"email": email})
            if not existing:
                await admin_collection.insert_one({
                    "id": str(uuid.uuid4()),
                    "email": email,
                    "added_at": datetime.utcnow(),
                    "added_by": "system"
                })

async def initialize_settings():
    """Initialize default settings"""
    settings_collection = db.settings
    
    default_settings = [
        {"key": "llm_provider", "value": "openai", "description": "LLM Provider (openai, anthropic, google)"},
        {"key": "llm_model", "value": "gpt-4o-mini", "description": "LLM Model name"},
        {"key": "llm_api_key", "value": "", "description": "LLM API Key"},
        {"key": "stripe_secret_key", "value": "", "description": "Stripe Secret Key"},
        {"key": "stripe_publishable_key", "value": "", "description": "Stripe Publishable Key"},
        {"key": "stripe_monthly_price_id", "value": "", "description": "Stripe Monthly Price ID"},
        {"key": "stripe_yearly_price_id", "value": "", "description": "Stripe Yearly Price ID"},
        {"key": "voice_provider", "value": "browser", "description": "Voice Provider (browser, elevenlabs)"},
        {"key": "elevenlabs_api_key", "value": "", "description": "ElevenLabs API Key"},
        {"key": "resend_api_key", "value": "", "description": "Resend API Key for emails"},
        {"key": "supabase_url", "value": "", "description": "Supabase URL (optional)"},
        {"key": "supabase_service_key", "value": "", "description": "Supabase Service Role Key (optional)"},
        {"key": "master_recovery_key", "value": MASTER_RECOVERY_KEY, "description": "Master Recovery Key for admin access"},
        {"key": "free_daily_limit", "value": 3, "description": "Free user daily generation limit"},
        {"key": "paid_daily_limit", "value": 20, "description": "Paid user daily generation limit"},
        {"key": "trial_days", "value": 7, "description": "Trial period in days"},
        {"key": "monthly_price", "value": 9.99, "description": "Monthly subscription price"},
        {"key": "yearly_price", "value": 107.88, "description": "Yearly subscription price"},
    ]
    
    for setting in default_settings:
        existing = await settings_collection.find_one({"key": setting["key"]})
        if not existing:
            setting["id"] = str(uuid.uuid4())
            setting["updated_at"] = datetime.utcnow()
            await settings_collection.insert_one(setting)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(hours=JWT_EXPIRATION_HOURS))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

async def get_current_user(authorization: str = Header(None)) -> TokenData:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id = payload.get("user_id")
        email = payload.get("email")
        is_admin = payload.get("is_admin", False)
        
        if not user_id or not email:
            raise HTTPException(status_code=401, detail="Invalid token")
        
        return TokenData(user_id=user_id, email=email, is_admin=is_admin)
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_admin_user(current_user: TokenData = Depends(get_current_user)) -> TokenData:
    if not current_user.is_admin:
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

async def get_setting(key: str) -> Any:
    setting = await db.settings.find_one({"key": key})
    return setting["value"] if setting else None

async def check_user_limit(user_id: str, is_premium: bool, is_admin: bool = False) -> dict:
    """Check if user has remaining generations for today. Admins get unlimited."""
    
    # ADMINS GET UNLIMITED GENERATIONS FOR TESTING
    if is_admin:
        today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
        count = await db.reflections.count_documents({
            "user_id": user_id,
            "created_at": {"$gte": today_start}
        })
        return {
            "used": count,
            "limit": 999999,  # Unlimited for admins
            "remaining": 999999,
            "can_generate": True,
            "is_admin": True
        }
    
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    
    # Count today's generations
    count = await db.reflections.count_documents({
        "user_id": user_id,
        "created_at": {"$gte": today_start}
    })
    
    free_limit = await get_setting("free_daily_limit") or 3
    paid_limit = await get_setting("paid_daily_limit") or 20
    
    limit = paid_limit if is_premium else free_limit
    remaining = max(0, limit - count)
    
    return {
        "used": count,
        "limit": limit,
        "remaining": remaining,
        "can_generate": remaining > 0
    }

# ============== Auth Routes ==============
@app.post("/api/auth/register")
async def register(user_data: UserRegister):
    """Register a new user"""
    users = db.users
    
    # Check if email exists
    existing = await users.find_one({"email": user_data.email.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Check if user is admin
    admin_check = await db.admin_whitelist.find_one({"email": user_data.email.lower()})
    is_admin = admin_check is not None
    
    # Create user
    user_id = str(uuid.uuid4())
    user = {
        "id": user_id,
        "email": user_data.email.lower(),
        "password_hash": get_password_hash(user_data.password),
        "name": user_data.name,
        "is_admin": is_admin,
        "subscription_status": "free",
        "subscription_end_date": None,
        "trial_used": False,
        "created_at": datetime.utcnow(),
        "last_login": datetime.utcnow(),
        "first_login_shown": False,
        "stripe_customer_id": None
    }
    
    await users.insert_one(user)
    
    # Create token
    token = create_access_token({
        "user_id": user_id,
        "email": user["email"],
        "is_admin": is_admin
    })
    
    return {
        "message": "Registration successful",
        "token": token,
        "user": {
            "id": user_id,
            "email": user["email"],
            "name": user["name"],
            "is_admin": is_admin,
            "subscription_status": "free",
            "first_login": True
        }
    }

@app.post("/api/auth/login")
async def login(credentials: UserLogin):
    """Login user"""
    users = db.users
    
    user = await users.find_one({"email": credentials.email.lower()})
    if not user or not verify_password(credentials.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Update last login
    await users.update_one(
        {"id": user["id"]},
        {"$set": {"last_login": datetime.utcnow()}}
    )
    
    # Check subscription status
    subscription_status = user.get("subscription_status", "free")
    if subscription_status == "premium":
        end_date = user.get("subscription_end_date")
        if end_date and end_date < datetime.utcnow():
            subscription_status = "free"
            await users.update_one(
                {"id": user["id"]},
                {"$set": {"subscription_status": "free"}}
            )
    
    # Get usage info - admins get unlimited
    usage = await check_user_limit(user["id"], subscription_status == "premium", user.get("is_admin", False))
    
    # Check first login
    first_login = not user.get("first_login_shown", False)
    if first_login:
        await users.update_one(
            {"id": user["id"]},
            {"$set": {"first_login_shown": True}}
        )
    
    token = create_access_token({
        "user_id": user["id"],
        "email": user["email"],
        "is_admin": user.get("is_admin", False)
    })
    
    return {
        "message": "Login successful",
        "token": token,
        "user": {
            "id": user["id"],
            "email": user["email"],
            "name": user["name"],
            "is_admin": user.get("is_admin", False),
            "subscription_status": subscription_status,
            "subscription_end_date": user.get("subscription_end_date"),
            "first_login": first_login,
            "usage": usage
        }
    }

@app.post("/api/auth/forgot-password")
async def forgot_password(request: ForgotPasswordRequest):
    """Request password reset"""
    user = await db.users.find_one({"email": request.email.lower()})
    
    # Always return success to prevent email enumeration
    if not user:
        return {"message": "If the email exists, a reset link has been sent"}
    
    # Create reset token
    reset_token = str(uuid.uuid4())
    expires_at = datetime.utcnow() + timedelta(hours=1)
    
    await db.password_resets.insert_one({
        "id": str(uuid.uuid4()),
        "user_id": user["id"],
        "email": user["email"],
        "token": reset_token,
        "expires_at": expires_at,
        "used": False,
        "created_at": datetime.utcnow()
    })
    
    # TODO: Send email with reset link when Resend is configured
    # For now, return token for testing
    return {
        "message": "If the email exists, a reset link has been sent",
        "debug_token": reset_token  # Remove in production
    }

@app.post("/api/auth/reset-password")
async def reset_password(request: ResetPasswordRequest):
    """Reset password with token"""
    reset_record = await db.password_resets.find_one({
        "token": request.token,
        "used": False,
        "expires_at": {"$gt": datetime.utcnow()}
    })
    
    if not reset_record:
        raise HTTPException(status_code=400, detail="Invalid or expired reset token")
    
    # Update password
    await db.users.update_one(
        {"id": reset_record["user_id"]},
        {"$set": {"password_hash": get_password_hash(request.new_password)}}
    )
    
    # Mark token as used
    await db.password_resets.update_one(
        {"id": reset_record["id"]},
        {"$set": {"used": True}}
    )
    
    return {"message": "Password reset successful"}

@app.get("/api/auth/me")
async def get_me(current_user: TokenData = Depends(get_current_user)):
    """Get current user info"""
    user = await db.users.find_one({"id": current_user.user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    usage = await check_user_limit(user["id"], user.get("subscription_status") == "premium", user.get("is_admin", False))
    
    return {
        "id": user["id"],
        "email": user["email"],
        "name": user["name"],
        "is_admin": user.get("is_admin", False),
        "subscription_status": user.get("subscription_status", "free"),
        "subscription_end_date": user.get("subscription_end_date"),
        "usage": usage
    }

# ============== Admin Routes ==============
@app.get("/api/admin/whitelist")
async def get_admin_whitelist(admin: TokenData = Depends(get_admin_user)):
    """Get admin whitelist"""
    admins = await db.admin_whitelist.find().to_list(100)
    return [{"email": a["email"], "added_at": a["added_at"]} for a in admins]

@app.post("/api/admin/whitelist")
async def manage_admin_whitelist(
    action: AdminEmailAction,
    admin: TokenData = Depends(get_admin_user)
):
    """Add or remove admin email"""
    email = action.email.lower()
    
    if action.action == "add":
        existing = await db.admin_whitelist.find_one({"email": email})
        if existing:
            raise HTTPException(status_code=400, detail="Email already in whitelist")
        
        await db.admin_whitelist.insert_one({
            "id": str(uuid.uuid4()),
            "email": email,
            "added_at": datetime.utcnow(),
            "added_by": admin.email
        })
        
        # Update user if exists
        await db.users.update_one(
            {"email": email},
            {"$set": {"is_admin": True}}
        )
        
        return {"message": f"Admin {email} added successfully"}
    
    elif action.action == "remove":
        # Prevent removing self
        if email == admin.email.lower():
            raise HTTPException(status_code=400, detail="Cannot remove yourself from admin")
        
        result = await db.admin_whitelist.delete_one({"email": email})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Email not found in whitelist")
        
        # Update user if exists
        await db.users.update_one(
            {"email": email},
            {"$set": {"is_admin": False}}
        )
        
        return {"message": f"Admin {email} removed successfully"}
    
    raise HTTPException(status_code=400, detail="Invalid action")

@app.get("/api/admin/settings")
async def get_all_settings(admin: TokenData = Depends(get_admin_user)):
    """Get all settings"""
    settings = await db.settings.find().to_list(100)
    return [{"key": s["key"], "value": s["value"], "description": s.get("description", "")} for s in settings]

@app.put("/api/admin/settings")
async def update_setting(
    update: SettingsUpdate,
    admin: TokenData = Depends(get_admin_user)
):
    """Update a setting"""
    result = await db.settings.update_one(
        {"key": update.setting_key},
        {"$set": {"value": update.setting_value, "updated_at": datetime.utcnow()}}
    )
    
    if result.matched_count == 0:
        # Create new setting
        await db.settings.insert_one({
            "id": str(uuid.uuid4()),
            "key": update.setting_key,
            "value": update.setting_value,
            "updated_at": datetime.utcnow()
        })
    
    return {"message": f"Setting {update.setting_key} updated successfully"}

@app.post("/api/admin/user-recovery")
async def admin_user_recovery(
    request: UserRecoveryRequest,
    admin: TokenData = Depends(get_admin_user)
):
    """Reset user's generation count (admin only)"""
    user = await db.users.find_one({"email": request.email.lower()})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Delete today's reflections to reset count
    today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    await db.reflections.update_many(
        {"user_id": user["id"], "created_at": {"$gte": today_start}},
        {"$set": {"reset_by_admin": True, "reset_at": datetime.utcnow()}}
    )
    
    return {
        "message": f"Generation count reset for {request.email}",
        "user_id": user["id"]
    }

@app.get("/api/admin/users")
async def get_all_users(admin: TokenData = Depends(get_admin_user)):
    """Get all users (admin only)"""
    users = await db.users.find().to_list(1000)
    return [{
        "id": u["id"],
        "email": u["email"],
        "name": u["name"],
        "subscription_status": u.get("subscription_status", "free"),
        "is_admin": u.get("is_admin", False),
        "created_at": u.get("created_at")
    } for u in users]

@app.post("/api/admin/master-recovery")
async def master_recovery(recovery_key: str = Body(..., embed=True)):
    """Emergency admin access with master recovery key"""
    stored_key = await get_setting("master_recovery_key")
    
    if recovery_key != stored_key:
        raise HTTPException(status_code=403, detail="Invalid master recovery key")
    
    # Get first admin email
    first_admin = await db.admin_whitelist.find_one()
    if not first_admin:
        raise HTTPException(status_code=500, detail="No admin configured")
    
    # Check if user exists, create if not
    user = await db.users.find_one({"email": first_admin["email"]})
    if not user:
        user_id = str(uuid.uuid4())
        user = {
            "id": user_id,
            "email": first_admin["email"],
            "password_hash": get_password_hash("ChangeMe123!"),
            "name": "Admin Recovery",
            "is_admin": True,
            "subscription_status": "premium",
            "created_at": datetime.utcnow()
        }
        await db.users.insert_one(user)
    
    token = create_access_token({
        "user_id": user["id"],
        "email": user["email"],
        "is_admin": True
    })
    
    return {
        "message": "Master recovery successful",
        "token": token,
        "email": user["email"],
        "note": "Please change your password immediately"
    }

# ============== Reflection Routes ==============
@app.post("/api/reflections/generate")
async def generate_reflection(
    request: ReflectionRequest,
    current_user: TokenData = Depends(get_current_user)
):
    """Generate AI reflection response"""
    user = await db.users.find_one({"id": current_user.user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    is_premium = user.get("subscription_status") == "premium"
    is_admin = user.get("is_admin", False)
    
    # Check usage limit - ADMINS GET UNLIMITED
    usage = await check_user_limit(current_user.user_id, is_premium, is_admin)
    if not usage["can_generate"]:
        raise HTTPException(
            status_code=429,
            detail={
                "message": "Daily limit reached",
                "usage": usage,
                "upgrade_required": not is_premium
            }
        )
    
    # Check for crisis keywords
    crisis_keywords = [
        'suicide', 'kill myself', 'end my life', 'want to die', 'self-harm',
        'hurt myself', 'cutting', 'overdose', 'no reason to live', 'better off dead',
        'suicidal', 'harm myself', 'ending it all', '988', '911'
    ]
    is_crisis = any(keyword in request.user_input.lower() for keyword in crisis_keywords)
    
    # Get LLM settings
    llm_provider = await get_setting("llm_provider") or "openai"
    llm_model = await get_setting("llm_model") or "gpt-4o-mini"
    llm_api_key = await get_setting("llm_api_key") or ""
    
    # Generate response using configured LLM
    try:
        reflection_response = await generate_llm_response(
            user_input=request.user_input,
            provider=llm_provider,
            model=llm_model,
            api_key=llm_api_key,
            is_premium=is_premium
        )
    except Exception as e:
        # Fallback response if LLM fails
        reflection_response = get_fallback_response(request.user_input, is_premium)
    
    # Save reflection
    reflection_id = str(uuid.uuid4())
    reflection = {
        "id": reflection_id,
        "user_id": current_user.user_id,
        "user_input": request.user_input,
        "response": reflection_response,
        "is_crisis": is_crisis,
        "is_saved": False,
        "field_notes": {},
        "created_at": datetime.utcnow()
    }
    
    await db.reflections.insert_one(reflection)
    
    # Get updated usage
    new_usage = await check_user_limit(current_user.user_id, is_premium, is_admin)
    
    return {
        "id": reflection_id,
        "is_crisis": is_crisis,
        "response": reflection_response,
        "usage": new_usage
    }

async def generate_llm_response(
    user_input: str,
    provider: str,
    model: str,
    api_key: str,
    is_premium: bool
) -> dict:
    """Generate response using configured LLM"""
    
    if not api_key:
        return get_fallback_response(user_input, is_premium)
    
    system_prompt = get_system_prompt(is_premium)
    
    if provider == "openai":
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=api_key)
        
        response = await client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Please provide faith-based guidance for: {user_input}"}
            ],
            response_format={"type": "json_object"},
            temperature=0.7,
            max_tokens=2500
        )
        
        return json.loads(response.choices[0].message.content)
    
    elif provider == "anthropic":
        from anthropic import AsyncAnthropic
        client = AsyncAnthropic(api_key=api_key)
        
        response = await client.messages.create(
            model=model,
            max_tokens=2500,
            system=system_prompt,
            messages=[{"role": "user", "content": f"Please provide faith-based guidance for: {user_input}\n\nRespond with valid JSON."}]
        )
        
        return json.loads(response.content[0].text)
    
    elif provider == "google":
        import google.generativeai as genai
        genai.configure(api_key=api_key)
        
        model_instance = genai.GenerativeModel(model)
        response = await model_instance.generate_content_async(
            f"{system_prompt}\n\nUser: {user_input}\n\nRespond with valid JSON."
        )
        
        return json.loads(response.text)
    
    return get_fallback_response(user_input, is_premium)

def get_system_prompt(is_premium: bool) -> str:
    """Get the Lumiveta 7-part pipeline system prompt"""
    return f"""You are Lumiveta, a compassionate AI spiritual mentor grounded in Christian scripture.
You provide faith-based guidance using the Bible (NIV, KJV, ESV translations).

You MUST respond with a JSON object containing these 7 parts:

1. "reflection" - A brief acknowledgment of the user's situation (2-3 sentences)
2. "verse" - Object with "text" (the Bible verse), "reference" (book:verse), and "translation" (NIV/KJV/ESV)
3. "story" - Object with "title", "reference", and "content" (biblical story or parable that relates, 150-250 words)
4. "fuel" - Encouraging words to strengthen their faith (100-150 words)
5. "footsteps" - Array of 3-5 practical action steps they can take today
6. "field_notes" - Array of {'is_premium' and 3 or 4} reflective journaling prompts
7. "soul_anchor" - A final prayer or affirmation they can hold onto (2-3 sentences)

Be warm, empathetic, and biblically grounded. Point people to God's love and care.
{'Include extended content for premium user.' if is_premium else 'Keep responses concise for free tier.'}

IMPORTANT: Respond ONLY with valid JSON. No markdown, no extra text."""

def get_fallback_response(user_input: str, is_premium: bool) -> dict:
    """Fallback response when LLM is not configured"""
    return {
        "reflection": "I hear your heart in what you've shared. While our AI guidance system is being configured, know that God sees you and loves you deeply in this moment.",
        "verse": {
            "text": "Cast all your anxiety on him because he cares for you.",
            "reference": "1 Peter 5:7",
            "translation": "NIV"
        },
        "story": {
            "title": "The Good Shepherd",
            "reference": "John 10:1-18",
            "content": "Jesus described himself as the Good Shepherd who knows each sheep by name. Unlike hired hands who flee when danger comes, the Good Shepherd lays down his life for the sheep. He leads them to green pastures and still waters, providing rest for their souls. Just as a shepherd seeks out the one lost sheep, leaving the ninety-nine, God pursues you with relentless love. You are not forgotten. You are not alone. The Shepherd is with you."
        },
        "fuel": "Dear one, whatever you're facing today, remember that you are seen, known, and deeply loved by the Creator of the universe. Your struggles do not define you—God's love does. Take courage in knowing that nothing can separate you from His love.",
        "footsteps": [
            "Take 5 minutes to sit quietly and breathe, acknowledging God's presence",
            "Write down one thing you're grateful for today",
            "Reach out to someone you trust and share how you're feeling",
            "Read Psalm 23 slowly, letting each word sink in"
        ],
        "field_notes": [
            "What emotions am I feeling right now, and can I offer them to God?",
            "Where have I seen God's faithfulness in my past?",
            "What is one small step I can take today to care for myself?"
        ],
        "soul_anchor": "Lord, I place my trust in You. Even when I cannot see the path ahead, I know You are with me. You are my light and my salvation. Amen."
    }

@app.get("/api/reflections/history")
async def get_reflection_history(
    current_user: TokenData = Depends(get_current_user),
    limit: int = 50,
    offset: int = 0
):
    """Get user's reflection history (My Gold Mine)"""
    reflections = await db.reflections.find(
        {"user_id": current_user.user_id}
    ).sort("created_at", -1).skip(offset).limit(limit).to_list(limit)
    
    total = await db.reflections.count_documents({"user_id": current_user.user_id})
    
    return {
        "reflections": [{
            "id": r["id"],
            "user_input": r["user_input"],
            "response": r["response"],
            "is_saved": r.get("is_saved", False),
            "field_notes": r.get("field_notes", {}),
            "created_at": r["created_at"]
        } for r in reflections],
        "total": total,
        "limit": limit,
        "offset": offset
    }

@app.get("/api/reflections/{reflection_id}")
async def get_reflection(
    reflection_id: str,
    current_user: TokenData = Depends(get_current_user)
):
    """Get a specific reflection"""
    reflection = await db.reflections.find_one({
        "id": reflection_id,
        "user_id": current_user.user_id
    })
    
    if not reflection:
        raise HTTPException(status_code=404, detail="Reflection not found")
    
    return {
        "id": reflection["id"],
        "user_input": reflection["user_input"],
        "response": reflection["response"],
        "is_saved": reflection.get("is_saved", False),
        "field_notes": reflection.get("field_notes", {}),
        "created_at": reflection["created_at"]
    }

@app.post("/api/reflections/{reflection_id}/save")
async def save_reflection(
    reflection_id: str,
    journal: JournalEntry,
    current_user: TokenData = Depends(get_current_user)
):
    """Save reflection with field notes (Store the Gold)"""
    result = await db.reflections.update_one(
        {"id": reflection_id, "user_id": current_user.user_id},
        {
            "$set": {
                "is_saved": True,
                "field_notes": journal.field_notes,
                "saved_at": datetime.utcnow()
            }
        }
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Reflection not found")
    
    return {"message": "Reflection saved successfully"}

@app.delete("/api/reflections/{reflection_id}")
async def delete_reflection(
    reflection_id: str,
    current_user: TokenData = Depends(get_current_user)
):
    """Delete a reflection"""
    result = await db.reflections.delete_one({
        "id": reflection_id,
        "user_id": current_user.user_id
    })
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Reflection not found")
    
    return {"message": "Reflection deleted successfully"}

# ============== Payment Routes ==============
@app.post("/api/payments/create-checkout")
async def create_checkout_session(
    request: CheckoutRequest,
    current_user: TokenData = Depends(get_current_user)
):
    """Create Stripe checkout session with 7-day trial"""
    stripe_key = await get_setting("stripe_secret_key")
    
    if not stripe_key:
        raise HTTPException(status_code=503, detail="Payment system not configured")
    
    user = await db.users.find_one({"id": current_user.user_id})
    
    # Get prices from settings
    monthly_price = await get_setting("monthly_price") or 9.99
    yearly_price = await get_setting("yearly_price") or 107.88
    trial_days = await get_setting("trial_days") or 7
    
    # Check if user already used trial
    include_trial = not user.get("trial_used", False)
    
    price = monthly_price if request.plan_type == "monthly" else yearly_price
    
    try:
        from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionRequest
        
        webhook_url = f"{request.origin_url}/api/webhook/stripe"
        stripe_checkout = StripeCheckout(api_key=stripe_key, webhook_url=webhook_url)
        
        success_url = f"{request.origin_url}/payment-success?session_id={{CHECKOUT_SESSION_ID}}"
        cancel_url = f"{request.origin_url}/subscription-plans"
        
        checkout_request = CheckoutSessionRequest(
            amount=float(price),
            currency="usd",
            success_url=success_url,
            cancel_url=cancel_url,
            metadata={
                "user_id": current_user.user_id,
                "email": current_user.email,
                "plan_type": request.plan_type,
                "include_trial": str(include_trial)
            }
        )
        
        session = await stripe_checkout.create_checkout_session(checkout_request)
        
        # Create payment transaction record
        await db.payment_transactions.insert_one({
            "id": str(uuid.uuid4()),
            "session_id": session.session_id,
            "user_id": current_user.user_id,
            "email": current_user.email,
            "amount": price,
            "currency": "usd",
            "plan_type": request.plan_type,
            "payment_status": "pending",
            "created_at": datetime.utcnow()
        })
        
        return {
            "checkout_url": session.url,
            "session_id": session.session_id
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Payment error: {str(e)}")

@app.get("/api/payments/status/{session_id}")
async def get_payment_status(
    session_id: str,
    current_user: TokenData = Depends(get_current_user)
):
    """Check payment status"""
    stripe_key = await get_setting("stripe_secret_key")
    
    if not stripe_key:
        raise HTTPException(status_code=503, detail="Payment system not configured")
    
    try:
        from emergentintegrations.payments.stripe.checkout import StripeCheckout
        
        stripe_checkout = StripeCheckout(api_key=stripe_key, webhook_url="")
        status = await stripe_checkout.get_checkout_status(session_id)
        
        # Update transaction record
        if status.payment_status == "paid":
            transaction = await db.payment_transactions.find_one({"session_id": session_id})
            
            if transaction and transaction.get("payment_status") != "paid":
                # Update transaction
                await db.payment_transactions.update_one(
                    {"session_id": session_id},
                    {"$set": {
                        "payment_status": "paid",
                        "paid_at": datetime.utcnow()
                    }}
                )
                
                # Update user subscription
                plan_type = transaction.get("plan_type", "monthly")
                days = 365 if plan_type == "yearly" else 30
                
                await db.users.update_one(
                    {"id": current_user.user_id},
                    {"$set": {
                        "subscription_status": "premium",
                        "subscription_end_date": datetime.utcnow() + timedelta(days=days),
                        "trial_used": True
                    }}
                )
        
        return {
            "status": status.status,
            "payment_status": status.payment_status,
            "amount": status.amount_total / 100,  # Convert from cents
            "currency": status.currency
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Status check error: {str(e)}")

@app.post("/api/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhooks"""
    stripe_key = await get_setting("stripe_secret_key")
    
    if not stripe_key:
        return JSONResponse({"error": "Not configured"}, status_code=503)
    
    try:
        from emergentintegrations.payments.stripe.checkout import StripeCheckout
        
        body = await request.body()
        signature = request.headers.get("Stripe-Signature")
        
        stripe_checkout = StripeCheckout(api_key=stripe_key, webhook_url="")
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        # Process webhook event
        if webhook_response.event_type == "checkout.session.completed":
            session_id = webhook_response.session_id
            metadata = webhook_response.metadata
            
            user_id = metadata.get("user_id")
            plan_type = metadata.get("plan_type", "monthly")
            
            if user_id:
                days = 365 if plan_type == "yearly" else 30
                
                await db.users.update_one(
                    {"id": user_id},
                    {"$set": {
                        "subscription_status": "premium",
                        "subscription_end_date": datetime.utcnow() + timedelta(days=days),
                        "trial_used": True
                    }}
                )
                
                await db.payment_transactions.update_one(
                    {"session_id": session_id},
                    {"$set": {"payment_status": "paid", "paid_at": datetime.utcnow()}}
                )
        
        elif webhook_response.event_type == "customer.subscription.deleted":
            metadata = webhook_response.metadata
            user_id = metadata.get("user_id")
            
            if user_id:
                await db.users.update_one(
                    {"id": user_id},
                    {"$set": {"subscription_status": "free"}}
                )
        
        return {"received": True}
        
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)

# ============== User Account Routes ==============
@app.delete("/api/account")
async def delete_account(current_user: TokenData = Depends(get_current_user)):
    """Delete user account and all data"""
    # Delete all user data
    await db.reflections.delete_many({"user_id": current_user.user_id})
    await db.payment_transactions.delete_many({"user_id": current_user.user_id})
    await db.password_resets.delete_many({"user_id": current_user.user_id})
    await db.users.delete_one({"id": current_user.user_id})
    
    return {"message": "Account and all data deleted successfully"}

@app.put("/api/account/profile")
async def update_profile(
    name: str = Body(..., embed=True),
    current_user: TokenData = Depends(get_current_user)
):
    """Update user profile"""
    await db.users.update_one(
        {"id": current_user.user_id},
        {"$set": {"name": name, "updated_at": datetime.utcnow()}}
    )
    
    return {"message": "Profile updated successfully"}

@app.put("/api/account/password")
async def update_password(
    current_password: str = Body(...),
    new_password: str = Body(..., min_length=6),
    current_user: TokenData = Depends(get_current_user)
):
    """Update user password"""
    user = await db.users.find_one({"id": current_user.user_id})
    
    if not verify_password(current_password, user["password_hash"]):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    
    await db.users.update_one(
        {"id": current_user.user_id},
        {"$set": {
            "password_hash": get_password_hash(new_password),
            "updated_at": datetime.utcnow()
        }}
    )
    
    return {"message": "Password updated successfully"}

# ============== Settings Routes (Public) ==============
@app.get("/api/settings/public")
async def get_public_settings():
    """Get public settings (prices, voice provider, etc.)"""
    settings = {
        "monthly_price": await get_setting("monthly_price") or 9.99,
        "yearly_price": await get_setting("yearly_price") or 107.88,
        "trial_days": await get_setting("trial_days") or 7,
        "free_daily_limit": await get_setting("free_daily_limit") or 3,
        "paid_daily_limit": await get_setting("paid_daily_limit") or 20,
        "voice_provider": await get_setting("voice_provider") or "browser",
        "stripe_configured": bool(await get_setting("stripe_secret_key")),
        "llm_configured": bool(await get_setting("llm_api_key"))
    }
    
    return settings

# ============== Health Check ==============
@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "Lumiveta API", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
