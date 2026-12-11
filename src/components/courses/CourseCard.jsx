
function CourseCard({ course, onSelect }) {
    return (
        <div className={`course-card ${course.fun ? "fun-card" : ""}`}>
            <span className="course-icon">{course.icon}</span>

            <h2>{course.name}</h2>
            <p>{course.description}</p>

            <button
                className="start-button"
                onClick={() => onSelect(course)}
            >
                {course.fun ? "Play for fun →" : "Start learning →"}
            </button>
        </div>
    );
}

export default CourseCard;
