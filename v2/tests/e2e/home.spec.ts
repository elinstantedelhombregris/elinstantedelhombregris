import { expect, test } from '@playwright/test';

test.describe('public home', () => {
  test('renders the ¡BASTA! hero', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    // El título es el de la landing «Papel y Tinta» (apps/web/index.html).
    await expect(page).toHaveTitle(/¡BASTA!/i);
    // El h1 es la idea de la landing: la ciudadanía diseña, el Estado administra,
    // la política ejecuta. «¡BASTA!» es el rótulo gigante de arriba, no el h1.
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Qué queremos cuidar/i);
    // La pregunta y su campo viven en la portada: se escribe acá y «Escribir una idea» abre
    // Imaginar. Al lado, la explicación del ejercicio.
    const campo = page
      .getByRole('main')
      .getByRole('textbox', { name: 'En tu Argentina ideal, ¿qué sería posible en tu vida?' });
    await expect(campo).toBeVisible();
    await expect(
      page.getByRole('main').getByRole('button', { name: 'Escribir una idea', exact: true }),
    ).toBeVisible();
    await expect(
      page
        .getByRole('main')
        .getByRole('link', { name: /Cómo funciona/i })
        .first(),
    ).toBeVisible();
  });

  test('en el teléfono la pregunta y el campo están en la primera pantalla, y «Escribir una idea» abre Imaginar', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    const campo = page
      .getByRole('main')
      .getByRole('textbox', { name: 'En tu Argentina ideal, ¿qué sería posible en tu vida?' });
    await expect(campo).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
    await page
      .getByRole('main')
      .getByRole('button', { name: 'Escribir una idea', exact: true })
      .click();
    await expect(page.getByText('Escribí aunque sea una frase para seguir.')).toBeVisible();
    await campo.fill('Que el tren vuelva a parar en mi pueblo.');
    await page
      .getByRole('main')
      .getByRole('button', { name: 'Escribir una idea', exact: true })
      .click();
    await expect(page).toHaveURL(/\/mi-argentina-ideal\/imaginar$/);
  });

  test('la bienvenida enlaza una cita real y Escape deja la portada disponible', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Abrir el espejo' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('.pt-edition')).toHaveText(/\d{2} \/ 50/);
    const espejo = await dialog.locator('.pt-espejo').boundingBox();
    const message = await dialog.locator('.pt-message').boundingBox();
    expect(espejo).not.toBeNull();
    expect(message).not.toBeNull();
    if (!espejo || !message) throw new Error('La bienvenida no mostró el espejo y la cita.');
    expect(espejo.x + espejo.width).toBeLessThanOrEqual(message.x + 1);
    await expect(dialog.getByRole('img')).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: 'Mirate al espejo' })).toBeVisible();
    await expect(dialog.locator('blockquote')).toHaveCSS('font-family', /Anton/);
    await expect(dialog.getByRole('link', { name: /Leer el texto/i })).toHaveAttribute(
      'href',
      /^\/(manifiesto$|bitacora\/|ensayos\/)/,
    );
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Qué queremos cuidar/i);
    await page
      .getByRole('main')
      .getByRole('link', { name: /Cómo funciona/i })
      .click();
    await expect(page).toHaveURL(/\/la-idea$/);
    await page.getByRole('link', { name: '¡BASTA! — inicio', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Qué queremos cuidar/i);
    await expect(dialog).toHaveCount(0);
  });

  test('shows 404 page for unknown routes', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');
    await expect(page.getByText(/No encontramos esa página/i)).toBeVisible();
  });

  test('la bienvenida recuerda el ciclo al recargar, pedir otra cita y abrir pestañas', async ({
    page,
    context,
  }) => {
    // Seis cargas de la portada y tres pestañas abiertas a la vez: contra el servidor de
    // desarrollo, la última recarga tarda unos 4 s en mostrar la bienvenida (medido el 11/11/2026),
    // pegada al límite de 5 s que trae `expect`. El ciclo estaba bien; lo que fallaba era el plazo
    // (D-181).
    test.slow();
    const vistas = new Set<string>();
    const recordar = async (pagina: typeof page) => {
      const dialog = pagina.getByRole('dialog');
      if (!(await dialog.isVisible()))
        await pagina.getByRole('button', { name: 'Abrir el espejo' }).click();
      await expect(dialog).toBeVisible({ timeout: 20_000 });
      const id = await dialog.getAttribute('data-instante');
      expect(id).toMatch(/^\d{2}$/);
      if (!id) throw new Error('No se seleccionó un instante.');
      expect(vistas.has(id)).toBe(false);
      vistas.add(id);
      return id;
    };
    await page.goto('/');
    const primera = await recordar(page);
    await page.getByRole('button', { name: /Otro instante/ }).click();
    await expect(page.getByRole('dialog')).not.toHaveAttribute('data-instante', primera);
    await recordar(page);
    await page.reload();
    await recordar(page);

    const segunda = await context.newPage();
    const tercera = await context.newPage();
    try {
      await Promise.all([segunda.goto('/'), tercera.goto('/')]);
      await recordar(segunda);
      await recordar(tercera);
      await page.reload();
      await recordar(page);
      expect(vistas.size).toBe(6);
    } finally {
      await segunda.close();
      await tercera.close();
    }
  });
});
