import { useScrollTop } from "@hooks";
import clsx from "clsx";
import { useState } from "react";

const ScrollToTop = () => {
    const { stick, scrolling, returning, onClickHandler } = useScrollTop();
    const [hovered, setHovered] = useState(false);
    const visible = stick && (scrolling || hovered);

    return (
        <button
            aria-label="Scroll to top"
            type="button"
            className={clsx(
                "tw-fixed tw-bottom-15 tw-right-7.5 tw-z-50 tw-inline-flex tw-h-15 tw-w-15 tw-items-center tw-justify-center tw-overflow-hidden tw-rounded-full tw-bg-primary/70 tw-p-0 tw-text-center tw-text-h3 tw-text-white tw-transition-all tw-duration-500 tw-ease-in-expo hover:tw-bg-primary/90",
                visible ? "tw-opacity-100" : "tw-pointer-events-none tw-opacity-0",
                // While only faded out, it can still be reached with the keyboard.
                stick
                    ? "focus-visible:tw-translate-y-0 focus-visible:tw-bg-primary focus-visible:tw-opacity-100"
                    : "tw-invisible",
                // Rises into place, and leaves upwards when it takes the visitor to the top.
                !visible && (returning ? "-tw-translate-y-10" : "tw-translate-y-5")
            )}
            onClick={() => {
                // Touching the top hides the button without a pointerleave.
                setHovered(false);
                onClickHandler();
            }}
            // Touch screens have no hover: a tap would keep the button on screen.
            onPointerEnter={(e) => setHovered(e.pointerType === "mouse")}
            onPointerLeave={() => setHovered(false)}
        >
            <i
                className={clsx(
                    "fal fa-long-arrow-up tw-absolute tw-left-1/2 tw-top-1/2 -tw-translate-x-1/2 -tw-translate-y-1/2",
                    returning && "tw-animate-arrow-rise"
                )}
            />
        </button>
    );
};

export default ScrollToTop;
