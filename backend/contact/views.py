from rest_framework import generics
from .models import ContactMessage
from .serializers import ContactMessageSerializer

class ContactMessageCreateView(generics.CreateAPIView):
    """
    Sadece POST isteklerini kabul ederek gelen iletişim formunu kaydeder.
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer