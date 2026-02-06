'use server';

import { GenericPage } from "@/components/generic-page";
import { SCPSidebar } from "./components/SCPSidebar";

import './layout.css';

export default async function SCPLayout({ children, params }) {

	const { competition, subpage } = params;

  return (
    <GenericPage variant="wide" titleEle={`${competition} - ${subpage ?? 'Overview'}`}>
      <div className="scp-container">
        <SCPSidebar competition={competition} />
				{children}
      </div>
    </GenericPage>
  );
}
