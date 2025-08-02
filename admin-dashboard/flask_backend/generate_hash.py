import bcrypt

password = b"admin123"  # Change this to your desired admin password
hashed = bcrypt.hashpw(password, bcrypt.gensalt())
print("Hashed password:", hashed.decode())
