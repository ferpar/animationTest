import { useState, useEffect } from "react";

export const defaultLength = 10;

export const generateCirclePositions = (length: number) => {
    const generatedPositions = Array.from({ length: length }).map(() => {
        return { xRatio: Math.random(), yRatio: Math.random() };
    });
    return generatedPositions;
};

const generateCircles = (length: number) => {
    return Array.from({ length: length }).map((_, i) => ({
        id: i,
        activity: Math.random(), // 0.0 to 1.0
        status: Math.random() > 0.8 ? "alert" : "normal",
    }));
};

export const useCircleData = () => {
    const [circles, setCircles] = useState(generateCircles(defaultLength));

    useEffect(() => {
        const interval = setInterval(() => {
            setCircles(generateCircles(defaultLength));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return circles;
};
