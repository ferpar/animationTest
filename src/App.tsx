import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import {
    defaultLength,
    generateCirclePositions,
    useCircleData,
} from "./useCircleData";
import { motion } from "motion/react";

const circleSize = 20;

const width = 300;
const height = 200;

const margins = {
    top: circleSize,
    right: circleSize,
    bottom: circleSize,
    left: circleSize,
};

const circlePositions = generateCirclePositions(defaultLength);

function App() {
    const circles = useCircleData();

    return (
        <>
            <div>
                <a href="https://vite.dev" target="_blank">
                    <img src={viteLogo} className="logo" alt="Vite logo" />
                </a>
                <a href="https://react.dev" target="_blank">
                    <img
                        src={reactLogo}
                        className="logo react"
                        alt="React logo"
                    />
                </a>
            </div>
            <div>
                <svg
                    style={{
                        overflow: "visible",
                        border: "1px solid white",
                        height: `${height}px`,
                    }}
                >
                    {circles.map((circleData, i) => {
                        const circleX =
                            margins.left +
                            circlePositions[i]?.xRatio *
                                (width - 2 * margins.right);
                        const circleY =
                            margins.top +
                            circlePositions[i]?.yRatio *
                                (height - 2 * margins.bottom);
                        const circleColor =
                            circleData.status === "alert" ? "red" : "white";
                        const circleRadius = circleData?.activity * circleSize
                        return (
                            <motion.circle
                                key={i}
                                r={circleRadius}
                                cx={circleX}
                                cy={circleY}
                                fill={circleColor}
                                transition={{
                                    type: "spring",
                                    stiffness: 130,
                                    damping: 12,
                                }}
                                animate={{
                                    r: circleRadius,
                                    fill: circleColor,
                                }}
                            />
                        );
                    })}
                </svg>
            </div>
        </>
    );
}

export default App;
