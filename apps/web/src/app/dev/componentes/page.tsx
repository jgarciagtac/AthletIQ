import { notFound } from 'next/navigation';
import { Check, CircleDot, Contrast, Mic, Moon, X } from 'lucide-react';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Kbd } from '@/components/ui/kbd';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Slider } from '@/components/ui/slider';
import { Spinner } from '@/components/ui/spinner';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Toggle } from '@/components/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

// Catálogo interno de componentes atómicos (solo en desarrollo; no es una pantalla del producto,
// por eso sus textos de ejemplo no viven en packages/i18n).
export default function ComponentCatalog() {
  if (process.env.NODE_ENV === 'production') notFound();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-14 sm:px-14">
      <header className="flex items-center gap-4">
        <span className="font-brand text-4xl font-extrabold italic">AthletIQ</span>
        <Separator orientation="vertical" className="h-8!" />
        <div>
          <h1 className="text-3xl font-semibold tracking-[-0.02em]">Componentes atómicos</h1>
          <p className="text-muted-foreground">
            shadcn/ui (Radix) con los tokens de DESIGN.md. Datos de ejemplo.
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Botones</CardTitle>
            <CardDescription>52px de alto, radio de 14px, foco en Boya.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2.5">
              <Button>
                <Mic data-icon="inline-start" />
                Hablar con el coach
              </Button>
              <Button variant="secondary">Ver semana</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="outline">Mover a mañana</Button>
              <Button variant="ghost">Omitir</Button>
              <Button variant="destructive">Eliminar cuenta</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="sm">Aprobar cambio</Button>
              <Button size="sm" disabled>
                <Spinner />
                Sincronizando…
              </Button>
              <Button variant="link">Ver por qué</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Campos</CardTitle>
            <CardDescription>Etiqueta arriba, error que dice cómo corregirlo.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Field>
              <FieldLabel htmlFor="race">Carrera objetivo</FieldLabel>
              <Input id="race" placeholder="Ej. Maratón de la Ciudad de México" />
            </Field>
            <Field data-invalid>
              <FieldLabel htmlFor="pace">Ritmo objetivo</FieldLabel>
              <Input id="pace" defaultValue="4:6" aria-invalid />
              <FieldError>Escribe el ritmo como minutos y segundos, por ejemplo 4:35.</FieldError>
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estados de la sesión</CardTitle>
            <CardDescription>Siempre con ícono además del color.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="success">
              <Check data-icon="inline-start" />
              Cumplida
            </Badge>
            <Badge variant="warning">
              <Contrast data-icon="inline-start" />
              Parcial
            </Badge>
            <Badge variant="destructive">
              <X data-icon="inline-start" />
              No hecha
            </Badge>
            <Badge variant="outline">
              <Moon data-icon="inline-start" />
              Descanso
            </Badge>
            <Badge variant="today">
              <CircleDot data-icon="inline-start" />
              Hoy
            </Badge>
            <Badge variant="secondary">Construcción</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Selector de unidad y filtros</CardTitle>
            <CardDescription>Pestañas para Horas / Km; grupos de alternancia.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Tabs defaultValue="h">
              <TabsList>
                <TabsTrigger value="h">Horas</TabsTrigger>
                <TabsTrigger value="km">Km</TabsTrigger>
              </TabsList>
            </Tabs>
            <ToggleGroup type="single" defaultValue="run" variant="outline">
              <ToggleGroupItem value="swim">Natación</ToggleGroupItem>
              <ToggleGroupItem value="bike">Bici</ToggleGroupItem>
              <ToggleGroupItem value="run">Carrera</ToggleGroupItem>
            </ToggleGroup>
            <div className="flex items-center gap-3">
              <Toggle aria-label="Mostrar descansos" defaultPressed>
                Descansos
              </Toggle>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    ¿Qué es el TSS?
                  </Button>
                </TooltipTrigger>
                <TooltipContent>La carga de entrenamiento de la sesión.</TooltipContent>
              </Tooltip>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Selección</CardTitle>
            <CardDescription>Casillas, opciones, interruptores y lista.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Checkbox id="parq" defaultChecked />
              <Label htmlFor="parq">Leí el aviso médico</Label>
            </div>
            <RadioGroup defaultValue="4" className="flex gap-5">
              {['3', '4', '5'].map((d) => (
                <div key={d} className="flex items-center gap-2">
                  <RadioGroupItem value={d} id={`d${d}`} />
                  <Label htmlFor={`d${d}`}>{d} días</Label>
                </div>
              ))}
            </RadioGroup>
            <div className="flex items-center gap-3">
              <Switch id="sync" defaultChecked />
              <Label htmlFor="sync">Enviar entrenamientos al reloj</Label>
            </div>
            <Select defaultValue="garmin">
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Elige tu reloj" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="garmin">Garmin</SelectItem>
                <SelectItem value="apple">Apple Watch</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Esfuerzo y progreso</CardTitle>
            <CardDescription>Retroalimentación de un toque y avance de la semana.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <Field>
              <FieldLabel>¿Qué tan duro se sintió? 7 de 10</FieldLabel>
              <Slider defaultValue={[7]} min={1} max={10} step={1} />
            </Field>
            <Field>
              <FieldLabel>Tiempo de la semana: 1 h 50 de 8 h 40</FieldLabel>
              <Progress value={21} />
            </Field>
            <Textarea placeholder="¿Alguna molestia? (opcional)" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Código de acceso</CardTitle>
            <CardDescription>Para entrar con el código que llega por correo.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <InputOTP maxLength={6}>
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <InputOTPSlot key={i} index={i} />
                ))}
              </InputOTPGroup>
            </InputOTP>
            <FieldDescription>
              Pega el código o presiona <Kbd>Ctrl</Kbd> + <Kbd>V</Kbd>.
            </FieldDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Carga y persona</CardTitle>
            <CardDescription>Esqueletos mientras llega el plan; avatar del atleta.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Avatar className="size-12">
              <AvatarFallback>MR</AvatarFallback>
            </Avatar>
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <Spinner className="size-6" />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
