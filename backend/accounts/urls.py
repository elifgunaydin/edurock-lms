from django.urls import path

from .views import RegisterView, LoginView, InstructorListView, UserDashboardView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('instructors/', InstructorListView.as_view(), name='instructor-list'),
    path('dashboard/', UserDashboardView.as_view(), name='user-dashboard'),
]