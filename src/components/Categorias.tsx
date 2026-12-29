import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useCrearCategoria, useEliminarCategoria } from '@/api/CategoriaApi';
import type { Categoria } from '@/api/types';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Input } from './ui/input';

const COLORES = [
    { valor: '#3b82f6', nombre: 'Azul' },
    { valor: '#3f9d5a', nombre: 'Verde' },
    { valor: '#d9822b', nombre: 'Naranja' },
    { valor: '#d6457f', nombre: 'Rosa' },
    { valor: '#8b5cf6', nombre: 'Morado' },
    { valor: '#6b7288', nombre: 'Gris' }
];

type Props = {
    categorias: Categoria[];
    filtro: string | null;
    onFiltrar: (id: string | null) => void;
};

// Filtro por categoría, con formulario para crear y eliminar
export default function Categorias({ categorias, filtro, onFiltrar }: Props) {
    const [creando, setCreando] = useState(false);
    const [nombre, setNombre] = useState('');
    const [color, setColor] = useState(COLORES[0].valor);
    const { mutate: crear, isPending } = useCrearCategoria();
    const { mutate: eliminar } = useEliminarCategoria();
    const elegida = categorias.find((c) => c._id === filtro);

    function handleCrear(e: React.FormEvent) {
        e.preventDefault();
        if (!nombre.trim()) return;
        crear(
            { nombre: nombre.trim(), color },
            {
                onSuccess: () => {
                    setNombre('');
                    setCreando(false);
                }
            }
        );
    }

    return (
        <div>
            <div className="flex flex-wrap items-center gap-1.5">
                <Button
                    size="sm"
                    variant={filtro === null ? 'secondary' : 'ghost'}
                    aria-pressed={filtro === null}
                    onClick={() => onFiltrar(null)}
                >
                    Todas
                </Button>
                {categorias.map((c) => (
                    <Button
                        key={c._id}
                        size="sm"
                        variant={filtro === c._id ? 'secondary' : 'ghost'}
                        aria-pressed={filtro === c._id}
                        onClick={() => onFiltrar(c._id)}
                    >
                        <span className="size-2.5 rounded-[2px]" style={{ background: c.color }} />
                        {c.nombre}
                    </Button>
                ))}
                <Button size="sm" variant="ghost" aria-expanded={creando} onClick={() => setCreando(!creando)}>
                    <Plus /> Nueva categoría
                </Button>
                {elegida && (
                    <Button
                        size="sm"
                        variant="ghost"
                        className="ml-auto text-destructive"
                        onClick={() => {
                            if (!confirm(`¿Eliminar la categoría "${elegida.nombre}"? Sus tareas se conservan.`)) return;
                            eliminar(elegida._id);
                            onFiltrar(null);
                        }}
                    >
                        <Trash2 /> Eliminar categoría
                    </Button>
                )}
            </div>

            {creando && (
                <form onSubmit={handleCrear} className="mt-2 flex flex-wrap items-center gap-3 rounded-lg bg-muted p-3">
                    <Input
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        maxLength={30}
                        autoFocus
                        aria-label="Nombre de la categoría"
                        placeholder="Nombre"
                        className="w-44 bg-card"
                    />
                    <div className="flex gap-1.5" role="radiogroup" aria-label="Color">
                        {COLORES.map((c) => (
                            <button
                                key={c.valor}
                                type="button"
                                role="radio"
                                aria-checked={color === c.valor}
                                aria-label={c.nombre}
                                title={c.nombre}
                                onClick={() => setColor(c.valor)}
                                className={cn(
                                    'size-7 rounded-sm ring-offset-2 ring-offset-muted',
                                    color === c.valor && 'ring-2 ring-foreground'
                                )}
                                style={{ background: c.valor }}
                            />
                        ))}
                    </div>
                    <Button type="submit" disabled={isPending || !nombre.trim()}>Crear categoría</Button>
                </form>
            )}
        </div>
    );
}
