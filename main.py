from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import product
from database import session,engine
import database_model
from sqlalchemy.orm import Session

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"]
)


database_model.Base.metadata.create_all(bind=engine)

@app.get("/")
def green():
    return"Welcome To My Project"

products = [
    product(id=1, name="Phone", description ="A smartphone", price=699.99, quantity=50),
    product(id=2, name="Laptop", description ="A powerful laptop", price=999.99, quantity=30),
    product(id=3 , name="Pen", description ="A blue ink pen", price=1.99, quantity=100),
    product(id=6, name="Table", description ="A wooden table", price=199.99, quantity=20),
]

def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()

def init_db():
    db =session()
    count = db.query(database_model.product).count

    if count == 0:
       for product in products:
           db.add(database_model.product(**product.model_dump()))

       db.commit()

init_db()

@app.get("/products")
def get_all_products(db: Session = Depends(get_db)):

    db_products = db.query(database_model.product).all()
    return db_products

@app.get("/product/{id}")
def get_product_by_id(id: int, db: Session = Depends(get_db)):
    db_product = db.query(database_model.product).filter(database_model.product.id == id).first()
    if db_product: 
           return db_product
    return "product not found"    

@app.post("/products")
def add_product(product: product, db: Session = Depends(get_db)):
    db.add(database_model.product(**product.model_dump()))
    db.commit()
    return product

@app.put("/product")
def update_product(id: int, product: product,  db: Session = Depends(get_db)):
    db_product = db.query(database_model.product).filter(database_model.product.id == id).first()
    if db_product:
        db_product.name = product.name
        db_product.description = product.description
        db_product.price = product.price
        db_product.quantity =product.quantity
        db.commit()
        return "Product updated "
    else: 
        return "No product found"  


@app.delete("/product")
def delete_product(id: int,  db: Session = Depends(get_db)):

    db_product = db.query(database_model.product).filter(database_model.product.id == id).first()
    if db_product:
       db.delete(db_product)
       db.commit() 
    else:
        return "Product Not found"    







    




