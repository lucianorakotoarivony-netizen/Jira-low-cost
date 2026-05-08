from jose import jwt
from django.contrib.auth import authenticate
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from django.contrib.auth.models import User
from decouple import config
@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username = username, password = password)

    if user == None:
        return Response({'error':'Identifiants invalides'}, status=status.HTTP_401_UNAUTHORIZED)
    
    try:
        role = user.userprofile.role
    except User.userprofile.RelatedObjectDoesNotExist:
        role = 'JUNIOR'
    private_key = config('JWT_PRIVATE_KEY')
    payload = {
        'sub': user.id,
        'username': user.username,
        'role':role,
    }
    token = jwt.encode(payload, private_key,algorithm=config('algorithm'))
    return Response({
        'token':token,
        'user':{
            'id':user.id,
            'username':user.username,
            'role':role,
        }
    })