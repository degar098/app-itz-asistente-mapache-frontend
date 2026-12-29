import Pomodoro from '../assets/pomodoro.png';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12">
        <div className="bg-white rounded-lg shadow-md py-8
                        flex flex-col gap-5 text-center
                        -mt-16">
            <h1 className="text-5xl font-bold tracking-tight
                            text-blue-600">
                Organiza tus tareas y estudios
            </h1>
            <span className="text-1">
                ¡Nunca es tarde para aprender!
            </span>
            <div className='grid md:grid-cols-2 gap-5'>
                <img src={Pomodoro}/>
                <div className='flex flex-col items bg-center
                                justify-center gap-4 text center'>
                    <span className='font-bold text-3xl tracking-tighter'>
                        El sistema pomodoro es de las mejores opciones para organizarte con
                        25 min de estudio - 5 min de descanso
                    </span>
                </div>
            </div>
        </div>
    </div>
  )
}
