# File Upload with Vercel Storage

This is a [Next.js](https://nextjs.org) project that demonstrates file upload functionality using Vercel Blob Storage. The project is bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Features

- Upload files directly to Vercel Blob Storage.
- Display a list of uploaded files with their URLs.
- Built with Next.js App Router and TypeScript.

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- A Vercel account
- A Vercel Blob Storage token

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Kasaje/example_upload_file_with_vercel_storage.git
   cd example_upload_file_with_vercel_storage
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory and add your Vercel Blob Storage token:

   ```env
   BLOB_READ_WRITE_TOKEN=your-vercel-blob-storage-token
   ```

### Running the Development Server

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Usage

1. Navigate to the homepage.
2. Select a file using the "Select File" button.
3. Click the "Upload" button to upload the file to Vercel Blob Storage.
4. View the uploaded file's URL in the list below the upload form.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
