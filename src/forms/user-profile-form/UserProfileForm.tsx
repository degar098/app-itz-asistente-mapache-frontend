"use client"
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CardHeader, CardTitle, Card, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { type BackEndUser } from '@/api/types';
import { useIdioma } from '@/i18n/IdiomaContext';
import { useEffect } from 'react';

const formSchema=z.object({
    email: z.string().optional(),
    name: z.string('nombreCorto').trim()
    .min(2,'nombreCorto'),
    controlnum: z.string('controlInvalido')
    .regex(/^\d{8}$/,'controlInvalido')
});

export type UserFormData = z.infer<typeof formSchema>;

type Props= {
    onSave: (userProfileData: UserFormData)=>void;
    getUser: BackEndUser;
}

export default function UserProfileForm(
    {
        onSave, 
        getUser
    }:Props) {
    const { t: textos } = useIdioma();
    const t = textos.perfil;
    const mensaje = (error?: {message?: string}) => [
        {message: t[error?.message as 'nombreCorto' | 'controlInvalido']}
    ];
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
                   {t.titulo}
                </CardTitle>
                <CardDescription>
                    {t.descripcion}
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
                                                <FieldLabel htmlFor="email">{t.correo}</FieldLabel>
                                                <Input {...field}
                                                        aria-invalid={fieldState.invalid}
                                                        id="email"
                                                        readOnly
                                                        
                                                        
                                                        />
                                                { fieldState.invalid && (
                                                <FieldError errors={mensaje(fieldState.error)}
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
                                                <FieldLabel htmlFor="name">{t.nombre}</FieldLabel>
                                                <Input {...field}
                                                        aria-invalid={fieldState.invalid}
                                                        id="name"
                                                        placeholder={t.escribeNombre}
                                                        
                                                        />
                                                { fieldState.invalid && (
                                                <FieldError errors={mensaje(fieldState.error)}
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
                                                <FieldLabel htmlFor="controlnum">{t.control}</FieldLabel>
                                                <Input {...field}
                                                        aria-invalid={fieldState.invalid}
                                                        id="controlnum"
                                                        placeholder={t.escribeControl}
                                                        
                                                        />
                                                { fieldState.invalid && (
                                                <FieldError errors={mensaje(fieldState.error)}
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
                                {t.guardar}
                            </Button>
                        </Field>
                    </CardFooter>
                </CardContent>
        </form>
    </Card>
  )
}
