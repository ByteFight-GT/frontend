'use server';
import { GenericPage } from '@/components/generic-page';

export default async function QueuePage() {
  return (
    <GenericPage
      variant="thin"
      titleEle={
        <div className="flex flex-col lg:flex-row gap-4 justify-between">
          <h1 className="scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl">
            Queue
          </h1>
        </div>
      }
      subtitleEle="Matches that are waiting to be played right now."
    >
      {/* <QueueMain /> */}
      {"hello"}
    </GenericPage>
  );
}

