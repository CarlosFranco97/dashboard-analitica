"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { api } from "@/api/axiosCreate"
import { useForm } from "react-hook-form"
import { useState } from "react"
// Removed unused import


interface IFormInput {
  name: string;
  password: string;
  birthdate: string;
}

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { register, handleSubmit } = useForm<IFormInput>();
  const [status, setStatus] = useState<null | "idle" | "loading" | "success" | "error">("idle")

   const registerUsers = async (data: IFormInput) => {
    console.log('Payload before send (JS):', data, 'stringified:', JSON.stringify({
      name: data.name,
      password: data.password,
      dateBirth: data.birthdate,
    }));
  
    setStatus("loading")
    try {
      const response = await api.post("/user",
        JSON.stringify({ name: data.name, password: data.password, dateBirth: data.birthdate }),
        { headers: { "Content-Type": "application/json" } }
      );
      console.log("User registered:", response.data)
      setStatus("success")
    } catch (error) {
      console.error("Error al registrar usuarios:", error)
      setStatus("error")
    }
  }


  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Ingresa con tu cuenta</CardTitle>
          <CardDescription>
            Ingresa tu correo electrónico a continuación para acceder a tu cuenta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(registerUsers)}>
            <FieldGroup>
              <Field>
                <FieldLabel
                  htmlFor="name">Nombre</FieldLabel>
                <Input
                  id="name"
                  type="text"
                  placeholder="Nombre de usuario"
                  required
                  {...register('name')}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                </div>
                <Input id="password" type="password" required {...register('password')} />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="birthdate">Fecha de nacimiento</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <Input id="birthdate" type="date" required {...register('birthdate')} />
              </Field>
              <Field>
                <Button type="submit">Registrar</Button>
                <Button variant="outline" type="button">
                  Iniciar sesión con Google
                </Button>
                <FieldDescription className="text-center">
                  ¿Ya tienes cuenta? <a href="#">Inicia sesión</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
          {status && status !== 'idle' && (
            <div className="mt-3 text-sm flex justify-center">
              {status === 'loading' && <span>Enviando...</span>}
              {status === 'success' && <span className="text-green-600 text-center">Registro exitoso</span>}
              {status === 'error' && <span className="text-red-600 text-center">Error al enviar. Revisa la consola o Network.</span>}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
