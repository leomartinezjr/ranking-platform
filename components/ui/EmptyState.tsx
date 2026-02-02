import { Search, Inbox } from 'lucide-react';

interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    description: string;
    action?: {
        label: string;
        onClick: () => void;
    };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="mb-4 text-muted-foreground">
                {icon || <Inbox className="h-16 w-16" />}
            </div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
            <p className="text-muted-foreground max-w-md mb-6">{description}</p>
            {action && (
                <button
                    onClick={action.onClick}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                >
                    {action.label}
                </button>
            )}
        </div>
    );
}

export function NoRankingsState({ onCreate }: { onCreate: () => void }) {
    return (
        <EmptyState
            icon={<Inbox className="h-16 w-16" />}
            title="No rankings yet"
            description="Create your first ranking to get started organizing and comparing your favorite things!"
            action={{
                label: 'Create Ranking',
                onClick: onCreate,
            }}
        />
    );
}

export function NoSearchResultsState({ query }: { query: string }) {
    return (
        <EmptyState
            icon={<Search className="h-16 w-16" />}
            title="No results found"
            description={`We couldn't find any rankings matching "${query}". Try a different search term.`}
        />
    );
}
