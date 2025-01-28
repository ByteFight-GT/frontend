export async function postUploadSubmission(jwt: string, file: File) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('https://botfightwebserver.onrender.com/api/v1/submission', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorDetails = await response.json();
    throw new Error(`Failed to upload submission: ${response.status} ${errorDetails.message || 'Unknown error'}`);
  }

  return response.json();
}

export async function postSetCurrentSubmission(jwt: string, submissionId: number) {

  const response = await fetch("https://botfightwebserver.onrender.com/api/v1/team/set-submission?submissionId=" + submissionId.toString(), {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${jwt}`,
    }
  });

  if (!response.ok) {
    // const errorDetails = await response.json();
    // throw new Error(`Failed to upload submission: ${response.status} ${errorDetails.message || 'Unknown error'}`);
    throw new Error(`Failed to upload submission`)
  }

  return;
  // return response.json();
}