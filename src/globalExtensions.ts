/* eslint-disable @typescript-eslint/no-empty-object-type */
import type { RuntimeConfigModulePrivate, RuntimeConfigModulePublic } from './module';

declare module 'vue' {
  interface GlobalComponents {}
  interface ComponentCustomProperties {}
}

declare module '@nuxt/schema' {
  interface PublicRuntimeConfig {
    ['app-jtl-platform']: RuntimeConfigModulePublic;
  }
  interface RuntimeConfig {
    ['app-jtl-platform']: RuntimeConfigModulePrivate;
  }
}

export {};
