import { createRoot } from 'react-dom/client'
import { htmlDir, htmlLang, type Lang } from '@selfoffice/i18n'
import App from './App'
import { LocaleProvider } from './i18n/locale'
import type { UiTheme } from '../shared/ipc'
import '@selfoffice/ui/tokens.css'
import '@selfoffice/ui/word-glyph.css'
import '@selfoffice/ui/screentip.css'
import '@selfoffice/ui/ai-model-picker.css'
import '@selfoffice/ui/ai-queue-strip.css'
import '@selfoffice/ui/ai-usage.css'
import '@selfoffice/ui/ai-skills.css'
import '@selfoffice/ui/color-picker.css'
import '@selfoffice/ui/dropdown.css'
import '@selfoffice/ui/ribbon-collapse.css'
import '@selfoffice/ui/ribbon-edge-scroll.css'
import '@selfoffice/ui/markdown.css'
import 'katex/dist/katex.min.css'
import '@selfoffice/ui/ai-panel-prefs.css'
import '@selfoffice/ui/ai-scope-quote.css'
import '@selfoffice/ui/ai-panel-look.css'
import '@selfoffice/ui/ai-composer.css'
import '@selfoffice/ui/ai-ask-popover.css'
import '@selfoffice/ui/dialog-base.css'
import './styles.css'
import '@selfoffice/ui/dialog.css'
import './dialogs.css'
import './dialogs-print.css'
import './dialogs-document.css'
import './dialogs-sign.css'
import './dialogs-pages.css'
import {
  applyAiPanelPrefs,
  registerAiPanelPrefsWriter,
  installDialogDrag,
  installScreenTips,
} from '@selfoffice/ui'

installScreenTips()
installDialogDrag()

function applyTheme(theme: UiTheme): void {
  if (theme === 'system') document.documentElement.removeAttribute('data-theme')
  else document.documentElement.setAttribute('data-theme', theme)
}

void (async () => {
  const [lang, theme] = await Promise.all([
    window.pdfApi.getLanguage().catch(() => 'zh' as const),
    window.pdfApi.getTheme().catch(() => 'system' as const),
  ])
  document.documentElement.lang = htmlLang(lang as Lang)
  document.documentElement.dir = htmlDir(lang)
  applyTheme(theme)
  window.pdfApi.onThemeChanged(applyTheme)
  await window.pdfApi
    ?.getAiPanelPrefs?.()
    .then(applyAiPanelPrefs)
    .catch(() => {})
  window.pdfApi?.onAiPanelPrefsChanged?.(applyAiPanelPrefs)
  registerAiPanelPrefsWriter(
    (patch) => window.pdfApi?.setAiPanelPrefs?.(patch) ?? Promise.resolve(),
  )
  createRoot(document.getElementById('root')!).render(
    <LocaleProvider initial={lang}>
      <App />
    </LocaleProvider>,
  )
})()
