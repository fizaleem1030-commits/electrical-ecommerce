class Order(models.Model):
    PAYMENT_CHOICES = [('COD', 'Cash on Delivery'), ('BT', 'Bank Transfer')]
    STATUS_CHOICES = [('P', 'Pending'), ('S', 'Shipped'), ('D', 'Delivered')]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    address = models.TextField()
    payment_method = models.CharField(max_length=3, choices=PAYMENT_CHOICES)
    status = models.CharField(max_length=1, choices=STATUS_CHOICES, default='P')
    total_price = models.DecimalField(max_digits=10, decimal_places=2)

class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    price = models.DecimalField(max_digits=10, decimal_places=2) # Price at time of buy