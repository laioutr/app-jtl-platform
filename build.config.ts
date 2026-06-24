import { defineBuildConfig } from 'unbuild';

export default defineBuildConfig({
  externals: [
    'defu',
    '@parcel/watcher',
    '@laioutr-core/frontend-core',
    '@laioutr-core/kit',
    'graphql',
  ],
});
