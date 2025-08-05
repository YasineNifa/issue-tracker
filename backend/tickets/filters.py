import django_filters

from tickets.models import Ticket


class TicketFilter(django_filters.FilterSet):
    status = django_filters.ChoiceFilter(choices=Ticket.STATUS_CHOICES)


    class Meta:
        model = Ticket
        fields = {
            "title": ["icontains"]
        }

