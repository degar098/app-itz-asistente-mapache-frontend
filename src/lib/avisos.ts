let audio: AudioContext | null = null;

// Hay que llamarla desde un clic (Iniciar o Continuar). Si el AudioContext se crea hasta que
// termina el tiempo, el navegador lo deja suspendido y no suena nada.
export function prepararSonido() {
    audio ??= new AudioContext();
    void audio.resume();
}

// Do, mi, sol en onda cuadrada, para que suene a consola vieja
export function sonar() {
    if (!audio || audio.state !== 'running') return;
    [523, 659, 784].forEach((frecuencia, i) => {
        const inicio = audio!.currentTime + i * 0.16;
        const oscilador = audio!.createOscillator();
        const volumen = audio!.createGain();
        oscilador.type = 'square';
        oscilador.frequency.value = frecuencia;
        volumen.gain.setValueAtTime(0.08, inicio);
        volumen.gain.exponentialRampToValueAtTime(0.001, inicio + 0.3);
        oscilador.connect(volumen).connect(audio!.destination);
        oscilador.start(inicio);
        oscilador.stop(inicio + 0.3);
    });
}

export const permisoNotificaciones = () =>
    'Notification' in window ? Notification.permission : 'denied';

export function notificar(titulo: string, texto: string) {
    if (permisoNotificaciones() !== 'granted') return;
    try {
        new Notification(titulo, { body: texto, icon: '/favicon.svg', tag: 'pomodoro' });
    } catch {
        // Chrome en Android truena con new Notification(), pide un service worker
    }
}
