import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: page('./index.html'),
        blog: page('./blog.html'),
        leadGeneration: page('./blog/lead-generation.html'),
        testableCampaign: page('./blog/testable-campaign.html'),
        buildingABusiness: page('./blog/building-a-business.html'),
      },
    },
  },
});
