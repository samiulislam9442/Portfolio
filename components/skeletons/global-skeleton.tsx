
export default function DashboardLoader() {
    return (
        <div className="flex min-h-[calc(100dvh-4rem)] w-full items-center justify-center bg-background">
            <div className="relative flex items-center justify-center">

                {/* Outer Circle */}
                <div className="h-12 w-12 rounded-full border-2 border-border" />

                {/* Rotating Circle */}
                <div className="absolute h-12 w-12 animate-spin rounded-full border-2 border-transparent border-t-brand" />

                {/* Center Dot */}
                <div className="absolute h-2 w-2 rounded-full bg-brand" />

            </div>
        </div>
    );
}
