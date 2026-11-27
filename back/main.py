import uvicorn
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware


class Pump(BaseModel):
    name: str
    count: int
    price: int


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


ecv = [
    {"id": 1, "name": "6-100", "count": 15, "price": 85000}
]


# @app.get("/ecv/{id}")
# async def ecv_item(id: int):
#     for i in ecv:
#         if i["id"] == id:
#             return i
#
#     raise HTTPException(status_code=404, detail="Not found")

@app.get("/ecv")
async def ecv_items():
    return ecv

@app.post("/ecv")
async def ecv_item_post(pump: Pump):
    new_id = ecv[-1]["id"] + 1 if ecv else 1

    ecv.append({
        "id": new_id,
        "name": pump.name,
        "count": pump.count,
        "price": pump.price
    })
    return {"message": "ok"}

if __name__ == "__main__":
    uvicorn.run("main:app", reload=True)