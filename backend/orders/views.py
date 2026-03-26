from rest_framework import viewsets, permissions
from .models import Order
from .serializers import OrderSerializer

class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    # Only logged-in users can access this
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Filter orders so users only see their own data
        return Order.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Automatically attach the logged-in user to the new order
        serializer.save(user=self.request.user)