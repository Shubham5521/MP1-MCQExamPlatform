from django.urls import path
from .views import (
    student_login,
    faculty_login,
    get_tests,
    QuestionViewSet,
    get_questions_by_test,
    TestListCreate,
    QuestionListCreate,
    upload_mcq_file,
    upload_mcq_create_test,
    save_answer, 
    submit_test, 
    get_result
)
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'questions', QuestionViewSet)

urlpatterns = [
    path("api/student-login/", student_login, name="student-login"),
    path("api/faculty-login/", faculty_login, name="faculty-login"),
    path("api/available-tests/", get_tests, name="available-tests"),
    path("api/tests/", TestListCreate.as_view(), name="test-list-create"),
    path("api/questions/", QuestionListCreate.as_view(), name="question-list-create"),
    path("questions/test/<int:test_id>/", get_questions_by_test, name="questions-by-test"),
    path("api/upload-mcq/", upload_mcq_file, name="upload-mcq"),
    path("api/upload-mcq-create-test/", upload_mcq_create_test, name="upload-mcq-create-test"),
    path('save-answer/', save_answer),
    path('submit-test/', submit_test),
    path('get-result/<int:student_id>/<int:test_id>/', get_result),
]

urlpatterns += router.urls
