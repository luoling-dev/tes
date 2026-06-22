import { forwardRef, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Download, Copy, Shuffle } from 'lucide-react'
import { Button } from '../../../components/ui/Button'
import { PaperPanel } from '../../../components/ui/PaperPanel'
import { copyToClipboard, downloadSvgAsPng } from '../../../utils/downloadSvg'
import { cn } from '../../../utils/cn'
import styles from './CardEditor.module.css'

const COLOR_MAP = {
  vermillion: { primary: '#c8102e', soft: '#fde2e6', deep: '#9b0c24' },
  gold: { primary: '#d4a017', soft: '#fbf2d7', deep: '#7a5a08' },
  jade: { primary: '#2e7d32', soft: '#dff0e2', deep: '#1f5c25' },
}

const FONT_MAP = {
  display: "'Ma Shan Zheng', 'Noto Serif SC', serif",
  serif: "'Noto Serif SC', 'Songti SC', serif",
  brush: "'Long Cang', cursive",
}

const CardPreview = forwardRef(function CardPreview(
  { templateName, message, color, font, recipient, sender },
  ref
) {
  return (
    <svg ref={ref} viewBox="0 0 600 800" className={styles.card} role="img" aria-label="贺卡预览">
      <defs>
        <linearGradient id="cardBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf5e6" />
          <stop offset="100%" stopColor="#f1e6c8" />
        </linearGradient>
        <pattern id="cardNoise" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="transparent" />
          <circle cx="20" cy="40" r="1" fill="rgba(26,26,26,0.05)" />
          <circle cx="60" cy="20" r="1" fill="rgba(26,26,26,0.06)" />
          <circle cx="44" cy="64" r="1" fill="rgba(26,26,26,0.04)" />
        </pattern>
      </defs>
      <rect width="600" height="800" rx="16" fill="url(#cardBg)" />
      <rect width="600" height="800" rx="16" fill="url(#cardNoise)" />
      <rect x="20" y="20" width="560" height="760" rx="10" fill="none" stroke={color.deep} strokeWidth="2" strokeOpacity="0.4" />
      <rect x="30" y="30" width="540" height="740" rx="6" fill="none" stroke={color.primary} strokeWidth="1" strokeOpacity="0.35" />

      {recipient && (
        <text x="60" y="110" fontFamily={font} fontSize="32" fill={color.deep}>
          {recipient}
        </text>
      )}

      <text x="300" y="240" textAnchor="middle" fontFamily={font} fontSize="78" fill={color.primary} letterSpacing="6">
        {templateName}
      </text>

      <line x1="120" y1="290" x2="480" y2="290" stroke={color.primary} strokeWidth="1.5" />

      <foreignObject x="60" y="340" width="480" height="280">
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style={{
            fontFamily: font,
            fontSize: '26px',
            lineHeight: 1.85,
            color: '#1a1a1a',
            textAlign: 'center',
            letterSpacing: '0.08em',
          }}
        >
          {message}
        </div>
      </foreignObject>

      {sender && (
        <text x="540" y="720" textAnchor="end" fontFamily={font} fontSize="24" fill={color.deep}>
          {t('editor.senderSep')} {sender}
        </text>
      )}

      <rect x="490" y="630" width="64" height="64" rx="8" fill={color.primary} />
      <text
        x="522"
        y="666"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Ma Shan Zheng',serif"
        fontSize="38"
        fill="#faf5e6"
      >
        端
      </text>
    </svg>
  )
})

