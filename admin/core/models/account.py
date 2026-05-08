from django.contrib.auth.models import User
from django.db import models

class UserProfile(models.Model):
    class Role(models.TextChoices):
        PO = 'PO', 'Product owner'
        LEAD = 'LEAD', 'Lead Developer'
        SENIOR = 'SENIOR', 'Senior Developer'
        MID = 'MID', 'Mid Developer'
        JUNIOR = 'JUNIOR', 'Junior Developer'
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(
        max_length=10,
        choices=Role.choices,
        default=Role.JUNIOR,
        db_default=Role.JUNIOR
    )
    def __str__(self):
        return self.user.username