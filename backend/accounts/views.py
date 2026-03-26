from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import User
from .serializers import UserSerializer

class RegisterView(generics.CreateAPIView):
    """
    Handles user registration. 
    Anyone can access this endpoint to create an account.
    """
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = UserSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            # Create user and hash the password correctly
            user = User.objects.create_user(
                email=serializer.validated_data['email'],
                username=serializer.validated_data['username'],
                password=request.data.get('password'),
                phone_number=request.data.get('phone_number', ''),
                address=request.data.get('address', '')
            )
            return Response({
                "user": UserSerializer(user).data,
                "message": "User created successfully. Now login to get your token."
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UserDetailView(generics.RetrieveUpdateAPIView):
    """
    Handles fetching and updating the logged-in user's profile.
    Requires a valid JWT Access Token in the header.
    """
    serializer_class = UserSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        # This ensures the user only gets THEIR own profile
        return self.request.user