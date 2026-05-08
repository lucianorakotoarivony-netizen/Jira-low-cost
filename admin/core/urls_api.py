from django.urls import path
from .views_api import login

urlpatterns=[
    path('login/', login, name='login')
]