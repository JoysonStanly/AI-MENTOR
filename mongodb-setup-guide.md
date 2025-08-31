## How to Setup MongoDB Connection

1. Local MongoDB (easiest for development):
   - Install MongoDB Community Edition from: https://www.mongodb.com/try/download/community
   - Use this connection string in your .env file:
     ```
     MONGODB_URI=mongodb://localhost:27017/aimentor
     ```

2. MongoDB Atlas (cloud-hosted, for production):
   - Sign up at https://www.mongodb.com/cloud/atlas
   - Create a new cluster (the free tier is sufficient)
   - Click "Connect" > "Connect your application"
   - Copy the connection string and replace <password> with your actual password
   - Add it to your .env file:
     ```
     MONGODB_URI=mongodb+srv://username:<password>@cluster0.mongodb.net/aimentor?retryWrites=true&w=majority
     ```
   - Note: If your password contains special characters (@, %, etc.), they need to be URL-encoded

3. Tips:
   - Make sure your IP address is whitelisted in MongoDB Atlas
   - Use a strong password without special characters to avoid encoding issues
   - For testing, you can set "Allow Access from Anywhere" in Network Access settings
