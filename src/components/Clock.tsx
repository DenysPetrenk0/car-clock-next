"use client";

import { useTime } from "@/hooks/useTime";

export default function Clock() {
    const { hours, minutes, seconds } = useTime();

    return (
        <div>
            {hours}:{minutes}:{seconds}
        </div>
    );
}