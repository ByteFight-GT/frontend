import apiFetch from "./apiFetch";

const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;


export async function deleteSubmission(submissionId: number) {
 const response = await apiFetch(`/api/v1/submission?submissionId=${submissionId.toString()}`, {
   method: 'DELETE'
 });


 if (!response.ok) {
   let errorMessage = 'Unknown error';
   try {
     const errorDetails = await response.json();
     errorMessage = errorDetails.message || errorMessage;
   } catch (err) {
    
   }


   throw new Error(`Failed to delete submission: ${response.status} ${errorMessage}`);
 }
}
