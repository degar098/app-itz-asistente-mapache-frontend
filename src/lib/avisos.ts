let audio: AudioContext | null = null;

// El navegador solo permite sonido después de un clic, por eso se prepara al iniciar
export function prepararSonido() {
    audio ??= new AudioContext();
    void audio.resume();
}

// Tres notas cortas con onda cuadrada, como las de una consola antigua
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
        // Chrome en Android no permite crear notificaciones así; queda el sonido
    }
}
