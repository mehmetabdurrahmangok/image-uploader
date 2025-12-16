<h1 align="center">Image Uploader Solution</h1>

<div align="center">
   Solution for a challenge from  <a href="http://devchallenges.io" target="_blank">Devchallenges.io</a>.
</div>

<div align="center">
  <h3>
    <a href="https://image-uploader-demo.vercel.app">Demo</a>
    <span> | </span>
    <a href="https://github.com/kullaniciadin/image-uploader">Solution</a>
    <span> | </span>
    <a href="https://devchallenges.io/challenges/O2iGT9yBd6xZBrqVqen5">Challenge</a>
  </h3>
</div>

## 📋 Table of Contents

- [Overview](#overview)
  - [Built With](#built-with)
- [Features](#features)
- [How to use](#how-to-use)

## 🌟 Overview

This is a Full Stack Image Uploader application built with Next.js 14 (App Router). It allows users to upload images via drag & drop or file selection. The backend handles the file storage locally using Node.js filesystem APIs.

### Built With

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API:** Next.js API Routes
- **File Handling:** Node.js `fs` module & `FormData`

## 🚀 Features

- [x] **Drag & Drop:** User can drag and drop images to upload.
- [x] **Progress Bar:** Visual feedback during the upload process.
- [x] **Image Preview:** Automatically shows the uploaded image.
- [x] **Copy Link:** One-click button to copy the image URL to clipboard.
- [x] **API Integration:** Custom backend API to handle binary file uploads.

## 🛠️ How To Use

To clone and run this application, you'll need [Git](https://git-scm.com) and [Node.js](https://nodejs.org/en/download/) (which comes with [npm](http://npmjs.com)) installed on your computer.

```bash
# Clone this repository
$ git clone [https://github.com/your-user-name/image-uploader](https://github.com/your-user-name/image-uploader)

# Go into the repository
$ cd image-uploader

# Install dependencies
$ npm install

# Run the app
$ npm run dev