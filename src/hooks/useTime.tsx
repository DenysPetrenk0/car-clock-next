"use client";

import { useEffect, useState } from "react";

export interface Time {
    hours: string;
    minutes: string;
    seconds: string;
}

export function useTime(): Time {
    const [time, setTime] = useState<Time>(() => {
        const now = new Date();
        return {
            hours: String(now.getHours()).padStart(2, "0"),
            minutes: String(now.getMinutes()).padStart(2, "0"),
            seconds: String(now.getSeconds()).padStart(2, "0"),
        };
    });

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setTime({
                hours: String(now.getHours()).padStart(2, "0"),
                minutes: String(now.getMinutes()).padStart(2, "0"),
                seconds: String(now.getSeconds()).padStart(2, "0"),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return time;
}
