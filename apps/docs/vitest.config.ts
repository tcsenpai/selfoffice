import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// resolve sibling source packages by path (not via node_modules), so a git
// worktree whose node_modules is linked to another checkout still tests
// against this checkout's edits (same convention as packages/pdf2docx)
const local = (rel: string) => fileURLToPath(new URL(rel, import.meta.url))

export default defineConfig({
  resolve: {
    alias: {
      '@selfoffice/docx-engine/lazy-media': local('../../packages/docx-engine/src/lazy-media.ts'),
      '@selfoffice/docx-engine/zip-splice': local('../../packages/docx-engine/src/zip-splice.ts'),
      '@selfoffice/docx-engine': local('../../packages/docx-engine/src/index.ts'),
      '@selfoffice/font-metrics/resolve': local('../../packages/font-metrics/src/resolve.ts'),
      '@selfoffice/font-metrics/word-faces.json': local(
        '../../packages/font-metrics/word-faces.json',
      ),
      '@selfoffice/font-metrics': local('../../packages/font-metrics/src/index.ts'),
      // subpath before the bare name: string aliases are prefix replacements
      '@selfoffice/electron-utils/headless-export': local(
        '../../packages/electron-utils/src/headless-export.ts',
      ),
      '@selfoffice/electron-utils/atomic-write': local(
        '../../packages/electron-utils/src/atomic-write.ts',
      ),
      '@selfoffice/electron-utils/safe-external-url': local(
        '../../packages/electron-utils/src/safe-external-url.ts',
      ),
      '@selfoffice/electron-utils/program-files': local(
        '../../packages/electron-utils/src/program-files.ts',
      ),
      '@selfoffice/electron-utils/print-cups': local(
        '../../packages/electron-utils/src/print-cups.ts',
      ),
      '@selfoffice/electron-utils/print-job': local(
        '../../packages/electron-utils/src/print-job.ts',
      ),
      '@selfoffice/electron-utils/generated-images': local(
        '../../packages/electron-utils/src/generated-images.ts',
      ),
      '@selfoffice/electron-utils/remote-image': local(
        '../../packages/electron-utils/src/remote-image.ts',
      ),
      '@selfoffice/electron-utils/safe-remote-url': local(
        '../../packages/electron-utils/src/safe-remote-url.ts',
      ),
      '@selfoffice/electron-utils': local('../../packages/electron-utils/src/index.ts'),
      '@selfoffice/ai-provider/codex-app-server': local(
        '../../packages/ai-provider/src/codex-app-server.ts',
      ),
      '@selfoffice/ai-provider/trace': local('../../packages/ai-provider/src/trace.ts'),
      '@selfoffice/ai-provider/custom-models': local(
        '../../packages/ai-provider/src/custom-models.ts',
      ),
      '@selfoffice/ai-provider/browser': local('../../packages/ai-provider/src/browser.ts'),
      '@selfoffice/ai-provider': local('../../packages/ai-provider/src/index.ts'),
      '@selfoffice/i18n': local('../../packages/i18n/src/index.ts'),
      '@selfoffice/ui/measurement': local('../../packages/ui/src/measurement.ts'),
      '@selfoffice/ui/view-control': local('../../packages/ui/src/view-control.ts'),
      '@selfoffice/ui/dark-page-color': local('../../packages/ui/src/dark-page-color.ts'),
      '@selfoffice/ui/fluent-icon': local('../../packages/ui/src/fluent-icon.tsx'),
      '@selfoffice/ui/word-glyph.css': local('../../packages/ui/src/word-glyph.css'),
      '@selfoffice/ui/ink-pens.css': local('../../packages/ui/src/ink-pens.css'),
      '@selfoffice/ui/word-glyph': local('../../packages/ui/src/word-glyph.tsx'),
      '@selfoffice/ui/office-glyphs': local('../../packages/ui/src/office-glyphs/index.tsx'),
      '@selfoffice/ui/ribbon-metrics': local('../../packages/ui/src/ribbon-metrics.ts'),
      '@selfoffice/ui/ribbon-group-labels': local('../../packages/ui/src/strings-ribbon-groups.ts'),
      '@selfoffice/ui/ribbon-group-fit': local('../../packages/ui/src/ribbon-group-fit.ts'),
      '@selfoffice/ui/ribbon-group': local('../../packages/ui/src/ribbon-group.tsx'),
      '@selfoffice/ui': local('../../packages/ui/src/index.ts'),
    },
  },
  test: {
    include: ['tests/**/*.test.ts'],
    // the engine's display-only `effective` keys stay out of saved-model toEqual
    setupFiles: [
      local('../../packages/docx-engine/tests/setup-equality.ts'),
      // every package a test saves must read back as strict XML
      local('../../packages/docx-engine/tests/setup-strict-xml.ts'),
      local('./tests/setup-dom.ts'),
    ],
    environment: 'jsdom',
    testTimeout: 20000,
  },
})
