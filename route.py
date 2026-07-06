from app.controllers.application import Application
from bottle import Bottle, route, run, request, static_file
from bottle import redirect, template, response

app = Bottle()
ctl = Application()

#-----------------------------------------------------------------------------
# Rotas:

@app.route('/static/<filepath:path>')
def serve_static(filepath):
    return static_file(filepath, root='./app/static')

@app.route('/helper')
def helper(info= None):
    return ctl.render('helper')

#-----------------------------------------------------------------------------
# Rota da Loja de Relógios:

@app.route('/')
def index():
    # Isso vai renderizar o arquivo views/loja.html automaticamente
    return template('loja')

#-----------------------------------------------------------------------------

if __name__ == '__main__':
    # Roda o servidor na porta 8080 configurada no seu Docker
    run(app, host='0.0.0.0', port=8080, debug=True)