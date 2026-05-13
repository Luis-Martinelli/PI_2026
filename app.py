from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/login', methods=['POST', 'GET'])
def login():
    error = None
    if request.method == 'POST':
        if valid_login(request.form['username'],
                       request.form['password']):
            return log_the_user_in(request.form['username'])
        else:
            error = 'Invalid username/password'
    
    return render_template('login.html', error=error)

@app.route('/user/<username>')
def profile(username):
    return f'{username}\'s profile'

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/veiculos")
def veiculos():
    return render_template("veiculos.html")

@app.route("/estoque")
def estoque():
    return render_template("estoque.html")

@app.route("/relatorios")
def relatorios():
    return render_template("relatorios.html")

@app.route("/resultado", methods=["POST"])
def resultado():
    nome = request.form.get("nome")
    return f"Olá, {nome}! Seu formulário foi enviado com sucesso."

if __name__ == "__main__":
    app.run(debug=True)
