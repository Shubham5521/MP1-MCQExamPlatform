# exam/serializers.py
from rest_framework import serializers
from .models import Question,Test,StudentAnswer,Results
from rest_framework import generics

class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = '__all__'


class TestSerializer(serializers.ModelSerializer):
    questions = QuestionSerializer(many=True, read_only=True)
    created_by_name = serializers.CharField(source='created_by.name', read_only=True)

    class Meta:
        model = Test
        fields = ['id', 'title', 'description', 'created_by', 'created_by_name', 'questions']



class ResultsSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.name', read_only=True)
    test_title = serializers.CharField(source='test.title', read_only=True)

    class Meta:
        model = Results
        fields = [
            'id',
            'student',
            'student_name',
            'test',
            'test_title',
            'total_questions',
            'attempted_questions',
            'correct_answers',
            'wrong_answers',
            'score',
            'percentage',
            'status',
            'time_taken',
            'submitted_on'
        ]



class StudentAnswerSerializer(serializers.ModelSerializer):
    question_text = serializers.CharField(source='question.text', read_only=True)

    class Meta:
        model = StudentAnswer
        fields = [
            'id',
            'student',
            'test',
            'question',
            'question_text',
            'selected_option',
            'is_correct',
            'time_taken'
        ]


class SubmitAnswerListSerializer(serializers.Serializer):
    answers = StudentAnswerSerializer(many=True)
