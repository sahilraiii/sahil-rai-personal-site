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
        tools: page('./tools.html'),
        leadListBuilder: page('./tools/lead-list-builder.html'),
        campaignBriefBuilder: page('./tools/campaign-brief-builder.html'),
        followUpSequenceWriter: page('./tools/follow-up-sequence-writer.html'),
      },
    },
  },
});
