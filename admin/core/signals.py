from django.db.models.signals import post_save
from django.contrib.auth.models import User, Permission
from django.dispatch import receiver
from .models import UserProfile

@receiver(post_save, sender=User)
def handle_user_save(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.get_or_create(user=instance)
    
    if instance.is_staff:
        try:
            for codename in ['change_user', 'view_user', 'change_userprofile', 'view_userprofile']:
                permission = Permission.objects.get(codename=codename)
                instance.user_permissions.add(permission)
        except Permission.DoesNotExist:
            pass