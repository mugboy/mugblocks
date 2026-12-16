# scratch-editor-hack-club: A Scratch Editor monorepo for you to hack!

If you'd like to use Scratch, please visit the [Scratch website](https://scratch.mit.edu/). You can build your own
Scratch project by pressing "Create" on that website or by visiting <https://scratch.mit.edu/projects/editor/>.

This is a source code repository for the packages that make up the Scratch editor and a few additional support
packages. It's intended specifically for Hack Club hackathon participants to make their own forks.

## Getting Started

Check out our step-by-step guides:
- 🛠️😸 [Hacking the Scratch Editor](packages/scratch-vm/docs/hackingscratch.md) 🛠️😸
- 🌀🧱 [Making your own Scratch Extension (add weird new blocks!)](packages/scratch-vm/docs/making-extensions.md) 🌀🧱
- 🎨📐 [Extension Design Guidelines (how to design great blocks)](packages/scratch-vm/docs/extension-design-guidelines.md) 🎨📐
- 🚀🌐 [Putting your Scratch Editor on the web (with GitHub Pages)](packages/scratch-gui/docs/deploying-to-github-pages.md) 🚀🌐

## What's different in this fork?

This repository is a fork of [scratch-editor](https://github.com/scratchfoundation/scratch-editor), with these
changes:

- **Branding**: the Scratch logo and Scratch Cat are removed in compliance with our
  [Trademark Guidelines][trademark]. The menu bar shows a "your logo here" placeholder, and the favicon is a
  placeholder too.
- **Default sprite**: new projects start with the Hack Club flag instead of the cat. The flag is also in the sprite
  and costume libraries, and the Cat and Cat Flying sprites are not.
- **Scratch website features**: the share button, project page link, My Stuff, and account menu are hidden.
- **Backpack**: hidden unless a backpack host is given in the URL.
- **Extensions that need a server**: Translate and Text to Speech are hidden, along with the tutorials that use
  them. Their Scratch server addresses are removed, as is the one for Speech to Text, so the blocks make no requests
  until you set your own server.
- **GitHub Pages**: assets load correctly when the editor is served from a subdirectory, and the playground pages
  share one bundle, which cuts the build from about 355 MB to 130 MB.
- **Development**: the dev server rebuilds when you change another package in the workspace, and the primary branch
  is `main` instead of `develop`.
- **Guides**: the step-by-step guides listed above.

## What's in this repository?

The `packages` directory in this repository contains:

- `scratch-blocks` provides the block palette and the code area where you drag blocks to build scripts. It's built on
  [Blockly](https://github.com/RaspberryPiFoundation/blockly).
- `scratch-gui` provides the buttons, menus, and other elements that you interact with when creating and editing a
  project. It's also the "glue" that brings most of the other modules together at runtime.
- `scratch-media-lib-scripts` builds (or rebuilds) media libraries for the editor.
- `scratch-paint` provides a way to draw vector (SVG) or bitmap (PNG) images for costumes and backdrops.
- `scratch-render` draws backdrops, sprites, and clones on the stage.
- `scratch-storage` helps load project assets like images and sounds. It also provides `ScratchFetch`, a customized
  wrapper around `fetch`.
- `scratch-svg-renderer` processes SVG (vector) images for use with Scratch projects.
- `scratch-vm` is the virtual machine that runs Scratch projects.
- `task-herder` manages queues of tasks with throttling and concurrency limits.

_Please add to this list as more packages are migrated to the monorepo._

Each package has its own `README.md` file with more information about that package.

## Licensing

Most of this repository is licensed under the [GNU Affero General Public License v3.0](LICENSE) (`AGPL-3.0-only`).
`packages/scratch-blocks` is licensed under the [Apache License 2.0](packages/scratch-blocks/LICENSE) (`Apache-2.0`).

Each package's `license` field in its `package.json` and the `LICENSE` file beside it say which license applies to
that package. The license texts live in `LICENSES/`, named by SPDX identifier, and `npm run update-legal` copies the
right one into each package (and the repository root) based on its `license` field. CI checks that they match.

## Monorepo migration

### What's going on?

We're migrating the Scratch editor packages into this monorepo. This will allow us to manage all the packages that
make up the Scratch editor in one place, making  it easier to manage dependencies and make changes that affect
multiple packages.

### Why are there only a few packages in this repo?

We're migrating packages in stages. The current plan, which is subject to change, has us migrating repositories in
four batches. We plan to complete the migration within 2025.

### What will happen to the existing repositories?

The existing repositories will be archived and made read-only. Those repositories contain valuable work and
information, including but not limited to issues and pull requests. We plan to keep that information available for
reference, and to selectively migrate it to this new repository.

## Thank you

Scratch would not be what it is today without help from the global community of Scratchers and open-source
contributors. Thank you for your contributions and support. _[Scratch on!](https://scratch.mit.edu/projects/65347738/fullscreen/)_

## Donate

We provide [Scratch](https://scratch.mit.edu) free of charge, and want to keep it that way! Please consider making a
[donation](https://www.scratchfoundation.org/donate) to support our continued engineering, design, community, and
resource development efforts. Donations of any size are appreciated. Thank you!

[trademark]: https://mitscratch.freshdesk.com/en/support/solutions/articles/4000232107-scratch-trademark-guidelines
