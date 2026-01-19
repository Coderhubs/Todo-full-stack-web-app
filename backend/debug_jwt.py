from datetime import datetime, timedelta
from jose import jwt
from config import settings

# Test token from the previous curl command
test_token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjE0LCJleHAiOjE3Njg1MTE3NjZ9.qqm2zVaz_Z0QHblN_LeqE5Drpuk3_U2-nOEPWeKB2Wc"

print(f"Using SECRET_KEY: {settings.SECRET_KEY}")
print(f"Using ALGORITHM: {settings.ALGORITHM}")

try:
    payload = jwt.decode(test_token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    print(f"Token decoded successfully: {payload}")

    # Check if token is expired
    exp_time = datetime.utcfromtimestamp(payload.get('exp', 0))
    current_time = datetime.utcnow()
    print(f"Token expires at: {exp_time}")
    print(f"Current time: {current_time}")
    print(f"Token expired: {current_time > exp_time}")

except Exception as e:
    print(f"Error decoding token: {e}")