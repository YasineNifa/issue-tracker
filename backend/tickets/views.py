from django_filters.rest_framework import DjangoFilterBackend
from rest_framework import viewsets, filters, permissions

from tickets.filters import TicketFilter
from tickets.serializers import TicketSerializer
from tickets.models import Ticket


class TicketViewSet(viewsets.ModelViewSet):
    serializer_class = TicketSerializer
    queryset = Ticket.objects.all()
    filterset_class = TicketFilter
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "description"]
    ordering_fields = ["created_at", "updated_at"]
    permission_classes = [permissions.IsAuthenticated]

