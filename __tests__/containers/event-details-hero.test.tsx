import HeroSection from "@containers/event-details/hero";
import { render, screen } from "@testing-library/react";

const event = {
    title: "#VetsWhoCode Drill: Shawn Wang",
    thumbnail: { src: "/images/event.jpg" },
    start_date: "2023-06-29",
    start_time: "19:00:00",
};

describe("Event details hero", () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ["Date"] });
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("shows the date a past event was held instead of a countdown", () => {
        vi.setSystemTime(new Date("2023-06-30T12:00:00"));
        render(<HeroSection {...event} />);

        expect(screen.getByText("Held June 29, 2023")).toBeInTheDocument();
        expect(screen.queryByText("days")).not.toBeInTheDocument();
    });

    it("shows the countdown until the event starts, also on the day itself", async () => {
        vi.setSystemTime(new Date("2023-06-29T12:00:00"));
        render(<HeroSection {...event} />);

        expect(await screen.findByText("days")).toBeInTheDocument();
        expect(screen.queryByText(/^Held/)).not.toBeInTheDocument();
    });

    it("writes the year in full so June 2023 does not read as June 23", () => {
        vi.setSystemTime(new Date("2023-06-01T12:00:00"));
        render(<HeroSection {...event} />);

        expect(screen.getByText("June 2023")).toBeInTheDocument();
    });
});
