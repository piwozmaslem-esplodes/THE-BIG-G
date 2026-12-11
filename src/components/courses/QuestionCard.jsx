
function decodeHTML(html) {
    const text = document.createElement("textarea");
    text.innerHTML = html;
    return text.value;
}

function QuestionCard({ question, index, selectedAnswer, onAnswer }) {
    const answers = [
        ...question.incorrect_answers,
        question.correct_answer
    ].sort();

    return (
        <div className="question-card">
            <h3>
                {index + 1}. {decodeHTML(question.question)}
            </h3>

            <div className="answers-list">
                {answers.map((answer, answerIndex) => {
                    let answerClass = "";

                    if (selectedAnswer !== undefined) {
                        if (answer === question.correct_answer) {
                            answerClass = "correct";
                        } else if (answer === selectedAnswer) {
                            answerClass = "incorrect";
                        }
                    }

                    return (
                        <button
                            key={answerIndex}
                            className={`answer-button ${answerClass}`}
                            onClick={() => onAnswer(index, answer)}
                            disabled={selectedAnswer !== undefined}
                        >
                            {decodeHTML(answer)}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default QuestionCard;
