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

class ClientsBase(SQLModel):
    name: str
    surname: str
    company: str
    phone: str
    INN: str
    KPP: str
    address: str
    bankDetail: str
    bank: str


class Clients(ClientsBase, table=True):
    id: int | None = Field(default=None, primary_key=True)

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



engine1 = create_engine("sqlite:///ecv.db")
engine2 = create_engine("sqlite:///clients.db")
SQLModel.metadata.create_all(engine1)
SQLModel.metadata.create_all(engine2)

# @app.get("/ecv/{id}")
# async def ecv_item(id: int):
#     for i in ecv:
#         if i["id"] == id:
#             return i
#
#     raise HTTPException(status_code=404, detail="Not found")

@app.get("/clients")
async def get_clients():
    with Session(engine2) as session:
        clients = session.exec(select(Clients)).all()
        return clients

@app.post("/clients")
async def client_post(data: ClientsBase):
    client = Clients.model_validate(data)
    with Session(engine2) as session:
        session.add(client)
        session.commit()
        session.refresh(client)
        return {"message": "ok"}

@app.put("/clients/{client_id}")
async def client_put(client_id: int, data: ClientsBase):
    with Session(engine2) as session:
        client = session.get(Clients, client_id)
        if client is None:
            raise HTTPException(status_code=404, detail="Клиент не найден")
        client.name = data.name
        client.surname = data.surname
        client.company = data.company
        client.phone = data.phone
        client.INN = data.INN
        client.KPP = data.KPP
        client.address = data.address
        client.bankDetail = data.bankDetail
        client.bank = data.bank
        session.add(client)
        session.commit()
        session.refresh(client)
        return client

@app.delete("/clients/{client_id}")
async def client_delete(client_id: int):
    with Session(engine2) as session:
        client = session.get(Clients, client_id)
        if client is None:
            raise HTTPException(status_code=404, detail="Клиент не найден")
        session.delete(client)
        session.commit()
        return {"message": "ok"}

@app.get("/ecv")
async def ecv_items():
    with Session(engine1) as session:
        pumps = session.exec(select(Pump)).all()
        return pumps

@app.post("/ecv")
async def ecv_item_post(data: PumpBase):
    pump = Pump.model_validate(data)
    with Session(engine1) as session:
        session.add(pump)
        session.commit()
        session.refresh(pump)
        return {"message": "ok"}

@app.put("/ecv/{pump_id}")
async def ecv_item_put(pump_id: int, data: PumpBase):
    with Session(engine1) as session:
        pump = session.get(Pump, pump_id)
        if pump is None:
            raise HTTPException(status_code=404, detail="Насос не найден")
        pump.name = data.name
        pump.price = data.price
        pump.count = data.count
        session.add(pump)
        session.commit()
        session.refresh(pump)
        return pump

@app.delete("/ecv/{pump_id}")
async def ecv_delete(pump_id: int):
    with Session(engine1) as session:
        pump = session.get(Pump, pump_id)
        if pump is None:
            raise HTTPException(status_code=404, detail="Насос не найден")
        session.delete(pump)
        session.commit()
        return {"message": "ok"}

@app.post("/password")
async def password(data: login):
    pw = data.password.encode("utf-8")
    if len(pw) > 70 or not bcrypt.checkpw(pw, PASSWORD.encode("utf-8")):
        raise HTTPException(status_code=401, detail="Пароль неправильный")
    return {"message": "ok"}

