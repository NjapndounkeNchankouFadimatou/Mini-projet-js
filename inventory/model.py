from db import dBase

class Category(dBase.Model) :
   id = dBase.Column(dBase.Interger,primary_key=True)
   name = dBase.Column(dBase.String(20) ,nullable = False)

class Product(dBase.Model) :
   id = dBase.Column(dBase.Interger,primary_key=True)
   name = dBase.Column(dBase.String(20) ,nullable = False) 
   price = dBase.Column(dBase.Interger)
   quantity = dBase.Column(dBase.Float)
   id_category = dBase.Column(dBase.Interger , dBase.foreign_key('Category.id') , nullable = False)
   category = dBase.relationship('Category')