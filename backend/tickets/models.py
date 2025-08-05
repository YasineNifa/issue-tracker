from django.db import models


class Ticket(models.Model):
    STATUS_TO_DO = 1
    STATUS_IN_PROGRESS = 2
    STATUS_DONE = 3
    
    STATUS_CHOICES = (
        (STATUS_TO_DO, "To Do"),
        (STATUS_IN_PROGRESS, "In Progress"),
        (STATUS_DONE, "Done"),
    )
    title = models.CharField(max_length=100)
    description = models.TextField()
    status = models.PositiveSmallIntegerField(
        choices=STATUS_CHOICES,
        default=STATUS_TO_DO,
    )
    created_at= models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return self.title
    
    class Meta:
        ordering = ("-created_at",)
 