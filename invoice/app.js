'use strict';
/* KTW Invoice — clean-room original code. Same job as subscription invoicing apps, own build, free forever. */
const I18N={
en:{tag:'Own it once. No monthly bill.',pitch:'KTW Invoice — one-time $99 setup, yours forever. No monthly fees.',backup:'Backup',installApp:'⬇ Install app',installHelp:'To install: open the browser menu (⋮) and tap “Install app” / “Add to Home screen”. On iPhone: Share → Add to Home Screen.',installed:'Installed ✓ — find KTW Invoice on your home screen.',documents:'Documents',catalog:'Items',clients:'Clients',time:'Time',expenses:'Expenses',reports:'Reports',reminders:'Reminders',settings:'Settings',
search:'Search number or client…',searchClients:'Search clients…',searchItems:'Search items…',searchExpenses:'Search expenses…',
create:'+ Create',newClient:'+ Client',newItem:'+ Item',newExpense:'+ Expense',fromContacts:'From contacts',
outstanding:'Outstanding',overdue:'Overdue',paidMonth:'Paid',estimates:'Open estimates',all:'All',
invoice:'Invoice',estimate:'Estimate',receipt:'Receipt',quote:'Quote',bill:'Bill',proforma:'Proforma',workorder:'Work Order',unpaid:'Unpaid',paid:'Paid',
remHelp:'Invoices due in 7 days or overdue. Tap Remind to text/email/share a friendly message.',business:'Your business',bizName:'Business name',
phone:'Phone',email:'Email',address:'Address',taxRate:'Tax %',currency:'Currency',template:'Template',brandColor:'Brand color',payInfo:'Payment instructions',payLink:'Payment link',logo:'Logo',genLogo:'Generate logo',signature:'Your signature',clear:'Clear',
save:'Save',export:'Export backup',import:'Import backup',demo:'Load demo data',notify:'Enable notifications',
privacy:'Private by design: data stays on this device (browser storage) — no account, no server, no subscription. Export a backup to move/sync devices. Clean-room build: original code.',
type:'Type',number:'Number',client:'Client',status:'Status',headline:'Headline / job',issue:'Issue date',due:'Due / valid until',items:'Line items',addItem:'+ Add item',addFromCatalog:'Add from catalog',voice:'🎙 Voice',
discount:'Discount $',withholding:'Withholding %',deposit:'Deposit requested $',recurring:'Recurring',weekly:'Weekly',biweekly:'Every 2 weeks',monthly:'Monthly',quarterly:'Quarterly',yearly:'Yearly',
photos:'Job photos',notes:'Notes / terms',cancel:'Cancel',delete:'Delete',name:'Name',close:'Close',edit:'Edit',duplicate:'Duplicate',
pdfDownload:'⬇ PDF',print:'Print',share:'Share',text:'Text',remind:'Remind',sign:'E-sign',convert:'Convert to invoice',markPaid:'Mark paid',
desc:'Description',qty:'Qty',rate:'Rate',discPct:'Disc %',taxable:'Taxable',nonTaxable:'Non-taxable',subtotal:'Subtotal',tax:'Tax',total:'Total',balance:'Balance due',paidSoFar:'Paid so far',
empty:'Nothing here yet. Create your first invoice — free, forever.',emptyClients:'No clients yet.',emptyRem:'All clear. No reminders due. 🎉',emptyCatalog:'No saved items yet. Add services/products with a set price.',emptyExpenses:'No expenses yet.',emptyTime:'No time entries yet.',
catalogHelp:'Saved items with set prices. Pick them while invoicing — taxable or non-taxable carries over.',
catalogItem:'Catalog item',setPrice:'Set price',unit:'Unit',taxRateOpt:'Tax % (blank = invoice rate)',
tags:'Tags',statement:'Statement PDF',vendor:'Vendor',amount:'Amount',date:'Date',category:'Category',expense:'Expense',receiptPhoto:'Receipt photo (scan)',
project:'Project / job',manualHours:'Manual hours',startTimer:'▶ Start timer',stopTimer:'⏹ Stop & save',addManual:'Add manual',billTime:'Invoice it',billed:'Billed',
from:'From',to:'To',exportCsv:'Export invoices CSV',exportExpenses:'Export expenses CSV',
payments:'Payments',recordPayment:'Record payment',cash:'Cash',card:'Card',check:'Check',transfer:'Transfer',other:'Other',
saved:'Saved ✓',deleted:'Deleted',copied:'Copied ✓',confirmDelete:'Delete this? This cannot be undone.',pickClient:'Add a client first.',
draft:'Draft',sent:'Sent',viewed:'Viewed',partial:'Partially paid',accepted:'Accepted',declined:'Declined',dueOn:'Due',reminded:'Last reminded',never:'never',
repBilled:'Billed',repPaid:'Collected',repExpenses:'Expenses',repProfit:'Profit (collected − expenses)',repTax:'Tax on invoices',byClient:'By client',byCategory:'Expenses by category',byMonth:'By month',
receiptFor:'Payment receipt for',receivedFrom:'Received from',paymentMethod:'Method',thank:'Thank you for your business!',valid:'Valid until',signedBy:'Signed by',
rating:'Rating',company:'Company name',idNumber:'ID number',fax:'Fax',period:'Time period',week:'Week',month:'Month',lifetime:'Lifetime',custom:'Custom period',
team:'Manage team',teamHelp:'Local team list for job assignments. Placeholder for now: no logins, invites, or sync yet — names stay on this device.',teamNamePh:'Team member name',teamRolePh:'Role (tech, helper…)',addTeam:'+ Add member',emptyTeam:'No team members yet.',
jobs:'Jobs',job:'Job',newJob:'+ Job',searchJobs:'Search jobs…',jobTitle:'Job title',startTime:'Start time',durationHrs:'Duration (hours)',assignedTo:'Assigned to',scheduled:'Scheduled',inProgress:'In progress',done:'Done',cancelled:'Cancelled',emptyJobs:'No jobs scheduled yet.',invoiceJob:'Invoice job',markDone:'Mark done',unassigned:'Unassigned',
exportCsvShort:'Export CSV',importCsv:'Import CSV',imported:'Imported',clearFilters:'Clear filters',allTags:'All tags',estimatesReport:'Estimates',accepted:'Accepted',pending:'Pending',rejected:'Rejected',clientsInvoiced:'Clients invoiced',totalClients:'Total clients',
changeorder:'Change Order',creditnote:'Credit Note',billProgress:'Bill % progress',progressPrompt:'Bill what percent of this document? (e.g. 40)',progressOf:'Progress billing',contractTotal:'Contract total',billedSoFar:'Billed so far',remaining:'Remaining',
lateFee:'Late fee',lateFeeRate:'Late fee % per year (agreed in writing)',lateFeeGrace:'Grace days after due date',lateFeeHelp:'Texas: late charges count as interest. Only charge a rate the client agreed to in writing before the work; with no agreement, legal interest is 6%/yr starting 30 days after due. Not legal advice — verify before use.',addLateFee:'Add late fee',lateAccrued:'Late fee accrued',
terms:'Payment terms',dueOnReceipt:'Due on receipt',net7:'Net 7',net14:'Net 14',net30:'Net 30',net45:'Net 45',aging:'A/R aging',current:'Current',d1_30:'1-30 days',d31_60:'31-60 days',d61_90:'61-90 days',d90plus:'90+ days',taxByRate:'Tax collected by rate',taxableBase:'Taxable base',cashForecast:'Expected next 30 days',
cost:'Cost',markup:'Markup %',margin:'Margin',jobProfit:'Job profit (before expenses)',mileage:'Mileage',mileageHelp:'Log trips for billing or tax records. Set your own rate per mile and verify the current IRS rate; it can change mid-year.',miles:'Miles',mileageRate:'Rate / mile $',addMileage:'+ Add trip',purpose:'Purpose / job',emptyMileage:'No trips logged yet.',totalMiles:'Total miles',
reviewLink:'Google review link',askReview:'Ask for review',licenseInfo:'License / insurance # (shown on documents)',estFollowUp:'Estimate follow-ups',followUp:'Follow up',unbilled:'Unbilled work',emptyUnbilled:'Nothing unbilled.',billable:'Billable to client',invoiceIt:'Invoice it',
prefLang:'Preferred language',taxExempt:'Tax exempt (certificate on file)',mxnRate:'MXN per USD (0 = off, approx. total only)',approxMxn:'Approx. in MXN',accountantPack:'Accountant pack (ZIP)',calendarExport:'Export calendar (.ics)',downloadImage:'Download image',amountWords:'Amount in words',
insertTerms:'Insert terms:',tplPay:'Payment terms',tplWarranty:'Warranty',tplEstimate:'Estimate validity',lastBackup:'Last backup',backupWarn:'Back up soon - data lives only on this device.',neverBackup:'never - export a backup today',promise:'Promise to pay',onMyWay:'On my way',maps:'Maps',setReviewFirst:'Add your Google review link in Settings first.',
tplPayText:'Payment is due by the date shown. Please pay by the method listed above. Any late charge applies only at the rate agreed in writing before the work began.',
tplWarrantyText:'Labor warranty: 90 days on the work performed. Parts are covered by the manufacturer warranty where applicable. Excludes misuse, pre-existing conditions, and work by others. Edit before sending.',
tplEstimateText:'This estimate is valid for 30 days. Prices may change after that date. A deposit may be required before work begins. Extra work needs a signed change order.',
reviewMsg:(c,link)=>`Hi ${c}, thank you for your business! If we did a good job, a quick Google review helps a lot: ${link} - Keep The Workflow`,
followMsg:(n,c,a)=>`Hi ${c}, following up on estimate ${n} for ${a}. Want me to hold a spot, adjust anything, or answer questions? - Keep The Workflow`,
remMsg:(n,c,a,d)=>`Hi ${c}, friendly reminder from Keep The Workflow: invoice ${n} for ${a} is due ${d}. Thank you! Questions? Just reply here.`,
chaserTitle:'Invoice Chaser export (combo workflow)',chaserHelp:'Export open + recently paid invoices for the Invoice Chaser workflow. It sends friendly → firm → final reminders in each client’s language, stops when paid, and asks for the review. Your data only leaves this device when you export it.',
chaserJson:'⬇ Chaser export (JSON)',chaserCsv:'⬇ Chaser export (CSV)',
docMsg:(t,n,c,a,d)=>`${t} ${n} for ${c}: ${a}, due ${d}. Thank you for your business! — Keep The Workflow`},
es:{tag:'Cómprelo una vez. Sin mensualidad.',pitch:'KTW Invoice — configuración única de $99, suya para siempre. Sin mensualidades.',backup:'Respaldo',installApp:'⬇ Instalar app',installHelp:'Para instalar: abra el menú del navegador (⋮) y toque “Instalar app” / “Agregar a pantalla principal”. En iPhone: Compartir → Agregar a pantalla principal.',installed:'Instalada ✓ — busque KTW Invoice en su pantalla principal.',documents:'Documentos',catalog:'Conceptos',clients:'Clientes',time:'Tiempo',expenses:'Gastos',reports:'Reportes',reminders:'Recordatorios',settings:'Ajustes',
search:'Buscar número o cliente…',searchClients:'Buscar clientes…',searchItems:'Buscar conceptos…',searchExpenses:'Buscar gastos…',
create:'+ Crear',newClient:'+ Cliente',newItem:'+ Concepto',newExpense:'+ Gasto',fromContacts:'Desde contactos',
outstanding:'Por cobrar',overdue:'Vencido',paidMonth:'Pagado',estimates:'Cotizaciones abiertas',all:'Todo',
invoice:'Factura',estimate:'Cotización',receipt:'Recibo',quote:'Presupuesto',bill:'Cuenta',proforma:'Proforma',workorder:'Orden de trabajo',unpaid:'Sin pagar',paid:'Pagada',
remHelp:'Facturas que vencen en 7 días o ya vencidas. Toque Recordar para enviar por texto/correo/compartir.',business:'Su negocio',bizName:'Nombre del negocio',
phone:'Teléfono',email:'Correo',address:'Dirección',taxRate:'Impuesto %',currency:'Moneda',template:'Plantilla',brandColor:'Color de marca',payInfo:'Instrucciones de pago',payLink:'Enlace de pago',logo:'Logotipo',genLogo:'Generar logotipo',signature:'Su firma',clear:'Borrar',
save:'Guardar',export:'Exportar respaldo',import:'Importar respaldo',demo:'Cargar datos de ejemplo',notify:'Activar notificaciones',
privacy:'Privado por diseño: los datos se quedan en este dispositivo — sin cuenta, sin servidor, sin suscripción. Exporte un respaldo para mover/sincronizar. Construcción limpia: código original.',
type:'Tipo',number:'Número',client:'Cliente',status:'Estado',headline:'Título / trabajo',issue:'Fecha de emisión',due:'Vence / válido hasta',items:'Conceptos',addItem:'+ Agregar concepto',addFromCatalog:'Agregar del catálogo',voice:'🎙 Voz',
discount:'Descuento $',withholding:'Retención %',deposit:'Depósito solicitado $',recurring:'Recurrente',weekly:'Semanal',biweekly:'Cada 2 semanas',monthly:'Mensual',quarterly:'Trimestral',yearly:'Anual',
photos:'Fotos del trabajo',notes:'Notas / términos',cancel:'Cancelar',delete:'Eliminar',name:'Nombre',close:'Cerrar',edit:'Editar',duplicate:'Duplicar',
pdfDownload:'⬇ PDF',print:'Imprimir',share:'Compartir',text:'Texto',remind:'Recordar',sign:'Firmar',convert:'Convertir a factura',markPaid:'Marcar pagada',
desc:'Descripción',qty:'Cant.',rate:'Precio',discPct:'Desc %',taxable:'Con impuesto',nonTaxable:'Sin impuesto',subtotal:'Subtotal',tax:'Impuesto',total:'Total',balance:'Saldo por pagar',paidSoFar:'Pagado hasta ahora',
empty:'Nada por aquí todavía. Cree su primera factura — gratis, para siempre.',emptyClients:'Aún no hay clientes.',emptyRem:'Todo en orden. Sin recordatorios. 🎉',emptyCatalog:'Aún no hay conceptos guardados. Agregue servicios/productos con precio fijo.',emptyExpenses:'Aún no hay gastos.',emptyTime:'Aún no hay registros de tiempo.',
catalogHelp:'Conceptos guardados con precio fijo. Elíjalos al facturar — con o sin impuesto se copia solo.',
catalogItem:'Concepto del catálogo',setPrice:'Precio fijo',unit:'Unidad',taxRateOpt:'Impuesto % (vacío = tasa de factura)',
tags:'Etiquetas',statement:'Estado de cuenta PDF',vendor:'Proveedor',amount:'Cantidad',date:'Fecha',category:'Categoría',expense:'Gasto',receiptPhoto:'Foto del recibo (escanear)',
project:'Proyecto / trabajo',manualHours:'Horas manuales',startTimer:'▶ Iniciar reloj',stopTimer:'⏹ Parar y guardar',addManual:'Agregar manual',billTime:'Facturar',billed:'Facturado',
from:'Desde',to:'Hasta',exportCsv:'Exportar facturas CSV',exportExpenses:'Exportar gastos CSV',
payments:'Pagos',recordPayment:'Registrar pago',cash:'Efectivo',card:'Tarjeta',check:'Cheque',transfer:'Transferencia',other:'Otro',
saved:'Guardado ✓',deleted:'Eliminado',copied:'Copiado ✓',confirmDelete:'¿Eliminar? No se puede deshacer.',pickClient:'Primero agregue un cliente.',
draft:'Borrador',sent:'Enviada',viewed:'Vista',partial:'Pago parcial',accepted:'Aceptada',declined:'Rechazada',dueOn:'Vence',reminded:'Último recordatorio',never:'nunca',
repBilled:'Facturado',repPaid:'Cobrado',repExpenses:'Gastos',repProfit:'Ganancia (cobrado − gastos)',repTax:'Impuesto en facturas',byClient:'Por cliente',byCategory:'Gastos por categoría',byMonth:'Por mes',
receiptFor:'Recibo de pago de',receivedFrom:'Recibido de',paymentMethod:'Método',thank:'¡Gracias por su confianza!',valid:'Válida hasta',signedBy:'Firmado por',
rating:'Calificación',company:'Nombre de la empresa',idNumber:'Número de identificación',fax:'Fax',period:'Período',week:'Semana',month:'Mes',lifetime:'Todo el tiempo',custom:'Período personalizado',
team:'Administrar equipo',teamHelp:'Lista local del equipo para asignar trabajos. Por ahora es un marcador: sin cuentas, invitaciones ni sincronización; los nombres se quedan en este dispositivo.',teamNamePh:'Nombre del integrante',teamRolePh:'Puesto (técnico, ayudante…)',addTeam:'+ Agregar integrante',emptyTeam:'Aún no hay integrantes.',
jobs:'Trabajos',job:'Trabajo',newJob:'+ Trabajo',searchJobs:'Buscar trabajos…',jobTitle:'Título del trabajo',startTime:'Hora de inicio',durationHrs:'Duración (horas)',assignedTo:'Asignado a',scheduled:'Programado',inProgress:'En curso',done:'Terminado',cancelled:'Cancelado',emptyJobs:'Aún no hay trabajos programados.',invoiceJob:'Facturar trabajo',markDone:'Marcar terminado',unassigned:'Sin asignar',
exportCsvShort:'Exportar CSV',importCsv:'Importar CSV',imported:'Importado',clearFilters:'Borrar filtros',allTags:'Todas las etiquetas',estimatesReport:'Cotizaciones',accepted:'Aceptadas',pending:'Pendientes',rejected:'Rechazadas',clientsInvoiced:'Clientes facturados',totalClients:'Clientes totales',
changeorder:'Orden de cambio',creditnote:'Nota de crédito',billProgress:'Facturar % de avance',progressPrompt:'¿Qué porcentaje de este documento facturar? (ej. 40)',progressOf:'Facturación por avance',contractTotal:'Total del contrato',billedSoFar:'Facturado hasta ahora',remaining:'Restante',
lateFee:'Cargo por mora',lateFeeRate:'Mora % anual (acordada por escrito)',lateFeeGrace:'Días de gracia tras el vencimiento',lateFeeHelp:'Texas: los cargos por mora cuentan como interés. Solo cobre una tasa que el cliente aceptó por escrito antes del trabajo; sin acuerdo, el interés legal es 6% anual desde 30 días después del vencimiento. No es asesoría legal: verifique antes de usar.',addLateFee:'Agregar mora',lateAccrued:'Mora acumulada',
terms:'Términos de pago',dueOnReceipt:'Al recibir',net7:'Neto 7',net14:'Neto 14',net30:'Neto 30',net45:'Neto 45',aging:'Antigüedad por cobrar',current:'Al corriente',d1_30:'1-30 días',d31_60:'31-60 días',d61_90:'61-90 días',d90plus:'90+ días',taxByRate:'Impuesto cobrado por tasa',taxableBase:'Base gravable',cashForecast:'Esperado en 30 días',
cost:'Costo',markup:'Margen %',margin:'Margen',jobProfit:'Ganancia del trabajo (antes de gastos)',mileage:'Millaje',mileageHelp:'Registre viajes para facturar o impuestos. Ponga su propia tasa por milla y verifique la tasa actual del IRS; puede cambiar a mitad de año.',miles:'Millas',mileageRate:'Tasa / milla $',addMileage:'+ Agregar viaje',purpose:'Motivo / trabajo',emptyMileage:'Aún no hay viajes registrados.',totalMiles:'Millas totales',
reviewLink:'Enlace de reseñas de Google',askReview:'Pedir reseña',licenseInfo:'Licencia / seguro # (en documentos)',estFollowUp:'Seguimiento de cotizaciones',followUp:'Dar seguimiento',unbilled:'Trabajo sin facturar',emptyUnbilled:'Nada sin facturar.',billable:'Facturable al cliente',invoiceIt:'Facturarlo',
prefLang:'Idioma preferido',taxExempt:'Exento de impuesto (certificado en archivo)',mxnRate:'MXN por USD (0 = apagado, total aprox.)',approxMxn:'Aprox. en MXN',accountantPack:'Paquete contable (ZIP)',calendarExport:'Exportar calendario (.ics)',downloadImage:'Descargar imagen',amountWords:'Cantidad en letra',
insertTerms:'Insertar términos:',tplPay:'Términos de pago',tplWarranty:'Garantía',tplEstimate:'Vigencia',lastBackup:'Último respaldo',backupWarn:'Respalde pronto: los datos viven solo en este dispositivo.',neverBackup:'nunca: exporte un respaldo hoy',promise:'Promesa de pago',onMyWay:'Voy en camino',maps:'Mapa',setReviewFirst:'Primero agregue su enlace de reseñas en Ajustes.',
tplPayText:'El pago vence en la fecha indicada. Pague por el método listado arriba. Cualquier cargo por mora aplica solo a la tasa acordada por escrito antes de comenzar el trabajo.',
tplWarrantyText:'Garantía de mano de obra: 90 días en el trabajo realizado. Las piezas tienen la garantía del fabricante cuando aplique. Excluye mal uso, condiciones previas y trabajo de terceros. Edite antes de enviar.',
tplEstimateText:'Esta cotización es válida por 30 días. Los precios pueden cambiar después. Puede requerirse un depósito antes de comenzar. El trabajo extra necesita una orden de cambio firmada.',
reviewMsg:(c,link)=>`Hola ${c}, ¡gracias por su confianza! Si hicimos un buen trabajo, una reseña rápida en Google ayuda mucho: ${link} - Keep The Workflow`,
followMsg:(n,c,a)=>`Hola ${c}, dando seguimiento a la cotización ${n} por ${a}. ¿Quiere que le aparte un lugar, ajuste algo o responda preguntas? - Keep The Workflow`,
remMsg:(n,c,a,d)=>`Hola ${c}, recordatorio amistoso de Keep The Workflow: la factura ${n} por ${a} vence el ${d}. ¡Gracias! ¿Preguntas? Responda por aquí.`,
chaserTitle:'Exportar para Cobrador Automático (flujo combo)',chaserHelp:'Exporte las facturas abiertas y pagadas recientes para el flujo Cobrador Automático. Envía recordatorios amables → firmes → finales en el idioma de cada cliente, se detiene al pagar y pide la reseña. Sus datos solo salen de este dispositivo cuando usted los exporta.',
chaserJson:'⬇ Exportar Cobrador (JSON)',chaserCsv:'⬇ Exportar Cobrador (CSV)',
docMsg:(t,n,c,a,d)=>`${t} ${n} para ${c}: ${a}, vence el ${d}. ¡Gracias por su confianza! — Keep The Workflow`}};

