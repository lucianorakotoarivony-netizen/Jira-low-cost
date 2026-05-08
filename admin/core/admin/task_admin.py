from django.contrib import admin
from django.core.exceptions import ValidationError
from ..models import Task

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ['id', 'title', 'status', 'priority', 'difficulty', 'assigned_to', 'created_at']
    list_filter = ['status', 'priority', 'difficulty']
    search_fields = ['title', 'description']
    readonly_fields = ['created_at', 'updated_at', 'canceled_at', 'canceled_by', 'created_by', 'status']
    
    fieldsets = (
        ('Informations', {
            'fields': ('title', 'description')
        }),
        ('Statut', {
            'fields': ('status', 'priority', 'difficulty')
        }),
        ('Assignation', {
            'fields': ('assigned_to', 'created_by')
        }),
        ('Annulation', {
            'fields': ('cancel_reason', 'canceled_by', 'canceled_at'),
            'classes': ('collapse',),
        }),
        ('Dates', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',),
        }),
    )
    
    def get_readonly_fields(self, request, obj=None):
        readonly = list(super().get_readonly_fields(request, obj))
        if obj and obj.assigned_to is not None:
            readonly.extend(['title', 'description', 'status', 'priority', 'difficulty', 'created_by', 'assigned_to'])
        return readonly
    
    def save_model(self, request, obj, form, change):
        if not change and obj.assigned_to is not None:
            obj.status = 'pending'
        if not change:
            obj.created_by = request.user
        if change:
            current_db = Task.objects.get(pk=obj.pk)
            if current_db.assigned_to is not None and current_db.assigned_to != obj.assigned_to:
                raise ValidationError("Tâche déjà prise. Veuillez rafraichir la page.")
        super().save_model(request, obj, form, change)
