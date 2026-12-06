/**
 * GoHighLevel lead forms.
 *
 * Paste each form's embed code from GoHighLevel (Sites > Forms > Integrate > Embed)
 * between the backticks below. The site places it where the old form was:
 *   contact     -> homepage "Free Water Test" section (English)
 *   contact-es  -> homepage contact section (Spanish). Leave empty to reuse the English form.
 *   trade       -> /trade/ "Apply to Become a Distributor"
 *
 * While a slot is empty, visitors see a call/email box instead, so leads are never lost.
 * After a form submits, set GoHighLevel's redirect to https://www.orcawaterusa.com/thank-you/
 * (or /es/thank-you/ for the Spanish form) to keep the existing thank-you pages and tracking.
 */
export const GHL_FORMS: Record<string, string> = {
  // "Orca Water Co Website Form" (GoHighLevel form fo3ff423jPnf4fuJJskK)
  contact: `<iframe
    src="https://api.leadconnectorhq.com/widget/form/fo3ff423jPnf4fuJJskK"
    style="width:100%;height:964px;border:none;border-radius:8px"
    id="inline-fo3ff423jPnf4fuJJskK"
    data-layout="{'id':'INLINE'}"
    data-trigger-type="alwaysShow"
    data-trigger-value=""
    data-activation-type="alwaysActivated"
    data-activation-value=""
    data-deactivation-type="neverDeactivate"
    data-deactivation-value=""
    data-form-name="Orca Water Co Website Form"
    data-height="964"
    data-layout-iframe-id="inline-fo3ff423jPnf4fuJJskK"
    data-form-id="fo3ff423jPnf4fuJJskK"
    data-cookie-consent="true"
    data-cookie-consent-provider="auto"
    title="Orca Water Co Website Form"
  ></iframe>
  <script src="https://link.msgsndr.com/js/form_embed.js"></script>`,
  'contact-es': ``,
  // Trade page uses the same website form for now; swap in a trade-specific form later if you make one.
  trade: `<iframe
    src="https://api.leadconnectorhq.com/widget/form/fo3ff423jPnf4fuJJskK"
    style="width:100%;height:964px;border:none;border-radius:8px"
    id="inline-fo3ff423jPnf4fuJJskK"
    data-layout="{'id':'INLINE'}"
    data-trigger-type="alwaysShow"
    data-trigger-value=""
    data-activation-type="alwaysActivated"
    data-activation-value=""
    data-deactivation-type="neverDeactivate"
    data-deactivation-value=""
    data-form-name="Orca Water Co Website Form"
    data-height="964"
    data-layout-iframe-id="inline-fo3ff423jPnf4fuJJskK"
    data-form-id="fo3ff423jPnf4fuJJskK"
    data-cookie-consent="true"
    data-cookie-consent-provider="auto"
    title="Orca Water Co Website Form"
  ></iframe>
  <script src="https://link.msgsndr.com/js/form_embed.js"></script>`,
};

const box = {
  contact: 'bg-white rounded-2xl p-6 sm:p-8 shadow-lg',
  trade: 'bg-gray-50 rounded-2xl p-8 border border-gray-200',
};

const fallback = (es: boolean) => `
<div class="text-center py-6">
  <h3 class="text-2xl font-bold text-gray-900 mb-3">${es ? 'Agenda tu prueba de agua gratis' : 'Schedule your free water test'}</h3>
  <p class="text-gray-600 mb-6">${es ? 'Llámanos o escríbenos y te responderemos el mismo día.' : 'Call or email us and we’ll get back to you the same day.'}</p>
  <div class="flex flex-col sm:flex-row gap-3 justify-center">
    <a href="tel:+12816267059" class="btn-accent">${es ? 'Llama al' : 'Call'} (281) 626-7059</a>
    <a href="mailto:support@orcawaterusa.com" class="btn-secondary">support@orcawaterusa.com</a>
  </div>
</div>`;

/** Replace {{GHL_FORM:key}} tokens in a page body with the embed (or the fallback). */
// Homepage hero copy of the same form (its own iframe id so GoHighLevel can size both).
GHL_FORMS.hero = GHL_FORMS.contact
  .replaceAll('inline-fo3ff423jPnf4fuJJskK', 'inline-fo3ff423jPnf4fuJJskK-hero')
  .replace('height:964px', 'height:520px');

export function injectForms(body: string): string {
  return body.replace(/\{\{GHL_FORM:([\w-]+)\}\}/g, (_, key: string) => {
    const es = key.endsWith('-es');
    const embed = GHL_FORMS[key]?.trim() || (es ? GHL_FORMS['contact']?.trim() : '') || '';
    const cls = embed ? (key === 'hero' ? 'w-full' : 'max-w-3xl mx-auto') : key.startsWith('trade') ? box.trade : box.contact;
    return `<div class="${cls}" data-ghl-form="${key}">${embed || fallback(es)}</div>`;
  });
}
