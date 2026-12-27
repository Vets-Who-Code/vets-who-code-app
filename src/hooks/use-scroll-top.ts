import { useEffect, useState } from "react";

// How long after the last scroll the page still counts as scrolling.
const SCROLL_IDLE_MS = 1500;

const useScrollTop = () => {
    const [stick, setStick] = useState(false);
    const [scrolling, setScrolling] = useState(false);
    const [returning, setReturning] = useState(false);
    const onClickHandler = () => {
        setReturning(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    useEffect(() => {
        let idleTimer: ReturnType<typeof setTimeout> | undefined;
        let lastPos = window.pageYOffset;

        const scrollHandler = () => {
            const scrollPos = window.pageYOffset;
            // The trip is over at the top, or when the visitor scrolls back down.
            if (scrollPos <= 0 || scrollPos > lastPos) {
                setReturning(false);
            }
            lastPos = scrollPos;
            setStick(scrollPos > 300);
            setScrolling(true);
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => {
                setScrolling(false);
                setReturning(false);
            }, SCROLL_IDLE_MS);
        };

        window.addEventListener("scroll", scrollHandler);
        return () => {
            clearTimeout(idleTimer);
            window.removeEventListener("scroll", scrollHandler);
        };
    }, []);

    return { stick, scrolling, returning, onClickHandler };
};

export default useScrollTop;
