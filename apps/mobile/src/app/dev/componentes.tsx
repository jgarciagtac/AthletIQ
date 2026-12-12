// Catálogo interno de componentes (solo en desarrollo), equivalente a /dev/componentes
// de la web. Los textos de muestra viven aquí porque esta pantalla no llega al usuario.
import { Redirect } from 'expo-router';
import { Check, CircleDot, Info, Moon, X } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';
import { Textarea } from '@/components/ui/textarea';
import { Toggle, ToggleIcon } from '@/components/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="gap-3">
      <Text variant="label" className="uppercase tracking-wider text-muted-foreground">
        {title}
      </Text>
      {children}
    </View>
  );
}

export default function ComponentCatalog() {
  const [tab, setTab] = useState('semana');
  const [unit, setUnit] = useState<string | undefined>('horas');
  const [sport, setSport] = useState('correr');
  const [reminders, setReminders] = useState(true);
  const [strava, setStrava] = useState(false);
  const [rest, setRest] = useState(false);

  if (!__DEV__) return <Redirect href="/" />;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-8 px-5 pb-16 pt-16">
      <View className="gap-1">
        <Text variant="headline">Componentes</Text>
        <Text variant="muted">React Native Reusables ajustado a DESIGN.md</Text>
      </View>

      <Section title="Texto">
        <Text variant="title">Rodaje suave</Text>
        <Text>Mantén la conversación: si no puedes hablar, baja el ritmo.</Text>
        <View className="flex-row items-baseline gap-1.5">
          <Text variant="numeric">52</Text>
          <Text variant="label" className="text-muted-foreground">
            días
          </Text>
        </View>
      </Section>

      <Section title="Botones">
        <Button>
          <Text>Empezar sesión</Text>
        </Button>
        <Button variant="secondary">
          <Text>Mover al jueves</Text>
        </Button>
        <Button variant="outline">
          <Text>Ver la semana</Text>
        </Button>
        <View className="flex-row gap-3">
          <Button variant="ghost" size="sm">
            <Text>Omitir</Text>
          </Button>
          <Button variant="destructive" size="sm">
            <Text>Borrar sesión</Text>
          </Button>
          <Button variant="link" size="sm">
            <Text>Detalles</Text>
          </Button>
        </View>
        <Button disabled>
          <Text>Sincronizando…</Text>
        </Button>
      </Section>

      <Section title="Estados">
        <View className="flex-row flex-wrap gap-2">
          <Badge variant="success">
            <Icon as={Check} size={15} />
            <Text>Cumplida</Text>
          </Badge>
          <Badge variant="warning">
            <Icon as={CircleDot} size={15} />
            <Text>Parcial</Text>
          </Badge>
          <Badge variant="destructive">
            <Icon as={X} size={15} />
            <Text>No hecha</Text>
          </Badge>
          <Badge variant="outline">
            <Icon as={Moon} size={15} />
            <Text>Descanso</Text>
          </Badge>
          <Badge variant="today">
            <Text>Hoy</Text>
          </Badge>
        </View>
      </Section>

      <Section title="Campos">
        <View className="gap-2">
          <Label nativeID="race">Carrera objetivo</Label>
          <Input aria-labelledby="race" placeholder="Maratón de la Ciudad de México" />
        </View>
        <View className="gap-2">
          <Label nativeID="note">Nota para el coach</Label>
          <Textarea aria-labelledby="note" placeholder="¿Cómo te sentiste hoy?" />
        </View>
        <Input editable={false} value="Garmin conectado" />
        <Select defaultValue={{ value: 'maraton', label: 'Maratón' }}>
          <SelectTrigger>
            <SelectValue placeholder="Distancia" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="10k" label="10 km" />
              <SelectItem value="medio" label="Medio maratón" />
              <SelectItem value="maraton" label="Maratón" />
            </SelectGroup>
          </SelectContent>
        </Select>
      </Section>

      <Section title="Selección">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="hoy">
              <Text>Hoy</Text>
            </TabsTrigger>
            <TabsTrigger value="semana">
              <Text>Semana</Text>
            </TabsTrigger>
            <TabsTrigger value="temporada">
              <Text>Temporada</Text>
            </TabsTrigger>
          </TabsList>
          <TabsContent value={tab} />
        </Tabs>
        <ToggleGroup type="single" variant="outline" value={unit} onValueChange={setUnit}>
          <ToggleGroupItem value="horas" aria-label="Horas" isFirst>
            <Text>Horas</Text>
          </ToggleGroupItem>
          <ToggleGroupItem value="km" aria-label="Kilómetros" isLast>
            <Text>Km</Text>
          </ToggleGroupItem>
        </ToggleGroup>
        <Toggle
          variant="outline"
          pressed={rest}
          onPressedChange={setRest}
          aria-label="Día de descanso"
        >
          <ToggleIcon as={Moon} />
          <Text>Descanso</Text>
        </Toggle>
        <RadioGroup value={sport} onValueChange={setSport} className="gap-3">
          {[
            ['correr', 'Correr'],
            ['bici', 'Bici'],
            ['nadar', 'Nadar'],
          ].map(([value, label]) => (
            <View key={value} className="flex-row items-center gap-3">
              <RadioGroupItem value={value} aria-labelledby={`sport-${value}`} />
              <Label nativeID={`sport-${value}`} onPress={() => setSport(value)}>
                {label}
              </Label>
            </View>
          ))}
        </RadioGroup>
        <View className="flex-row items-center gap-3">
          <Checkbox checked={strava} onCheckedChange={setStrava} aria-labelledby="strava" />
          <Label nativeID="strava" onPress={() => setStrava((v) => !v)}>
            Subir también a Strava
          </Label>
        </View>
        <View className="flex-row items-center justify-between">
          <Label nativeID="reminders">Recordatorios</Label>
          <Switch checked={reminders} onCheckedChange={setReminders} aria-labelledby="reminders" />
        </View>
      </Section>

      <Section title="Tarjeta">
        <Card>
          <CardHeader>
            <CardTitle>Semana 9 · Construcción</CardTitle>
            <CardDescription>4 de 6 sesiones · 5 h 10 de 8 h 40</CardDescription>
          </CardHeader>
          <CardContent className="gap-2">
            <Progress value={60} />
          </CardContent>
          <CardFooter>
            <Button size="sm" variant="secondary">
              <Text>Ver detalle</Text>
            </Button>
          </CardFooter>
        </Card>
      </Section>

      <Section title="Avisos y carga">
        <Alert icon={Info}>
          <AlertTitle>Sincronización pendiente</AlertTitle>
          <AlertDescription>Abre Garmin Connect para enviar tu última sesión.</AlertDescription>
        </Alert>
        <Separator />
        <View className="gap-2">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-full" />
        </View>
      </Section>
    </ScrollView>
  );
}
