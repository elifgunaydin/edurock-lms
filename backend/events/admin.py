from django.contrib import admin
from .models import Sponsor, EventCategory, Event, EventRegistration

admin.site.register(Sponsor)
admin.site.register(EventCategory)
admin.site.register(Event)
admin.site.register(EventRegistration)