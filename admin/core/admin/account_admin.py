
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.models import User
from django.contrib import admin
from ..models import UserProfile

class UserProfileAdmin(UserAdmin):
    def get_queryset(self, request):
        qs = super().get_queryset(request)
        if request.user.is_superuser:
            return qs
        return qs.filter(pk=request.user.pk)
    
    def has_change_permission(self, request, obj=None):
        if obj is None:
            return True
        return obj.pk == request.user.pk or request.user.is_superuser
    
    def has_delete_permission(self, request, obj=None):
        return request.user.is_superuser

    def get_fieldsets(self, request, obj=None):
        if request.user.is_superuser:
            return super().get_fieldsets(request, obj)
        return [
        (None, {'fields': ['username', 'email', 'first_name', 'last_name']})
    ]

    def get_readonly_fields(self, request, obj=None):
        return ['user', 'role']
    
    def has_view_permission(self, request, obj=None):
        if obj is None:
            return True
        return obj.pk == request.user.pk or request.user.is_superuser
admin.site.unregister(User)
admin.site.register(User, UserProfileAdmin)

admin.site.register(UserProfile)
