import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const formSchema = z.object({
    titulo: z.string().min(1, 'El título es requerido'),
    imageFile: z.instanceof(File).optional()
});

export type TareaFormData = z.infer<typeof formSchema>;

type Props = {
    onSave: (data: TareaFormData) => void;
    isLoading?: boolean;
};

export default function TareaForm({ onSave, isLoading = false }: Props) {
    const form = useForm<TareaFormData>({
        defaultValues: { titulo: '', imageFile: undefined },
        resolver: zodResolver(formSchema),
        mode: 'onSubmit'
    });

    function onSubmit(data: TareaFormData) {
        onSave(data);
        form.reset();
    }

    return (
        <Card>
            <form id="tarea-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 bg-gray-50 rounded-lg">
                <CardHeader>
                    <CardTitle>Nueva tarea</CardTitle>
                </CardHeader>
                <CardContent>
                    <FieldGroup>
                        <Controller
                            name="titulo"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="mt-4">
                                    <FieldLabel>Título</FieldLabel>
                                    <Input
                                        {...field}
                                        aria-invalid={fieldState.invalid}
                                        id="titulo"
                                        placeholder="¿Qué tienes que hacer?"
                                        className="bg-white"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="imageFile"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid} className="mt-4">
                                    <FieldLabel>Imagen de la tarea</FieldLabel>
                                        <Input
                                            id="imageFile"
                                            type="file"
                                            accept="image/*"
                                            ref={field.ref}
                                            className="bg-white"
                                            onChange={(event) =>
                                                field.onChange(
                                                    event.target.files ? event.target.files[0] : undefined
                                                )
                                            }
                                        />
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                </Field>
                                )}
                        />
                    </FieldGroup>
                </CardContent>
                <CardFooter className="mt-4">
                    <Field orientation="horizontal">
                        <Button
                            type="submit"
                            form="tarea-form"
                            disabled={isLoading}
                            className="bg-blue-500 text-white"
                        >
                            {isLoading ? 'Guardando...' : 'Agregar tarea'}
                        </Button>
                    </Field>
                </CardFooter>
            </form>
        </Card>
    );
}
