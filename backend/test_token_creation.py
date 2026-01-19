from auth import create_access_token
from config import settings

print(f"SECRET_KEY being used: {settings.SECRET_KEY}")

# Create a test token like the server does
test_data = {"sub": 14}  # user ID
token = create_access_token(data=test_data)
print(f"Created token: {token}")

# Try to decode it
from jose import jwt
try:
    decoded_payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    print(f"Successfully decoded token: {decoded_payload}")
except Exception as e:
    print(f"Error decoding created token: {e}")