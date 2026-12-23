/** Eine Anfrage ohne lesbares Formular gilt als leeres Formular: Dann fehlen alle Pflichtangaben. */
export async function leseFormular(anfrage: Request) {
  const formular = await anfrage.formData().catch(() => new FormData());
  return Object.fromEntries(formular);
}
