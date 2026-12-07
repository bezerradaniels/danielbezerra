import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { SITE_CONTACT } from '../data/siteContent'

interface FormValues {
  name: string
  business: string
  contact: string
  projectType: string
  message: string
}

const INITIAL_VALUES: FormValues = {
  name: '',
  business: '',
  contact: '',
  projectType: 'Site institucional',
  message: '',
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    business: false,
    contact: false,
    projectType: false,
    message: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const errors: Partial<Record<keyof FormValues, string>> = {}
  if (!values.name.trim()) errors.name = 'Informe seu nome.'
  if (!values.contact.trim())
    errors.contact = 'Informe um WhatsApp ou e-mail para retorno.'
  if (values.message.trim().length < 10)
    errors.message = 'Escreva um breve resumo do que você precisa.'

  const hasErrors = Object.keys(errors).length > 0

  const buildWhatsappMessageUrl = () => {
    const text = [
      `Olá Daniel! Meu nome é ${values.name.trim()}.`,
      values.business.trim() ? `Empresa/Segmento: ${values.business.trim()}.` : '',
      `Tipo de projeto: ${values.projectType}.`,
      `Contato: ${values.contact.trim()}.`,
      `Detalhes: ${values.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

    return `https://wa.me/${SITE_CONTACT.whatsappDigits}?text=${encodeURIComponent(text)}`
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setTouched({
      name: true,
      business: true,
      contact: true,
      projectType: true,
      message: true,
    })

    if (hasErrors) return
    setSubmitted(true)
  }

  const markTouched = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="border-t border-border bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: context & direct channels */}
          <div className="lg:col-span-5">
            <h2 id="contato-heading" className="heading-section">
              Vamos planejar o seu novo site
            </h2>
            <p className="body-copy mt-4 max-w-[46ch] text-muted">
              Me conte sobre o seu negócio e o objetivo do projeto. Retorno
              pessoalmente com ideias práticas, prazo realista e proposta sob
              medida.
            </p>

            <div className="mt-8 space-y-4 border-t border-border pt-8">
              <a
                href={SITE_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 text-ink transition-colors duration-150 hover:text-brand"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-canvas text-mint ring-1 ring-border transition-colors duration-150 group-hover:bg-brand group-hover:text-canvas group-hover:ring-brand">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="ui-sm text-muted">WhatsApp</p>
                  <p className="body-copy tabular-nums font-semibold">
                    {SITE_CONTACT.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 text-ink transition-colors duration-150 hover:text-brand"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-canvas text-ink ring-1 ring-border transition-colors duration-150 group-hover:bg-brand group-hover:text-canvas group-hover:ring-brand">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </span>
                <div>
                  <p className="ui-sm text-muted">Instagram</p>
                  <p className="body-copy font-semibold">
                    {SITE_CONTACT.instagramHandle}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="group flex items-center gap-3.5 text-ink transition-colors duration-150 hover:text-brand"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-canvas text-ink ring-1 ring-border transition-colors duration-150 group-hover:bg-brand group-hover:text-canvas group-hover:ring-brand">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="ui-sm text-muted">E-mail</p>
                  <p className="body-copy font-semibold">{SITE_CONTACT.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 text-ink">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-canvas text-brand ring-1 ring-border">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="ui-sm text-muted">Base de atendimento</p>
                  <p className="body-copy font-semibold">{SITE_CONTACT.region}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: crisp form */}
          <div className="rounded-3xl border border-border bg-canvas p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-5 py-6 text-left"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint/15 text-mint">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="body-copy font-display font-bold text-ink">
                    Resumo do projeto pronto para envio
                  </h3>
                  <p className="body-copy mt-2 max-w-[52ch] text-muted">
                    Obrigado, {values.name.trim()}. Para agilizar o retorno
                    direto, abra sua mensagem já preenchida no WhatsApp ou
                    ajuste os dados abaixo.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={buildWhatsappMessageUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="body-copy inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-canvas transition-colors duration-150 hover:bg-brand-hover"
                  >
                    <span>Enviar agora no WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setValues(INITIAL_VALUES)
                      setTouched({
                        name: false,
                        business: false,
                        contact: false,
                        projectType: false,
                        message: false,
                      })
                    }}
                    className="ui-sm cursor-pointer font-semibold text-muted transition-colors duration-150 hover:text-ink"
                  >
                    Preencher outra mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="ui-sm block font-semibold text-ink"
                    >
                      Seu nome
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Ex.: Mariana Silva"
                      value={values.name}
                      onBlur={() => markTouched('name')}
                      onChange={(event) =>
                        setValues((prev) => ({
                          ...prev,
                          name: event.target.value,
                        }))
                      }
                      aria-invalid={touched.name && Boolean(errors.name)}
                      className="field-control body-copy mt-2 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:bg-canvas focus:outline-none"
                    />
                    {touched.name && errors.name && (
                      <p role="alert" className="ui-sm mt-1.5 text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="ui-sm block font-semibold text-ink"
                    >
                      Empresa ou segmento
                    </label>
                    <input
                      id="contact-business"
                      name="business"
                      type="text"
                      autoComplete="organization"
                      placeholder="Ex.: Clínica, academia, SaaS"
                      value={values.business}
                      onBlur={() => markTouched('business')}
                      onChange={(event) =>
                        setValues((prev) => ({
                          ...prev,
                          business: event.target.value,
                        }))
                      }
                      className="body-copy mt-2 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:bg-canvas focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-channel"
                      className="ui-sm block font-semibold text-ink"
                    >
                      WhatsApp ou e-mail
                    </label>
                    <input
                      id="contact-channel"
                      name="contact"
                      type="text"
                      required
                      placeholder="(77) 99999-0000"
                      value={values.contact}
                      onBlur={() => markTouched('contact')}
                      onChange={(event) =>
                        setValues((prev) => ({
                          ...prev,
                          contact: event.target.value,
                        }))
                      }
                      aria-invalid={touched.contact && Boolean(errors.contact)}
                      className="field-control body-copy mt-2 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:bg-canvas focus:outline-none"
                    />
                    {touched.contact && errors.contact && (
                      <p role="alert" className="ui-sm mt-1.5 text-red-600">
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="ui-sm block font-semibold text-ink"
                    >
                      Tipo de projeto
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={values.projectType}
                      onChange={(event) =>
                        setValues((prev) => ({
                          ...prev,
                          projectType: event.target.value,
                        }))
                      }
                      className="body-copy mt-2 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-ink transition-colors duration-150 focus:border-brand focus:bg-canvas focus:outline-none"
                    >
                      <option value="Site institucional">
                        Site institucional
                      </option>
                      <option value="Landing page de conversão">
                        Landing page de conversão
                      </option>
                      <option value="Interface para SaaS">
                        Interface para SaaS
                      </option>
                      <option value="Redesign + SEO e tagueamento">
                        Redesign + SEO e tagueamento
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="ui-sm block font-semibold text-ink"
                  >
                    Conte um pouco sobre o objetivo
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="O que sua empresa faz hoje e o que você espera alcançar com o novo site?"
                    value={values.message}
                    onBlur={() => markTouched('message')}
                    onChange={(event) =>
                      setValues((prev) => ({
                        ...prev,
                        message: event.target.value,
                      }))
                    }
                    aria-invalid={touched.message && Boolean(errors.message)}
                    className="field-control body-copy mt-2 w-full resize-y rounded-2xl border border-border bg-surface px-4 py-3 text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:bg-canvas focus:outline-none"
                  />
                  {touched.message && errors.message && (
                    <p role="alert" className="ui-sm mt-1.5 text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="body-copy inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-canvas transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:w-auto"
                  >
                    <span>Enviar mensagem</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
