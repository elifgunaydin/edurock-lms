from rest_framework import serializers
from .models import ContactMessage

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'service_type', 'phone', 'message', 'created_at']
        read_only_fields = ['id', 'created_at']