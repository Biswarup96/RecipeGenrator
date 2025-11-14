from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
# models.py
from .database import Base



class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)  # 🔑 unique
    password = Column(String(200), nullable=False)


    pantry = relationship("Ingredient", back_populates="owner")

class Ingredient(Base):
    __tablename__ = "ingredients"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="pantry")
