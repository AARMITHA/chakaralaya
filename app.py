from flask import Flask, render_template

app = Flask(__name__)



# =========================
# HOME PAGE
# =========================

@app.route('/')
def home():

    return render_template('index.html')



# =========================
# PAGE 2
# =========================

@app.route('/page2')
def page2():

    return render_template('index.html')



# =========================
# PAGE 3
# =========================

@app.route('/page3')
def page3():

    return render_template('index.html')



# =========================
# PAGE 4
# =========================

@app.route('/page4')
def page4():

    return render_template('index.html')



# =========================
# PAGE 5
# =========================

@app.route('/page5')
def page5():

    return render_template('index.html')



# =========================
# DOWNLOAD WORD
# =========================

@app.route('/download-word')
def download_word():

    return "Word Download Feature Coming Soon"



# =========================
# DOWNLOAD EXCEL
# =========================

@app.route('/download-excel')
def download_excel():

    return "Excel Download Feature Coming Soon"



# =========================
# PRINT PAGE
# =========================

@app.route('/print')
def print_page():

    return render_template('index.html')



# =========================
# ERROR HANDLER
# =========================

@app.errorhandler(404)
def page_not_found(error):

    return render_template('index.html')



# =========================
# ERROR HANDLER 500
# =========================

@app.errorhandler(500)
def internal_error(error):

    return render_template('index.html')



# =========================
# RUN APP
# =========================

if __name__ == '__main__':

    app.run(

        debug=True,

        host='0.0.0.0',

        port=5000
    )