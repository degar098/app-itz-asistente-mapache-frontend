import { useState } from 'react';
import { useForm, Controller, useWatch } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { ImagePlus } from 'lucide-react';
import type { Categoria } from '@/api/types';
import SelectNativo from '@/components/SelectNativo';
import { FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button, buttonVariants } from '@/components/ui/button';
import { useIdioma } from '@/i18n/IdiomaContext';
import { cn } from '@/lib/utils';

// Los mensajes son llaves de i18n; así el error también cambia si cambian de idioma
const formSchema = z.object({
    titulo: z.string().trim().min(1, 'faltaTitulo'),
    categorias_id: z.string().optional(),
    imageFile: z.instanceof(File)
        .refine((f) => f.size <= 5 * 1024 * 1024, 'imagenGrande')
        .optional()
});

export type TareaFormData = z.infer<typeof formSchema>;

type Props = {
    categorias: Categoria[];
    onSave: (data: TareaFormData, alGuardar: () => void) => void;
    isLoading?: boolean;
};

export default function TareaForm({ categorias, onSave, isLoading = false }: Props) {
    // Un input de archivo no se puede vaciar con value, así que se monta uno nuevo
    const [claveArchivo, setClaveArchivo] = useState(0);
    const { t } = useIdioma();
    const mensaje = (error?: { message?: string }) => [
        { message: t.tareas[error?.message as 'faltaTitulo' | 'imagenGrande'] }
    ];
    const form = useForm<TareaFormData>({
        defaultValues: { titulo: '', categorias_id: '', imageFile: undefined },
        resolver: zodResolver(formSchema),
        mode: 'onSubmit'
    });
    const imagen = useWatch({ control: form.control, name: 'imageFile' });

    function onSubmit(data: TareaFormData) {
        // Se limpia hasta que guarda; si falla la red no se pierde lo escrito
        onSave(data, () => {
            form.reset({ titulo: '', categorias_id: data.categorias_id, imageFile: undefined });
            setClaveArchivo((n) => n + 1);
        });
    }

    return (
        <form onSubmit={form.handleSubmit(onSubmit)} className="rounded-lg bg-card p-4 ring-1 ring-border">
            <Controller
                name="titulo"
                control={form.control}
                render={({ field, fieldState }) => (
                    <div>
                        <label htmlFor="titulo" className="text-sm font-medium">{t.tareas.nueva}</label>
                        <Input
                            {...field}
                            id="titulo"
                            autoComplete="off"
                            aria-invalid={fieldState.invalid}
                            placeholder={t.tareas.queHacer}
                            className="mt-1.5 h-10"
                        />
                        {fieldState.invalid && <FieldError className="mt-1.5" errors={mensaje(fieldState.error)} />}
                    </div>
                )}
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
                <Controller
                    name="categorias_id"
                    control={form.control}
                    render={({ field }) => (
                        <SelectNativo {...field} aria-label={t.categorias.categoria}>
                            <option value="">{t.categorias.ninguna}</option>
                            {categorias.map((c) => (
                                <option key={c._id} value={c._id}>{c.nombre}</option>
                            ))}
                        </SelectNativo>
                    )}
                />
                <Controller
                    name="imageFile"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <>
                            <input
                                key={claveArchivo}
                                id="imageFile"
                                type="file"
                                accept="image/*"
                                className="peer sr-only"
                                onChange={(e) => field.onChange(e.target.files?.[0])}
                            />
                            <label
                                htmlFor="imageFile"
                                className={cn(buttonVariants({ variant: 'ghost' }), 'cursor-pointer peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50')}
                            >
                                <ImagePlus />
                                <span className="max-w-40 truncate">{imagen?.name ?? t.tareas.agregarImagen}</span>
                            </label>
                            {fieldState.invalid && <FieldError errors={mensaje(fieldState.error)} />}
                        </>
                    )}
                />
                <Button type="submit" disabled={isLoading} className="ml-auto px-4">
                    {isLoading ? t.tareas.guardando : t.tareas.agregar}
                </Button>
            </div>
        </form>
    );
}
