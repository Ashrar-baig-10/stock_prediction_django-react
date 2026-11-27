from django.shortcuts import render
from .serializers import UserSerializer
from rest_framework import (generics,views)
from django.contrib.auth.models import User
from rest_framework.permissions import (AllowAny,IsAuthenticated)
from rest_framework.response import Response
# Create your views here.

class RegisterView(generics.CreateAPIView):
    # createapiview- creates objects in db
    queryset=User.objects.all
    serializer_class=UserSerializer
    permission_classes=[AllowAny]

class ProtectedView(views.APIView):
    # views accessed by only authenticated users
    permission_classes=[IsAuthenticated]

    def get(self,request):
        response={
            'status':'Request was permitted'
        }
        return Response(response)