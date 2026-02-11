import { JoinTeamCard, CreateTeamCard } from "./components";

export default function TeamManagementPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <CreateTeamCard />
      <JoinTeamCard />
    </div>
  );
}
