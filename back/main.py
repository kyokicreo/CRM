import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Session, Field, select, create_engine


class PumpBase(SQLModel):
    name: str
    count: int
    price: int

class Pump(PumpBase, table=True):
    id: int | None = Field(default=None, primary_key=True)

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

@app.post("/ecv")
async def ecv_item_post(data: PumpBase):
    pump = Pump.model_validate(data)
    with Session(engine) as session:
        session.add(pump)
        session.commit()
        session.refresh(pump)
        return {"message": "ok"}


