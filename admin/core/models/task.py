from django.db import models
from django.contrib.auth.models import User
from django.db.models.functions import Now

class Task(models.Model):
    class Status(models.TextChoices):
        TODO = 'todo', 'A faire'
        IN_PROGRESS = 'in_progress', 'En cours'
        DONE = 'done', 'Terminé'
        PENDING = 'pending', 'En attente'
        CANCELED = 'canceled', 'Annulé'
    
    class Priority(models.TextChoices):
        LOW = 'low', 'Basse'
        MEDIUM = 'medium', 'Moyenne'
        HIGH = 'high', 'Haute'
    
    class Difficulty(models.TextChoices):
        JUNIOR = 'junior', 'Junior'
        MID = 'mid', 'MID'
        SENIOR = 'senior', 'SENIOR'
        LEAD = 'lead', 'Lead'

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.TODO,
        db_default=Status.TODO,
    )
    priority = models.CharField(
        max_length=10,
        choices=Priority.choices,
        default=Priority.MEDIUM,
        db_default=Priority.MEDIUM
    )
    difficulty = models.CharField(
        max_length=10,
        choices=Difficulty.choices,
        default=Difficulty.SENIOR,
        db_default=Difficulty.SENIOR
    )
    assigned_to = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='tasks',
        db_column='assignedTo'
    )
    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='created_task',
    )
    created_at = models.DateTimeField(db_default=Now(), auto_now_add=True)
    updated_at = models.DateTimeField(db_default=Now(), auto_now=True)
    canceled_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='canceled_task',
    )
    canceled_at = models.DateTimeField(db_default=Now(), auto_now=True)
    cancel_reason = models.TextField(blank=True, null=True, db_column="cancelReason")

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title
    
