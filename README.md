# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## How to download this project to your local machine

To get this project running on your local computer, you'll need to use Git and a service like GitHub.

### Step 1: Create a new repository on GitHub

1.  Go to [GitHub](https://github.com) and create a new, empty repository. **Do not** initialize it with a README or any other files.
2.  Copy the repository URL (it will look something like `https://github.com/your-username/your-repository-name.git`).

### Step 2: Push your code from Firebase Studio to GitHub

Open the terminal in Firebase Studio and run the following commands one by one. Replace `<YOUR_REPOSITORY_URL>` with the URL you copied from GitHub.

```bash
# Initialize a new Git repository
git init -b main

# Add all your files to be tracked by Git
git add .

# Create your first commit
git commit -m "Initial commit from Firebase Studio"

# Add your GitHub repository as the remote origin
git remote add origin <YOUR_REPOSITORY_URL>

# Push your code to GitHub
git push -u origin main
```

### Step 3: Clone the project to your local computer

Now, open a terminal on your own computer and run the following command. This will download the project into a new folder.

```bash
git clone <YOUR_REPOSITORY_URL>
```

### Step 4: Install dependencies and run the project

Navigate into your new project folder and install the necessary packages.

```bash
cd <your-repository-name>
npm install
npm run dev
```

That's it! The application should now be running on your local machine.
