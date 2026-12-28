from django.urls import path
from .views import MaintenanceStatusView, ErrorPageSettingsView

urlpatterns = [
    path('status/', MaintenanceStatusView.as_view(), name='maintenance-status'),
    path('site-settings/error-page/', ErrorPageSettingsView.as_view(), name='error-page'),
]