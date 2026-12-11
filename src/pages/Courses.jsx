
import { useEffect, useState } from "react";
import courses from "../data/courses";

import CourseCard from "../components/courses/CourseCard";
import DifficultySelector from "../components/courses/DifficultySelector";
import QuizView from "../components/courses/QuizView";
import useQuestions from "../hooks/useQuestions";


async function sendQuizResult(result) {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(result)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to send quiz result");
        }

        await response.json();

    } catch (error) {
        console.error("POST error:", error);
    }
}


function Courses() {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [difficulty, setDifficulty] = useState("easy");
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const { questions, loading, error } = useQuestions(
        selectedCourse,
        difficulty
    );

    function handleAnswer(questionIndex, answer) {
        if (selectedAnswers[questionIndex] !== undefined) {
            return;
        }

        const question = questions[questionIndex];
        const isCorrect = answer === question.correct_answer;

        const savedStats = JSON.parse(
            localStorage.getItem("theBigGStats")
        ) || {
            courses: {},
            quizzes: []
        };

        if (!savedStats.courses[selectedCourse.id]) {
            savedStats.courses[selectedCourse.id] = {
                easy: { correct: 0, incorrect: 0 },
                medium: { correct: 0, incorrect: 0 },
                hard: { correct: 0, incorrect: 0 }
            };
        }

        const difficultyStats =
            savedStats.courses[selectedCourse.id][question.difficulty];

        if (isCorrect) {
            difficultyStats.correct++;
        } else {
            difficultyStats.incorrect++;
        }

        localStorage.setItem(
            "theBigGStats",
            JSON.stringify(savedStats)
        );

        setSelectedAnswers((previousAnswers) => ({
            ...previousAnswers,
            [questionIndex]: answer
        }));

        console.log("Your answer:", answer);
        console.log("Correct answer:", question.correct_answer);
        console.log("Difficulty:", question.difficulty);
        console.log("Result:", isCorrect ? "CORRECT" : "INCORRECT");

        const answeredCount = Object.keys(selectedAnswers).length + 1;

        if (answeredCount === questions.length && !selectedCourse.fun) {
            const previousCorrect = Object.entries(selectedAnswers)
                .filter(([index, selectedAnswer]) =>
                    selectedAnswer === questions[Number(index)].correct_answer
                ).length;

            const finalCorrect = previousCorrect + (isCorrect ? 1 : 0);

            const quizResult = {
                courseId: selectedCourse.id,
                courseName: selectedCourse.name,
                difficulty: difficulty,
                correct: finalCorrect,
                total: questions.length,
                date: new Date().toISOString()
            };

            savedStats.quizzes.push(quizResult);

            sendQuizResult(quizResult);

            localStorage.setItem(
                "theBigGStats",
                JSON.stringify(savedStats)
            );

            console.log("QUIZ COMPLETED!");
            console.log("Final score:", finalCorrect, "/", questions.length);
        }
    }


    return (
        <div className="courses-page">
            {!selectedCourse ? (
                <>
                    <section className="courses-header">
                        <p className="section-label">EXPLORE YOUR KNOWLEDGE</p>
                        <h1>Choose your course</h1>
                        <p>Select a subject and test how much you know about it.</p>

                        <DifficultySelector
                            difficulty={difficulty}
                            onChange={setDifficulty}
                        />
                    </section>

                    <section>
                        <h2 className="course-section-title">MAIN COURSES</h2>

                        <div className="courses-grid">
                            {courses
                                .filter((course) => !course.fun)
                                .map((course) => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        onSelect={setSelectedCourse}
                                    />
                                ))}
                        </div>
                    </section>

                    <section className="fun-section">
                        <div className="fun-section-header">
                            <h2 className="course-section-title">ENTERTAINMENT</h2>
                            <span className="fun-label">FOR FUN ONLY</span>
                        </div>

                        <div className="courses-grid">
                            {courses
                                .filter((course) => course.fun)
                                .map((course) => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        onSelect={setSelectedCourse}
                                    />
                                ))}
                        </div>
                    </section>
                </>
            ) : (
                <>
                    <section className="quizzes-header">
                        <p className="section-label">
                            {selectedCourse.fun ? "FOR FUN" : "YOUR CHALLENGE"}
                        </p>

                        <span className="course-icon">{selectedCourse.icon}</span>
                        <h1>{selectedCourse.name} Quiz</h1>
                        <p>Difficulty: {difficulty}</p>

                        <button
                            className="start-button"
                            onClick={() => setSelectedCourse(null)}
                        >
                            ← Choose another course
                        </button>
                    </section>

                    <QuizView
                        questions={questions}
                        selectedAnswers={selectedAnswers}
                        onAnswer={handleAnswer}
                        loading={loading}
                        error={error}
                    />
                </>
            )}
        </div>
    );
}

export default Courses;
