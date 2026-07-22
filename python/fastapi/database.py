from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "mysql+pymysql:root:Vidhyareva@2006/BATCH3"

engine = create_engine(DATABASE_URL)
sessionLocal = sessionmaker(bind = engine)

def db_conn():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()