import sqlite3 as sql


def sqlhandler(db, command):
    con = sql.connect(db)
    cur = con.cursor()
    cur.execute(command)
    con.commit()
