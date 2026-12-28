from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from .models import MaintenanceConfig, SiteSetting
from .serializers import MaintenanceConfigSerializer
from drf_spectacular.utils import extend_schema
from drf_spectacular.types import OpenApiTypes


class MaintenanceStatusView(APIView):
    """
    Sitenin bakım modunda olup olmadığını ve sayaç tarihini döner.
    """

    @extend_schema(responses=OpenApiTypes.OBJECT)
    def get(self, request):
        # Veritabanındaki ilk ayar satırını getirir
        config = MaintenanceConfig.objects.first()

        # Eğer admin panelinden henüz hiç ayar oluşturulmadıysa çökmesin diye varsayılan boş bir veri dönelim
        if not config:
            return Response({
                "is_maintenance_mode": False,
                "end_date": None,
                "message": ""
            }, status=status.HTTP_200_OK)

        serializer = MaintenanceConfigSerializer(config)
        return Response(serializer.data, status=status.HTTP_200_OK)


class ErrorPageSettingsView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        settings = SiteSetting.objects.filter(key_name__startswith='error')
        data = {setting.key_name: setting.field_value for setting in settings}

        default_data = {
            "error_title": "Oops... It looks like you're lost!",
            "error_description": "Oops! The page you are looking for does not exist. It might have been moved or deleted.",
            "error_image": "/assets/images/icon/error__1.png"
        }

        default_data.update(data)
        return Response(default_data)