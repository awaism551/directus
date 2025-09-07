import { createDirectus, rest } from '@directus/sdk';

const directus = createDirectus('https://firsttestproject.directus.app/').with(
    rest({
      onRequest: (options) => ({ ...options, cache: 'no-store' }),
    })
  );
//   console.log("🚀 ~ directus:", directus)
  
export default directus;
