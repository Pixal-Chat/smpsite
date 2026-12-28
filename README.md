# Roboteam SMP website

An early React website for the Roboteam SMP Minecraft server. It customizes the page header, navigation and server-information cards using BLK Design System React.

This repository is a historical website project, not the Minecraft server software. Old server specifications and availability claims in the page have not been reverified and should not be treated as current.

## Run locally

```sh
npm install
npm start
```

The existing `npm run build` command creates a production build and adds the template license notices. A fresh build has not been verified.

## Main files

- `src/views/Index.js`: assembled page
- `src/components/PageHeader/PageHeader.js`: Roboteam SMP introduction
- `src/views/IndexSections/Tabs.js`: server-information cards
- `src/components/Navbars/`: navigation

## Credits and scope

Based on [BLK Design System React by Creative Tim](https://github.com/creativetimofficial/blk-design-system-react), licensed under MIT. The template components, styles and copyright notices remain in the source. This is a template-customization project, not a claim to have written the design system.

Unused demo sections and the original issue-template workflow are still present. The repository does not include a server backend.
