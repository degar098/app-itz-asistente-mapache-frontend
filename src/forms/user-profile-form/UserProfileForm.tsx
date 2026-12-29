"use client"
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CardHeader, CardTitle, Card, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { type BackEndUser } from '@/api/types';
import { useEffect } from 'react';

const formSchema=z.object({
    email: z.string().optional(),
    name: z.string("El nombre debe ser requerido")
    .min(3,'El nombre debe tener al menos 3 caracteres'),
    controlnum: z.string('El numero de control es requerido')
    .regex(/^\d{8}$/,"El numero de control debe tener 8 digitos")
});

export type UserFormData = z.infer<typeof formSchema>;

type Props= {
    onSave: (userProfileData: UserFormData)=>void;
    getUser: BackEndUser;
    title?:string;
    buttonText?:string
}

export default function UserProfileForm(
    {
        onSave, 
        getUser,
        title="Perfil",
        buttonText="Guardar cambios"
    }:Props) {
    const form = useForm<UserFormData>({
        defaultValues:{
            email: '',
            name: '',
            controlnum: ''
        },
        resolver: zodResolver(formSchema),
        mode: 'onSubmit'
    })

        function onSumit(data:UserFormData){
        onSave(data);
    };
    useEffect(()=>{
        form.reset(getUser);
    }, [getUser, form])

    
  return (
    <Card>
        <form id="user-profile-form"
        onSubmit={form.handleSubmit(onSumit)}
            className='space-y-4'
        >
            <CardHeader>
                <CardTitle>
                   {title}
                </CardTitle>
                <CardDescription>
                    Consulta y cambia la información de tu perfil aquí
                </CardDescription>
            </CardHeader>
                <CardContent>              
                    <FieldGroup>
                            <Controller name="email"
                                        control={form.control}
                                        render={({field, fieldState})=>(
                                            <Field data-invalid={fieldState.invalid}
                                                    className='mt-4'
                                                >
                                                <FieldLabel htmlFor="email">Correo</FieldLabel>
                                                <Input {...field}
                                                        aria-invalid={fieldState.invalid}
                                                        id="email"
                                                        readOnly
                                                        
                                                        
                                                        />
                                                { fieldState.invalid && (
                                                <FieldError errors={[fieldState.error]}
                                                />
                                            )}
                                            </Field>
                                        )}
                            />
                    </FieldGroup>
                    <FieldGroup>
                            <Controller name="name"
                                        control={form.control}
                                        render={({field, fieldState})=>(
                                            <Field data-invalid={fieldState.invalid}
                                                    className='mt-4'
                                                >
                                                <FieldLabel htmlFor="name">Nombre</FieldLabel>
                                                <Input {...field}
                                                        aria-invalid={fieldState.invalid}
                                                        id="name"
                                                        placeholder='Teclea tu nombre'
                                                        
                                                        />
                                                { fieldState.invalid && (
                                                <FieldError errors={[fieldState.error]}
                                                />
                                            )}
                                            </Field>
                                        )}
                            />
                    </FieldGroup>
                     <FieldGroup>
                            <Controller name="controlnum"
                                        control={form.control}
                                        render={({field, fieldState})=>(
                                            <Field data-invalid={fieldState.invalid}
                                                    className='mt-4'
                                                >
                                                <FieldLabel htmlFor="controlnum">Número de control</FieldLabel>
                                                <Input {...field}
                                                        aria-invalid={fieldState.invalid}
                                                        id="controlnum"
                                                        placeholder='Teclea tu numero de control'
                                                        
                                                        />
                                                { fieldState.invalid && (
                                                <FieldError errors={[fieldState.error]}
                                                />
                                            )}
                                            </Field>
                                        )}
                            />
                    </FieldGroup>
                    <CardFooter className='mt-4 px-0'>
                        <Field orientation="horizontal">
                            <Button type="submit"
                                    form="user-profile-form"
                                    >
                                {buttonText}
                            </Button>
                        </Field>
                    </CardFooter>
                </CardContent>
        </form>
    </Card>
  )
}