export function CardEditor() {
  const { t } = useTranslation('blessings')
  const templates = t('templates', { returnObjects: true })
  const colors = t('colors', { returnObjects: true })
  const fonts = t('fonts', { returnObjects: true })

  const [templateId, setTemplateId] = useState('ankang')
  const [colorId, setColorId] = useState('vermillion')
  const [fontId, setFontId] = useState('display')
  const [recipient, setRecipient] = useState('')
  const [sender, setSender] = useState('')
  const [copied, setCopied] = useState(false)
  const svgRef = useRef(null)

  useEffect(() => {
    if (Array.isArray(templates) && templates.length && !templates.find((tt) => tt.id === templateId)) {
      setTemplateId(templates[0].id)
    }
  }, [templates, templateId])

  const tpl = useMemo(
    () => (Array.isArray(templates) && templates.find((tt) => tt.id === templateId)) || (Array.isArray(templates) ? templates[0] : { name: '', message: '' }),
    [templates, templateId]
  )
  const color = COLOR_MAP[colorId]
  const font = FONT_MAP[fontId]

  const onCopy = async () => {
    const sep = t('editor.senderSep')
    const text = `${recipient ? recipient + '\n' : ''}${tpl.message}${sender ? '\n' + sep + ' ' + sender : ''}`
    const ok = await copyToClipboard(text)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    }
  }

  const onDownload = () => {
    if (svgRef.current) {
      downloadSvgAsPng(svgRef.current, `duanwu-${templateId}.png`, 2)
    }
  }

  const randomize = () => {
    if (Array.isArray(templates)) setTemplateId(templates[Math.floor(Math.random() * templates.length)].id)
    if (Array.isArray(colors)) setColorId(colors[Math.floor(Math.random() * colors.length)].id)
    if (Array.isArray(fonts)) setFontId(fonts[Math.floor(Math.random() * fonts.length)].id)
  }

  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <PaperPanel className={styles.editor}>
          <h2 className={styles.editorTitle}>{t('editor.title')}</h2>

          <div className={styles.fieldGroup}>
            <label className={styles.label}>
              <span>{t('editor.recipientLabel')}</span>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder={t('editor.recipientPlaceholder')}
                className={styles.input}
              />
            </label>
            <label className={styles.label}>
              <span>{t('editor.senderLabel')}</span>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder={t('editor.senderPlaceholder')}
                className={styles.input}
              />
            </label>
          </div>

          <div className={styles.swatchGroup}>
            <p className={styles.label}>{t('editor.templateLabel')}</p>
            <div className={styles.swatches}>
              {Array.isArray(templates) &&
                templates.map((tt) => (
                  <button
                    key={tt.id}
                    type="button"
                    className={cn(styles.chip, templateId === tt.id && styles.chipActive)}
                    onClick={() => setTemplateId(tt.id)}
                  >
                    {tt.name}
                  </button>
                ))}
            </div>
          </div>

          <div className={styles.swatchGroup}>
            <p className={styles.label}>{t('editor.colorLabel')}</p>
            <div className={styles.swatches}>
              {Array.isArray(colors) &&
                colors.map((c) => {
                  const cm = COLOR_MAP[c.id]
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={cn(styles.colorChip, colorId === c.id && styles.colorChipActive)}
                      style={{ background: cm?.primary }}
                      onClick={() => setColorId(c.id)}
                      aria-label={c.name}
                    >
                      <span className="sr-only">{c.name}</span>
                    </button>
                  )
                })}
            </div>
          </div>

          <div className={styles.swatchGroup}>
            <p className={styles.label}>{t('editor.fontLabel')}</p>
            <div className={styles.swatches}>
              {Array.isArray(fonts) &&
                fonts.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={cn(styles.chip, fontId === f.id && styles.chipActive)}
                    style={{ fontFamily: FONT_MAP[f.id] }}
                    onClick={() => setFontId(f.id)}
                  >
                    {f.name}
                  </button>
                ))}
            </div>
          </div>

          <div className={styles.actions}>
            <Button variant="primary" onClick={onDownload}>
              <Download size={16} aria-hidden="true" />
              {t('actions.download')}
            </Button>
            <Button variant="ghost" onClick={onCopy}>
              <Copy size={16} aria-hidden="true" />
              {copied ? t('actions.copied') : t('actions.copyText')}
            </Button>
            <Button variant="ghost" onClick={randomize}>
              <Shuffle size={16} aria-hidden="true" />
              {t('actions.randomize')}
            </Button>
          </div>
        </PaperPanel>

        <div className={styles.previewWrap}>
          <p className={styles.previewLabel}>{t('editor.previewLabel')}</p>
          <CardPreview
            ref={svgRef}
            templateName={tpl.name}
            message={tpl.message}
            color={color}
            font={font}
            recipient={recipient}
            sender={sender}
          />
        </div>
      </div>
    </section>
  )
}
