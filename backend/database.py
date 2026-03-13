from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base,Session
import urllib

server="DESKTOP-BCB7I64"
database="PortalKasa"
username="Bogdan"
password="123"

params=urllib.parse.quote_plus(
    f"DRIVER={{ODBC Driver 17 for SQL Server}};"
    f"SERVER={server};DATABASE={database};UID={username};PWD={password};"
)

DATABASE_URL=f"mssql+pyodbc:///?odbc_connect={params}"
engine=create_engine(DATABASE_URL)
SessionLocal=sessionmaker(autocommit=False,autoflush=False,bind=engine)
Base = declarative_base()  

try:
    with engine.connect() as conn:
        print("Veza sa SQL Serverom je uspešno uspostavljena!")
except Exception as e:
    print("Greška prilikom povezivanja:", e)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()