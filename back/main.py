import bcrypt
import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlmodel import SQLModel, Session, Field, select, create_engine
import os
from dotenv import load_dotenv

load_dotenv()

PASSWORD = os.getenv("PASSWORD")
# PASSWORD = PASSWORD.encode("utf-8")
# salt = bcrypt.gensalt(rounds=12)
# hashed_password = bcrypt.hashpw(PASSWORD, salt)
# print(hashed_password)


class PumpBase(SQLModel):
    name: str
    count: int
    price: int

class Pump(PumpBase, table=True):
    id: int | None = Field(default=None, primary_key=True)


class login(BaseModel):
    password: str

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


ecv = []

engine = create_engine("sqlite:///ecv.db")
SQLModel.metadata.create_all(engine)

# @app.get("/ecv/{id}")
# async def ecv_item(id: int):
#     for i in ecv:
#         if i["id"] == id:
#             return i
#
#     raise HTTPException(status_code=404, detail="Not found")

@app.get("/ecv")
async def ecv_items():
    with Session(engine) as session:
        pumps = session.exec(select(Pump)).all()
        return pumps

@app.post("/password")
async def password(data: login):
    pw = data.password.encode("utf-8")
    if len(pw) > 70 or not bcrypt.checkpw(pw, PASSWORD.encode("utf-8")):
        raise HTTPException(status_code=401, detail="Пароль неправильный")
    return {"message": "ok"}





@app.post("/ecv")
async def ecv_item_post(data: PumpBase):
    pump = Pump.model_validate(data)
    with Session(engine) as session:
        session.add(pump)
        session.commit()
        session.refresh(pump)
        return {"message": "ok"}