const PREFIX={invoice:'INV',estimate:'EST',receipt:'RCT',quote:'QUO',bill:'BILL',proforma:'PRO',workorder:'WO',changeorder:'CO',creditnote:'CRN'};
function r2(n){return Math.round(n*100)/100}
function lineAmount(i){return (+i.qty||0)*(+i.rate||0)*(1-(+i.discountPct||0)/100)}
function calc(doc){const items=doc.items||[];const sub=items.reduce((s,i)=>s+lineAmount(i),0);
const disc=Math.min(+doc.discount||0,sub);const scale=sub>0?(sub-disc)/sub:0;
const tax=items.reduce((s,i)=>{if(i.taxable===false)return s;
const rate=(i.taxRate===null||i.taxRate===undefined||i.taxRate==='')?(+doc.tax||0):(+i.taxRate||0);
return s+lineAmount(i)*scale*rate/100},0);
const taxableBase=items.reduce((s,i)=>s+(i.taxable===false?0:lineAmount(i)*scale),0);
const withhold=(sub-disc+tax)*(+doc.withholding||0)/100;
const total=sub-disc+tax-withhold;
const paid=(doc.payments||[]).reduce((s,p)=>s+(+p.amount||0),0);
const cost=items.reduce((s,i)=>s+(+i.qty||0)*(+i.cost||0),0);
const revenue=sub-disc,profit=revenue-cost;
return{subtotal:r2(sub),discount:r2(disc),taxableBase:r2(taxableBase),tax:r2(tax),withholding:r2(withhold),
total:r2(total),paid:r2(paid),balance:r2(Math.max(0,total-paid)),cost:r2(cost),profit:r2(profit),
margin:revenue>0?r2(profit/revenue*100):0}}
function statusFor(doc){if(doc.type!=='invoice'&&doc.type!=='bill')return doc.status;
const c=calc(doc);if(c.total>0&&c.balance<=0)return'paid';if(c.paid>0)return'partial';return doc.status==='paid'||doc.status==='partial'?'sent':doc.status}
function isOverdue(doc,today){return (doc.type==='invoice'||doc.type==='bill')&&calc(doc).balance>0&&doc.due&&doc.due<today}
function needsReminder(doc,today){if((doc.type!=='invoice'&&doc.type!=='bill')||calc(doc).balance<=0||!doc.due)return false;
const soon=new Date(today+'T12:00');soon.setDate(soon.getDate()+7);
return doc.due<=soon.toISOString().slice(0,10)}
function nextNumber(docs,type){const p=PREFIX[type]||'INV';let max=0;
docs.forEach(d=>{const m=String(d.number||'').match(new RegExp('^'+p+'-(\\d+)$'));if(m)max=Math.max(max,+m[1])});
return p+'-'+String(max+1).padStart(4,'0')}
function catalogLine(k){return{desc:k.name+(k.desc?' — '+k.desc:''),qty:1,rate:+k.price||0,cost:+k.cost||0,taxable:k.taxable!==false,
taxRate:(k.taxRate===null||k.taxRate===undefined||k.taxRate==='')?null:+k.taxRate,discountPct:0,catalogId:k.id}}
function markupPrice(cost,markupPct){return r2((+cost||0)*(1+(+markupPct||0)/100))}
function daysBetween(a,b){return Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/86400000)}
function lateFee(doc,todayStr,ratePct,graceDays){if(!doc.due||!(+ratePct>0))return 0;
const days=daysBetween(doc.due,todayStr)-(+graceDays||0);if(days<=0)return 0;
return r2(calc(doc).balance*(+ratePct)/100*days/365)}
function reminderLevel(doc,todayStr){if(!doc.due)return 0;const d=daysBetween(doc.due,todayStr);
return d>30?2:d>7?1:0}
function agingBuckets(docs,todayStr){const b={current:0,d1_30:0,d31_60:0,d61_90:0,d90plus:0};
docs.filter(d=>(d.type==='invoice'||d.type==='bill')&&calc(d).balance>0).forEach(d=>{
const bal=calc(d).balance,age=d.due?daysBetween(d.due,todayStr):0;
if(age<=0)b.current+=bal;else if(age<=30)b.d1_30+=bal;else if(age<=60)b.d31_60+=bal;
else if(age<=90)b.d61_90+=bal;else b.d90plus+=bal});
Object.keys(b).forEach(k=>b[k]=r2(b[k]));return b}
function taxByRate(docs,from,to){const inR=d=>(!from||d>=from)&&(!to||d<=to);const out={};
docs.filter(d=>(d.type==='invoice'||d.type==='bill')&&inR(d.issue||'')).forEach(d=>{
const c=calc(d);const key=String(+d.tax||0);
out[key]=out[key]||{rate:+d.tax||0,base:0,tax:0};out[key].base+=c.taxableBase;out[key].tax+=c.tax});
Object.values(out).forEach(v=>{v.base=r2(v.base);v.tax=r2(v.tax)});return out}
function cashForecast(docs,todayStr,days){const horizon=addDays(todayStr,days||30);
let overdue=0,dueSoon=0;
docs.filter(d=>(d.type==='invoice'||d.type==='bill')&&calc(d).balance>0&&d.due).forEach(d=>{
if(d.due<todayStr)overdue+=calc(d).balance;else if(d.due<=horizon)dueSoon+=calc(d).balance});
return{overdue:r2(overdue),dueSoon:r2(dueSoon),total:r2(overdue+dueSoon)}}
function progressItems(doc,pct){const p=Math.max(0,Math.min(100,+pct||0));
return (doc.items||[]).map(i=>({...i,desc:p+'% - '+i.desc,rate:r2((+i.rate||0)*p/100),cost:r2((+i.cost||0)*p/100)}))}
function estimateFollowUps(docs,todayStr){return docs
.filter(d=>(d.type==='estimate'||d.type==='quote'||d.type==='changeorder')&&
d.status!=='accepted'&&d.status!=='declined'&&d.issue&&daysBetween(d.issue,todayStr)>=3)
.map(d=>({...d,ageDays:daysBetween(d.issue,todayStr)}))
.sort((a,b)=>b.ageDays-a.ageDays)}
function amountInWords(amount,lang){const n=Math.max(0,+amount||0);
const whole=Math.floor(n),cents=Math.round((n-whole)*100);
const en1=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const enT=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const en100=x=>x<20?en1[x]:enT[Math.floor(x/10)]+(x%10?'-'+en1[x%10]:'');
const en1000=x=>x<100?en100(x):en1[Math.floor(x/100)]+' hundred'+(x%100?' '+en100(x%100):'');
const enWords=x=>x===0?'zero':[[1000000,'million'],[1000,'thousand']].reduce((s,[v,w])=>{
if(x>=v){s.push(en1000(Math.floor(x/v))+' '+w);x%=v}return s},[]).concat(x?[en1000(x)]:[]).join(' ');
const es1=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const esT=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
const es100=x=>x<30?es1[x]:esT[Math.floor(x/10)]+(x%10?' y '+es1[x%10]:'');
const es1000=x=>{if(x<100)return es100(x);const h=Math.floor(x/100),r=x%100;
const hw=h===1?(r?'ciento':'cien'):['','','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'][h];
return hw+(r?' '+es100(r):'')};
const esWords=x=>{if(x===0)return'cero';let s=[];
if(x>=1000000){const m=Math.floor(x/1000000);s.push((m===1?'un millón':es1000(m)+' millones'));x%=1000000}
if(x>=1000){const k=Math.floor(x/1000);s.push(k===1?'mil':es1000(k)+' mil');x%=1000}
if(x)s.push(es1000(x));return s.join(' ')};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
return lang==='es'?cap(esWords(whole))+' y '+String(cents).padStart(2,'0')+'/100 dólares'
:cap(enWords(whole))+' and '+String(cents).padStart(2,'0')+'/100 dollars'}
const CRC_TABLE=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;
for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(bytes){let c=0xFFFFFFFF;for(const b of bytes)c=CRC_TABLE[(c^b)&0xFF]^(c>>>8);
return (c^0xFFFFFFFF)>>>0}
function makeZip(files){const enc=new TextEncoder();let out=[],central=[],offset=0;
const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>24)&255];
files.forEach(f=>{const name=enc.encode(f.name);
const data=typeof f.data==='string'?enc.encode(f.data):f.data;
const crc=crc32(data);
const local=[...u32(0x04034b50),...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0x21),
...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0)];
out.push(...local,...name,...data);
central.push(...u32(0x02014b50),...u16(20),...u16(20),...u16(0x800),...u16(0),...u16(0),...u16(0x21),
...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...u16(0),
...u16(0),...u16(0),...u32(0),...u32(offset),...name);
offset+=local.length+name.length+data.length});
const end=[...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),
...u32(central.length),...u32(offset),...u16(0)];
return new Uint8Array([...out,...central,...end])}
function icsEscape(s){return String(s??'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n')}
function makeIcs(events){const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//KTW Invoice//EN'];
events.forEach((e,i)=>{const dt=(e.date||'').replace(/-/g,'');
const tm=(e.time||'09:00').replace(':','')+'00';
lines.push('BEGIN:VEVENT','UID:ktw-'+i+'-'+dt+'@keeptheworkflow.com','DTSTAMP:'+dt+'T'+tm,
'DTSTART:'+dt+'T'+tm,'SUMMARY:'+icsEscape(e.title),'DESCRIPTION:'+icsEscape(e.desc||''),
'LOCATION:'+icsEscape(e.location||''),'END:VEVENT')});
lines.push('END:VCALENDAR');return lines.join('\r\n')}
function addDays(dateStr,days){const d=new Date(dateStr+'T12:00');d.setDate(d.getDate()+days);return d.toISOString().slice(0,10)}
function nextRecurring(dateStr,freq){const d=new Date(dateStr+'T12:00');
if(freq==='weekly')d.setDate(d.getDate()+7);else if(freq==='biweekly')d.setDate(d.getDate()+14);
else if(freq==='monthly')d.setMonth(d.getMonth()+1);else if(freq==='quarterly')d.setMonth(d.getMonth()+3);
else if(freq==='yearly')d.setFullYear(d.getFullYear()+1);else return dateStr;
return d.toISOString().slice(0,10)}
function reportTotals(docs,expenses,from,to){const inR=d=>(!from||d>=from)&&(!to||d<=to);
const inv=docs.filter(d=>(d.type==='invoice'||d.type==='bill')&&inR(d.issue||''));
const credits=docs.filter(d=>d.type==='creditnote'&&inR(d.issue||''));
const ex=expenses.filter(e=>inR(e.date||''));
const billed=inv.reduce((s,d)=>s+calc(d).total,0)-credits.reduce((s,d)=>s+calc(d).total,0);
const collected=docs.reduce((s,d)=>(d.payments||[]).filter(p=>inR(p.date||d.issue||'')).reduce((a,p)=>a+(+p.amount||0),s),0);
const exp=ex.reduce((s,e)=>s+(+e.amount||0),0);
const tax=inv.reduce((s,d)=>s+calc(d).tax,0);
return{billed:r2(billed),collected:r2(collected),expenses:r2(exp),profit:r2(collected-exp),tax:r2(tax),
outstanding:r2(inv.reduce((s,d)=>s+calc(d).balance,0))}}
function parseTags(s){return String(s||'').split(',').map(x=>x.trim()).filter(Boolean)}
function clientMatchesTags(c,selected){if(!selected||!selected.length)return true;
const tags=parseTags(c.tags).map(x=>x.toLowerCase());return selected.some(x=>tags.includes(String(x).toLowerCase()))}
function clampRating(n){return Math.max(0,Math.min(5,Math.round(+n||0)))}
function periodRange(period,todayStr){const d=new Date(todayStr+'T12:00');const iso=x=>x.toISOString().slice(0,10);
if(period==='lifetime'||period==='custom')return{from:'',to:''};
if(period==='week'){const s=new Date(d);s.setDate(d.getDate()-((d.getDay()+6)%7));const e=new Date(s);e.setDate(s.getDate()+6);return{from:iso(s),to:iso(e)}}
if(period==='quarter'){const q=Math.floor(d.getMonth()/3);return{from:iso(new Date(d.getFullYear(),q*3,1)),to:iso(new Date(d.getFullYear(),q*3+3,0))}}
if(period==='year')return{from:d.getFullYear()+'-01-01',to:d.getFullYear()+'-12-31'};
return{from:iso(new Date(d.getFullYear(),d.getMonth(),1)),to:iso(new Date(d.getFullYear(),d.getMonth()+1,0))}}
function csvEscape(v){return '"'+String(v??'').replace(/"/g,'""')+'"'}
function toCsv(headers,rows){return headers.join(',')+'\n'+rows.map(r=>r.map(csvEscape).join(',')).join('\n')}
function parseCsv(text){const rows=[];let row=[],cell='',q=false;const s=String(text||'').replace(/^\uFEFF/,'');
for(let i=0;i<s.length;i++){const c=s[i];
if(q){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
else if(c==='"')q=true;else if(c===','){row.push(cell);cell=''}
else if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;row.push(cell);cell='';if(row.some(x=>x.trim()!==''))rows.push(row);row=[]}
else cell+=c}
row.push(cell);if(row.some(x=>x.trim()!==''))rows.push(row);
if(!rows.length)return[];const heads=rows[0].map(h=>h.trim());
return rows.slice(1).map(r=>Object.fromEntries(heads.map((h,i)=>[h,(r[i]||'').trim()])))}
function sortJobs(jobs){const rank={inProgress:0,scheduled:1,done:2,cancelled:3};
return [...jobs].sort((a,b)=>((rank[a.status]??1)-(rank[b.status]??1))||String(a.date+' '+(a.time||'')).localeCompare(String(b.date+' '+(b.time||''))))}
/* Minimal original PDF writer (no library): text pages, WinAnsi for ES accents. */
function pdfEscape(s){return String(s??'').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)')}
function makePdf(lines,title){const perPage=46,pages=[];
for(let i=0;i<lines.length;i+=perPage)pages.push(lines.slice(i,i+perPage));
if(!pages.length)pages.push([]);
let objs=[];const add=o=>{objs.push(o);return objs.length};
const fontId=3;let pageIds=[],contentIds=[];
pages.forEach(pg=>{let stream='BT /F1 20 Tf 48 760 Td 24 TL ';
pg.forEach((ln,idx)=>{const size=idx===0?20:(ln.startsWith('## ')?14:11);
const text=ln.replace(/^## /,'');
stream+=`/F1 ${size} Tf (${pdfEscape(text)}) Tj T* `});
stream+='ET';
contentIds.push(null);pageIds.push(null);
contentIds[contentIds.length-1]=stream});
const totalObjs=2+1+pages.length*2;
let out='%PDF-1.4\n';const offsets=[];
function pushObj(id,body){offsets[id]=out.length;out+=id+' 0 obj\n'+body+'\nendobj\n'}
pushObj(1,'<< /Type /Catalog /Pages 2 0 R >>');
const kids=pages.map((_,i)=> (4+i*2)+' 0 R').join(' ');
pushObj(2,'<< /Type /Pages /Kids ['+kids+'] /Count '+pages.length+' >>');
pushObj(3,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
pages.forEach((pg,i)=>{const pageId=4+i*2,contentId=5+i*2;const stream=contentIds[i];
pushObj(pageId,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents '+contentId+' 0 R /Resources << /Font << /F1 3 0 R >> >> >>');
pushObj(contentId,'<< /Length '+stream.length+' >>\nstream\n'+stream+'\nendstream')});
const xrefPos=out.length;out+='xref\n0 '+(totalObjs+1)+'\n0000000000 65535 f \n';
for(let id=1;id<=totalObjs;id++)out+=String(offsets[id]).padStart(10,'0')+' 00000 n \n';
out+='trailer\n<< /Size '+(totalObjs+1)+' /Root 1 0 R /Info << /Title ('+pdfEscape(title||'KTW Invoice')+') >> >>\nstartxref\n'+xrefPos+'\n%%EOF';
const bytes=new Uint8Array(out.length);
for(let i=0;i<out.length;i++){const c=out.charCodeAt(i);bytes[i]=c<256?c:63}
return bytes}
/* Export bridge for the Invoice Chaser workflow ($129 killer combo):
   open invoices + invoices paid in the last 45 days (so the workflow can
   stop reminders and send thank-you + review). Owner taps export — nothing
   leaves the device on its own. */
function chaserExport(data,todayStr){const s=data.settings||{};
const byId={};(data.clients||[]).forEach(c=>byId[c.id]=c);
const invoices=(data.docs||[]).filter(d=>d.type==='invoice'||d.type==='bill')
.filter(d=>{const c=calc(d);if(c.balance>0)return true;
const lastPay=(d.payments||[]).map(p=>p.date||'').sort().pop()||'';
return c.total>0&&lastPay&&daysBetween(lastPay,todayStr)<=45})
.map(d=>{const c=calc(d),cl=byId[d.clientId]||{};
return{number:d.number,client:cl.name||'',email:cl.email||'',phone:cl.phone||'',
language:cl.lang||data.lang||'en',total:c.total,paid:c.paid,balance:c.balance,
issue:d.issue||'',due:d.due||'',status:statusFor(d),promiseDate:d.promiseDate||'',
lastReminded:d.lastReminded||'',disputed:!!d.disputed,paused:!!d.paused,optOut:!!d.optOut}})
.sort((a,b)=>String(a.due).localeCompare(String(b.due)));
return{version:1,exportedOn:todayStr,business:s.name||'Keep The Workflow',
reviewLink:s.reviewLink||'',payLink:s.payLink||'',currency:s.currency||'$',invoices}}
function chaserCsv(exp){return toCsv(
['number','client','email','phone','language','total','paid','balance','issue','due','status','promiseDate','lastReminded','disputed','paused','optOut'],
exp.invoices.map(i=>[i.number,i.client,i.email,i.phone,i.language,i.total,i.paid,i.balance,i.issue,i.due,i.status,i.promiseDate,i.lastReminded,i.disputed?1:'',i.paused?1:'',i.optOut?1:'']))}
if(typeof module!=='undefined')module.exports={calc,isOverdue,needsReminder,nextNumber,I18N,PREFIX,catalogLine,lineAmount,statusFor,nextRecurring,addDays,reportTotals,makePdf,parseTags,clientMatchesTags,clampRating,periodRange,toCsv,parseCsv,sortJobs,markupPrice,daysBetween,lateFee,reminderLevel,agingBuckets,taxByRate,cashForecast,progressItems,estimateFollowUps,amountInWords,crc32,makeZip,makeIcs,icsEscape,chaserExport,chaserCsv};

if(typeof document!=='undefined'){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const today=()=>new Date().toISOString().slice(0,10);
const uid=()=>Date.now()+''+Math.floor(Math.random()*9999);
let db=JSON.parse(localStorage.getItem('ktw-invoice-v1')||'null')||
{lang:'en',clients:[],docs:[],catalog:[],expenses:[],timeEntries:[],jobs:[],team:[],mileage:[],
settings:{name:'Keep The Workflow',phone:'(915) 308-8954',email:'contact@keeptheworkflow.com',address:'El Paso, TX',tax:8.25,currency:'$',template:'classic',color:'#1479ff',payInfo:'',payLink:'',logo:'',signature:'',reviewLink:'',license:'',lateRate:0,lateGrace:0,mxnRate:0,lastBackup:''}};
db.catalog=db.catalog||[];db.expenses=db.expenses||[];db.timeEntries=db.timeEntries||[];db.jobs=db.jobs||[];db.team=db.team||[];db.mileage=db.mileage||[];
db.settings=Object.assign({currency:'$',template:'classic',color:'#1479ff',payInfo:'',payLink:'',logo:'',signature:'',reviewLink:'',license:'',lateRate:0,lateGrace:0,mxnRate:0,lastBackup:''},db.settings);
let editDoc=null,editClient=null,editCatalog=null,editExpense=null,editJob=null,selectedTags=[],viewDoc=null,viewMode='doc',docPhotos=[],expPhoto='';
let timer=null,timerInt=null;
const t=()=>I18N[db.lang];
const money=n=>(db.settings.currency||'$')+(+n).toLocaleString(db.lang==='es'?'es-US':'en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const client=id=>db.clients.find(c=>c.id===id)||{name:'—'};
function save(){try{localStorage.setItem('ktw-invoice-v1',JSON.stringify(db))}catch(e){alert('Storage full / Almacenamiento lleno — export a backup')}
render()}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)}
function applyLang(){document.documentElement.lang=db.lang;$('#langBtn').textContent=db.lang==='en'?'ES':'EN';
$$('[data-i]').forEach(e=>{if(t()[e.dataset.i])e.textContent=t()[e.dataset.i]});
$$('[data-ph]').forEach(e=>e.placeholder=t()[e.dataset.ph]);
const types=['invoice','estimate','receipt','quote','bill','proforma','workorder','changeorder','creditnote'];
['filter','newType','dType'].forEach(id=>{[...$('#'+id).options].forEach(o=>{o.textContent=t()[o.value]||o.value})});
[...$('#dStatus').options].forEach(o=>o.textContent=t()[o.value]||o.value);
[...$('#dRecurring').options].forEach(o=>{if(o.value)o.textContent=t()[o.value]});
[...$('#payMethod').options].forEach(o=>{if(t()[o.value])o.textContent=t()[o.value]});
['repPeriod','jobFilter','jStatus'].forEach(id=>{[...$('#'+id).options].forEach(o=>{o.textContent=o.value==='all'?t().all:(t()[o.value]||o.value)})});
[...$('#dTerms').options].forEach(o=>{o.textContent=o.value===''?t().terms:
o.value==='0'?t().dueOnReceipt:t()['net'+o.value]});
$$('[data-tpl]').forEach(b=>b.textContent=t()[{pay:'tplPay',warranty:'tplWarranty',estimate:'tplEstimate'}[b.dataset.tpl]]);
$('#timerBtn').textContent=timer?t().stopTimer:t().startTimer}
function clientOptions(sel,blank){sel.innerHTML=(blank?'<option value="">—</option>':'')+
db.clients.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}
function render(){applyLang();
const inv=db.docs.filter(d=>d.type==='invoice'||d.type==='bill');
const sumBal=inv.reduce((s,d)=>s+calc(d).balance,0);
const rep=reportTotals(db.docs,db.expenses,'','');
$('#stats').innerHTML=[[t().outstanding,money(sumBal)],
[t().overdue,money(inv.filter(d=>isOverdue(d,today())).reduce((s,d)=>s+calc(d).balance,0))],
[t().paidMonth,money(rep.collected)],[t().expenses,money(rep.expenses)],
[t().repProfit,money(rep.profit)],
[t().estimates,db.docs.filter(d=>(d.type==='estimate'||d.type==='quote')&&d.status!=='accepted'&&d.status!=='declined').length]]
.map(x=>`<div class="card"><b>${x[1]}</b><span>${x[0]}</span></div>`).join('');
const q=$('#search').value.toLowerCase(),f=$('#filter').value;
let docs=[...db.docs].sort((a,b)=>(b.issue||'').localeCompare(a.issue||''));
docs=docs.filter(d=>(!q||(d.number+' '+client(d.clientId).name+' '+(d.headline||'')).toLowerCase().includes(q))&&
(f==='all'||d.type===f||(f==='unpaid'&&(d.type==='invoice'||d.type==='bill')&&calc(d).balance>0)||
(f==='paid'&&statusFor(d)==='paid')||(f==='overdue'&&isOverdue(d,today()))));
$('#docList').innerHTML=docs.length?docs.map(d=>{const ov=isOverdue(d,today()),st=statusFor(d),c=calc(d);
return`<div class="item" data-doc="${d.id}"><div><b>${esc(d.number)}</b> · ${esc(client(d.clientId).name)}<br>
<span class="muted">${t()[d.type]}${d.headline?' · '+esc(d.headline):''} · ${t().dueOn}: ${d.due||'—'}${d.recurring?' · ↻ '+t()[d.recurring]:''}</span></div>
<div style="text-align:right"><b>${money(c.total)}</b>${c.paid&&c.balance?`<br><span class="muted">${t().balance}: ${money(c.balance)}</span>`:''}<br>
<span class="badge ${ov?'overdue':st==='paid'?'paid':d.type}">${ov?t().overdue:t()[st]||st}</span></div></div>`}).join('')
:`<p class="muted">${t().empty}</p>`;
$$('#docList [data-doc]').forEach(e=>e.onclick=()=>openView(e.dataset.doc));
const iq=$('#itemSearch').value.toLowerCase();
const cat=db.catalog.filter(k=>!iq||JSON.stringify(k).toLowerCase().includes(iq));
$('#catalogList').innerHTML=cat.length?cat.map(k=>`<div class="item" data-cat="${k.id}"><div><b>${esc(k.name)}</b>
<br><span class="muted">${esc(k.desc||'')}</span></div><div style="text-align:right"><b>${money(k.price)}</b>${k.unit?' / '+esc(k.unit):''}<br>
<span class="badge ${k.taxable===false?'estimate':'paid'}">${k.taxable===false?t().nonTaxable:t().taxable}${k.taxRate!==null&&k.taxRate!==undefined&&k.taxRate!==''?' '+k.taxRate+'%':''}</span>
${k.cost?`<br><span class="muted">${t().cost}: ${money(k.cost)} · ${t().margin}: ${k.price?Math.round((k.price-k.cost)/k.price*100):0}%</span>`:''}</div></div>`).join('')
:`<p class="muted">${t().emptyCatalog}</p>`;
$$('#catalogList [data-cat]').forEach(e=>e.onclick=()=>openCatalog(e.dataset.cat));
$('#catalogPick').innerHTML=db.catalog.map(k=>`<option value="${k.id}">${esc(k.name)} — ${money(k.price)} (${k.taxable===false?t().nonTaxable:t().taxable})</option>`).join('');
const cq=$('#clientSearch').value.toLowerCase();
const tagCounts={};db.clients.forEach(c=>parseTags(c.tags).forEach(x=>tagCounts[x]=(tagCounts[x]||0)+1));
selectedTags=selectedTags.filter(x=>tagCounts[x]);
$('#tagFilters').innerHTML=Object.keys(tagCounts).length?
`<button class="chip ${selectedTags.length?'':'on'}" data-tag="">${t().allTags}</button>`+
Object.entries(tagCounts).sort().map(([x,n])=>`<button class="chip ${selectedTags.includes(x)?'on':''}" data-tag="${esc(x)}">${esc(x)} (${n})</button>`).join('')+
(selectedTags.length?`<button class="chip" data-tag="__clear">${t().clearFilters}</button>`:''):'';
$$('#tagFilters [data-tag]').forEach(b=>b.onclick=()=>{const x=b.dataset.tag;
if(!x||x==='__clear')selectedTags=[];else selectedTags=selectedTags.includes(x)?selectedTags.filter(y=>y!==x):[...selectedTags,x];render()});
const cls=db.clients.filter(c=>(!cq||JSON.stringify(c).toLowerCase().includes(cq))&&clientMatchesTags(c,selectedTags));
$('#clientList').innerHTML=cls.length?cls.map(c=>{const cd=db.docs.filter(d=>d.clientId===c.id&&(d.type==='invoice'||d.type==='bill'));
const credits=db.docs.filter(d=>d.clientId===c.id&&d.type==='creditnote').reduce((s,d)=>s+calc(d).total,0);
const bal=cd.reduce((s,d)=>s+calc(d).balance,0)-credits,rev=cd.reduce((s,d)=>s+calc(d).paid,0);
const billedC=cd.reduce((s,d)=>s+calc(d).total,0),pct=billedC?Math.round(rev/billedC*100):0;
return`<div class="item" data-client="${c.id}"><div><b>${esc(c.name)}</b>${c.company?' · '+esc(c.company):''}
${clampRating(c.rating)?' <span class="stars">'+'★'.repeat(clampRating(c.rating))+'☆'.repeat(5-clampRating(c.rating))+'</span>':''}
${parseTags(c.tags).map(x=>' <span class="badge">'+esc(x)+'</span>').join('')}<br>
<span class="muted">${esc(c.phone||'')} ${esc(c.email||'')} · ${cd.length} ${t().invoice}</span></div>
<div style="text-align:right"><b>${money(billedC)}</b><br><span class="muted">${pct}% ${t().paidMonth.toLowerCase()}</span><br><b>${t().balance}: ${money(bal)}</b></div></div>`}).join('')
:`<p class="muted">${t().emptyClients}</p>`;
$$('#clientList [data-client]').forEach(e=>e.onclick=()=>openClient(e.dataset.client));
clientOptions($('#timerClient'));clientOptions($('#eClient'),true);clientOptions($('#mileClient'),true);
renderJobs();renderTeam();renderTime();renderMileage();renderExpenses();renderReports();
const unpaid=inv.filter(d=>calc(d).balance>0);
const rems=unpaid.filter(d=>needsReminder(d,today())).sort((a,b)=>a.due.localeCompare(b.due));
$('#remCount').textContent=rems.length?`(${rems.length})`:'';
$('#remList').innerHTML=rems.length?rems.map(d=>`<div class="item"><div><b>${esc(d.number)}</b> · ${esc(client(d.clientId).name)} — ${money(calc(d).balance)}<br>
<span class="muted">${t().dueOn}: ${d.due} · ${t().reminded}: ${d.lastReminded||t().never}${d.promiseDate?' · '+t().promise+': '+d.promiseDate:''}</span></div>
<div class="row wrap"><button class="ghost" data-rem-sms="${d.id}">${t().text}</button>
<button class="ghost" data-promise="${d.id}">${t().promise}</button>
<button class="primary" data-rem="${d.id}">${t().remind}</button></div></div>`).join(''):`<p class="muted">${t().emptyRem}</p>`;
$$('#remList [data-promise]').forEach(b=>b.onclick=()=>{const d=db.docs.find(x=>x.id===b.dataset.promise);
const v=prompt(t().promise+' (YYYY-MM-DD)',d.promiseDate||addDays(today(),7));
if(v&&/^\d{4}-\d{2}-\d{2}$/.test(v)){d.promiseDate=v;save()}});
$$('#remList [data-rem]').forEach(e=>e.onclick=()=>remind(e.dataset.rem));
$$('#remList [data-rem-sms]').forEach(e=>e.onclick=()=>{const d=db.docs.find(x=>x.id===e.dataset.remSms);
location.href=smsLink(client(d.clientId).phone,remText(d));d.lastReminded=today();save()});
const ests=estimateFollowUps(db.docs,today());
$('#estList').innerHTML=ests.length?ests.map(d=>`<div class="item"><div><b>${esc(d.number)}</b> · ${esc(client(d.clientId).name)} — ${money(calc(d).total)}<br>
<span class="muted">${d.issue} · ${d.ageDays}d · ${t()[d.status]||d.status}</span></div>
<button class="primary" data-estfollow="${d.id}">${t().followUp}</button></div>`).join(''):`<p class="muted">${t().emptyRem}</p>`;
$$('#estList [data-estfollow]').forEach(b=>b.onclick=async()=>{const d=db.docs.find(x=>x.id===b.dataset.estfollow);
const cl=client(d.clientId),tt=I18N[cl.lang||db.lang];
const msg=tt.followMsg(d.number,cl.name,money(calc(d).total));
if(cl.phone)location.href=smsLink(cl.phone,msg);
else if(navigator.share){try{await navigator.share({text:msg})}catch(e){}}
else{await navigator.clipboard.writeText(msg);toast(t().copied)}});
const unb=[];
db.timeEntries.filter(e=>!e.billed).forEach(e=>unb.push({kind:'time',id:e.id,label:t().time+' · '+client(e.clientId).name+' · '+(+e.hours).toFixed(2)+'h',amt:e.hours*e.rate}));
db.mileage.filter(e=>!e.billed).forEach(e=>unb.push({kind:'mile',id:e.id,label:t().mileage+' · '+(e.clientId?client(e.clientId).name:'')+' · '+e.miles+' mi',amt:e.miles*e.rate}));
db.expenses.filter(e=>e.billable&&!e.billed&&e.clientId).forEach(e=>unb.push({kind:'exp',id:e.id,label:t().expense+' · '+e.vendor+' · '+client(e.clientId).name,amt:+e.amount||0}));
db.jobs.filter(j=>j.status==='done'&&!j.invoiced).forEach(j=>unb.push({kind:'job',id:j.id,label:t().job+' · '+j.title+' · '+client(j.clientId).name,amt:0}));
$('#unbilledList').innerHTML=unb.length?unb.map(u=>`<div class="item"><div>${esc(u.label)}</div>
<div class="row"><b>${u.amt?money(u.amt):''}</b><button class="primary" data-unbilled="${u.kind}:${u.id}">${t().invoiceIt}</button></div></div>`).join('')
:`<p class="muted">${t().emptyUnbilled}</p>`;
$$('#unbilledList [data-unbilled]').forEach(b=>b.onclick=()=>invoiceUnbilled(b.dataset.unbilled));
const s=db.settings;$('#setName').value=s.name;$('#setPhone').value=s.phone;$('#setEmail').value=s.email;
$('#setAddr').value=s.address;$('#setTax').value=s.tax;$('#setCurrency').value=s.currency;
$('#setTemplate').value=s.template;$('#setColor').value=s.color;$('#setPayInfo').value=s.payInfo||'';
$('#setPayLink').value=s.payLink||'';$('#logoPreview').src=s.logo||'';$('#logoPreview').style.display=s.logo?'':'none';
$('#setReviewLink').value=s.reviewLink||'';$('#setLicense').value=s.license||'';
$('#setLateRate').value=s.lateRate||0;$('#setLateGrace').value=s.lateGrace||0;$('#setMxn').value=s.mxnRate||0;
const ba=s.lastBackup?daysBetween(s.lastBackup,today()):null;
$('#backupAge').innerHTML=t().lastBackup+': '+(s.lastBackup||t().neverBackup)+
(ba===null||ba>=7?' <span class="warn">'+t().backupWarn+'</span>':'')}
function renderTeam(){$('#teamList').innerHTML=db.team.length?db.team.map(m=>
`<div class="item"><div><b>${esc(m.name)}</b><br><span class="muted">${esc(m.role||'')}</span></div>
<button class="ghost" data-delteam="${m.id}">×</button></div>`).join(''):`<p class="muted">${t().emptyTeam}</p>`;
$$('#teamList [data-delteam]').forEach(b=>b.onclick=()=>{db.team=db.team.filter(m=>m.id!==b.dataset.delteam);save()})}
function renderJobs(){const q=($('#jobSearch').value||'').toLowerCase(),f=$('#jobFilter').value;
const list=sortJobs(db.jobs).filter(j=>(f==='all'||j.status===f)&&
(!q||(j.title+' '+client(j.clientId).name+' '+(j.address||'')+' '+(j.assignee||'')).toLowerCase().includes(q)));
$('#jobList').innerHTML=list.length?list.map(j=>`<div class="item" data-job="${j.id}">
<div><b>${esc(j.title)}</b> · ${esc(client(j.clientId).name)}<br>
<span class="muted">📅 ${j.date}${j.time?' '+j.time:''}${j.duration?' · '+j.duration+'h':''} · 👤 ${esc(j.assignee||t().unassigned)}${j.address?' · '+esc(j.address):''}</span>
${j.notes?'<br><span class="muted">'+esc(j.notes)+'</span>':''}</div>
<div class="row wrap"><span class="badge ${j.status==='done'?'paid':j.status==='cancelled'?'overdue':'estimate'}">${t()[j.status]||j.status}</span>
${j.status!=='done'&&j.status!=='cancelled'?`<button class="ghost" data-jobdone="${j.id}">${t().markDone}</button>`:''}
<button class="ghost" data-jobway="${j.id}">${t().onMyWay}</button>
${j.address?`<button class="ghost" data-jobmap="${j.id}">${t().maps}</button>`:''}
<button class="primary" data-jobinv="${j.id}">${t().invoiceJob}</button></div></div>`).join('')
:`<p class="muted">${t().emptyJobs}</p>`;
$$('#jobList [data-job]').forEach(e=>e.onclick=ev=>{if(ev.target.closest('button'))return;openJob(e.dataset.job)});
$$('#jobList [data-jobdone]').forEach(b=>b.onclick=()=>{db.jobs.find(j=>j.id===b.dataset.jobdone).status='done';save()});
$$('#jobList [data-jobinv]').forEach(b=>b.onclick=()=>{const j=db.jobs.find(x=>x.id===b.dataset.jobinv);
const d={id:uid(),type:'invoice',number:nextNumber(db.docs,'invoice'),clientId:j.clientId,status:'draft',
headline:j.title,issue:today(),due:addDays(today(),14),discount:0,tax:db.settings.tax,notes:j.notes||'',payments:[],
items:[{desc:j.title+' — '+j.date,qty:+j.duration||1,rate:0,taxable:true}]};
j.invoiced=d.number;db.docs.push(d);save();openView(d.id)});
$$('#jobList [data-jobway]').forEach(b=>b.onclick=()=>{const j=db.jobs.find(x=>x.id===b.dataset.jobway);
const cl=client(j.clientId),tt=I18N[cl.lang||db.lang];
const msg=(tt===I18N.es?'Hola ':'Hi ')+cl.name+(tt===I18N.es?', voy en camino para: ':', on my way for: ')+j.title+(j.time?' ('+j.time+')':'')+' - Keep The Workflow';
const p=(cl.phone||'').replace(/\D/g,'');
if(p)window.open('https://wa.me/'+p+'?text='+encodeURIComponent(msg),'_blank')});
$$('#jobList [data-jobmap]').forEach(b=>b.onclick=()=>{const j=db.jobs.find(x=>x.id===b.dataset.jobmap);
window.open('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(j.address),'_blank')})}
function openJob(id){if(!db.clients.length){toast(t().pickClient);openClient();return}
editJob=id||null;const j=db.jobs.find(x=>x.id===id)||{title:'',clientId:db.clients[0].id,status:'scheduled',
date:today(),time:'09:00',duration:1,assignee:'',address:client(db.clients[0].id).address||'',notes:''};
$('#jTitle').value=j.title;clientOptions($('#jClient'));$('#jClient').value=j.clientId;
$('#jStatus').value=j.status;$('#jDate').value=j.date;$('#jTime').value=j.time||'';
$('#jDuration').value=j.duration||1;$('#jAddress').value=j.address||'';$('#jNotes').value=j.notes||'';
$('#jAssignee').innerHTML=`<option value="">${t().unassigned}</option>`+db.team.map(m=>`<option>${esc(m.name)}</option>`).join('');
$('#jAssignee').value=j.assignee||'';
$('#deleteJob').style.display=id?'':'none';applyLang();$('#jobDlg').showModal()}
$('#newJob').onclick=()=>openJob();
$('#calExport').onclick=()=>{const ev=db.jobs.filter(j=>j.status!=='cancelled').map(j=>({date:j.date,time:j.time||'09:00',title:j.title+' - '+client(j.clientId).name,desc:j.notes||'',location:j.address||''}))
.concat(db.docs.filter(d=>(d.type==='invoice'||d.type==='bill')&&calc(d).balance>0&&d.due)
.map(d=>({date:d.due,time:'09:00',title:t().dueOn+': '+d.number+' '+client(d.clientId).name+' '+money(calc(d).balance),desc:'',location:''})));
download('ktw-calendar.ics',new Blob([makeIcs(ev)],{type:'text/calendar'}))};
$('#jobForm').onsubmit=e=>{e.preventDefault();
const j={title:$('#jTitle').value.trim(),clientId:$('#jClient').value,status:$('#jStatus').value,
date:$('#jDate').value,time:$('#jTime').value,duration:+$('#jDuration').value||0,
assignee:$('#jAssignee').value,address:$('#jAddress').value,notes:$('#jNotes').value};
if(editJob)Object.assign(db.jobs.find(x=>x.id===editJob),j);else db.jobs.push({id:uid(),...j});
$('#jobDlg').close();save();toast(t().saved)};
$('#deleteJob').onclick=()=>{if(confirm(t().confirmDelete)){db.jobs=db.jobs.filter(j=>j.id!==editJob);$('#jobDlg').close();save()}};
$('#addTeam').onclick=()=>{const name=$('#teamName').value.trim();if(!name)return;
db.team.push({id:uid(),name,role:$('#teamRole').value.trim()});$('#teamName').value='';$('#teamRole').value='';save();toast(t().saved)};
function renderTime(){const list=[...db.timeEntries].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
$('#timeList').innerHTML=list.length?list.map(e=>`<div class="item"><div><b>${esc(client(e.clientId).name)}</b> · ${esc(e.project||'')}<br>
<span class="muted">${e.date} · ${(+e.hours).toFixed(2)}h × ${money(e.rate)}</span></div>
<div class="row"><b>${money(e.hours*e.rate)}</b>
${e.billed?`<span class="badge paid">${t().billed}</span>`:`<button class="primary" data-billtime="${e.id}">${t().billTime}</button>`}
<button class="ghost" data-deltime="${e.id}">×</button></div></div>`).join(''):`<p class="muted">${t().emptyTime}</p>`;
$$('#timeList [data-billtime]').forEach(b=>b.onclick=()=>{const e=db.timeEntries.find(x=>x.id===b.dataset.billtime);
const d={id:uid(),type:'invoice',number:nextNumber(db.docs,'invoice'),clientId:e.clientId,status:'draft',
issue:today(),due:addDays(today(),14),discount:0,tax:db.settings.tax,notes:'',payments:[],
items:[{desc:(e.project||t().time)+' — '+e.date,qty:+e.hours,rate:+e.rate,taxable:true}]};
db.docs.push(d);e.billed=d.number;save();openView(d.id)});
$$('#timeList [data-deltime]').forEach(b=>b.onclick=()=>{db.timeEntries=db.timeEntries.filter(x=>x.id!==b.dataset.deltime);save()})}
function renderMileage(){const list=[...db.mileage].sort((a,b)=>(b.date||'').localeCompare(a.date||''));
const totMi=list.reduce((s,e)=>s+(+e.miles||0),0),totAmt=list.reduce((s,e)=>s+(+e.miles||0)*(+e.rate||0),0);
$('#mileTotal').textContent=list.length?t().totalMiles+': '+totMi.toFixed(1)+' · '+money(totAmt):'';
$('#mileList').innerHTML=list.length?list.map(e=>`<div class="item"><div><b>${e.miles} mi</b> · ${esc(e.purpose||'')}<br>
<span class="muted">${e.date}${e.clientId?' · '+esc(client(e.clientId).name):''} · ${money(e.rate)}/mi</span></div>
<div class="row"><b>${money(e.miles*e.rate)}</b>
${e.billed?`<span class="badge paid">${t().billed}</span>`:(e.clientId?`<button class="primary" data-billmile="${e.id}">${t().billTime}</button>`:'')}
<button class="ghost" data-delmile="${e.id}">×</button></div></div>`).join(''):`<p class="muted">${t().emptyMileage}</p>`;
$$('#mileList [data-billmile]').forEach(b=>b.onclick=()=>invoiceUnbilled('mile:'+b.dataset.billmile));
$$('#mileList [data-delmile]').forEach(b=>b.onclick=()=>{db.mileage=db.mileage.filter(x=>x.id!==b.dataset.delmile);save()})}
$('#addMileage').onclick=()=>{const mi=+$('#mileMiles').value||0;if(mi<=0)return;
db.mileage.push({id:uid(),clientId:$('#mileClient').value,purpose:$('#milePurpose').value,
miles:mi,rate:+$('#mileRate').value||0,date:today(),billed:''});
$('#mileMiles').value=0;save();toast(t().saved)};
function invoiceUnbilled(key){const [kind,id]=key.split(':');let d=null;
const mk=(clientId,headline,items)=>({id:uid(),type:'invoice',number:nextNumber(db.docs,'invoice'),
clientId,status:'draft',headline:headline||'',issue:today(),due:addDays(today(),14),discount:0,
tax:db.settings.tax,notes:'',payments:[],items});
if(kind==='time'){const e=db.timeEntries.find(x=>x.id===id);if(!e)return;
d=mk(e.clientId,e.project||'',[{desc:(e.project||t().time)+' — '+e.date,qty:+e.hours,rate:+e.rate,taxable:true}]);e.billed=d.number}
else if(kind==='mile'){const e=db.mileage.find(x=>x.id===id);if(!e||!e.clientId)return;
d=mk(e.clientId,e.purpose||'',[{desc:t().mileage+' — '+(e.purpose||e.date),qty:+e.miles,rate:+e.rate,taxable:false}]);e.billed=d.number}
else if(kind==='exp'){const e=db.expenses.find(x=>x.id===id);if(!e||!e.clientId)return;
d=mk(e.clientId,'',[{desc:e.vendor+' — '+(e.category||''),qty:1,rate:+e.amount||0,cost:+e.amount||0,taxable:false}]);e.billed=d.number}
else if(kind==='job'){const j=db.jobs.find(x=>x.id===id);if(!j)return;
d=mk(j.clientId,j.title,[{desc:j.title+' — '+j.date,qty:+j.duration||1,rate:0,taxable:true}]);j.invoiced=d.number;j.status='done'}
if(d){db.docs.push(d);save();openView(d.id)}}
function renderExpenses(){const q=($('#expSearch').value||'').toLowerCase();
const list=db.expenses.filter(e=>!q||JSON.stringify(e).toLowerCase().includes(q))
.sort((a,b)=>(b.date||'').localeCompare(a.date||''));
const tot=list.reduce((s,e)=>s+(+e.amount||0),0);
$('#expStats').innerHTML=`<div class="card"><b>${money(tot)}</b><span>${t().expenses} (${list.length})</span></div>`;
$('#expenseList').innerHTML=list.length?list.map(e=>`<div class="item" data-exp="${e.id}">
<div>${e.photo?`<img src="${e.photo}" style="height:44px;border-radius:8px;vertical-align:middle"> `:''}
<b>${esc(e.vendor)}</b><br><span class="muted">${e.date} · ${esc(e.category||'')} ${e.clientId?'· '+esc(client(e.clientId).name):''}</span></div>
<b>-${money(e.amount)}</b></div>`).join(''):`<p class="muted">${t().emptyExpenses}</p>`;
$$('#expenseList [data-exp]').forEach(el=>el.onclick=()=>openExpense(el.dataset.exp))}
function renderReports(){const from=$('#repFrom').value,to=$('#repTo').value;
const r=reportTotals(db.docs,db.expenses,from,to);
const rows=[[t().repBilled,r.billed],[t().repPaid,r.collected],[t().outstanding,r.outstanding],
[t().repExpenses,r.expenses],[t().repProfit,r.profit],[t().repTax,r.tax]];
const inR=d=>(!from||d>=from)&&(!to||d<=to);
const invR=db.docs.filter(d=>(d.type==='invoice'||d.type==='bill')&&inR(d.issue||''));
const byClient={};invR.forEach(d=>{const n=client(d.clientId).name;byClient[n]=(byClient[n]||0)+calc(d).paid});
const byCat={};db.expenses.filter(e=>inR(e.date||'')).forEach(e=>{byCat[e.category||'Other']=(byCat[e.category||'Other']||0)+(+e.amount||0)});
const byMonth={};invR.forEach(d=>{const m=(d.issue||'').slice(0,7);if(m)byMonth[m]=(byMonth[m]||0)+calc(d).total});
const ests=db.docs.filter(d=>(d.type==='estimate'||d.type==='quote')&&inR(d.issue||''));
const estCounts={accepted:ests.filter(d=>d.status==='accepted').length,
pending:ests.filter(d=>d.status!=='accepted'&&d.status!=='declined').length,
rejected:ests.filter(d=>d.status==='declined').length};
const clientsInvoiced=new Set(invR.map(d=>d.clientId)).size;
const bar=(obj)=>{const max=Math.max(1,...Object.values(obj));
return Object.entries(obj).sort((a,b)=>b[1]-a[1]).map(([k,v])=>
`<div class="barrow"><span>${esc(k)}</span><div class="bar"><i style="width:${Math.round(v/max*100)}%"></i></div><b>${money(v)}</b></div>`).join('')||'<p class="muted">—</p>'};
$('#reportBody').innerHTML=`<div class="cards">${rows.map(x=>`<div class="card"><b>${money(x[1])}</b><span>${x[0]}</span></div>`).join('')}
<div class="card"><b>${db.clients.length}</b><span>${t().totalClients}</span></div>
<div class="card"><b>${clientsInvoiced}</b><span>${t().clientsInvoiced}</span></div></div>
<h3>${t().estimatesReport}</h3><div class="cards">
<div class="card"><b>${estCounts.accepted}</b><span>${t().accepted}</span></div>
<div class="card"><b>${estCounts.pending}</b><span>${t().pending}</span></div>
<div class="card"><b>${estCounts.rejected}</b><span>${t().rejected}</span></div></div>
<h3>${t().byMonth}</h3>${bar(byMonth)}<h3>${t().byClient}</h3>${bar(byClient)}<h3>${t().byCategory}</h3>${bar(byCat)}
<h3>${t().aging}</h3>${(()=>{const a=agingBuckets(db.docs,today());
return bar({[t().current]:a.current,[t().d1_30]:a.d1_30,[t().d31_60]:a.d31_60,[t().d61_90]:a.d61_90,[t().d90plus]:a.d90plus})})()}
<h3>${t().taxByRate}</h3>${bar(Object.fromEntries(Object.values(taxByRate(db.docs,from,to)).map(v=>[v.rate+'% · '+t().taxableBase+' '+money(v.base),v.tax])))}
<div class="cards"><div class="card"><b>${money(cashForecast(db.docs,today(),30).total)}</b><span>${t().cashForecast}</span></div>
<div class="card"><b>${money(invR.reduce((s,d)=>s+calc(d).profit,0))}</b><span>${t().jobProfit}</span></div>
<div class="card"><b>${db.mileage.filter(e=>inR(e.date||'')).reduce((s,e)=>s+(+e.miles||0),0).toFixed(1)}</b><span>${t().totalMiles}</span></div></div>`}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;
$$('#tabs button').forEach(x=>x.classList.toggle('on',x===b));
['docs','items','clients','jobs','time','expenses','reports','reminders','settings'].forEach(x=>$('#tab-'+x).hidden=x!==b.dataset.tab)};
$('#langBtn').onclick=()=>{db.lang=db.lang==='en'?'es':'en';save()};
['search','filter','clientSearch','itemSearch','expSearch','jobSearch','jobFilter'].forEach(id=>$('#'+id).oninput=render);
$('#repPeriod').onchange=e=>{const r=periodRange(e.target.value,today());
$('#repFrom').value=r.from;$('#repTo').value=r.to;render()};
['repFrom','repTo'].forEach(id=>$('#'+id).oninput=()=>{$('#repPeriod').value='custom';render()});
(()=>{const r=periodRange('month',today());$('#repFrom').value=r.from;$('#repTo').value=r.to})();

function itemRow(i={desc:'',qty:1,rate:0,taxable:true}){const d=document.createElement('div');d.className='line';
d.dataset.taxRate=(i.taxRate===null||i.taxRate===undefined)?'':i.taxRate;
d.innerHTML=`<input class="iDesc" placeholder="${t().desc}" value="${esc(i.desc)}">
<input class="iQty" type="number" step="0.01" min="0" value="${i.qty}" title="${t().qty}">
<input class="iRate" type="number" step="0.01" value="${i.rate}" title="${t().rate}">
<input class="iDisc" type="number" step="0.01" min="0" max="100" value="${i.discountPct||0}" title="${t().discPct}">
<input class="iCost" type="number" step="0.01" min="0" value="${i.cost||0}" title="${t().cost}">
<label class="check"><input class="iTaxable" type="checkbox" ${i.taxable===false?'':'checked'}></label>
<button type="button" class="ghost">×</button>`;
d.querySelector('button').onclick=()=>{d.remove();totals()};d.oninput=totals;$('#items').appendChild(d)}
function formDoc(){return{type:$('#dType').value,number:$('#dNumber').value,clientId:$('#dClient').value,status:$('#dStatus').value,
headline:$('#dHeadline').value,po:$('#dPo').value,issue:$('#dIssue').value,due:$('#dDue').value,
discount:+$('#dDiscount').value||0,tax:+$('#dTax').value||0,withholding:+$('#dWithhold').value||0,
deposit:+$('#dDeposit').value||0,recurring:$('#dRecurring').value,payLink:$('#dPayLink').value,
notes:$('#dNotes').value,photos:docPhotos,
items:$$('#items .line').map(r=>({desc:r.querySelector('.iDesc').value,qty:+r.querySelector('.iQty').value||0,
rate:+r.querySelector('.iRate').value||0,cost:+r.querySelector('.iCost').value||0,discountPct:+r.querySelector('.iDisc').value||0,
taxable:r.querySelector('.iTaxable').checked,taxRate:r.dataset.taxRate===''?null:+r.dataset.taxRate}))}}
function totals(){const c=calc(formDoc());$('#dTotals').innerHTML=
`${t().subtotal}: ${money(c.subtotal)}<br>${c.discount?`${t().discount}: -${money(c.discount)}<br>`:''}
${t().tax}: ${money(c.tax)}<br>${c.withholding?`${t().withholding}: -${money(c.withholding)}<br>`:''}
<b>${t().total}: ${money(c.total)}</b>${c.cost?`<br><span class="profit">${t().cost}: ${money(c.cost)} · ${t().jobProfit}: ${money(c.profit)} (${c.margin}%)</span>`:''}`}
function openDoc(type,doc){if(!db.clients.length){toast(t().pickClient);openClient();return}
editDoc=doc?doc.id:null;
const d=doc||{type,number:nextNumber(db.docs,type),clientId:db.clients[0].id,status:'draft',headline:'',po:'',
issue:today(),due:addDays(today(),14),discount:0,tax:db.clients[0].taxExempt?0:db.settings.tax,withholding:0,deposit:0,recurring:'',
payLink:db.settings.payLink||'',notes:'',photos:[],items:[{desc:'',qty:1,rate:0,taxable:true}]};
docPhotos=[...(d.photos||[])];
$('#docTitle').textContent=t()[d.type]+' '+d.number;$('#dType').value=d.type;$('#dNumber').value=d.number;
clientOptions($('#dClient'));$('#dClient').value=d.clientId;
$('#dStatus').value=statusFor(d);$('#dHeadline').value=d.headline||'';$('#dPo').value=d.po||'';
$('#dIssue').value=d.issue;$('#dDue').value=d.due;$('#dDiscount').value=d.discount||0;$('#dTax').value=d.tax;
$('#dWithhold').value=d.withholding||0;$('#dDeposit').value=d.deposit||0;$('#dRecurring').value=d.recurring||'';
$('#dPayLink').value=d.payLink||'';$('#dNotes').value=d.notes||'';
$('#items').innerHTML='';(d.items&&d.items.length?d.items:[{desc:'',qty:1,rate:0,taxable:true}]).forEach(itemRow);
renderPhotoPrev();$('#deleteDoc').style.display=doc?'':'none';applyLang();totals();$('#docDlg').showModal()}
function renderPhotoPrev(){$('#photoPrev').innerHTML=docPhotos.map((p,i)=>
`<span><img src="${p}" style="height:56px;border-radius:8px"><button type="button" class="ghost" data-delphoto="${i}">×</button></span>`).join('');
$$('#photoPrev [data-delphoto]').forEach(b=>b.onclick=()=>{docPhotos.splice(+b.dataset.delphoto,1);renderPhotoPrev()})}
function shrinkImage(file,max){return new Promise(res=>{const img=new Image();
img.onload=()=>{const scale=Math.min(1,max/Math.max(img.width,img.height));
const cv=document.createElement('canvas');cv.width=img.width*scale;cv.height=img.height*scale;
cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);res(cv.toDataURL('image/jpeg',0.82))};
img.onerror=()=>res('');img.src=URL.createObjectURL(file)})}
$('#dPhotos').onchange=async e=>{for(const f of e.target.files){const p=await shrinkImage(f,900);if(p)docPhotos.push(p)}renderPhotoPrev()};
$('#newDoc').onclick=()=>openDoc($('#newType').value);
$('#addItem').onclick=()=>itemRow();
$('#addCatalog').onclick=()=>{const k=db.catalog.find(x=>x.id===$('#catalogPick').value);
if(k){itemRow(catalogLine(k));totals()}else toast(t().emptyCatalog)};
$('#voiceBtn').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)return alert('Voice not supported / Voz no disponible');
const r=new SR();r.lang=db.lang==='es'?'es-US':'en-US';
r.onresult=e=>{const txt=e.results[0][0].transcript;
const m=txt.match(/(\d+(?:\.\d+)?)\s*(dollars|dólares|dolares|\$)?/i);
itemRow({desc:txt,qty:1,rate:m?+m[1]:0,taxable:true});totals()};
r.start()};
['dDiscount','dTax','dWithhold'].forEach(id=>$('#'+id).oninput=totals);
$('#dTerms').onchange=e=>{if(e.target.value!==''&&$('#dIssue').value)
$('#dDue').value=addDays($('#dIssue').value,+e.target.value)};
$$('[data-tpl]').forEach(b=>b.onclick=()=>{const txt=t()[{pay:'tplPayText',warranty:'tplWarrantyText',estimate:'tplEstimateText'}[b.dataset.tpl]];
$('#dNotes').value=($('#dNotes').value?$('#dNotes').value+'\n':'')+txt});
$('#dClient').onchange=()=>{if(!editDoc)$('#dTax').value=client($('#dClient').value).taxExempt?0:db.settings.tax};
$('#dType').onchange=e=>{if(!editDoc)$('#dNumber').value=nextNumber(db.docs,e.target.value);
$('#docTitle').textContent=t()[e.target.value]+' '+$('#dNumber').value};
$('#docForm').onsubmit=e=>{e.preventDefault();const d=formDoc();
if(editDoc){const old=db.docs.find(x=>x.id===editDoc);Object.assign(old,d);old.status=statusFor(old)}
else db.docs.push({id:uid(),payments:[],...d});
$('#docDlg').close();save();toast(t().saved)};
$('#deleteDoc').onclick=()=>{if(confirm(t().confirmDelete)){db.docs=db.docs.filter(d=>d.id!==editDoc);$('#docDlg').close();save();toast(t().deleted)}};
/* Catalog */
function openCatalog(id){editCatalog=id||null;const k=db.catalog.find(x=>x.id===id)||{name:'',desc:'',price:0,unit:'',taxable:true,taxRate:null,cost:0,markup:0};
$('#kName').value=k.name;$('#kDesc').value=k.desc||'';$('#kPrice').value=k.price;$('#kUnit').value=k.unit||'';
$('#kTaxable').checked=k.taxable!==false;$('#kTax').value=(k.taxRate===null||k.taxRate===undefined)?'':k.taxRate;
$('#kCost').value=k.cost||0;$('#kMarkup').value=k.markup||0;catalogMargin();
$('#deleteCatalog').style.display=id?'':'none';applyLang();$('#catalogDlg').showModal()}
$('#newCatalog').onclick=()=>openCatalog();
function catalogMargin(){const price=+$('#kPrice').value||0,cost=+$('#kCost').value||0;
$('#kMargin').textContent=cost?t().jobProfit+': '+money(price-cost)+' ('+(price?Math.round((price-cost)/price*100):0)+'%)':''}
['kCost','kMarkup'].forEach(id=>$('#'+id).oninput=()=>{const cost=+$('#kCost').value||0,markup=+$('#kMarkup').value||0;
if(cost>0&&markup>0)$('#kPrice').value=markupPrice(cost,markup);catalogMargin()});
$('#kPrice').oninput=catalogMargin;
$('#catalogForm').onsubmit=e=>{e.preventDefault();
const k={name:$('#kName').value.trim(),desc:$('#kDesc').value,price:+$('#kPrice').value||0,unit:$('#kUnit').value,
cost:+$('#kCost').value||0,markup:+$('#kMarkup').value||0,
taxable:$('#kTaxable').checked,taxRate:$('#kTax').value===''?null:+$('#kTax').value};
if(editCatalog)Object.assign(db.catalog.find(x=>x.id===editCatalog),k);else db.catalog.push({id:uid(),...k});
$('#catalogDlg').close();save();toast(t().saved)};
$('#deleteCatalog').onclick=()=>{if(confirm(t().confirmDelete)){db.catalog=db.catalog.filter(k=>k.id!==editCatalog);$('#catalogDlg').close();save()}};
/* Clients */
function openClient(id){editClient=id||null;const c=db.clients.find(x=>x.id===id)||{name:'',phone:'',email:'',address:'',tags:'',notes:'',company:'',idNumber:'',fax:'',rating:0,lang:'',taxExempt:false};
$('#cName').value=c.name;$('#cPhone').value=c.phone||'';$('#cEmail').value=c.email||'';
$('#cAddr').value=c.address||'';$('#cTags').value=c.tags||'';$('#cNotes').value=c.notes||'';
$('#cCompany').value=c.company||'';$('#cIdNumber').value=c.idNumber||'';$('#cFax').value=c.fax||'';
$('#cRating').value=clampRating(c.rating);$('#cLang').value=c.lang||'';$('#cTaxExempt').checked=!!c.taxExempt;
const cd=db.docs.filter(d=>d.clientId===id);
$('#clientTotals').textContent=id?`${cd.length} docs · ${t().balance}: ${money(cd.reduce((s,d)=>s+calc(d).balance,0))}`:'';
$('#statementBtn').style.display=id?'':'none';$('#deleteClient').style.display=id?'':'none';
applyLang();$('#clientDlg').showModal()}
$('#newClient').onclick=()=>openClient();
$('#importContact').onclick=async()=>{if(!navigator.contacts||!navigator.contacts.select)
return alert('Contacts import not supported here / Importar contactos no disponible aquí');
try{const cs=await navigator.contacts.select(['name','tel','email','address'],{multiple:false});
if(cs[0]){db.clients.push({id:uid(),name:(cs[0].name||[''])[0],phone:(cs[0].tel||[''])[0],
email:(cs[0].email||[''])[0],address:'',tags:'',notes:'',company:'',idNumber:'',fax:'',rating:0});save();toast(t().saved)}}catch(e){}};
$('#clientForm').onsubmit=e=>{e.preventDefault();
const c={name:$('#cName').value.trim(),phone:$('#cPhone').value,email:$('#cEmail').value,
address:$('#cAddr').value,tags:$('#cTags').value,notes:$('#cNotes').value,company:$('#cCompany').value,
idNumber:$('#cIdNumber').value,fax:$('#cFax').value,rating:clampRating($('#cRating').value),lang:$('#cLang').value,taxExempt:$('#cTaxExempt').checked};
if(editClient)Object.assign(db.clients.find(x=>x.id===editClient),c);else db.clients.push({id:uid(),...c});
$('#clientDlg').close();save();toast(t().saved)};
$('#deleteClient').onclick=()=>{if(confirm(t().confirmDelete)){db.clients=db.clients.filter(c=>c.id!==editClient);$('#clientDlg').close();save()}};
$('#statementBtn').onclick=()=>{const c=client(editClient);
const lines=[db.settings.name,'## '+t().statement+' — '+c.name,'',
...db.docs.filter(d=>d.clientId===editClient).map(d=>`${d.issue}  ${d.number}  ${t()[d.type]}  ${money(calc(d).total)}  ${t().balance}: ${money(calc(d).balance)}`),
'',t().balance+': '+money(db.docs.filter(d=>d.clientId===editClient).reduce((s,d)=>s+calc(d).balance,0))];
download('statement-'+c.name.replace(/\W+/g,'-')+'.pdf',new Blob([makePdf(lines,'Statement')],{type:'application/pdf'}))};
/* Expenses */
function openExpense(id){editExpense=id||null;const e=db.expenses.find(x=>x.id===id)||
{vendor:'',amount:0,date:today(),category:'Materials',clientId:'',notes:'',photo:'',billable:false};
expPhoto=e.photo||'';$('#eVendor').value=e.vendor;$('#eAmount').value=e.amount;$('#eDate').value=e.date;
$('#eCategory').value=e.category||'';clientOptions($('#eClient'),true);$('#eClient').value=e.clientId||'';
$('#eNotes').value=e.notes||'';$('#eBillable').checked=!!e.billable;
$('#expPhotoPrev').innerHTML=expPhoto?`<img src="${expPhoto}" style="max-height:120px;border-radius:10px">`:'';
$('#deleteExpense').style.display=id?'':'none';applyLang();$('#expenseDlg').showModal()}
$('#newExpense').onclick=()=>openExpense();
$('#ePhoto').onchange=async e=>{if(e.target.files[0]){expPhoto=await shrinkImage(e.target.files[0],900);
$('#expPhotoPrev').innerHTML=`<img src="${expPhoto}" style="max-height:120px;border-radius:10px">`}};
$('#expenseForm').onsubmit=e=>{e.preventDefault();
const x={vendor:$('#eVendor').value.trim(),amount:+$('#eAmount').value||0,date:$('#eDate').value,
category:$('#eCategory').value,clientId:$('#eClient').value,notes:$('#eNotes').value,photo:expPhoto,billable:$('#eBillable').checked};
if(editExpense)Object.assign(db.expenses.find(y=>y.id===editExpense),x);else db.expenses.push({id:uid(),...x});
$('#expenseDlg').close();save();toast(t().saved)};
$('#deleteExpense').onclick=()=>{if(confirm(t().confirmDelete)){db.expenses=db.expenses.filter(x=>x.id!==editExpense);$('#expenseDlg').close();save()}};
/* Time */
$('#timerBtn').onclick=()=>{if(!timer){if(!$('#timerClient').value){toast(t().pickClient);return}
timer={start:Date.now(),clientId:$('#timerClient').value,project:$('#timerProject').value,rate:+$('#timerRate').value||0};
timerInt=setInterval(()=>{const s=Math.floor((Date.now()-timer.start)/1000);
$('#timerClock').textContent=[s/3600,s/60%60,s%60].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':')},500);
applyLang()}
else{clearInterval(timerInt);const hours=r2((Date.now()-timer.start)/3600000);
db.timeEntries.push({id:uid(),clientId:timer.clientId,project:timer.project,rate:timer.rate,hours:Math.max(hours,0.01),date:today(),billed:''});
timer=null;$('#timerClock').textContent='00:00:00';save();toast(t().saved)}};
$('#manualTime').onclick=()=>{if(!$('#timerClient').value){toast(t().pickClient);return}
const h=+$('#manualHours').value||0;if(h<=0)return;
db.timeEntries.push({id:uid(),clientId:$('#timerClient').value,project:$('#timerProject').value,
rate:+$('#timerRate').value||0,hours:h,date:today(),billed:''});save();toast(t().saved)};

/* View / send / receipt */
function docLines(d,receipt){const c=client(d.clientId),s=db.settings,tot=calc(d);
const tt=I18N[c.lang||db.lang],lang=c.lang||db.lang;
const title=receipt?tt.receipt:tt[d.type];
const lines=[s.name,s.address,s.phone+' · '+s.email,(s.license?tt.licenseInfo.split(' (')[0]+': '+s.license:''),'','## '+title+' '+d.number,
(d.headline?d.headline:''),(d.po?'PO #: '+d.po:''),
tt.issue+': '+d.issue,(d.type==='estimate'||d.type==='quote'||d.type==='changeorder'?tt.valid:tt.dueOn)+': '+(d.due||'—'),'', 
(receipt?tt.receivedFrom:tt.client)+': '+c.name,(c.address||''),((c.phone||'')+' '+(c.email||'')).trim(),'',
...d.items.map(i=>`${i.desc}  x${i.qty}  @ ${money(i.rate)}${i.discountPct?'  -'+i.discountPct+'%':''}${i.taxable===false?'  ('+tt.nonTaxable+')':''}  = ${money(lineAmount(i))}`),
'',tt.subtotal+': '+money(tot.subtotal)];
if(tot.discount)lines.push(tt.discount+': -'+money(tot.discount));
lines.push(tt.tax+' ('+d.tax+'%): '+money(tot.tax));
if(tot.withholding)lines.push(tt.withholding+': -'+money(tot.withholding));
lines.push(tt.total+': '+money(tot.total));
lines.push(tt.amountWords+': '+amountInWords(tot.total,lang));
if(s.mxnRate>0)lines.push(tt.approxMxn+': $'+(tot.total*s.mxnRate).toLocaleString(lang==='es'?'es-MX':'en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' MXN');
if(tot.paid)lines.push(tt.paidSoFar+': '+money(tot.paid));
lines.push(tt.balance+': '+money(tot.balance));
const lf=lateFee(d,today(),s.lateRate,s.lateGrace);
if(lf>0&&!receipt)lines.push(tt.lateAccrued+': '+money(lf));
if(d.deposit&&!receipt)lines.push(tt.deposit+': '+money(d.deposit));
(d.payments||[]).forEach(p=>lines.push('  '+p.date+'  '+(tt[p.method]||p.method)+'  '+money(p.amount)));
if(d.payLink&&!receipt)lines.push('',tt.payLink+': '+d.payLink);
if(s.payInfo&&!receipt)lines.push('',s.payInfo);
if(d.notes)lines.push('',d.notes);
if(d.signature)lines.push('',tt.signedBy+': '+(d.signatureName||'')+' '+(d.signatureDate||''));
lines.push('',tt.thank);
return lines.filter((l,i,a)=>l!==''||a[i-1]!=='')}
function docText(d,receipt){return docLines(d,receipt).join('\n')}
function remText(d){const c=client(d.clientId),tt=I18N[c.lang||db.lang];
const base=tt.remMsg(d.number,c.name,money(calc(d).balance),d.due);
const lvl=reminderLevel(d,today());
const lf=lateFee(d,today(),db.settings.lateRate,db.settings.lateGrace);
const extra=lf>0?' '+tt.lateAccrued+': '+money(lf)+'.':'';
if(lvl===0)return base+extra;
return base+(lvl===1?(c.lang==='es'||db.lang==='es'?' ¿Me confirma cuándo se paga?':' Please confirm when payment is coming.')
:(c.lang==='es'||db.lang==='es'?' Este saldo está muy vencido; por favor pague o contácteme hoy para acordar un plan.':' This balance is well past due; please pay or contact me today to agree on a plan.'))+extra}
function smsLink(phone,body){const p=(phone||'').replace(/[^\d+]/g,'');
return 'sms:'+p+'?&body='+encodeURIComponent(body)}
function openView(id,mode){viewDoc=db.docs.find(d=>d.id===id);viewMode=mode||'doc';
const d=viewDoc,c=client(d.clientId),s=db.settings,tot=calc(d),receipt=viewMode==='receipt';
const accent=s.color||'#1479ff';
$('#printArea').className='tpl-'+(s.template||'classic');
$('#printArea').innerHTML=`<div class="invhead" style="border-color:${accent}"><div>
${s.logo?`<img src="${s.logo}" style="max-height:64px">`:''}<h1 style="color:${accent}">${esc(s.name)}</h1>
${esc(s.address)}<br>${esc(s.phone)} · ${esc(s.email)}${s.license?'<br>'+esc(s.license):''}</div>
<div style="text-align:right"><h1 style="color:${accent}">${receipt?t().receipt:t()[d.type]}</h1><b>${esc(d.number)}</b>
${d.headline?'<br>'+esc(d.headline):''}${d.po?'<br>PO #: '+esc(d.po):''}<br>${d.issue}<br>
${d.type==='estimate'||d.type==='quote'?t().valid:t().dueOn}: ${d.due||'—'}</div></div>
<p><b>${receipt?t().receivedFrom:t().client}:</b> ${esc(c.name)}<br>${esc(c.address||'')}<br>${esc(c.phone||'')} ${esc(c.email||'')}</p>
<table><tr><th>${t().desc}</th><th class="r">${t().qty}</th><th class="r">${t().rate}</th><th class="r">${t().total}</th></tr>
${d.items.map(i=>`<tr><td>${esc(i.desc)}${i.taxable===false?' <small>('+t().nonTaxable+')</small>':''}${i.discountPct?' <small>-'+i.discountPct+'%</small>':''}</td>
<td class="r">${i.qty}</td><td class="r">${money(i.rate)}</td><td class="r">${money(lineAmount(i))}</td></tr>`).join('')}</table>
<div style="text-align:right">${t().subtotal}: ${money(tot.subtotal)}<br>
${tot.discount?`${t().discount}: -${money(tot.discount)}<br>`:''}
${t().tax} (${d.tax}%): ${money(tot.tax)}<br>
${tot.withholding?`${t().withholding}: -${money(tot.withholding)}<br>`:''}
<b>${t().total}: ${money(tot.total)}</b><br>
${tot.paid?`${t().paidSoFar}: ${money(tot.paid)}<br>`:''}
<h2>${t().balance}: ${money(tot.balance)}</h2>
${d.deposit&&!receipt?`${t().deposit}: ${money(d.deposit)}<br>`:''}</div>
${(d.photos||[]).map(p=>`<img src="${p}" style="max-width:48%;border-radius:10px;margin:4px">`).join('')}
${d.payLink&&!receipt?`<p><b>${t().payLink}:</b> ${esc(d.payLink)}</p>`:''}
${s.payInfo&&!receipt?`<p>${esc(s.payInfo).replace(/\n/g,'<br>')}</p>`:''}
${d.notes?`<p>${esc(d.notes).replace(/\n/g,'<br>')}</p>`:''}
${s.signature?`<p><img src="${s.signature}" style="max-height:70px"></p>`:''}
${d.signature?`<p>${t().signedBy}: ${esc(d.signatureName||'')} ${esc(d.signatureDate||'')}<br><img src="${d.signature}" style="max-height:80px"></p>`:''}
<p><small>${t().amountWords}: ${amountInWords(tot.total,c.lang||db.lang)}</small></p>${s.mxnRate>0?`<p><small>${t().approxMxn}: $${(tot.total*s.mxnRate).toFixed(2)} MXN</small></p>`:''}<p>${t().thank}</p>`;
$('#payList').innerHTML=(d.payments||[]).length?(d.payments.map((p,i)=>
`<div class="row wrap"><span>${p.date} · ${t()[p.method]||p.method} · <b>${money(p.amount)}</b></span>
<button class="ghost" data-delpay="${i}">×</button></div>`).join('')):'<p class="muted">—</p>';
$$('#payList [data-delpay]').forEach(b=>b.onclick=()=>{d.payments.splice(+b.dataset.delpay,1);
d.status=statusFor(d);save();openView(d.id,viewMode)});
$('#payAmount').value=tot.balance||'';$('#payDate').value=today();
$('#convertBtn').style.display=(d.type==='estimate'||d.type==='quote'||d.type==='changeorder')?'':'none';
$('#progressBtn').style.display=(d.type==='estimate'||d.type==='quote'||d.type==='changeorder')?'':'none';
$('#lateBtn').style.display=(d.type==='invoice'||d.type==='bill')&&lateFee(d,today(),s.lateRate,s.lateGrace)>0?'':'none';
$('#reviewBtn').style.display=d.type==='invoice'&&tot.balance<=0&&tot.total>0?'':'none';
let oi=$('#ownerInfo');if(!oi){oi=document.createElement('div');oi.id='ownerInfo';oi.className='panel noprint';
$('#payPanel').before(oi)}
const lfNow=lateFee(d,today(),s.lateRate,s.lateGrace);
oi.innerHTML=(tot.cost?`<span class="profit">${t().cost}: ${money(tot.cost)} · ${t().jobProfit}: ${money(tot.profit)} (${tot.margin}%)</span>`:'')+
(lfNow>0?` <span class="warn">${t().lateAccrued}: ${money(lfNow)}</span>`:'');
oi.style.display=oi.innerHTML?'':'none';
$('#paidBtn').style.display=(d.type==='invoice'||d.type==='bill')&&tot.balance>0?'':'none';
$('#receiptBtn').style.display=tot.paid>0&&!receipt?'':'none';
$('#remindBtn').style.display=(d.type==='invoice'||d.type==='bill')&&tot.balance>0?'':'none';
applyLang();if(!$('#viewDlg').open)$('#viewDlg').showModal()}
$('#editBtn').onclick=()=>{$('#viewDlg').close();openDoc(viewDoc.type,viewDoc)};
$('#dupBtn').onclick=()=>{const d=structuredClone(viewDoc);d.id=uid();
d.number=nextNumber(db.docs,d.type);d.status='draft';d.issue=today();d.due=addDays(today(),14);
d.payments=[];delete d.signature;delete d.signatureName;delete d.signatureDate;
db.docs.push(d);save();openView(d.id);toast(t().saved)};
function pdfBlob(d,receipt){return new Blob([makePdf(docLines(d,receipt),
(receipt?t().receipt:t()[d.type])+' '+d.number)],{type:'application/pdf'})}
$('#pdfBtn').onclick=()=>download(viewDoc.number+(viewMode==='receipt'?'-receipt':'')+'.pdf',pdfBlob(viewDoc,viewMode==='receipt'));
$('#printBtn').onclick=()=>window.print();
async function shareDoc(){const d=viewDoc,receipt=viewMode==='receipt';
const file=new File([pdfBlob(d,receipt)],d.number+(receipt?'-receipt':'')+'.pdf',{type:'application/pdf'});
if(navigator.canShare&&navigator.canShare({files:[file]})){
try{await navigator.share({files:[file],text:docText(d,receipt)});markSent();return}catch(e){if(e.name==='AbortError')return}}
if(navigator.share){try{await navigator.share({text:docText(d,receipt)});markSent();return}catch(e){if(e.name==='AbortError')return}}
await navigator.clipboard.writeText(docText(d,receipt));toast(t().copied)}
function markSent(){if(viewDoc.status==='draft'){viewDoc.status='sent';viewDoc.sentAt=today();save();openView(viewDoc.id,viewMode)}}
$('#shareBtn').onclick=shareDoc;
$('#smsBtn').onclick=()=>{location.href=smsLink(client(viewDoc.clientId).phone,docText(viewDoc,viewMode==='receipt'));markSent()};
$('#waBtn').onclick=()=>{const p=(client(viewDoc.clientId).phone||'').replace(/\D/g,'');
window.open('https://wa.me/'+p+'?text='+encodeURIComponent(docText(viewDoc,viewMode==='receipt')),'_blank');markSent()};
$('#mailBtn').onclick=()=>{location.href='mailto:'+encodeURIComponent(client(viewDoc.clientId).email||'')+
'?subject='+encodeURIComponent((viewMode==='receipt'?t().receipt:t()[viewDoc.type])+' '+viewDoc.number+' — '+db.settings.name)+
'&body='+encodeURIComponent(docText(viewDoc,viewMode==='receipt'));markSent()};
$('#receiptBtn').onclick=()=>openView(viewDoc.id,'receipt');
async function remind(id){const d=db.docs.find(x=>x.id===id);
if(navigator.share){try{await navigator.share({text:remText(d)})}catch(e){}}
else{await navigator.clipboard.writeText(remText(d));toast(t().copied)}
d.lastReminded=today();save()}
$('#remindBtn').onclick=()=>remind(viewDoc.id);
$('#convertBtn').onclick=()=>{const d={...structuredClone(viewDoc),id:uid(),type:'invoice',
number:nextNumber(db.docs,'invoice'),status:'draft',issue:today(),due:addDays(today(),14),payments:[]};
db.docs.push(d);save();openView(d.id);toast(t().saved)};
$('#paidBtn').onclick=()=>{const bal=calc(viewDoc).balance;
viewDoc.payments=viewDoc.payments||[];viewDoc.payments.push({date:today(),amount:bal,method:'cash'});
viewDoc.status='paid';save();openView(viewDoc.id,'receipt');toast(t().saved)};
$('#progressBtn').onclick=()=>{const pct=parseFloat(prompt(t().progressPrompt,'40'));
if(!(pct>0&&pct<=100))return;
const src=viewDoc,contract=calc(src).total;
const billedSoFar=db.docs.filter(d=>d.sourceId===src.id).reduce((s2,d)=>s2+calc(d).total,0);
const d={...structuredClone(src),id:uid(),type:'invoice',number:nextNumber(db.docs,'invoice'),
status:'draft',issue:today(),due:addDays(today(),14),payments:[],sourceId:src.id,progressPct:pct,
items:progressItems(src,pct),discount:0,
notes:t().progressOf+' '+pct+'% · '+src.number+'\n'+t().contractTotal+': '+money(contract)+
'\n'+t().billedSoFar+': '+money(billedSoFar)+'\n'+t().remaining+': '+money(Math.max(0,contract-billedSoFar))+
(src.notes?'\n'+src.notes:'')};
delete d.signature;delete d.signatureName;delete d.signatureDate;delete d.recurring;delete d.nextRecurring;
db.docs.push(d);save();openView(d.id);toast(t().saved)};
$('#lateBtn').onclick=()=>{const amt=lateFee(viewDoc,today(),db.settings.lateRate,db.settings.lateGrace);
if(amt<=0)return;
viewDoc.items.push({desc:t().lateFee+' ('+db.settings.lateRate+'% / '+today()+')',qty:1,rate:amt,cost:0,taxable:false});
viewDoc.status=statusFor(viewDoc);save();openView(viewDoc.id,viewMode);toast(t().saved)};
$('#reviewBtn').onclick=async()=>{const link=db.settings.reviewLink;
if(!link){toast(t().setReviewFirst);return}
const c=client(viewDoc.clientId),tt=I18N[c.lang||db.lang];
const msg=tt.reviewMsg(c.name,link);
const p=(c.phone||'').replace(/\D/g,'');
if(p)window.open('https://wa.me/'+p+'?text='+encodeURIComponent(msg),'_blank');
else if(navigator.share){try{await navigator.share({text:msg})}catch(e){}}
else{await navigator.clipboard.writeText(msg);toast(t().copied)}};
$('#imageBtn').onclick=()=>{const lines=docLines(viewDoc,viewMode==='receipt');
const cv=document.createElement('canvas');cv.width=1080;cv.height=Math.max(800,180+lines.length*44);
const ctx=cv.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,cv.width,cv.height);
ctx.fillStyle=db.settings.color||'#1479ff';ctx.fillRect(0,0,cv.width,110);
ctx.fillStyle='#111111';let y=170;
lines.forEach((ln,i)=>{const head=ln.startsWith('## ');
ctx.font=(head?'bold 44px':'32px')+' system-ui,sans-serif';
const text=head?ln.slice(3):ln;
const words=text.split(' ');let row='';
const flush=()=>{if(row){ctx.fillText(row,56,y);y+=44;row=''}};
words.forEach(w=>{if(ctx.measureText(row+' '+w).width>960)flush();row=row?row+' '+w:w});
flush();if(!text)y+=16});
cv.toBlob(b=>download(viewDoc.number+'.png',b),'image/png')};
$('#addPayment').onclick=()=>{const amt=+$('#payAmount').value||0;if(amt<=0)return;
viewDoc.payments=viewDoc.payments||[];
viewDoc.payments.push({date:$('#payDate').value||today(),amount:amt,method:$('#payMethod').value});
viewDoc.status=statusFor(viewDoc);save();openView(viewDoc.id,viewMode);toast(t().saved)};
/* E-sign */
function padSetup(cv){const ctx=cv.getContext('2d');ctx.lineWidth=2.5;ctx.lineCap='round';ctx.strokeStyle='#111';
let down=false;const pos=e=>{const r=cv.getBoundingClientRect();
return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
cv.onpointerdown=e=>{down=true;ctx.beginPath();ctx.moveTo(...pos(e));cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(down){ctx.lineTo(...pos(e));ctx.stroke()}};
cv.onpointerup=()=>down=false;return ctx}
let sigCtx=null,clientSigCtx=null;
$('#signBtn').onclick=()=>{$('#signName').value=client(viewDoc.clientId).name;
clientSigCtx=padSetup($('#clientSigPad'));clientSigCtx.clearRect(0,0,640,200);applyLang();$('#signDlg').showModal()};
$('#clearClientSig').onclick=()=>clientSigCtx&&clientSigCtx.clearRect(0,0,640,200);
$('#saveSign').onclick=()=>{viewDoc.signature=$('#clientSigPad').toDataURL('image/png');
viewDoc.signatureName=$('#signName').value;viewDoc.signatureDate=today();
if(viewDoc.type==='estimate'||viewDoc.type==='quote')viewDoc.status='accepted';
$('#signDlg').close();save();openView(viewDoc.id,viewMode);toast(t().saved)};
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
/* Settings */
$('#setLogo').onchange=async e=>{if(e.target.files[0]){db.settings.logo=await shrinkImage(e.target.files[0],400);
$('#logoPreview').src=db.settings.logo;$('#logoPreview').style.display=''}};
$('#genLogo').onclick=()=>{const initials=(db.settings.name||'KTW').split(/\s+/).map(w=>w[0]).slice(0,3).join('').toUpperCase();
const color=$('#setColor').value||'#1479ff';
const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><rect width='240' height='240' rx='48' fill='${color}'/><text x='120' y='150' font-family='Arial' font-size='84' font-weight='bold' fill='white' text-anchor='middle'>${initials}</text></svg>`;
db.settings.logo='data:image/svg+xml;base64,'+btoa(svg);
$('#logoPreview').src=db.settings.logo;$('#logoPreview').style.display=''};
$('#saveSettings').onclick=()=>{db.settings=Object.assign(db.settings,{name:$('#setName').value,phone:$('#setPhone').value,
email:$('#setEmail').value,address:$('#setAddr').value,tax:+$('#setTax').value||0,currency:$('#setCurrency').value||'$',
template:$('#setTemplate').value,color:$('#setColor').value,payInfo:$('#setPayInfo').value,payLink:$('#setPayLink').value,
reviewLink:$('#setReviewLink').value.trim(),license:$('#setLicense').value.trim(),
lateRate:+$('#setLateRate').value||0,lateGrace:+$('#setLateGrace').value||0,mxnRate:+$('#setMxn').value||0});
if(sigCtx)db.settings.signature=$('#sigPad').toDataURL('image/png');
save();toast(t().saved)};
function download(name,content){const a=document.createElement('a');
a.href=URL.createObjectURL(content instanceof Blob?content:new Blob([content]));
a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const doExport=()=>{db.settings.lastBackup=today();localStorage.setItem('ktw-invoice-v1',JSON.stringify(db));
download('ktw-invoice-backup.json',new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));render()};
$('#exportBtn').onclick=doExport;$('#backupBtn').onclick=doExport;
$('#chaserJsonBtn').onclick=()=>download('ktw-chaser-export.json',
new Blob([JSON.stringify(chaserExport(db,today()),null,2)],{type:'application/json'}));
$('#chaserCsvBtn').onclick=()=>download('ktw-chaser-export.csv',
new Blob([chaserCsv(chaserExport(db,today()))],{type:'text/csv'}));
$('#importFile').onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());
if(!Array.isArray(j.clients)||!Array.isArray(j.docs))throw 0;
j.catalog=j.catalog||[];j.expenses=j.expenses||[];j.timeEntries=j.timeEntries||[];j.jobs=j.jobs||[];j.team=j.team||[];j.mileage=j.mileage||[];db=j;save();toast(t().saved)}
catch(_){alert('Invalid backup / Respaldo inválido')}};
const csvEsc=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
$('#csvBtn').onclick=()=>download('ktw-documents.csv',new Blob(['number,type,client,status,issue,due,subtotal,tax,total,paid,balance\n'+
db.docs.map(d=>{const c=calc(d);return[d.number,d.type,csvEsc(client(d.clientId).name),statusFor(d),d.issue,d.due,c.subtotal,c.tax,c.total,c.paid,c.balance].join(',')}).join('\n')],{type:'text/csv'}));
$('#repCsv').onclick=()=>$('#csvBtn').onclick();
$('#exportClients').onclick=()=>download('ktw-clients.csv',new Blob([toCsv(
['name','company','phone','email','address','tags','rating','idNumber','fax','notes'],
db.clients.map(c=>[c.name,c.company||'',c.phone||'',c.email||'',c.address||'',c.tags||'',clampRating(c.rating),c.idNumber||'',c.fax||'',c.notes||'']))],{type:'text/csv'}));
$('#exportItems').onclick=()=>download('ktw-items.csv',new Blob([toCsv(
['name','desc','price','unit','taxable','taxRate','cost','markup'],
db.catalog.map(k=>[k.name,k.desc||'',k.price,k.unit||'',k.taxable===false?'no':'yes',
(k.taxRate===null||k.taxRate===undefined)?'':k.taxRate,k.cost||0,k.markup||0]))],{type:'text/csv'}));
async function importCsv(file,kind){try{const rows=parseCsv(await file.text());let n=0;
rows.forEach(r=>{const g=(...keys)=>{for(const k of keys){const hit=Object.keys(r).find(h=>h.toLowerCase()===k);if(hit&&r[hit])return r[hit]}return ''};
if(kind==='clients'){const name=g('name','client','nombre');if(!name)return;
const c={name,company:g('company','empresa'),phone:g('phone','telefono','teléfono'),email:g('email','correo'),
address:g('address','direccion','dirección'),tags:g('tags','etiquetas'),rating:clampRating(g('rating','calificacion','calificación')),
idNumber:g('idnumber','id'),fax:g('fax'),notes:g('notes','notas')};
const old=db.clients.find(x=>(c.email&&x.email&&x.email.toLowerCase()===c.email.toLowerCase())||x.name.toLowerCase()===name.toLowerCase());
if(old)Object.assign(old,c);else db.clients.push({id:uid(),...c});n++}
else{const name=g('name','item','nombre','concepto');if(!name)return;
const taxRaw=g('taxable','con impuesto').toLowerCase();
const k={name,desc:g('desc','description','descripcion','descripción'),price:parseFloat(g('price','precio'))||0,
unit:g('unit','unidad'),cost:parseFloat(g('cost','costo'))||0,markup:parseFloat(g('markup','margen'))||0,
taxable:!['no','false','0','non-taxable','sin impuesto'].includes(taxRaw),
taxRate:g('taxrate','tax')===''?null:parseFloat(g('taxrate','tax'))};
const old=db.catalog.find(x=>x.name.toLowerCase()===name.toLowerCase());
if(old)Object.assign(old,k);else db.catalog.push({id:uid(),...k});n++}});
save();toast(t().imported+': '+n)}catch(e){alert('Invalid CSV / CSV inválido')}}
$('#importClients').onchange=e=>{if(e.target.files[0])importCsv(e.target.files[0],'clients');e.target.value=''};
$('#importItems').onchange=e=>{if(e.target.files[0])importCsv(e.target.files[0],'items');e.target.value=''};
$('#expCsv').onclick=()=>download('ktw-expenses.csv',new Blob(['date,vendor,category,client,amount,notes\n'+
db.expenses.map(e=>[e.date,csvEsc(e.vendor),csvEsc(e.category),csvEsc(e.clientId?client(e.clientId).name:''),e.amount,csvEsc(e.notes)].join(',')).join('\n')],{type:'text/csv'}));
$('#acctZip').onclick=()=>{const from=$('#repFrom').value,to=$('#repTo').value;
const inR=d=>(!from||d>=from)&&(!to||d<=to);
const files=[
{name:'invoices.csv',data:toCsv(['number','type','client','status','issue','due','subtotal','tax','total','paid','balance','cost','profit'],
db.docs.filter(d=>inR(d.issue||'')).map(d=>{const c=calc(d);return[d.number,d.type,client(d.clientId).name,statusFor(d),d.issue,d.due,c.subtotal,c.tax,c.total,c.paid,c.balance,c.cost,c.profit]}))},
{name:'payments.csv',data:toCsv(['date','invoice','client','method','amount'],
db.docs.flatMap(d=>(d.payments||[]).filter(p=>inR(p.date||d.issue||'')).map(p=>[p.date,d.number,client(d.clientId).name,p.method,p.amount])))},
{name:'expenses.csv',data:toCsv(['date','vendor','category','client','amount','billable','notes'],
db.expenses.filter(e=>inR(e.date||'')).map(e=>[e.date,e.vendor,e.category,e.clientId?client(e.clientId).name:'',e.amount,e.billable?'yes':'no',e.notes||'']))},
{name:'mileage.csv',data:toCsv(['date','client','purpose','miles','rate','amount'],
db.mileage.filter(e=>inR(e.date||'')).map(e=>[e.date,e.clientId?client(e.clientId).name:'',e.purpose||'',e.miles,e.rate,r2(e.miles*e.rate)]))},
{name:'tax-summary.csv',data:toCsv(['rate','taxableBase','taxCollected'],
Object.values(taxByRate(db.docs,from,to)).map(v=>[v.rate,v.base,v.tax]))},
{name:'clients.csv',data:toCsv(['name','company','phone','email','address','tags','rating'],
db.clients.map(c=>[c.name,c.company||'',c.phone||'',c.email||'',c.address||'',c.tags||'',clampRating(c.rating)]))},
{name:'README.txt',data:'KTW Invoice accountant pack\nPeriod: '+(from||'all')+' to '+(to||'all')+'\nGenerated on device. Verify tax treatment with your CPA / Texas Comptroller.\n'}];
download('ktw-accountant-pack.zip',new Blob([makeZip(files)],{type:'application/zip'}))};
$('#demoBtn').onclick=()=>{let c=db.clients.find(x=>x.id==='demo1');
if(!c){c={id:'demo1',name:'Demo Client / Cliente ejemplo',phone:'9155550100',email:'',address:'El Paso, TX',tags:'New Client, demo',rating:5,company:'',idNumber:'',fax:'',notes:''};db.clients.push(c)}
if(!db.catalog.length)db.catalog.push(
{id:uid(),name:'Automation setup',desc:'Instalación de automatización',price:300,unit:'job',taxable:true,taxRate:null,cost:60,markup:0},
{id:uid(),name:'Wi-Fi check',desc:'Revisión de Wi-Fi',price:75,unit:'visit',taxable:true,taxRate:null,cost:0,markup:0},
{id:uid(),name:'Parts reimbursement',desc:'Reembolso de piezas',price:0,unit:'ea',taxable:false,taxRate:null});
db.docs.push({id:uid(),type:'invoice',number:nextNumber(db.docs,'invoice'),clientId:'demo1',status:'sent',
headline:'Demo job',issue:today(),due:addDays(today(),7),discount:0,tax:db.settings.tax,notes:'',payments:[],
items:[catalogLine(db.catalog[0]),{desc:'Parts / Piezas',qty:1,rate:40,taxable:false}]});
db.expenses.push({id:uid(),vendor:'Demo Supply',amount:40,date:today(),category:'Materials',clientId:'demo1',notes:'',photo:''});
save();toast(t().saved)};
$('#notifyBtn').onclick=async()=>{if(!('Notification'in window))return alert('Not supported');
const p=await Notification.requestPermission();if(p==='granted')checkNotify()};
function checkNotify(){if(!('Notification'in window)||Notification.permission!=='granted')return;
const n=db.docs.filter(d=>needsReminder(d,today())).length;
if(n)new Notification('KTW Invoice',{body:n+' reminder(s) / recordatorio(s)'})}
/* Recurring: generate due copies on open */
(function recurring(){let made=0;
db.docs.filter(d=>d.recurring&&d.nextRecurring&&d.nextRecurring<=today()).forEach(d=>{
const copy=structuredClone(d);copy.id=uid();copy.number=nextNumber(db.docs,copy.type);
copy.status='draft';copy.issue=d.nextRecurring;copy.due=addDays(d.nextRecurring,14);
copy.payments=[];delete copy.signature;
db.docs.push(copy);d.nextRecurring=nextRecurring(d.nextRecurring,d.recurring);made++});
db.docs.filter(d=>d.recurring&&!d.nextRecurring).forEach(d=>d.nextRecurring=nextRecurring(d.issue||today(),d.recurring));
if(made){localStorage.setItem('ktw-invoice-v1',JSON.stringify(db));
setTimeout(()=>toast('↻ '+made+' recurring / recurrente'),600)}})();
render();checkNotify();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
sigCtx=padSetup($('#sigPad'));
if(db.settings.signature){const img=new Image();img.onload=()=>sigCtx.drawImage(img,0,0);img.src=db.settings.signature}
/* PWA: install prompt + service worker (hosted version only; single file has no manifest) */
(function pwa(){
const btn=$('#installBtn');let deferred=null;
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const hosted=!!document.querySelector('link[rel="manifest"]');
if(btn&&hosted&&!standalone){
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  if(ios)btn.hidden=false; /* iOS has no prompt API: button shows Share instructions */
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;btn.hidden=false});
  btn.onclick=async()=>{if(deferred){deferred.prompt();
      const r=await deferred.userChoice;deferred=null;
      if(r.outcome==='accepted')btn.hidden=true;}
    else toast(t().installHelp)};
  addEventListener('appinstalled',()=>{btn.hidden=true;toast(t().installed)});}
const tab=new URLSearchParams(location.search).get('tab');
if(tab){const b=document.querySelector('#tabs [data-tab="'+tab+'"]');if(b)b.click()}
if(hosted&&'serviceWorker'in navigator&&location.protocol.startsWith('http'))
  navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
}
