from flask import Flask
from db import dBase
from flask_migrate import Migrate
from routes.form import form 


app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///base.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False 
dBase.init_app(app)
migration = Migrate(app, dBase)

app.register_blueprint(form , url_prefix="")

app.route('/')
def intro() :
    return "<h1>Bonjour</h1>"

if __name__ == '__main__' :
    app.run(debug=True)