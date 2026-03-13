from sqlalchemy import Column, DateTime,ForeignKey,Integer,Numeric, BigInteger,String,Boolean, Float
from sqlalchemy.orm import declarative_base
from database import Base
from sqlalchemy.orm import relationship



class Tarife(Base):
    __tablename__ = "Tarife"

    id = Column("ID", BigInteger, primary_key=True)
    nazivGrupe = Column("NazivGrupe", String(50))
    tip=Column("Tip",String(25))
    label=Column("Label",String(100))
    vrednost=Column("Vrednost",Integer)
    datum=Column("Datum",DateTime)

class Grupa(Base):
    __tablename__="Grupa"
    id=Column("ID",BigInteger,primary_key=True)
    naziv=Column("Naziv",String(50))
    firmaId=Column("FirmaID",Integer,ForeignKey("Firma.ID"))
    firma=relationship("Firma")

class Podgrupa(Base):
    __tablename__="Podgrupa"
    id=Column("ID",BigInteger,primary_key=True)
    naziv=Column("Naziv",String(50))
    grupaId=Column("GrupaID",BigInteger)

class Firma(Base):
    __tablename__="Firma"
    id=Column("ID",Integer,primary_key=True)
    naziv=Column("Naziv",String(150))
    pib=Column("PIB",String(15))
    matBroj=Column("MatBroj",String(8))
    mesto=Column("Mesto",String(50))
    adresa=Column("Adresa",String(50))
    ziroRacun=Column("ZiroRacun",String(50))

class Prodavnica(Base):
    __tablename__="Prodavnica"
    id=Column("ID",String(50),primary_key=True)
    naziv=Column("Naziv",String(150))
    lokacija=Column("Lokacija",String(100))
    firmaId=Column("FirmaId",Integer,ForeignKey("Firma.ID"))
    firma=relationship("Firma")

class JedMere(Base):
    __tablename__="JedMere"
    id=Column("ID",BigInteger,primary_key=True)
    naziv=Column("Naziv",String(500))

class Artikli(Base):
    __tablename__ = "Artikli"

    id = Column("ID", BigInteger, primary_key=True)
    naziv = Column("Naziv", String(500))
    sifraArtikla = Column("SifraArtikla", String(10))
    barkod = Column("Barkod", String(50))

    tarifaID = Column("TarifaID", BigInteger, ForeignKey("Tarife.ID"))
    jedMereID = Column("JedMereID", BigInteger,ForeignKey("JedMere.ID"))
    cena = Column("Cena", Numeric(18, 2))
    nCena = Column("NCena", Numeric(18, 2))
    grupaID = Column("GrupaID", BigInteger,ForeignKey("Grupa.ID"))
    podgrupaID = Column("PodgrupaID", BigInteger,ForeignKey("Podgrupa.ID"))

    opis = Column("Opis", String)
    kolicina = Column("Kolicina", Numeric(18, 2))

    zaSlanje = Column("ZaSlanje", Boolean)
    usluga = Column("Usluga", Boolean)
    neaktivna = Column("Neaktivna", Boolean)

    prodavnicaID = Column("ProdavnicaID", String(50),ForeignKey("Prodavnica.ID"))

    tarifa = relationship("Tarife")
    jedMere=relationship("JedMere")
    grupa=relationship("Grupa")
    podgrupa=relationship("Podgrupa")
    prodavnica=relationship("Prodavnica")
