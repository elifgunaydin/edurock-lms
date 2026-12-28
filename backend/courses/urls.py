from django.urls import path
from .views import CourseListView, CourseDetailView, AddReviewView, AddCourseCommentView

urlpatterns = [
    path('courses/', CourseListView.as_view(), name='course-list'),
    path('courses/<slug:slug>/', CourseDetailView.as_view(), name='course-detail'),
    path('add-review/', AddReviewView.as_view(), name='add-review'),
    path('add-comment/', AddCourseCommentView.as_view(), name='add-comment'),
]