'use client'

import { useActionState, useEffect, useId, useState } from 'react'
import { useRouter } from 'next/navigation'
import { trackMeta, useConsent } from '@/components/consent'
import { submitMovingLead, type LeadFormState } from '@/app/actions'
import { LEAD_HANDOFF_KEY, readClick } from '@/app/lead-form'
import { MOVING_EXTRAS, MOVING_SIZES } from '@/lib/mudanzas'

/** The moving quote form. Same flow as the renovation form: thank-you page, Meta Lead with the lead's ID, GA4 with service=mudanzas. */
export function MovingForm() {
  const router = useRouter()
  const consent = useConsent()
  const id = useId()
  const [startedAt] = useState(() => Date.now())
  const [state, action, pending] = useActionState(async (prev: LeadFormState, formData: FormData) => {
    const click = readClick()
    for (const key of ['gclid', 'gbraid', 'wbraid', 'fbclid'] as const) formData.set(key, consent === 'all' ? click[key] : '')
    formData.set('source', click.source)
    const result = await submitMovingLead(prev, formData)
    if (result.leadId) {
      if (!result.ignored) {
        trackMeta('Lead', result.leadId)
        try { sessionStorage.setItem(LEAD_HANDOFF_KEY, JSON.stringify({ id: result.leadId, email: '', phone: String(formData.get('phone') ?? ''), service: 'mudanzas' })) } catch {}
      }
      router.push('/gracias')
    }
    return result
  }, {})
  useEffect(() => { readClick() }, [])

  const Lift = ({ name, legend }: { name: string; legend: string }) => <fieldset className="lift-choice">
    <legend>{legend}</legend>
    <label><input type="radio" name={name} value="si" />Sí</label>
    <label><input type="radio" name={name} value="no" />No</label>
  </fieldset>

  return <form action={action} className="reformas-form">
    <div className="reformas-form-grid">
      <label>Nombre<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Teléfono o WhatsApp<input name="phone" type="tel" required maxLength={30} autoComplete="tel" inputMode="tel" placeholder="600 000 000" /></label>
      <label>Desde (zona o barrio)<input name="from" required maxLength={100} placeholder="p. ej. Gràcia" /></label>
      <label>Hasta (zona o barrio)<input name="to" required maxLength={100} placeholder="p. ej. Badalona" /></label>
      <label>Planta de origen<input name="fromFloor" maxLength={20} inputMode="text" placeholder="p. ej. 3.º" /></label>
      <Lift name="fromLift" legend="¿Ascensor en el origen?" />
      <label>Planta de destino<input name="toFloor" maxLength={20} inputMode="text" placeholder="p. ej. bajo" /></label>
      <Lift name="toLift" legend="¿Ascensor en el destino?" />
      <label>Tamaño aproximado<select name="size" required defaultValue=""><option value="" disabled>Elige una opción</option>{MOVING_SIZES.map(size => <option key={size}>{size}</option>)}</select></label>
      <label>Fecha prevista <small>(opcional)</small><input name="date" type="date" /></label>
      <fieldset className="is-wide extras-choice" aria-describedby={`${id}-extras`}>
        <legend>Extras <small id={`${id}-extras`}>(opcional)</small></legend>
        {MOVING_EXTRAS.map(extra => <label key={extra}><input type="checkbox" name="extras" value={extra} />{extra}</label>)}
      </fieldset>
      <label className="is-wide">Cuéntanos algo más <small>(opcional)</small><textarea name="details" maxLength={3000} rows={4} placeholder="Muebles grandes o delicados, calle estrecha, horario de la comunidad…" /></label>
    </div>
    {/* Left empty by people; bots fill it in. */}
    <label className="reformas-hp" aria-hidden="true">Web<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <input type="hidden" name="startedAt" value={startedAt} />
    <p className="reformas-form-note">Usamos tus datos solo para responder a tu solicitud y preparar el presupuesto. Más información en la <a href="/privacidad">política de privacidad</a>.</p>
    {state.error && <p className="form-error" role="alert">{state.error}</p>}
    <button className="reformas-button is-submit" disabled={pending || Boolean(state.leadId)}>{pending || state.leadId ? 'Enviando…' : 'Pedir presupuesto de mudanza'}</button>
  </form>
}
