export type Doc = {
  id: string;
  title: string;
  kind: string;
  date: string;
  excerpt: string;
  body: string;
};

/** Carpeta ficticia de un solo cliente: Estudio Norte, contable. */
export const DOCS: Doc[] = [
  {
    id: "c-014",
    title: "Honorarios — Taller Luma",
    kind: "Contrato",
    date: "12 mar 2026",
    excerpt: "Retainer que Norte le cobra a Luma, el día 5, con rescisión a 30 días.",
    body: "Estudio Norte le cobra a Taller Luma un retainer de $420.000 el día 5 de cada mes. Los trabajos fuera de alcance se facturan a 15 días. La rescisión pide aviso escrito con 30 días. El alcance son liquidación de sueldos (12 personas) y un balance trimestral, tope 40 horas por mes.",
  },
  {
    id: "f-088",
    title: "Factura 0088 — proveedor Atlas",
    kind: "Factura",
    date: "02 nov 2026",
    excerpt: "Hosting del estudio: $186.400, vence el 17 de noviembre. Sigue pendiente.",
    body: "Proveedor Atlas. Concepto: hosting y soporte del estudio. Importe $186.400. Vencimiento 17 de noviembre de 2026. Estado: pendiente. CUIT 30-71288441-9. La paga Estudio Norte, no el cliente.",
  },
  {
    id: "p-221",
    title: "Sueldos octubre — Taller Luma",
    kind: "Liquidación",
    date: "18 oct 2026",
    excerpt: "12 empleados. Cargas presentadas. Hay $48.000 para revisar antes de cerrar.",
    body: "Liquidación de octubre de Taller Luma: 12 empleados, cargas sociales presentadas el día 10. Queda una diferencia de $48.000 en horas extra de dos operarios, sin nota del cliente. No cerrar el balance hasta que Luma confirme esas horas.",
  },
  {
    id: "m-007",
    title: "Minuta interna — 28 de noviembre",
    kind: "Minuta",
    date: "28 nov 2026",
    excerpt: "Gabi revisa vencimientos los lunes. La carpeta tiene que estar al día.",
    body: "Reunión de Estudio Norte. Gabi revisa vencimientos todos los lunes a las 9. Prioridad de diciembre: dejar de buscar PDFs sueltos y tener esta carpeta al día. Nada se paga ni se manda al cliente sin que Gabi lo confirme.",
  },
];

type Hit = { answer: string; cites: string[] };

const RULES: { test: RegExp; hit: Hit }[] = [
  {
    test: /atlas|cuit|hosting|186|proveedor/i,
    hit: {
      answer:
        "Estudio Norte le debe a Atlas $186.400 por hosting y soporte. La factura 0088 está pendiente y vence el 17 de noviembre de 2026. CUIT 30-71288441-9. Es una deuda del estudio, no de Taller Luma.",
      cites: ["f-088"],
    },
  },
  {
    test: /debemos|deb[eé]s|adeuda|por pagar|cu[aá]nto se debe/i,
    hit: {
      answer:
        "Lo único pendiente de pago en la carpeta es la factura de Atlas: $186.400, vencimiento 17 de noviembre de 2026. El retainer de Taller Luma es al revés: lo cobra el estudio, el día 5.",
      cites: ["f-088", "c-014"],
    },
  },
  {
    test: /esta semana|qu[eé] vence|vencimientos|por vencer/i,
    hit: {
      answer:
        "Esta semana mira dos fechas. Atlas: $186.400, vence el 17 de noviembre y sigue pendiente. Taller Luma: el retainer de $420.000 se cobra el día 5. Gabi revisa esta lista los lunes a las 9.",
      cites: ["f-088", "c-014", "m-007"],
    },
  },
  {
    test: /sueldo|empleado|hora extra|48\.?000|liquidaci|cargas/i,
    hit: {
      answer:
        "En octubre Taller Luma tuvo 12 empleados y las cargas se presentaron el día 10. Hay $48.000 de horas extra sin nota del cliente: no cerrar el balance hasta que Luma las confirme.",
      cites: ["p-221"],
    },
  },
  {
    test: /retainer|honorario|d[ií]a 5|rescis|40 horas|balance|cobra/i,
    hit: {
      answer:
        "Norte le cobra a Taller Luma $420.000 el día 5. Lo que se sale del alcance se factura a 15 días. Para rescindir, aviso escrito con 30 días. El tope es 40 horas por mes: sueldos de 12 personas y un balance trimestral.",
      cites: ["c-014"],
    },
  },
  {
    test: /luma|taller/i,
    hit: {
      answer:
        "Taller Luma es el cliente del estudio. Paga $420.000 el día 5. En octubre se liquidaron 12 sueldos; quedan $48.000 de horas extra sin confirmar. La rescisión del contrato pide 30 días de aviso.",
      cites: ["c-014", "p-221"],
    },
  },
  {
    test: /gabi|lunes|minuta|prioridad|diciembre|confirme/i,
    hit: {
      answer:
        "La minuta del 28 de noviembre deja a Gabi a cargo de los vencimientos, los lunes a las 9. La prioridad de diciembre es tener la carpeta al día. Nada se paga ni se le envía al cliente sin que Gabi lo confirme.",
      cites: ["m-007"],
    },
  },
  {
    test: /resumen|qu[eé] hay|carpeta|documentos|todo/i,
    hit: {
      answer:
        "La carpeta de Estudio Norte tiene cuatro piezas: el contrato de honorarios de Taller Luma, la factura pendiente de Atlas, la liquidación de sueldos de octubre y la minuta del 28 de noviembre.",
      cites: ["c-014", "f-088", "p-221", "m-007"],
    },
  },
];

