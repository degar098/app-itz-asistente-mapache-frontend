import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useCrearCategoria, useEliminarCategoria } from '@/api/CategoriaApi';
import type { Categoria } from '@/api/types';
import { useIdioma } from '@/i18n/IdiomaContext';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Input } from './ui/input';

// Mismo orden que t.categorias.colores
const COLORES = ['#3b82f6', '#3f9d5a', '#d9822b', '#d6457f', '#8b5cf6', '#6b7288'];

type Props = {
    categorias: Categoria[];
    filtro: string | null;
    onFiltrar: (id: string | null) => void;
};

export default function Categorias({ categorias, filtro, onFiltrar }: Props) {
    const { t: textos } = useIdioma();
    const t = textos.categorias;
    const [creando, setCreando] = useState(false);
    const [nombre, setNombre] = useState('');
    const [color, setColor] = useState(COLORES[0]);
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
                    {t.todas}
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
                    <Plus /> {t.nueva}
                </Button>
                {elegida && (
                    <Button
                        size="sm"
                        variant="ghost"
                        className="ml-auto text-destructive"
                        onClick={() => {
                            if (!confirm(t.confirmar(elegida.nombre))) return;
                            eliminar(elegida._id);
                            onFiltrar(null);
                        }}
                    >
                        <Trash2 /> {t.eliminar}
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
                        aria-label={t.nombre}
                        placeholder={t.nombre}
                        className="w-44 bg-card"
                    />
                    <div className="flex gap-1.5" role="radiogroup" aria-label={t.color}>
                        {COLORES.map((valor, i) => (
                            <button
                                key={valor}
                                type="button"
                                role="radio"
                                aria-checked={color === valor}
                                aria-label={t.colores[i]}
                                title={t.colores[i]}
                                onClick={() => setColor(valor)}
                                className={cn(
                                    'size-7 rounded-sm ring-offset-2 ring-offset-muted',
                                    color === valor && 'ring-2 ring-foreground'
                                )}
                                style={{ background: valor }}
                            />
                        ))}
                    </div>
                    <Button type="submit" disabled={isPending || !nombre.trim()}>{t.crear}</Button>
                </form>
            )}
        </div>
    );
}
