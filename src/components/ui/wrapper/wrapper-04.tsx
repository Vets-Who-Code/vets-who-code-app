import BottomShape from "@components/ui/bottom-shape/shape-02";
import clsx from "clsx";

type TProps = {
    children: React.ReactNode;
    className?: string;
};

const Wrapper = ({ children, className }: TProps) => {
    return (
        <div
            className={clsx("wrapper tw-relative tw-bg-transparent tw-bg-lightGradient", className)}
        >
            {children}
            <BottomShape className="tw-hidden md:tw-block" />
        </div>
    );
};

export default Wrapper;