export function askDocs(question: string): Hit {
  const q = question.trim();
  if (!q) {
    return { answer: "Escribí una pregunta sobre la carpeta de Estudio Norte.", cites: [] };
  }
  let best: { score: number; hit: Hit } | null = null;
  for (const rule of RULES) {
    const match = q.match(rule.test);
    if (!match) continue;
    const score = match[0].length;
    if (!best || score > best.score) best = { score, hit: rule.hit };
  }
  if (best) return best.hit;
  return {
    answer:
      "En la carpeta de Estudio Norte no está ese dato. Preguntame cuánto se le debe a Atlas, qué vence, qué cobra el estudio por Luma, o qué tiene que mirar Gabi el lunes.",
    cites: [],
  };
}

export type Automation = {
  id: string;
  name: string;
  when: string;
  then: string;
  channel: "WhatsApp" | "Mail";
  to: string;
  subject?: string;
  body: string;
};

export const AUTOMATIONS: Automation[] = [
  {
    id: "a1",
    name: "Factura que entra",
    when: "Llega un PDF de proveedor",
    then: "Lee importe, vencimiento y CUIT. Avisa a Gabi.",
    channel: "WhatsApp",
    to: "Gabi",
    body: "Entró la factura 0088 de Atlas. $186.400, vence el 17 de noviembre, sigue pendiente. CUIT 30-71288441-9. No la pagué: espero tu ok.",
  },
  {
    id: "a2",
    name: "Vencimientos del lunes",
    when: "Lunes 9:00",
    then: "Arma la lista de la semana y se la manda a finanzas.",
    channel: "Mail",
    to: "finanzas@estudionorte.demo",
    subject: "Vence esta semana — Estudio Norte",
    body: "1) Atlas, $186.400, el 17 de noviembre, pendiente.\n2) Taller Luma nos paga el retainer de $420.000 el día 5.\nNada salió solo. Gabi confirma antes de pagar o de cobrar.",
  },
  {
    id: "a3",
    name: "Borrador al cliente",
    when: "Alguien pide el estado de Luma",
    then: "Deja un mail listo, sin enviarlo.",
    channel: "Mail",
    to: "Taller Luma",
    subject: "Octubre: sueldos y una diferencia",
    body: "Liquidamos 12 sueldos y presentamos las cargas el día 10. Hay $48.000 de horas extra sin nota de ustedes. Cuando la confirmen, cerramos. El retainer de $420.000 sigue el día 5.",
  },
];

export const PLANS = [
  {
    name: "Starter",
    price: "USD 49",
    note: "/ mes",
    points: ["1 usuario", "500 documentos", "Chat web", "3 automatizaciones"],
  },
  {
    name: "Pro",
    price: "USD 99",
    note: "/ mes",
    points: ["5 usuarios", "5.000 documentos", "WhatsApp Business", "15 automatizaciones"],
    featured: true,
  },
  {
    name: "Premium",
    price: "USD 199",
    note: "/ mes",
    points: ["Equipo amplio", "Integraciones a medida", "Soporte prioritario", "Marca blanca opcional"],
  },
];

/** Reemplazá el número: https://wa.me/549XXXXXXXXXX?text=... */
export function planWhatsApp(name: string): string {
  const text = `Hola, vi SIF Docs. Quiero el plan ${name}. ¿Cuál es el paso siguiente?`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
