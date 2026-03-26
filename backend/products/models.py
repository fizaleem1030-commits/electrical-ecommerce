from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    image = models.ImageField(upload_to='categories/', null=True, blank=True)

    def __str__(self):
        return self.name

class Product(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
    name = models.CharField(max_length=200)
    brand = models.CharField(max_length=100, default="Sufi") # Based on
    sku = models.CharField(max_length=50, unique=True, null=True, blank=True) # e.g. GOLDEN-01
    
    # Pricing
    price = models.DecimalField(max_digits=10, decimal_places=2) # Original Price
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True) # Sale Price
    
    description = models.TextField() # Main paragraph under title
    
    # Stock and Status
    stock = models.IntegerField(default=0)
    is_featured = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

    @property
    def sale_percentage(self):
        if self.price and self.discount_price:
            reduction = self.price - self.discount_price
            return int((reduction / self.price) * 100)
        return 0

# 1. Multiple Images Support (Gallery)
class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='products/gallery/')
    is_main = models.BooleanField(default=False) # Frontend gallery ki main image ke liye

# 2. Product Benefits (Those 3 specific cards: Energy, Convenience, Durability)
class ProductBenefit(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='product_benefits')
    title = models.CharField(max_length=100) # e.g. "ENERGY EFFICIENCY"
    description = models.TextField() # e.g. "Save on electricity bills..."

# 3. Technical Features (Bullet points at the bottom)
class TechnicalFeature(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='technical_features')
    feature_text = models.CharField(max_length=255) # e.g. "99.9% Copper winding motor"