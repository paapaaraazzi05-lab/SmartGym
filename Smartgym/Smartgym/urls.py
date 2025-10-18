"""
URL configuration for Smartgym project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from .import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('',views.home),
    path('feedback/',views.feedback, name="feedback"),
    path('login/',views.login, name="login"),
    path('register/',views.register, name="register" ),
    path('feedback_data/',views.feedback_view, name="feedbackdata" ),
    path('register_data/',views.register_data, name="registerdata"),
    path('validate_login/',views.validate_login, name="validatelogin"),
    path('dashboard/',views.dashboard, name="dashboard" ),
    path('menclasses/',views.menclasses, name="menclasses" ),
    path('menSection/',views.menSection, name="trainerform" ),
    path('trainer_portfolio/',views.trainer_portfolio, name="trainerportfolio" ),
    path('trainer_form/',views.trainer_form, name="trainerform" ),
    path('trainer_form/',views.trainers, name="trainerform" ),
    path('spa/',views.spa, name="spa" ),
    path('youth_corner/',views.youth_corner, name="youth_corner" ),
    path('workouts/',views.workouts, name="workouts" ),
    path('diet/',views.diet, name="diet" ),
]
