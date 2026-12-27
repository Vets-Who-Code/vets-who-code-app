import EventCard from "@components/event-card/event-01";
import { render, screen } from "@testing-library/react";

const props = {
    title: "#VetsWhoCode Drill: Shawn Wang",
    path: "/events/vetswhocode-drill-swyz",
    thumbnail: { src: "/images/event/1.jpg" },
    start_date: "2023-06-29",
    start_time: "19:00",
    location: { city: "Atlanta", country: "US" } as never,
};

describe("EventCard", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("offers tickets until the event starts, including on the day itself", () => {
        vi.setSystemTime(new Date("2023-06-29T18:59:00"));
        render(<EventCard {...props} />);
        expect(screen.getByRole("link", { name: "Get ticket" })).toHaveAttribute(
            "href",
            props.path
        );
    });

    it("links to a past event without offering tickets", () => {
        vi.setSystemTime(new Date("2023-06-29T19:01:00"));
        render(<EventCard {...props} />);
        expect(screen.queryByText("Get ticket")).not.toBeInTheDocument();
        expect(screen.getByRole("link", { name: "View event" })).toHaveAttribute(
            "href",
            props.path
        );
    });
});
