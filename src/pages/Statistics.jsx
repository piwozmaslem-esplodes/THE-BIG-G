
import { useState } from "react";
import courses from "../data/courses";

function Statistics() {
    const [savedStats, setSavedStats] = useState(() => {
        return JSON.parse(localStorage.getItem("theBigGStats")) || {
            courses: {},
            quizzes: []
        };
    });

    const difficulties = ["easy", "medium", "hard"];

    const mainCourses = courses.filter((course) => !course.fun);
    const funCourses = courses.filter((course) => course.fun);

    let totalCorrect = 0;
    let totalIncorrect = 0;

    mainCourses.forEach((course) => {
        const courseStats = savedStats.courses[course.id];

        difficulties.forEach((level) => {
            totalCorrect += courseStats?.[level]?.correct || 0;
            totalIncorrect += courseStats?.[level]?.incorrect || 0;
        });
    });

    const totalAnswers = totalCorrect + totalIncorrect;

    const percentage = totalAnswers > 0
        ? Math.round((totalCorrect / totalAnswers) * 100)
        : 0;

    // Get the latest two completed quizzes
    const latestQuizzes = [...savedStats.quizzes].slice(-2).reverse();

    const latestQuiz = latestQuizzes[0];
    const previousQuiz = latestQuizzes[1];

    const latestPercentage = latestQuiz
        ? Math.round((latestQuiz.correct / latestQuiz.total) * 100)
        : 0;

    const previousPercentage = previousQuiz
        ? Math.round((previousQuiz.correct / previousQuiz.total) * 100)
        : 0;

    const difference = latestPercentage - previousPercentage;

    function clearStatistics() {
        const confirmed = window.confirm(
            "Are you sure you want to delete all statistics? This action cannot be undone."
        );

        if (!confirmed) return;

        localStorage.removeItem("theBigGStats");

        setSavedStats({
            courses: {},
            quizzes: []
        });
    }

    return (
        <div className="statistics-page">
            <section className="statistics-header">
                <p className="section-label">YOUR PROGRESS</p>
                <h1>Your Statistics</h1>
                <p>Track your learning progress and quiz results.</p>

                <button
                    className="clear-stats-button"
                    onClick={clearStatistics}
                >
                    Clear Statistics
                </button>
            </section>

            <section className="statistics-courses">
                {mainCourses.map((course) => {
                    const courseStats = savedStats.courses[course.id];

                    return (
                        <div className="statistics-card" key={course.id}>
                            <span className="course-icon">{course.icon}</span>
                            <h2>{course.name}</h2>

                            {difficulties.map((level) => (
                                <div className="stat-row" key={level}>
                                    <span>
                                        Correct guesses - {level}
                                    </span>

                                    <strong>
                                        {courseStats?.[level]?.correct || 0}
                                    </strong>
                                </div>
                            ))}
                        </div>
                    );
                })}
            </section>

            <section className="overall-statistics">
                <h2>Overall accuracy</h2>

                <div className="overall-numbers">
                    <div>
                        <strong className="correct-number">
                            {totalCorrect}
                        </strong>
                        <p>Correct answers</p>
                    </div>

                    <div>
                        <strong className="incorrect-number">
                            {totalIncorrect}
                        </strong>
                        <p>Incorrect answers</p>
                    </div>
                </div>

                <h3>{percentage}%</h3>
                <p>of all answers were correct</p>

                <div className="progress-bar">
                    <div style={{ width: `${percentage}%` }}></div>
                </div>
            </section>

            <section className="quiz-comparison">
                <h2>Latest quiz comparison</h2>

                {!latestQuiz ? (
                    <p>Complete your first quiz to see your results here.</p>
                ) : (
                    <>
                        <div className="comparison-cards">
                            <div className="comparison-card">
                                <p>Latest quiz</p>
                                <h3>{latestQuiz.courseName}</h3>
                                <span>{latestQuiz.difficulty}</span>
                                <strong>
                                    {latestQuiz.correct}/{latestQuiz.total}
                                </strong>
                                <p>{latestPercentage}% accuracy</p>
                            </div>

                            {previousQuiz ? (
                                <div className="comparison-card">
                                    <p>Previous quiz</p>
                                    <h3>{previousQuiz.courseName}</h3>
                                    <span>{previousQuiz.difficulty}</span>
                                    <strong>
                                        {previousQuiz.correct}/{previousQuiz.total}
                                    </strong>
                                    <p>{previousPercentage}% accuracy</p>
                                </div>
                            ) : (
                                <div className="comparison-card">
                                    <p>Previous quiz</p>
                                    <h3>No previous quiz</h3>
                                    <p>Complete another quiz to compare results.</p>
                                </div>
                            )}
                        </div>

                        {previousQuiz && (
                            <p className="comparison-result">
                                {difference > 0
                                    ? `Your accuracy increased by ${difference} percentage points!`
                                    : difference < 0
                                        ? `Your accuracy decreased by ${Math.abs(difference)} percentage points.`
                                        : "Your accuracy stayed the same!"}
                            </p>
                        )}
                    </>
                )}
            </section>

            <section className="fun-statistics">
                <div className="fun-statistics-header">
                    <div>
                        <p className="section-label">JUST FOR FUN</p>
                        <h2>Entertainment</h2>
                        <p>
                            These results don't count towards your main statistics.
                        </p>
                    </div>

                    <span className="fun-label">FOR FUN ONLY</span>
                </div>

                <div className="statistics-courses">
                    {funCourses.map((course) => {
                        const courseStats = savedStats.courses[course.id];

                        const correct = difficulties.reduce(
                            (total, level) =>
                                total + (courseStats?.[level]?.correct || 0),
                            0
                        );

                        const incorrect = difficulties.reduce(
                            (total, level) =>
                                total + (courseStats?.[level]?.incorrect || 0),
                            0
                        );

                        return (
                            <div
                                className="statistics-card fun-statistics-card"
                                key={course.id}
                            >
                                <span className="course-icon">{course.icon}</span>
                                <h2>{course.name}</h2>

                                <div className="stat-row">
                                    <span>Correct answers</span>
                                    <strong>{correct}</strong>
                                </div>

                                <div className="stat-row">
                                    <span>Incorrect answers</span>
                                    <strong>{incorrect}</strong>
                                </div>

                                <p className="fun-note">
                                    Not included in overall accuracy
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

export default Statistics;
