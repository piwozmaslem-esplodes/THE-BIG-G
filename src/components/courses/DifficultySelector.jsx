
function DifficultySelector({ difficulty, onChange }) {
    return (
        <div className="difficulty-selection">
            <h3>Choose difficulty</h3>

            <div className="difficulty-options">
                {["easy", "medium", "hard"].map((level) => (
                    <button
                        key={level}
                        className={`difficulty-button ${
                            difficulty === level ? "active" : ""
                        }`}
                        onClick={() => onChange(level)}
                    >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default DifficultySelector;
