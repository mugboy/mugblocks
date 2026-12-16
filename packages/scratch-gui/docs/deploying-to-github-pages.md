# Putting Your Scratch Editor on the Web

You've hacked the Scratch editor, and it runs on your computer. Now give it a web address so anyone can try it! This tutorial shows you how to publish your fork with **GitHub Pages**, which hosts websites for free from a public GitHub repo.

Your fork already has a workflow called **CI** that builds the editor and publishes it for you. You need to switch it on once, and after that your site updates every time you push a change to the code.

**Before you start, make sure you have:**

* A free [GitHub](https://github.com) account
* Your own public fork of this repo. If you don't have one yet, go to [github.com/scratchfoundation/scratch-editor-hack-club](https://github.com/scratchfoundation/scratch-editor-hack-club), click **Fork** (top right), then **Create fork**.

Steps 1 to 4 all happen on your fork's GitHub page: `https://github.com/YOUR-USERNAME/scratch-editor-hack-club`. Check that you see your own username at the top, not `scratchfoundation`.

## Step 1: Turn on GitHub Actions

**GitHub Actions** runs workflows on GitHub's computers. It starts out switched off in new forks.

1. Click the **Actions** tab.
2. Click **I understand my workflows, go ahead and enable them**.

## Step 2: Let the workflow publish your site

The workflow saves your finished site to a branch called `gh-pages`, so it needs permission to write to your repo.

1. Click the **Settings** tab.
2. In the sidebar, click **Actions**, then **General**.
3. Scroll down to **Workflow permissions** and choose **Read and write permissions**.
4. Click **Save**.

## Step 3: Run your first build

1. Go back to the **Actions** tab and click **CI** in the sidebar.
2. Click **Run workflow**.
3. Leave the branch set to `main`, and check **Build all packages regardless of path filters**.
4. Click the green **Run workflow** button.

Refresh the page and click the new run to watch it work. The build takes around 10 minutes, so go grab a snack. You can move on when the **Preview** job has a green check mark, even if the tests are still running.

## Step 4: Turn on GitHub Pages

1. Go to **Settings**, then click **Pages** in the sidebar.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Under **Branch**, choose `gh-pages` and `/ (root)`.
4. Click **Save**.

Wait a minute or two, then visit your site. Replace `YOUR-USERNAME` with your GitHub username:

```text
https://YOUR-USERNAME.github.io/scratch-editor-hack-club/main/scratch-gui/
```

That's your own Scratch editor, live on the web. Send the link to a friend!

The `main` in the address is the name of your branch. If you renamed your fork, use its new name in place of `scratch-editor-hack-club`.

## Step 5: Publish your changes

From now on, you only need to push. In your code editor's terminal, from the top folder of your repo, run:

```sh
git add .
git commit -m "feat: describe your change here"
git push
```

The workflow builds and publishes your new version. When it's done, refresh your site to see the change.

**If something's off:**

* **`gh-pages` isn't in the branch list in Step 4:** the **Preview** job hasn't finished, or it failed. Check it in the **Actions** tab.
* **The Preview job failed with a permission or 403 error:** repeat Step 2, then start a new run with Step 3.
* **The Preview job was skipped:** the workflow only builds when something in `packages` changes. Repeat Step 3, and make sure the box is checked.
* **The Build job failed:** open it and read the error. Try `npm run build` on your own computer to find and fix the same problem.
* **The Test job failed:** your site still gets published. Tests can fail just because you changed how something works.
* **Your site says 404:** check that the address includes `/main/scratch-gui/` at the end. If it does, wait a few minutes and try again.
* **You still see the old version:** check that the run has finished, then hard-refresh the page (Ctrl+Shift+R, or Cmd+Shift+R on a Mac).

**Good to know:**

* Every branch you push with changes in `packages` gets its own copy of the site, at an address with that branch's name in place of `main`. Any character in the name that isn't a letter, number, `.`, `_`, or `-` becomes `_`, so `my/branch` becomes `my_branch`.
* Each copy is over 400 MB, so publishing gets slower as you add branches. If you have lots of them and publishing starts to fail, delete the folders you don't need from the `gh-pages` branch.
* Your site is public, so don't put passwords or secret API keys in your code.
