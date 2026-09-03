from flask import Blueprint ,request , render_template, url_for
from db import dBase
from model import Category, Product

form = Blueprint(__name__)

@form.route('/ajout_categorie' , methods=['GET' ,'POST'])
def ajout() :
    try :
        if request.method == 'POST' :
            new_cat = request.form.get['category']
            dBase.session.add(new_cat)
            dBase.session.commit()
            
        if request.method == 'POST' :
            name = request.form.get('name')
            price = request.form.get('price')
            quantity = request.form.get('quantity')
            
            product = Product(name=name , price=price , quantity=quantity , id_category=new_cat.id)
            dBase.session.add(product)
            dBase.session.commit()
            return request.url(url_for('index'))
        
        else :
            return render_template('form.html')
    except Exception as e :
        dBase.session.rollback() # Annule le commit si une erreur survient
        print("Une erreur est survenue" , e)

def affichage() :
    try:
        category = Category.query.all() 
        return render_template('form.html', category=category)
    except Exception as e :
        print("Une erreur est survenue" , e)
        return "Une erreur est survenue lors de la récupération des données.", 500


