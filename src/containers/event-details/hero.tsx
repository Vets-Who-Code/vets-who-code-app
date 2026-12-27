import CountdownTimer from "@components/ui/countdown-timer/layout-01";
import { SectionEyebrow, SharpHeadline } from "@components/ui/design-system";
import { formatDate, isDatePast } from "@utils/date";
import { IEvent } from "@utils/types";

type TProps = Pick<IEvent, "thumbnail" | "title" | "start_date" | "start_time">;

function HeroSection({ thumbnail, title, start_date, start_time }: TProps) {
    const startsAt = `${start_date} ${start_time}`;

    return (
        <div className="tw-bg-navy tw-py-15 md:tw-py-20 lg:tw-py-[100px]">
            <div className="tw-container tw-grid tw-items-center tw-gap-10 md:tw-grid-cols-2">
                <div>
                    <SectionEyebrow
                        label={formatDate(start_date, "MMMM yyyy")}
                        tone="dark"
                        size="md"
                        className="tw-mb-5"
                    />
                    <SharpHeadline as="h1" tone="white">
                        {title}
                    </SharpHeadline>
                    {isDatePast(startsAt) ? (
                        <p className="tw-mb-0 tw-mt-7.5 tw-text-2xl tw-font-bold tw-text-white">
                            Held {formatDate(start_date, "MMMM d, yyyy")}
                        </p>
                    ) : (
                        <CountdownTimer
                            align="left"
                            className="tw-mt-7.5 tw-max-w-[470px] md:tw-grid-cols-2 lg:tw-grid-cols-4"
                            targetDate={startsAt}
                        />
                    )}
                </div>
                {thumbnail?.src && (
                    <img
                        className="tw-h-auto tw-w-full"
                        src={thumbnail.src}
                        alt={thumbnail.alt || title}
                        width="1920"
                        height="1280"
                    />
                )}
            </div>
        </div>
    );
}

export default HeroSection;
