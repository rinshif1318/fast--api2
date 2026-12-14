
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Database connection
db_url = "postgresql://postgres:rinshif@localhost:5432/fastapi"

engine = create_engine(db_url)

# Create database session
session = sessionmaker(autocommit=False, autoflush=False, bind=engine)
