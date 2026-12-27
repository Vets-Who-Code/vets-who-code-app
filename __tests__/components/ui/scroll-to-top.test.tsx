import { act, fireEvent, render, screen } from "@testing-library/react";
import ScrollToTop from "@ui/scroll-to-top";

const scrollPageTo = (y: number) => {
    act(() => {
        Object.defineProperty(window, "pageYOffset", { value: y, configurable: true });
        window.dispatchEvent(new Event("scroll"));
    });
};

const wait = (ms: number) => {
    act(() => {
        vi.advanceTimersByTime(ms);
    });
};

const button = () => screen.getByRole("button", { name: "Scroll to top" });

describe("ScrollToTop", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        window.scrollTo = vi.fn();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("shows while the page is scrolling and hides once scrolling stops", () => {
        render(<ScrollToTop />);
        scrollPageTo(800);
        expect(button()).toHaveClass("tw-opacity-100");

        wait(1500);
        // Hidden, and clicks go to the page content behind it.
        expect(button()).toHaveClass("tw-opacity-0", "tw-pointer-events-none");

        scrollPageTo(900);
        expect(button()).toHaveClass("tw-opacity-100");
    });

    it("stays while each scroll follows the last one closely", () => {
        render(<ScrollToTop />);
        scrollPageTo(800);
        wait(1000);
        scrollPageTo(900);
        wait(1000);
        expect(button()).toHaveClass("tw-opacity-100");
    });

    it("stays while the mouse is on it", () => {
        render(<ScrollToTop />);
        scrollPageTo(800);
        fireEvent.pointerEnter(button(), { pointerType: "mouse" });
        wait(5000);
        expect(button()).toHaveClass("tw-opacity-100");

        fireEvent.pointerLeave(button(), { pointerType: "mouse" });
        expect(button()).toHaveClass("tw-opacity-0");
    });

    it("stops the arrow when the visitor scrolls back down on the way up", () => {
        render(<ScrollToTop />);
        scrollPageTo(800);
        fireEvent.click(button());
        scrollPageTo(700);
        expect(button().querySelector(".tw-animate-arrow-rise")).toBeInTheDocument();

        scrollPageTo(750);
        expect(button().querySelector(".tw-animate-arrow-rise")).not.toBeInTheDocument();
    });

    it("goes to the top when clicked, and does not stay on later scrolls", () => {
        render(<ScrollToTop />);
        scrollPageTo(800);
        fireEvent.pointerEnter(button(), { pointerType: "mouse" });
        fireEvent.click(button());
        expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

        expect(button().querySelector(".tw-animate-arrow-rise")).toBeInTheDocument();

        scrollPageTo(0);
        // Still in the page so that it can fade out, but not reachable.
        expect(button()).toHaveClass("tw-invisible", "tw-opacity-0");
        expect(button().querySelector(".tw-animate-arrow-rise")).not.toBeInTheDocument();

        scrollPageTo(800);
        wait(1500);
        expect(button()).toHaveClass("tw-opacity-0");
    });
});
