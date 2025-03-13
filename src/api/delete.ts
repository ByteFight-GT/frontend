const WEBSERVER = process.env.NEXT_PUBLIC_WEBSERVER_URL;


export async function deleteSubmission(jwt: string, submissionId: number) {
 const response = await fetch(`${WEBSERVER}/api/v1/submission?submissionId=${submissionId.toString()}`, {
   method: 'DELETE',
   headers: {
     'Authorization': `Bearer ${jwt}`,
   },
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
