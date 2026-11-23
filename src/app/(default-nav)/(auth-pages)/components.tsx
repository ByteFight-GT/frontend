"use client";

export function EmailSentToSpamNoticeCard() {
	return <div className="mt-4 text-sm text-muted-foreground bg-muted/30 border border-border p-4">
		<strong className="text-foreground">Note: </strong>
		We&apos;re currently experiencing an issue where our emails may end up in your spam or promotions folder.
		If this happens, please mark them as &quot;Not spam&quot; to ensure you receive future messages.
	</div>
}
