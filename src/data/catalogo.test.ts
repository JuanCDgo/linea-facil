import { describe, expect, it } from 'vitest';
import {
  APPS_LINEA_FACIL,
  PACKS_NEGOCIOS,
  construirUrlWhatsapp,
  mensajeWhatsappGeneral,
} from './catalogo';

describe('catalogo Línea Fácil', () => {
  it('tiene links HTTPS válidos y mensajes WhatsApp sin emojis', () => {
    expect(APPS_LINEA_FACIL.length).toBeGreaterThanOrEqual(2);
    expect(PACKS_NEGOCIOS.length).toBeGreaterThanOrEqual(1);

    for (const app of APPS_LINEA_FACIL) {
      expect(app.urlDemo.startsWith('https://')).toBe(true);
      expect(/\p{Extended_Pictographic}/u.test(app.mensajeConsulta)).toBe(false);
    }

    for (const pack of PACKS_NEGOCIOS) {
      expect(/\p{Extended_Pictographic}/u.test(pack.mensajeConsulta)).toBe(false);
    }

    expect(/\p{Extended_Pictographic}/u.test(mensajeWhatsappGeneral())).toBe(false);
  });

  it('construye URL de WhatsApp con o sin número configurado', () => {
    expect(construirUrlWhatsapp('Hola', '')).toBe('https://wa.me/?text=Hola');
    expect(construirUrlWhatsapp('Hola', '+54 9 11 2233-4455')).toBe(
      'https://wa.me/5491122334455?text=Hola'
    );
  });
});
