export type CategoriaFiltro = 'todas' | 'linea-facil' | 'pack-negocios';

export interface AppCatalogo {
  id: string;
  nombre: string;
  subtitulo: string;
  badge: string;
  badgeTipo: 'coral' | 'cobalto';
  destacada?: boolean;
  descripcion: string;
  beneficios: string[];
  urlDemo: string;
  urlCatalogoPublico?: string;
  mensajeConsulta: string;
}

export interface PackCatalogo {
  id: string;
  nombre: string;
  badge: string;
  etiquetaCantidad: string;
  descripcion: string;
  modulos: Array<{ codigo: string; titulo: string }>;
  mensajeConsulta: string;
}

/**
 * Reemplazá este valor por tu número real en formato internacional (ej: '5491112345678')
 * cuando quieras que todos los botones de WhatsApp abran directo a tu chat.
 * Mientras quede vacío o como placeholder, abre WhatsApp listo para elegir contacto.
 */
export const WHATSAPP_CONTACTO = '';

export const APPS_LINEA_FACIL: AppCatalogo[] = [
  {
    id: 'tienda-facil',
    nombre: 'TiendaFácil',
    subtitulo: 'CATÁLOGO PÚBLICO + VENTAS + STOCK + CAJA',
    badge: 'DESTACADA',
    badgeTipo: 'coral',
    destacada: true,
    descripcion:
      'Tu tienda completa en el celular: vidriera online para clientes, punto de venta, stock con vencimientos, pedidos con seña y caja diaria.',
    beneficios: [
      'Catálogo público con pedidos por WhatsApp',
      'POS rápido, stock y alertas de vencimiento',
      'Pedidos con seña, caja diaria y respaldo JSON',
    ],
    urlDemo: 'https://juancdgo.github.io/tienda-facil/',
    urlCatalogoPublico: 'https://juancdgo.github.io/tienda-facil/?catalogo=publico',
    mensajeConsulta: 'Hola! Quiero consultar por TiendaFacil para mi negocio.',
  },
  {
    id: 'kiosco-facil',
    nombre: 'KioscoFácil',
    subtitulo: 'CONTROL DE PUNTO DE VENTA',
    badge: 'PRUEBA 15 DÍAS',
    badgeTipo: 'coral',
    descripcion: 'Caja diaria, control de stock y escáner de código de barras en tu celular.',
    beneficios: [
      'Escáner con cámara',
      'Cobro QR por Alias',
      'Cierre de caja por WhatsApp',
    ],
    urlDemo: 'https://juancdgo.github.io/kiosco-facil/',
    mensajeConsulta: 'Hola! Quiero consultar por KioscoFacil para mi negocio.',
  },
  {
    id: 'vence-facil',
    nombre: 'VenceFácil',
    subtitulo: 'GESTIÓN DE GÓNDOLA Y LOTES',
    badge: 'DISPONIBLE',
    badgeTipo: 'cobalto',
    descripcion: 'Control de vencimientos y alertas para no perder mercadería en góndola.',
    beneficios: [
      'Alertas por vencer',
      'Placas de oferta 9:16',
      'Respaldo JSON en Drive',
    ],
    urlDemo: 'https://juancdgo.github.io/vence-facil/',
    mensajeConsulta: 'Hola! Quiero consultar por VenceFacil para mi negocio.',
  },
  {
    id: 'placa-facil',
    nombre: 'PlacaFácil',
    subtitulo: 'CARTELES Y OFERTAS SIN MARCA DE AGUA',
    badge: 'PRUEBA 15 DÍAS',
    badgeTipo: 'coral',
    descripcion: 'Placas de ofertas, listas de precios, carteles de góndola A4 y QR de cobro offline.',
    beneficios: [
      'Story 9:16, Post 4:5 y PDF A4',
      'Carteles de góndola recortables',
      'QR Alias offline y WhatsApp limpio',
    ],
    urlDemo: 'https://juancdgo.github.io/placa-facil/',
    mensajeConsulta: 'Hola! Quiero consultar por PlacaFacil para mi negocio.',
  },
];

export const PACKS_NEGOCIOS: PackCatalogo[] = [
  {
    id: 'pack-kiosco-completo',
    nombre: 'Pack Kiosco Completo',
    badge: 'COMBO SUGERIDO',
    etiquetaCantidad: '2 EN 1',
    descripcion:
      'KioscoFácil + VenceFácil en un solo combo para ordenar caja, stock y vencimientos.',
    modulos: [
      { codigo: 'MÓDULO 01', titulo: 'Caja y Stock' },
      { codigo: 'MÓDULO 02', titulo: 'Vencimientos' },
    ],
    mensajeConsulta:
      'Hola! Quiero consultar por el Pack Kiosco Completo (KioscoFacil + VenceFacil).',
  },
];

export function construirUrlWhatsapp(mensaje: string, telefonoRaw: string = WHATSAPP_CONTACTO): string {
  const telefono = telefonoRaw.replace(/\D/g, '');
  const base = telefono.length >= 10 ? `https://wa.me/${telefono}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(mensaje)}`;
}

export function mensajeWhatsappGeneral(): string {
  return 'Hola! Vi el portal de Linea Facil y quiero consultar por las apps para mi comercio.';
}
