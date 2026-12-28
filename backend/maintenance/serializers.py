from rest_framework import serializers
from .models import MaintenanceConfig

class MaintenanceConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = MaintenanceConfig
        fields = ['is_maintenance_mode', 'end_date', 'message']