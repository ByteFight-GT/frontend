import { getGameMatchByUuid, getGameMatchLogsByGameMatchUuid } from "@/api/bytefight";
import { GenericPage } from "@/components/generic-page";

export default async function ValidationMatchPage({ params }) {
    const { matchUuid } = params;

    const [match, matchLogs] = await Promise.all([getGameMatchByUuid(matchUuid), getGameMatchLogsByGameMatchUuid(matchUuid)]);

    const logs = matchLogs?.matchLog;

    return (
        <GenericPage variant="thin">
            <div className="p-6 font-mono whitespace-pre-wrap">
                <h1 className="text-2xl font-bold mb-4">
                    Validation Match Logs For {match.teamOneName} on {match.processedAt}
                </h1>

                {!logs && (
                    <p className="text-gray-500">No logs found for this match.</p>
                )}

                {Array.isArray(logs) ? (
                    logs.map((log, i) => (
                        <pre
                            key={i}
                            className="bg-black text-green-400 p-4 rounded mb-2 overflow-auto"
                        >
                            {log}
                        </pre>
                    ))
                ) : (
                    <pre className="bg-black text-green-400 p-4 rounded overflow-auto">
                        {logs}
                    </pre>
                )}
            </div>
        </GenericPage>
    );
}
