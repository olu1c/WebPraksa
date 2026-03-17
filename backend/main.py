from fastapi import FastAPI, Depends,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from jose import jwt
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from database import SessionLocal, Base, engine,get_db
from models import Prodavnica,Artikli,Grupa,Tarife,JedMere,Podgrupa
from sqlalchemy.orm import joinedload
from typing import Optional
from fastapi import Query 


SECRET_KEY="tajni_kljuc_123"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=60

app = FastAPI()

# CORS za frontend
origins = ["http://localhost:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Kreiranje tabela
Base.metadata.create_all(bind=engine)

# JWT funkcija
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# Model za login
class LoginData(BaseModel):
    email: str
    password: str

# ----- Login ruta -----
@app.post("/loginData")
async def login(login: LoginData):
    print("Primljeni login podaci:", login)
    if login.email == "o@gmail.com" and login.password == "123":
        token = create_access_token({"sub": login.email})
        print("Token generisan:", token)
        return {"access_token": token, "token_type": "bearer"}
    else:
        raise HTTPException(status_code=401, detail="Pogresan email ili sifra")

# ----- Shop Datas -----
@app.get("/shopDatas")
async def get_shop_datas():
    session: Session = SessionLocal()
    try:
        stores = session.query(Prodavnica).all()
        shopDatas = [{"value": s.id, "label": s.naziv} for s in stores]
        return {"shopDatas": shopDatas}
    finally:
        session.close()
@app.get('/articleDatas')
async def get_article_datas(
    page: int = 1,
    page_size: int = 10,
    search: str = "",
    shop: int | None = None 
):
    session: Session = SessionLocal()
    try:
        query = session.query(Artikli).options(
            joinedload(Artikli.tarifa),
            joinedload(Artikli.jedMere),
        )

        # --- FILTER PRE pagination ---
        if search:
            query = query.filter(
                Artikli.naziv.ilike(f"%{search}%") |
                Artikli.sifraArtikla.ilike(f"%{search}%")
            )
        if shop:
            query = query.filter(Artikli.prodavnicaID == shop)

        # ukupno po filteru
        total = query.count()  

        # --- PAGINATION ---
        articles = query.order_by(Artikli.id) \
                        .offset((page - 1) * page_size) \
                        .limit(page_size) \
                        .all()

        articleDatas = []
        for a in articles:
            articleDatas.append({
                "id": a.id,
                "naziv": a.naziv,
                "barkod": a.barkod,
                "sifraArtikla": a.sifraArtikla,
                "tarifa": a.tarifa.nazivGrupe if a.tarifa else None,
                "jedMere": a.jedMere.naziv if a.jedMere else None,
                "cena": a.cena,
                "kolicina": a.kolicina,
                "usluga": a.usluga,
                "neaktivna": a.neaktivna,
                "prodavnicaID": a.prodavnicaID
            })

        return {
            "data": articleDatas,
            "pagination": {
                "total": total,
                "page": page,
                "page_size": page_size,
                "total_pages": (total + page_size - 1) // page_size
            }
        }

    finally:
        session.close()

class ArticleCreate(BaseModel):
    nazivArtikla: str
    sifraArtikla: str
    barkod: Optional[str] = None
    tarifaID: int
    jedMereID: int
    cena: float
    nCena: Optional[float] = None
    grupaID: Optional[int] = None
    podgrupaID: Optional[int] = None
    opis: Optional[str] = None
    kolicina: Optional[float] = None
    zaSlanje: Optional[bool] = False
    usluga: Optional[bool] = False
    neaktivna: Optional[bool] = False
    prodavnicaID:str
    
    


    

@app.post('/articles')
async def create_article(article: ArticleCreate):
    print("Stigli podaci:", article.model_dump()) 
    session: Session = SessionLocal()

    try:
        new_article = Artikli(
            naziv=article.nazivArtikla,
            sifraArtikla=article.sifraArtikla,
            barkod=article.barkod,
            tarifaID=article.tarifaID,
            jedMereID=article.jedMereID,
            cena=article.cena,
            nCena=article.nCena,
            grupaID=article.grupaID,
            podgrupaID=article.podgrupaID,
            opis=article.opis,
            kolicina=article.kolicina,
            zaSlanje=article.zaSlanje,
            usluga=article.usluga,
            neaktivna=article.neaktivna,
            prodavnicaID=article.prodavnicaID    
        )

        session.add(new_article)
        session.commit()
        session.refresh(new_article)   # VAŽNO

        return new_article

    finally:
        session.close()

@app.get('/tarife')
def get_tarife(db:Session=Depends(get_db)):
    return db.query(Tarife).all()

@app.get('/jedinice-mere')
def get_jedinice_mere(db: Session= Depends(get_db)):
    return db.query(JedMere).all()
@app.get('/grupe')
def get_grupe(db: Session=Depends(get_db)):
    return db.query(Grupa).all()
@app.get('/podgrupe')
def get_podgrupe(db: Session=Depends(get_db)):
    return db.query(Podgrupa).all()
@app.get("/prodavnice")
def get_prodavnice(db: Session = Depends(get_db)):
    return db.query(Prodavnica).all()

@app.delete('/articles/{article_id}')
def delete_article(article_id: int,db:Session=Depends(get_db)):
    article=db.query(Artikli).filter(Artikli.id == article_id).first()
    if not article:
        raise HTTPException(status_code=400,
    detail="Artikal se koristi u stavkama i ne može se obrisati.")
    db.delete(article)
    db.commit()
    return{"message":"Artikal je uspesno obrisan"}

@app.put("/articles/{article_id}")
def update_article(article_id: int,article:ArticleCreate,db: Session=Depends(get_db)):
    db_article=db.query(Artikli).filter(Artikli.id == article_id).first()

    if not db_article:
        raise HTTPException(status_code=404,detail="Artikal nije pronadjen")
    db_article.naziv=article.nazivArtikla
    db_article.sifraArtikla=article.sifraArtikla
    db_article.barkod = article.barkod
    db_article.cena = article.cena
    db_article.tarifaID = article.tarifaID
    db_article.jedMereID = article.jedMereID
    db_article.grupaID = article.grupaID
    db_article.prodavnicaID = article.prodavnicaID
    db_article.kolicina=article.kolicina
    db_article.usluga = article.usluga
    db_article.neaktivna = article.neaktivna

    db.commit()
    db.refresh(db_article)  # osveži instancu sa bazom
    return db_article