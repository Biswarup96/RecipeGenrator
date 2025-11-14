from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from passlib.hash import bcrypt
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from . import models, database, auth

models.Base.metadata.create_all(bind=database.engine)
app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], allow_methods=["*"], allow_headers=["*"]
)

# ----------- Dependency -----------
def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ----------- Pydantic Models -----------
class RegisterRequest(BaseModel):
    username: str
    password: str

class LoginRequest(BaseModel):
    username: str
    password: str

class PantryItem(BaseModel):
    name: str

# ----------- AUTH ----------------------
@app.post("/register")
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    existing_user = db.query(models.User).filter(models.User.username == data.username).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Username already taken")

    hashed_pw = bcrypt.hash(data.password)
    user = models.User(username=data.username, password=hashed_pw)
    db.add(user)
    db.commit()
    return {"message": "User registered successfully!"}

@app.post("/login")
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == req.username).first()
    if not user or not bcrypt.verify(req.password, user.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = auth.create_token({"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}

@app.post("/logout")
def logout(token: dict = Depends(auth.verify_token)):
    username = token.get("sub")
    return {"message": f"Goodbye, {username}! Logout successful."}





# ---------------- PANTRY ----------------
@app.post("/pantry/add")
def add_ingredient(item: PantryItem, token: dict = Depends(auth.verify_token), db: Session = Depends(get_db)):
    username = token.get("sub")
    user = db.query(models.User).filter(models.User.username == username).first()
    ingredient = models.Ingredient(name=item.name, owner=user)
    db.add(ingredient)
    db.commit()
    return {"message": f"{item.name} added"}

@app.get("/pantry")
def get_pantry(token: dict = Depends(auth.verify_token), db: Session = Depends(get_db)):
    username = token.get("sub")
    user = db.query(models.User).filter(models.User.username == username).first()
    return {"pantry": [i.name for i in user.pantry]}

# ---------------- RECIPES ----------------
@app.get("/recipes")
def get_recipes(token: dict = Depends(auth.verify_token), db: Session = Depends(get_db)):
    username = token.get("sub")
    user = db.query(models.User).filter(models.User.username == username).first()
    pantry_items = [i.name for i in user.pantry]

    recipes = [
        {"title": "Veggie Stir Fry", "ingredients": ["carrot", "onion", "soy sauce"]},
        {"title": "Tomato Pasta", "ingredients": ["pasta", "tomato", "garlic"]},
        {"title": "Chicken Curry", "ingredients": ["chicken", "onion", "tomato", "spices"]},
        {"title": "Grilled Cheese Sandwich", "ingredients": ["bread", "cheese", "butter"]},
        {"title": "Pancakes", "ingredients": ["flour", "milk", "egg"]},
        {"title": "Caesar Salad", "ingredients": ["lettuce", "croutons", "cheese"]},
        {"title": "Omelette", "ingredients": ["egg", "onion", "tomato"]},
        {"title": "Fruit Smoothie", "ingredients": ["banana", "milk", "honey"]},
        {"title": "Garlic Bread", "ingredients": ["bread", "garlic", "butter"]},
        {"title": "Mushroom Soup", "ingredients": ["mushroom", "cream", "onion"]},
        {"title": "Veggie Burger", "ingredients": ["bun", "lettuce", "tomato", "patty"]},
        {"title": "Spaghetti Bolognese", "ingredients": ["pasta", "beef", "tomato sauce"]},
        {"title": "Fried Rice", "ingredients": ["rice", "egg", "carrot", "peas"]},
        {"title": "Chili Con Carne", "ingredients": ["beef", "beans", "tomato"]},
        {"title": "Tacos", "ingredients": ["tortilla", "chicken", "lettuce", "cheese"]},
        {"title": "Masala Dosa", "ingredients": ["rice", "potato", "spices"]},
        {"title": "Paneer Butter Masala", "ingredients": ["paneer", "tomato", "butter"]},
        {"title": "Veg Pulao", "ingredients": ["rice", "carrot", "peas"]},
        {"title": "Grilled Chicken", "ingredients": ["chicken", "spices", "oil"]},
        {"title": "Chocolate Cake", "ingredients": ["flour", "cocoa", "sugar", "egg"]},
    ]

    if pantry_items:
        suggestions = [r for r in recipes if any(p in r["ingredients"] for p in pantry_items)]
    else:
        suggestions = recipes  # return all if pantry is empty

    return {"recipes": suggestions}

