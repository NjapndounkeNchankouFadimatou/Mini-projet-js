from flask import Blueprint ,request , render_template, url_for
from db import dBase
from model import Category, Product

product = Blueprint(__name__)

    
    

@product.route('/products')
def affichage_produit() :
    produits = Product.query.all()
    render_template('index.html' ,products=produits)
    
@product.route('/product/delete/<int:product_id>')
def delete_product(product_id) :
    deletedProduct = Product.query.remove(product_id)
    render_template('index.html')
    