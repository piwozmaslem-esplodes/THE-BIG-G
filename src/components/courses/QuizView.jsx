
import QuestionCard from "./QuestionCard";

function QuizView({ questions, selectedAnswers, onAnswer, loading, error }) {
    return (
        <section className="quiz-info">
            <h2>Test your knowledge!</h2>

            {loading && <p>Loading questions...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && questions.map((question, index) => (
                <QuestionCard
                    key={index}
                    question={question}
                    index={index}
                    selectedAnswer={selectedAnswers[index]}
                    onAnswer={onAnswer}
                />
            ))}
        </section>
    );
}

export default QuizView;
