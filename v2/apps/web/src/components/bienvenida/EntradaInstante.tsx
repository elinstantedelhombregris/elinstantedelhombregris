import { lazy, Suspense, useState } from 'react';

const Bienvenida = lazy(async () => {
  const module = await import('./BienvenidaInstante');
  return { default: module.BienvenidaInstante };
});

export function EntradaInstante() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className="font-space text-violeta inline-flex min-h-11 items-center text-sm underline underline-offset-4"
        onClick={() => {
          setOpen(true);
        }}
      >
        Abrir el espejo
      </button>
      {open && (
        <Suspense fallback={<span role="status">Abriendo…</span>}>
          <Bienvenida
            onClose={() => {
              setOpen(false);
            }}
          />
        </Suspense>
      )}
    </>
  );
}
