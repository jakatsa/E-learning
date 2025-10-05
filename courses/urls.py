from django.urls import path
from .views import (
    CourseListView, CourseDetailView,
    EnrollmentListView, mark_course_completed,
    RegisterView,LogoutView,enroll_in_course
)

urlpatterns = [
    path('', CourseListView.as_view(), name='course-list'),
    path('<int:pk>/', CourseDetailView.as_view(), name='course-detail'),
    path('enrollments/', EnrollmentListView.as_view(), name='enrollment-list'),
    path('<int:course_id>/complete/', mark_course_completed, name='course-complete'),
    path('<int:course_id>/enroll/', enroll_in_course, name='enroll-course'),

    # User registration
    path('register/', RegisterView.as_view(), name='register'),
    path('logout/', LogoutView.as_view(), name='logout'),
]
