
import { useEffect, useState } from "react";

function useQuestions(selectedCourse, difficulty) {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!selectedCourse) return;

        const controller = new AbortController();
        let timedOut = false;
        let cancelled = false;

        setLoading(true);
        setError("");
        setQuestions([]);

        const timeout = setTimeout(() => {
            timedOut = true;
            controller.abort();
        }, 10000);

        fetch(
            `https://opentdb.com/api.php?amount=10&category=${selectedCourse.category}&difficulty=${difficulty}&type=multiple`,
            { signal: controller.signal }
        )


        /* 
        new Promise((resolve) => setTimeout(resolve, 15000))
            .then(() => fetch(
                `https://opentdb.com/api.php?amount=10&category=${selectedCourse.category}&difficulty=${difficulty}&type=multiple`,
                { signal: controller.signal }
            ))
        */


            .then((response) => {
                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                return response.json();
            })
            .then((data) => {
                if (data.response_code !== 0) {
                    throw new Error("No questions available");
                }

                if (!cancelled) {
                    setQuestions(data.results);
                }
            })
            .catch((error) => {
                if (cancelled) return;

                if (timedOut) {
                    setError("Request timed out. Please try again.");
                } else if (error.name !== "AbortError") {
                    setError(error.message);
                }
            })
            .finally(() => {
                clearTimeout(timeout);

                if (!cancelled) {
                    setLoading(false);
                }
            });
        return () => {
            cancelled = true;
            clearTimeout(timeout);
            controller.abort();
        };

    }, [selectedCourse, difficulty]);

    return { questions, loading, error };
}

export default useQuestions;
