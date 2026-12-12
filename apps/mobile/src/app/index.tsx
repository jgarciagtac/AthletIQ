import { getMessages } from '@athletiq/i18n';
import { Link } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

const t = getMessages();

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-center gap-4 px-6">
        <Text className="self-start font-brand text-2xl">{t.app.name}</Text>
        <Text variant="headline">{t.home.title}</Text>
        <Text className="text-muted-foreground">{t.home.subtitle}</Text>
        {/* Acceso al catálogo interno; no existe en producción. */}
        {__DEV__ && (
          <Link href="/dev/componentes" asChild>
            <Button variant="outline" size="sm" className="mt-4 self-start">
              <Text>/dev/componentes</Text>
            </Button>
          </Link>
        )}
      </View>
    </SafeAreaView>
  );
}
