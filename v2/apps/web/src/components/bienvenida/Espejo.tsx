import { useEffect, useRef, useState } from 'react';

type Estado = 'apagado' | 'pidiendo' | 'encendido' | 'negado' | 'sin-camara';

// Fuera de un contexto seguro (http sin localhost) `mediaDevices` no existe,
// aunque el tipo de la DOM diga lo contrario.
const camaraDisponible = () =>
  typeof navigator !== 'undefined' &&
  'mediaDevices' in navigator &&
  typeof navigator.mediaDevices.getUserMedia === 'function';

/**
 * El espejo de la bienvenida (ADR 0014): en lugar del retrato, quien entra se
 * mira a sí mismo mientras lee la cita. La cámara se abre solo si la persona
 * lo pide; la imagen se queda en su pantalla, no se graba ni se envía, y la
 * pista se corta al apagar el espejo o cerrar la bienvenida.
 */
export function Espejo() {
  const [estado, setEstado] = useState<Estado>(() =>
    camaraDisponible() ? 'apagado' : 'sin-camara',
  );
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const vivo = useRef(true);

  const cortar = () => {
    stream.current?.getTracks().forEach((track) => {
      track.stop();
    });
    stream.current = null;
    if (video.current) video.current.srcObject = null;
  };

  useEffect(() => {
    vivo.current = true;
    return () => {
      vivo.current = false;
      cortar();
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (estado !== 'encendido' || !element || !stream.current) return;
    element.srcObject = stream.current;
    void element.play().catch(() => undefined);
  }, [estado]);

  const encender = async () => {
    if (!camaraDisponible()) {
      setEstado('sin-camara');
      return;
    }
    setEstado('pidiendo');
    try {
      const pista = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 1280 } },
        audio: false,
      });
      if (!vivo.current) {
        pista.getTracks().forEach((track) => {
          track.stop();
        });
        return;
      }
      stream.current = pista;
      setEstado('encendido');
    } catch {
      if (vivo.current) setEstado('negado');
    }
  };

  const apagar = () => {
    cortar();
    setEstado('apagado');
  };

  return (
    <div className="pt-figure pt-espejo" data-espejo={estado}>
      {estado === 'encendido' ? (
        <video
          ref={video}
          className="pt-espejo-video"
          autoPlay
          muted
          playsInline
          aria-label="Tu reflejo, en gris."
        />
      ) : (
        <div className="pt-espejo-puerta">
          <p className="pt-espejo-kicker">EL ESPEJO</p>
          <p className="pt-espejo-pregunta">¿Y si el hombre gris fueras vos?</p>
          {estado === 'sin-camara' ? (
            <p className="pt-espejo-nota">
              Este navegador no abre la cámara. Leé la frase igual: también habla de vos.
            </p>
          ) : (
            <>
              <button
                type="button"
                className="pt-espejo-boton"
                onClick={() => void encender()}
                disabled={estado === 'pidiendo'}
                aria-busy={estado === 'pidiendo'}
              >
                {estado === 'pidiendo' ? 'Abriendo la cámara…' : 'Mirate al espejo'}
              </button>
              <p className="pt-espejo-nota" role={estado === 'negado' ? 'status' : undefined}>
                {estado === 'negado'
                  ? 'No pudimos abrir la cámara. Si querés, dale permiso y probá de nuevo; si no, leé la frase igual.'
                  : 'Se abre tu cámara. La imagen se queda en tu pantalla: no se graba ni se envía.'}
              </p>
            </>
          )}
        </div>
      )}
      {estado === 'encendido' ? (
        <p className="pt-image-hint pt-espejo-barra">
          <span>Ese sos vos. Ahora leé la frase.</span>
          <button type="button" onClick={apagar}>
            Apagar el espejo
          </button>
        </p>
      ) : null}
    </div>
  );
}
