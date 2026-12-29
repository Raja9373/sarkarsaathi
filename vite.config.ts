import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('lucide-react')) {
              return 'vendor-react';
            }
            return 'vendor';
          }
          if (id.includes('opportunitiesData') || id.includes('opportunitiesBatch') || id.includes('paimana')) {
            return 'data-opportunities';
          }
          if (id.includes('verifiedQuestionsData') || id.includes('topCitizenQueriesData')) {
            return 'data-questions';
          }
          if (id.includes('SubsidyRepository') || id.includes('verifiedSubsidies') || id.includes('quarantinedSubsidies') || id.includes('subsidiesBatch') || id.includes('subsidiesPilotData')) {
            return 'data-subsidies';
          }
          if (id.includes('reconstructedInvestmentsData') || id.includes('coreInvestmentsData') || id.includes('batch1InvestmentsData') || id.includes('batch2InvestmentsData') || id.includes('batch3InvestmentsData') || id.includes('batch4InvestmentsData') || id.includes('investmentCatalogueSnapshot')) {
            return 'data-investments';
          }
          if (id.includes('tendersDataPart')) {
            return 'data-tenders';
          }
          if (id.includes('newsDataPart')) {
            return 'data-news';
          }
          if (id.includes('editorialGuidesData') || id.includes('editorialGuidesExtended')) {
            return 'data-guides';
          }
          if (id.includes('officialSources') || id.includes('highCtrOverrides')) {
            return 'data-seo-catalog';
          }
        },
      },
    },
  },
});
