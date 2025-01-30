import { Storage } from '@google-cloud/storage';

export default async function generateV4ReadSignedUrl(path) {
  const storage = new Storage({
    projectId: process.env.GOOGLE_PROJECT_ID,
    keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS
  });
  // These options will allow temporary read access to the file
  const options = {
    version: 'v4',
    action: 'read',
    expires: Date.now() + 15 * 60 * 1000, // 15 minutes
  };

  // Get a v4 signed URL for reading the file
  const [url] = await storage
    .bucket(process.env.GCP_BUCKET)
    .file(path)
    .getSignedUrl(options);

  console.log('Generated GET signed URL:');
  console.log(url);

  return url
}