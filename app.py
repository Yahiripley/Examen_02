from flask import Flask, jsonify, request, render_template, request
from entities.palindrome import Palindrome
from entities.sorteo import Sorteo
app = Flask(__name__)

#Esta sera la ruta index (De la pagina principal)
@app.route("/")
def index():
    return render_template("index.html")

@app.route("/math")
def math():
    return render_template("math.html")

@app.route("/pegazulejo")
def pegazulejo():
    return render_template("pegazulejo.html")

@app.route("/palindrome", methods=['GET', 'POST'])
def palindrome():
    if request.method == 'POST':
        phrase = request.form.get('input-phrase', '')
        p = Palindrome(phrase)
        result = p.is_palindrome()
        return render_template('result.html', resultado = result)
    return render_template("palindrome.html")


@app.route("/sorteo", methods=['GET', 'POST'])
def sorteo():
    if request.method == 'POST':
        number = request.form.get('input-valueN1', '')
        n = Sorteo(number)
        resultNumber = n.is_winner()
        return render_template('resultSorteo.html', resultadoSorteo = resultNumber)
    return render_template("sorteo.html")



if __name__ == "main":
    #Ejecuta Flask con la configuracion predeterminada,
    #Localhost (127.0.0.1) No permite conexiones externas
    #Puerto 5000
    #App.run()

    #Lo cambiamos para permitir conexiones internas desde
    app.run(host="0.0.0.0.", port=80)