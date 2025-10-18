
import pyodbc
from django.shortcuts import render, redirect
from django.http import HttpResponse
from django.db import connection
from datetime import datetime

Connection = pyodbc.connect(
    'Driver={ODBC Driver 17 for SQL Server};'
    'Server=DESKTOP-MSG8GDB\SQLEXPRESS;'
    'Database=Smartgym;'
    'Trusted_Connection=yes;'
)
cursor=Connection.cursor()

import pyodbc
from django.shortcuts import render
from django.db import connection 
from django.http import HttpResponse

# List all installed ODBC drivers

from django.shortcuts import render
def home(request):
    return render(request,'home.html')
def login(request):
    return render(request,'login.html')
def register(request):
    return render(request,'register.html')
def feedback(request):
    return render(request,'feedback.html')
def trainer_portfolio(request):
    return render(request,'trainer_portfolio.html')
def trainer_form(request):
    return render(request,'trainer_form.html')
def spa(request):
    return render(request,'spa.html')
def youth_corner(request):
    return render(request,'youth_corner.html')
def menSection(request):
    return render(request,"menclasses.html")
def workouts(request):
    return render(request,'workouts.html')
def diet(request):
    return render(request,'diet.html')
def dashboard(request):
    return render(request,'dashboard.html')


def feedback_view(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        message = request.POST.get("message")
        cursor.execute("INSERT INTO dbo.Feedback (name, email, feedback) VALUES (?, ?, ?)",[name, email, message])
        Connection.commit()
    return render(request, "home.html",{'msg':'Thanks for Sharing feedback'})  

def register_data(request):
    if request.method == "POST":
        name = request.POST.get("username")
        email = request.POST.get("email")
        password = request.POST.get("password")
        age = request.POST.get("age")
        gender = request.POST.get("gender")
        cursor.execute("INSERT INTO dbo.register (username, email, password, age, gender) VALUES (?, ?, ?, ?, ?)",[name, email, password, age, gender])
        Connection.commit()
    return render(request, "login.html",{'msg':'Thanks for Registering...'}) 

def validate_login(request):
    if request.method == "POST":
        email = request.POST.get("email")
        password = request.POST.get("password")
        cursor.execute("select * from Register where email=? and password=? ",[ email, password])
        result=cursor.fetchall()
        print(result)
        if len(result)>0:
            return render(request, "dashboard.html",{'msg':'Thanks for Login...','email':email,'name':result[0][1]})
        else:
            return render(request, 'login.html')            
    return render(request,'login.html')



from django.shortcuts import render, redirect
from django.http import HttpResponse
from django.db import connection
from datetime import datetime

# -------------------------------
# Men Membership
# -------------------------------
def menclasses(request):
    if request.method == "POST":
        try:
            # Collect form data
            name = request.POST.get("name")
            membership_start = request.POST.get("membership_start")
            membership_end = request.POST.get("membership_end")
            mobile_number = request.POST.get("mobile_number")
            age = request.POST.get("age") 
            gender = request.POST.get("gender")
            grace_period =request.POST.get("grace_period") 
            payment = request.POST.get("payment") 
            trainer = request.POST.get("trainer")
            payment_mode = request.POST.get("payment_mode")

            membership_plan = request.POST.get("membership_plan")
            cursor.execute("""INSERT INTO members (name, membership_start, membership_end, mobile_number,age, gender, grace_period, payment, trainer, membership_plan, payment_mode) 
                           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"""
                , [
                    name,
                    membership_start,
                    membership_end,
                    mobile_number,
                    age,
                    gender,
                    grace_period,
                    payment,
                    trainer,
                    membership_plan,
                    payment_mode
                ])
            cursor.commit()
            print([name,membership_start,membership_end,mobile_number,age,gender,grace_period,payment,trainer,membership_plan, payment_mode])
            return render(request, "dashboard.html")
        except Exception as e:
            return HttpResponse(f"<h2>❌ Error: {e}</h2>")

    return render(request, "menclasses.html")


# -------------------------------
# General Add Member (any gender)
# -------------------------------
def add_member(request):
    if request.method == "POST":
        try:
            name = request.POST.get("name")
            membership_start = request.POST.get("membership_start")
            membership_end = request.POST.get("membership_end")
            mobile_number = request.POST.get("mobile_number")
            age = int(request.POST.get("age") or 0)
            gender = request.POST.get("gender")
            grace_period = int(request.POST.get("grace_period") or 0)
            payment = float(request.POST.get("payment") or 0)
            trainer = request.POST.get("trainer")
            membership_plan = request.POST.get("membership_plan")

            with connection.cursor() as cursor:
                cursor.execute("""
                    INSERT INTO dbo.Members
                    (name, membership_start, membership_end, mobile_number, age, gender, grace_period, payment, trainer, membership_plan)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, [
                    name,
                    membership_start,
                    membership_end,
                    mobile_number,
                    age,
                    gender,
                    grace_period,
                    payment,
                    trainer,
                    membership_plan
                ])
            return render(request, "success.html", {"msg": "Member added successfully!"})
        except Exception as e:
            return HttpResponse(f"<h2>❌ Error: {e}</h2>")

    return render(request, "menclasses.html")


def trainers(request):
        if request.method == "POST":
            photo = request.POST.get("photo")
            name = request.POST.get("name")
            certification = request.POST.get("certification")
            experience = request.POST.get("experience")
            specialization = request.POST.get("specialization")
            achievements = request.POST.get("achievements")
            contact = request.POST.get("contact")
            availability = request.POST.get("availability")
            print(photo, name, certification, experience, specialization, achievements, contact, availability)
            cursor.execute("""
                           INSERT INTO trainers (photo, name, certification, experience, specialization, achievements, contact, availability) 
                           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                           """,[photo, name, certification, experience, specialization, achievements, contact, availability])
            Connection.commit()
            return render(request, "home.html",{'msg':'Thanks for Registering...'})




 


