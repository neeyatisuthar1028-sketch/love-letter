from flask import Flask, render_template
from flask_mysqldb import MySQL

app = Flask(__name__)

app.config['MYSQL_HOST'] = 'localhost'
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = 'neeyati@1028'
app.config['MYSQL_DB'] = 'loveletter'

mysql = MySQL(app)

def log_visit():
    cur = mysql.connection.cursor()
    cur.execute("INSERT INTO visits() VALUES()")
    mysql.connection.commit()
    cur.close()

@app.route('/')
def index():
    log_visit()
    return render_template('index.html')

@app.route('/choice')
def choice():
    return render_template('choice.html')

@app.route('/message')
def message():
    return render_template('message.html')

@app.route('/letter')
def letter():
    return render_template('letter.html')

if __name__ == '__main__':
    app.run(debug=True)