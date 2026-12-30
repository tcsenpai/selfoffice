import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const here = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  // Pin resolution to this repo's workspace sources (matches tsconfig paths)
  resolve: {
    alias: {
      // Subpath before the bare name: string aliases are prefix replacements
      '@selfoffice/pptx-engine/table-grid': resolve(
        here,
        '../../packages/pptx-engine/src/table-grid.ts',
      ),
      '@selfoffice/pptx-engine/identity': resolve(
        here,
        '../../packages/pptx-engine/src/identity.ts',
      ),
      '@selfoffice/pptx-engine/named-action': resolve(
        here,
        '../../packages/pptx-engine/src/named-action.ts',
      ),
      '@selfoffice/pptx-engine/transition-kinds': resolve(
        here,
        '../../packages/pptx-engine/src/transition-kinds.ts',
      ),
      '@selfoffice/pptx-engine/background-promote': resolve(
        here,
        '../../packages/pptx-engine/src/background-promote.ts',
      ),
      '@selfoffice/pptx-engine/chart-subkind': resolve(
        here,
        '../../packages/pptx-engine/src/chart-subkind.ts',
      ),
      '@selfoffice/pptx-engine/custgeom': resolve(
        here,
        '../../packages/pptx-engine/src/custgeom.ts',
      ),
      '@selfoffice/pptx-engine/model3d': resolve(here, '../../packages/pptx-engine/src/model3d.ts'),
      '@selfoffice/pptx-engine/anim-presets': resolve(
        here,
        '../../packages/pptx-engine/src/anim-presets.ts',
      ),
      '@selfoffice/pptx-engine/anim-behaviors': resolve(
        here,
        '../../packages/pptx-engine/src/anim-behaviors.ts',
      ),
      '@selfoffice/pptx-engine/chart-workbook': resolve(
        here,
        '../../packages/pptx-engine/src/chart-workbook.ts',
      ),
      '@selfoffice/pptx-engine/chart-part': resolve(
        here,
        '../../packages/pptx-engine/src/chart-part.ts',
      ),
      '@selfoffice/pptx-engine/chartex-build': resolve(
        here,
        '../../packages/pptx-engine/src/chartex-build.ts',
      ),
      '@selfoffice/pptx-engine/narration-text': resolve(
        here,
        '../../packages/pptx-engine/src/narration-text.ts',
      ),
      '@selfoffice/pptx-engine': resolve(here, '../../packages/pptx-engine/src/index.ts'),
      '@selfoffice/pptx-ops/op-docs': resolve(here, '../../packages/pptx-ops/src/op-docs.ts'),
      '@selfoffice/pptx-ops/font-size': resolve(here, '../../packages/pptx-ops/src/font-size.ts'),
      '@selfoffice/pptx-ops': resolve(here, '../../packages/pptx-ops/src/index.ts'),
      '@selfoffice/pptx-render/preset-geometry': resolve(
        here,
        '../../packages/pptx-render/src/preset-geometry.ts',
      ),
      '@selfoffice/pptx-render': resolve(here, '../../packages/pptx-render/src/index.ts'),
      '@selfoffice/pipelines/slides/layout-audit': resolve(
        here,
        '../../packages/pipelines/src/slides/layout-audit.ts',
      ),
      '@selfoffice/pipelines/slides/design-parts': resolve(
        here,
        '../../packages/pipelines/src/slides/design-parts.ts',
      ),
      '@selfoffice/pipelines/slides/prompts': resolve(
        here,
        '../../packages/pipelines/src/slides/prompts.ts',
      ),
      '@selfoffice/pipelines/slides/page-patch': resolve(
        here,
        '../../packages/pipelines/src/slides/page-patch.ts',
      ),
      '@selfoffice/pipelines/slides/deck-style': resolve(
        here,
        '../../packages/pipelines/src/slides/deck-style.ts',
      ),
      '@selfoffice/pipelines/slides/narration-prompts': resolve(
        here,
        '../../packages/pipelines/src/slides/narration-prompts.ts',
      ),
      '@selfoffice/pipelines/slides/film-prompts': resolve(
        here,
        '../../packages/pipelines/src/slides/film-prompts.ts',
      ),
      '@selfoffice/pipelines/slides/video-questions': resolve(
        here,
        '../../packages/pipelines/src/slides/video-questions.ts',
      ),
      '@selfoffice/pipelines/slides/font-resolve': resolve(
        here,
        '../../packages/pipelines/src/slides/font-resolve.ts',
      ),
      '@selfoffice/pipelines/slides/outline': resolve(
        here,
        '../../packages/pipelines/src/slides/outline.ts',
      ),
      '@selfoffice/pipelines/slides': resolve(here, '../../packages/pipelines/src/slides/index.ts'),
      '@selfoffice/docx-engine/metafile': resolve(
        here,
        '../../packages/docx-engine/src/metafile.ts',
      ),
    },
  },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'jsdom',
    testTimeout: 20000,
  },
})
